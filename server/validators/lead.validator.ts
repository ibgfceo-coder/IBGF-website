import { z } from "zod";
import { INTEREST_OPTIONS, type InterestOption } from "@/data/content";
import {
  trimEnquiryValues,
  validateAllEnquiryFields,
  type EnquiryFormValues,
} from "@/lib/enquiry-validation";
import {
  DEFAULT_ROUTE,
  DEFAULT_TIMEZONE,
  UTM_KEYS,
  UTM_MAX_VALUE_LENGTH,
  type UtmKey,
  type UtmParams,
} from "@/server/config/constants";
import {
  getDateRangeBounds,
  isValidDateInput,
  isValidTimeZone,
  type DateRangePreset,
} from "@/server/utils/timezone";

const UtmOptionalString = z
  .string()
  .trim()
  .nullish()
  .transform((val) => {
    if (!val) return undefined;
    return val.slice(0, UTM_MAX_VALUE_LENGTH);
  });

const OptionalMetaString = z
  .string()
  .trim()
  .max(256)
  .nullish()
  .transform((val) => val || undefined);

const AttributionParamsInputSchema = z
  .object({
    params: z
      .object({
        utm_source: UtmOptionalString,
        utm_medium: UtmOptionalString,
        utm_campaign: UtmOptionalString,
        utm_content: UtmOptionalString,
        utm_term: UtmOptionalString,
      })
      .nullish(),
  })
  .nullish();

const CommonEnquiryMetaSchema = z.object({
  route: z
    .string()
    .trim()
    .max(256)
    .nullish()
    .transform((val) => val || DEFAULT_ROUTE),
  timezone: z
    .string()
    .trim()
    .max(64)
    .nullish()
    .transform((val) => val || DEFAULT_TIMEZONE),
  website: z
    .string()
    .max(500)
    .nullish()
    .transform((val) => val ?? ""),
  attribution: AttributionParamsInputSchema,
  utm_source: UtmOptionalString,
  utm_medium: UtmOptionalString,
  utm_campaign: UtmOptionalString,
  utm_content: UtmOptionalString,
  utm_term: UtmOptionalString,
  platform: OptionalMetaString,
  gclid: OptionalMetaString,
  fbclid: OptionalMetaString,
  fbp: OptionalMetaString,
  fbc: OptionalMetaString,
  matchtype: OptionalMetaString,
  network: OptionalMetaString,
  device: OptionalMetaString,
  keyword: OptionalMetaString,
  placement: OptionalMetaString,
  campaignid: OptionalMetaString,
  adgroupid: OptionalMetaString,
});

const RawEnquirySubmissionSchema = CommonEnquiryMetaSchema.extend({
  name: z.string().default(""),
  email: z.string().default(""),
  organisation: z.string().optional(),
  organization: z.string().optional(),
  country: z.string().default(""),
  interest: z.string().default(""),
  message: z.string().default(""),
  consent: z.boolean().default(false),
});

export interface AttributionInputNormalized {
  utm: UtmParams;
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
}

export interface NormalizedEnquirySubmission {
  honeypotTriggered: boolean;
  name: string;
  email: string;
  organisation?: string;
  country: string;
  interest: InterestOption;
  message: string;
  consent: boolean;
  timezone: string;
  route: string;
  attribution: AttributionInputNormalized;
}

export type EnquiryValidationResult =
  | { success: true; data: NormalizedEnquirySubmission }
  | { success: false; message: string; errors: Record<string, string> };

function buildAttributionInput(
  meta: z.infer<typeof CommonEnquiryMetaSchema>,
): AttributionInputNormalized {
  const utm: UtmParams = {};
  for (const key of UTM_KEYS) {
    const val = meta.attribution?.params?.[key] ?? meta[key as UtmKey];
    if (val) {
      utm[key] = val;
    }
  }

  return {
    utm,
    platform: meta.platform,
    gclid: meta.gclid,
    fbclid: meta.fbclid,
    fbp: meta.fbp,
    fbc: meta.fbc,
    matchtype: meta.matchtype,
    network: meta.network,
    device: meta.device,
    keyword: meta.keyword,
    placement: meta.placement,
    campaignid: meta.campaignid,
    adgroupid: meta.adgroupid,
  };
}

function formatZodIssues(issues: z.ZodIssue[]): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const issue of issues) {
    const path = issue.path.join(".") || "form";
    if (!fieldErrors[path]) {
      fieldErrors[path] = issue.message;
    }
  }
  return fieldErrors;
}

