import mongoose, { type ClientSession } from "mongoose";
import type { InterestOption } from "@/data/content";
import BusinessInfo, { type IBusinessInfo } from "@/server/models/BusinessInfo";
import User, { type IUser } from "@/server/models/User";
import UtmCampaign, { type IUtmCampaign } from "@/server/models/UtmCampaign";

export interface CreateUserInput {
  name: string;
  email: string;
  organisation?: string;
  country: string;
  latestInterest: InterestOption;
  timezone: string;
}

export interface CreateBusinessInfoInput {
  organisation?: string;
  country: string;
  interest: InterestOption;
  message: string;
  consent: boolean;
}

export interface CreateCampaignInput {
  route: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  platform?: string;
  gclid?: string;
  fbclid?: string;
  fbp?: string;
  fbc?: string;
  matchtype?: string;
  network?: string;
  device?: string;
  keyword?: string;
  placement?: string;
  campaignid?: string;
  adgroupid?: string;
  clientIp?: string;
  userAgent?: string;
}

export interface LeadQueryFilter {
  start: Date;
  end: Date;
  interest?: InterestOption;
  page: number;
  limit: number;
}

export interface PopulatedLeadRecord {
  _id: string;
  name?: string;
  email?: string;
  organisation?: string;
  country?: string;
  interest?: InterestOption;
  message?: string;
  consent?: boolean;
  timezone?: string;
  status?: string;
  route?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  platform?: string;
  gclid?: string;
  fbclid?: string;
  fbp?: string;
  fbc?: string;
  matchtype?: string;
  network?: string;
  device?: string;
  keyword?: string;
  placement?: string;
  campaignid?: string;
  adgroupid?: string;
  clientIp?: string;
  userAgent?: string;
  userCreatedAt?: Date;
  utmCreatedAt?: Date;
}

function isUnsupportedTransactionError(error: unknown): boolean {
  if (!error || typeof error !== "object") {
    return false;
  }
  const err = error as { code?: number; message?: string };
  return (
    err.code === 20 ||
    (typeof err.message === "string" &&
      err.message.includes(
        "Transaction numbers are only allowed on a replica set",
      ))
  );
}

function isDuplicateKeyError(error: unknown): boolean {
  if (!error || typeof error !== "object") {
    return false;
  }
  return (error as { code?: number }).code === 11000;
}

function isTransientTransactionError(error: unknown): boolean {
  if (!error || typeof error !== "object") {
    return false;
  }
  const err = error as {
    code?: number;
    errorLabels?: string[];
    errorResponse?: { errorLabels?: string[] };
    hasErrorLabel?: (label: string) => boolean;
  };
  return (
    err.code === 112 ||
    Boolean(err.hasErrorLabel?.("TransientTransactionError")) ||
    Boolean(err.errorLabels?.includes("TransientTransactionError")) ||
    Boolean(
      err.errorResponse?.errorLabels?.includes("TransientTransactionError"),
    )
  );
}

let modelsInitialized = false;

async function ensureModelsInitialized(): Promise<void> {
  if (modelsInitialized) {
    return;
  }
  await Promise.all([User.init(), BusinessInfo.init(), UtmCampaign.init()]);
  modelsInitialized = true;
}

async function runWithOptionalTransaction<T>(
  work: (session?: ClientSession) => Promise<T>,
): Promise<T> {
  await ensureModelsInitialized();

  const maxAttempts = 3;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const session = await mongoose.startSession();
    try {
      session.startTransaction();
      try {
        const result = await work(session);
        await session.commitTransaction();
        return result;
      } catch (error) {
        if (session.inTransaction()) {
          await session.abortTransaction();
        }
        if (isUnsupportedTransactionError(error)) {
          return work(undefined);
        }
        if (isTransientTransactionError(error) && attempt < maxAttempts) {
          await new Promise((resolve) => setTimeout(resolve, 50 * attempt));
          continue;
        }
        throw error;
      }
    } finally {
      await session.endSession();
    }
  }

  return work(undefined);
}

function buildUserUpdateSet(
  userData: CreateUserInput,
): Record<string, unknown> {
  const updateSet: Record<string, unknown> = {
    name: userData.name,
    country: userData.country,
    latestInterest: userData.latestInterest,
    timezone: userData.timezone,
  };

  if (userData.organisation) {
    updateSet.organisation = userData.organisation;
  }

  return updateSet;
}

export class LeadRepository {
  async findUserByEmail(
    email: string,
    session?: ClientSession,
  ): Promise<IUser | null> {
    const query = User.findOne({ email });
    if (session) {
      query.session(session);
    }
    return query.exec();
  }

  private async insertBusinessInfoAndCampaign(
    userId: mongoose.Types.ObjectId,
    businessData: CreateBusinessInfoInput,
    campaignData: CreateCampaignInput,
    session?: ClientSession,
  ): Promise<{ businessInfo: IBusinessInfo; campaign: IUtmCampaign }> {
    const sessionOpts = session ? { session } : {};
    const [businessInfo] = await BusinessInfo.create(
      [{ ...businessData, userId }],
      sessionOpts,
    );

    try {
      const [campaign] = await UtmCampaign.create(
        [{ ...campaignData, userId, businessInfoId: businessInfo._id }],
        sessionOpts,
      );

      return { businessInfo, campaign };
    } catch (error) {
      if (!session) {
        await BusinessInfo.deleteOne({ _id: businessInfo._id }).catch(
          () => undefined,
        );
      }
      throw error;
    }
  }

