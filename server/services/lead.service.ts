import type { InterestOption } from '@/data/content';
import {
  type CreateBusinessInfoInput,
  type CreateCampaignInput,
  type CreateUserInput,
  type LeadRepository,
  type PopulatedLeadRecord,
} from '@/server/repositories/lead.repository';
import { logger } from '@/server/utils/logger';
import { getDateRangeBounds } from '@/server/utils/timezone';
import type {
  LeadsQueryInput,
  NormalizedEnquirySubmission,
} from '@/server/validators/lead.validator';

export interface SubmitLeadResult {
  ignored: boolean;
  userStatus?: 'new' | 'existing';
  businessInfoId?: string;
  userId?: string;
}

export interface PaginatedLeadsResult {
  data: PopulatedLeadRecord[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  filters: {
    range: LeadsQueryInput['range'];
    timezone: string;
    startDate: string;
    endDate: string;
    interest?: InterestOption;
  };
}

export class LeadService {
  constructor(private readonly repository: LeadRepository) {}

  async submitLead(
    data: NormalizedEnquirySubmission,
    clientIp?: string,
    userAgent?: string,
  ): Promise<SubmitLeadResult> {
    if (data.honeypotTriggered) {
      logger.info('Honeypot triggered; skipping enquiry persistence');
      return {
        ignored: true,
      };
    }

    const userData: CreateUserInput = {
      name: data.name,
      email: data.email,
      ...(data.organisation ? { organisation: data.organisation } : {}),
      country: data.country,
      latestInterest: data.interest,
      timezone: data.timezone,
    };

    const businessData: CreateBusinessInfoInput = {
      ...(data.organisation ? { organisation: data.organisation } : {}),
      country: data.country,
      interest: data.interest,
      message: data.message,
      consent: data.consent,
    };

    const campaignData: CreateCampaignInput = {
      route: data.route,
      utm_source: data.attribution.utm.utm_source,
      utm_medium: data.attribution.utm.utm_medium,
      utm_campaign: data.attribution.utm.utm_campaign,
      utm_content: data.attribution.utm.utm_content,
      utm_term: data.attribution.utm.utm_term,
      platform: data.attribution.platform,
      gclid: data.attribution.gclid,
      fbclid: data.attribution.fbclid,
      fbp: data.attribution.fbp,
      fbc: data.attribution.fbc,
      matchtype: data.attribution.matchtype,
      network: data.attribution.network,
      device: data.attribution.device,
      keyword: data.attribution.keyword,
      placement: data.attribution.placement,
      campaignid: data.attribution.campaignid,
      adgroupid: data.attribution.adgroupid,
      clientIp,
      userAgent,
    };

    const result = await this.repository.upsertLeadSubmission(
      userData,
      businessData,
      campaignData,
    );

    logger.info(
      {
        interest: data.interest,
        userStatus: result.userStatus,
        businessInfoId: String(result.businessInfo._id),
      },
      'IBGF enquiry submission persisted',
    );

    return {
      ignored: false,
      userStatus: result.userStatus,
      businessInfoId: String(result.businessInfo._id),
      userId: String(result.user._id),
    };
  }

  async getLeads(query: LeadsQueryInput): Promise<PaginatedLeadsResult> {
    const { start, end } = getDateRangeBounds(
      query.range,
      query.startDate,
      query.endDate,
      query.timezone,
    );

    logger.info(
      {
        range: query.range,
        timezone: query.timezone,
        interest: query.interest,
        start: start.toISOString(),
        end: end.toISOString(),
      },
      'Fetching IBGF enquiry leads',
    );

    const { data, total } = await this.repository.findLeadsPaginated({
      start,
      end,
      interest: query.interest,
      page: query.page,
      limit: query.limit,
    });

    return {
      data,
      pagination: {
        total,
        page: query.page,
        limit: query.limit,
        totalPages: total === 0 ? 0 : Math.ceil(total / query.limit),
      },
      filters: {
        range: query.range,
        timezone: query.timezone,
        startDate: start.toISOString(),
        endDate: end.toISOString(),
        ...(query.interest ? { interest: query.interest } : {}),
      },
    };
  }
}