/**
 * Validates and normalizes submissions from the IBGF EnquiryForm,
 * reusing the exact field rules from lib/enquiry-validation.ts.
 */
export function validateEnquirySubmissionPayload(
  rawBody: unknown,
): EnquiryValidationResult {
  if (
    typeof rawBody !== "object" ||
    rawBody === null ||
    Array.isArray(rawBody)
  ) {
    return {
      success: false,
      message: "Please check your submission fields and try again.",
      errors: { form: "Request body must be a JSON object." },
    };
  }

  const parsed = RawEnquirySubmissionSchema.safeParse(rawBody);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please check your enquiry details and try again.",
      errors: formatZodIssues(parsed.error.issues),
    };
  }

  const data = parsed.data;
  const attribution = buildAttributionInput(data);

  if (data.website.trim().length > 0) {
    return {
      success: true,
      data: {
        honeypotTriggered: true,
        name: "",
        email: "",
        country: "",
        interest: INTEREST_OPTIONS[0],
        message: "",
        consent: false,
        timezone: data.timezone,
        route: data.route,
        attribution,
      },
    };
  }

  const formValues: EnquiryFormValues = {
    name: data.name,
    email: data.email,
    organisation: data.organisation ?? data.organization ?? "",
    country: data.country,
    interest: data.interest as EnquiryFormValues["interest"],
    message: data.message,
    consent: data.consent,
    website: data.website,
  };

  const { errors } = validateAllEnquiryFields(formValues);
  if (errors.consent) {
    errors.consent = "Please confirm consent before submitting your enquiry.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please check your enquiry details and try again.",
      errors: errors as Record<string, string>,
    };
  }

  const trimmed = trimEnquiryValues(formValues);

  return {
    success: true,
    data: {
      honeypotTriggered: false,
      name: trimmed.name,
      email: trimmed.email.toLowerCase(),
      ...(trimmed.organisation ? { organisation: trimmed.organisation } : {}),
      country: trimmed.country,
      interest: trimmed.interest as InterestOption,
      message: trimmed.message,
      consent: trimmed.consent,
      timezone: isValidTimeZone(data.timezone)
        ? data.timezone
        : DEFAULT_TIMEZONE,
      route: data.route,
      attribution,
    },
  };
}

export interface LeadsQueryInput {
  range: DateRangePreset;
  startDate?: string;
  endDate?: string;
  timezone: string;
  interest?: InterestOption;
  page: number;
  limit: number;
}

export const LeadsQuerySchema: z.ZodType<LeadsQueryInput> = z
  .object({
    range: z
      .enum(["today", "yesterday", "7days", "1month", "custom"])
      .default("today"),
    startDate: z.string().trim().optional(),
    endDate: z.string().trim().optional(),
    timezone: z
      .string()
      .trim()
      .default(DEFAULT_TIMEZONE)
      .refine((tz) => isValidTimeZone(tz), {
        message: "Invalid IANA timezone.",
      }),
    interest: z.enum(INTEREST_OPTIONS).optional(),
    page: z
      .string()
      .regex(/^\d+$/)
      .default("1")
      .transform(Number)
      .refine((val) => val >= 1, { message: "page must be at least 1." }),
    limit: z
      .string()
      .regex(/^\d+$/)
      .default("10")
      .transform(Number)
      .refine((val) => val >= 1 && val <= 100, {
        message: "limit must be between 1 and 100.",
      }),
  })
  .refine(
    (data) => {
      if (data.range === "custom") {
        return Boolean(data.startDate && data.endDate);
      }
      return true;
    },
    {
      message: "startDate and endDate are required when range is 'custom'.",
      path: ["range"],
    },
  )
  .refine(
    (data) =>
      !data.startDate || isValidDateInput(data.startDate, data.timezone),
    {
      message: "Invalid startDate.",
      path: ["startDate"],
    },
  )
  .refine(
    (data) => !data.endDate || isValidDateInput(data.endDate, data.timezone),
    {
      message: "Invalid endDate.",
      path: ["endDate"],
    },
  )
  .refine(
    (data) => {
      if (data.range === "custom" && data.startDate && data.endDate) {
        if (
          !isValidDateInput(data.startDate, data.timezone) ||
          !isValidDateInput(data.endDate, data.timezone)
        ) {
          return true;
        }
        const { start, end } = getDateRangeBounds(
          "custom",
          data.startDate,
          data.endDate,
          data.timezone,
        );
        return start.getTime() <= end.getTime();
      }
      return true;
    },
    {
      message: "startDate must be before or equal to endDate.",
      path: ["startDate"],
    },
  );