  private async appendSubmissionToExistingUser(
    existing: IUser,
    userData: CreateUserInput,
    businessData: CreateBusinessInfoInput,
    campaignData: CreateCampaignInput,
    session?: ClientSession,
  ): Promise<{
    user: IUser;
    businessInfo: IBusinessInfo;
    campaign: IUtmCampaign;
    userStatus: "existing";
  }> {
    const sessionOpts = session ? { session } : {};
    const updatedUser = await User.findByIdAndUpdate(
      existing._id,
      {
        $set: buildUserUpdateSet(userData),
      },
      { returnDocument: "after", ...sessionOpts },
    );

    const resolvedUser = updatedUser ?? existing;
    const { businessInfo, campaign } = await this.insertBusinessInfoAndCampaign(
      resolvedUser._id as mongoose.Types.ObjectId,
      businessData,
      campaignData,
      session,
    );

    return {
      user: resolvedUser,
      businessInfo,
      campaign,
      userStatus: "existing",
    };
  }

  async upsertLeadSubmission(
    userData: CreateUserInput,
    businessData: CreateBusinessInfoInput,
    campaignData: CreateCampaignInput,
  ): Promise<{
    user: IUser;
    businessInfo: IBusinessInfo;
    campaign: IUtmCampaign;
    userStatus: "new" | "existing";
  }> {
    try {
      return await runWithOptionalTransaction(async (session) => {
        const existing = await this.findUserByEmail(userData.email, session);

        if (existing) {
          return this.appendSubmissionToExistingUser(
            existing,
            userData,
            businessData,
            campaignData,
            session,
          );
        }

        const sessionOpts = session ? { session } : {};
        const [createdUser] = await User.create([userData], sessionOpts);

        try {
          const { businessInfo, campaign } =
            await this.insertBusinessInfoAndCampaign(
              createdUser._id as mongoose.Types.ObjectId,
              businessData,
              campaignData,
              session,
            );

          return {
            user: createdUser,
            businessInfo,
            campaign,
            userStatus: "new" as const,
          };
        } catch (error) {
          if (!session) {
            await User.deleteOne({ _id: createdUser._id }).catch(
              () => undefined,
            );
          }
          throw error;
        }
      });
    } catch (error) {
      if (isDuplicateKeyError(error)) {
        const existing = await this.findUserByEmail(userData.email);
        if (existing) {
          return this.appendSubmissionToExistingUser(
            existing,
            userData,
            businessData,
            campaignData,
          );
        }
      }
      throw error;
    }
  }

  async findLeadsPaginated(filter: LeadQueryFilter): Promise<{
    data: PopulatedLeadRecord[];
    total: number;
  }> {
    const matchStage: Record<string, unknown> = {
      createdAt: {
        $gte: filter.start,
        $lte: filter.end,
      },
    };

    const skip = (filter.page - 1) * filter.limit;

    const itemEnrichmentStages: mongoose.PipelineStage.FacetPipelineStage[] = [
      ...(filter.interest
        ? []
        : [
            {
              $lookup: {
                from: "business_infos",
                localField: "businessInfoId",
                foreignField: "_id",
                as: "businessDoc",
              },
            } satisfies mongoose.PipelineStage.FacetPipelineStage,
            {
              $unwind: {
                path: "$businessDoc",
                preserveNullAndEmptyArrays: true,
              },
            } satisfies mongoose.PipelineStage.FacetPipelineStage,
          ]),
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "userDoc",
        },
      },
      { $unwind: { path: "$userDoc", preserveNullAndEmptyArrays: true } },
      {
        $addFields: {
          userCreatedAt: "$userDoc.createdAt",
          utmCreatedAt: "$createdAt",
        },
      },
      {
        $replaceRoot: {
          newRoot: {
            $mergeObjects: ["$userDoc", "$businessDoc", "$$ROOT"],
          },
        },
      },
      {
        $project: {
          __v: 0,
          updatedAt: 0,
          createdAt: 0,
          userId: 0,
          businessInfoId: 0,
          userDoc: 0,
          businessDoc: 0,
          latestInterest: 0,
          submissionCount: 0,
          lastSubmittedAt: 0,
        },
      },
    ];

    const pipeline: mongoose.PipelineStage[] = [
      { $match: matchStage },
      { $sort: { createdAt: -1 } },
    ];

    if (filter.interest) {
      pipeline.push(
        {
          $lookup: {
            from: "business_infos",
            localField: "businessInfoId",
            foreignField: "_id",
            as: "businessDoc",
          },
        },
        { $unwind: { path: "$businessDoc", preserveNullAndEmptyArrays: true } },
        {
          $match: {
            "businessDoc.interest": filter.interest,
          },
        },
      );
    }

    pipeline.push({
      $facet: {
        metadata: [{ $count: "total" }],
        items: [
          { $skip: skip },
          { $limit: filter.limit },
          ...itemEnrichmentStages,
        ],
      },
    });

    const [facetResult] = await UtmCampaign.aggregate<{
      metadata: Array<{ total: number }>;
      items: PopulatedLeadRecord[];
    }>(pipeline);

    const total = facetResult?.metadata[0]?.total ?? 0;
    const data = facetResult?.items ?? [];

    return { data, total };
  }
}
