import type { InterestOption } from "@/data/content";
import type { ApprovedUtmParams } from "@/lib/attribution";
import {
  VALIDATED_FIELD_ORDER,
  trimEnquiryValues,
  type EnquiryErrors,
  type EnquiryFormValues,
  type ValidatedFieldId,
} from "@/lib/enquiry-validation";

const SIGNUP_ENDPOINT = "/api/signup";
const SUBMIT_TIMEOUT_MS = 15_000;

export interface SignupRequestPayload {
  name: string;
  email: string;
  organisation?: string;
  country: string;
  interest: InterestOption;
  message: string;
  consent: boolean;
  website: string;
  route: string;
  timezone?: string;
  attribution?: {
    params: ApprovedUtmParams;
  };
}

export type SubmitEnquiryResult =
  | {
      kind: "saved";
    }
  | {
      kind: "validation_error";
      fieldErrors: EnquiryErrors;
      firstInvalidField: ValidatedFieldId | null;
    }
  | {
      kind: "timeout";
    }
  | {
      kind: "failure";
    };

export function normalizeRoutePathname(pathname?: string): string {
  const raw = (pathname ?? "/").trim();
  if (!raw) return "/";
  const pathOnly = raw.split("?")[0]?.split("#")[0]?.trim() || "/";
  const normalized = pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`;
  return normalized.slice(0, 256) || "/";
}

function getBrowserTimezone(): string | undefined {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone?.trim();
    if (tz && tz.length <= 64) {
      return tz;
    }
  } catch {
    // Ignore unsupported Intl implementations; server falls back to default timezone.
  }
  return undefined;
}

export function buildSignupPayload(
  values: EnquiryFormValues,
  attributionParams: ApprovedUtmParams | null
): SignupRequestPayload {
  const trimmed = trimEnquiryValues(values);
  const route =
    typeof window !== "undefined"
      ? normalizeRoutePathname(window.location.pathname)
      : "/";
  const timezone = getBrowserTimezone();

  const hasUtms =
    attributionParams !== null && Object.keys(attributionParams).length > 0;

  return {
    name: trimmed.name,
    email: trimmed.email,
    ...(trimmed.organisation ? { organisation: trimmed.organisation } : {}),
    country: trimmed.country,
    interest: trimmed.interest as InterestOption,
    message: trimmed.message,
    consent: trimmed.consent,
    website: values.website,
    route,
    ...(timezone ? { timezone } : {}),
    ...(hasUtms ? { attribution: { params: attributionParams } } : {}),
  };
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isVerifiedSavedResponse(payload: unknown): boolean {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return false;
  }

  const body = payload as Record<string, unknown>;
  if (body.success !== true) {
    return false;
  }

  const data = body.data;
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return false;
  }

  const record = data as Record<string, unknown>;
  const validStatus =
    record.userStatus === "new" || record.userStatus === "existing";

  return (
    record.ignored === false &&
    validStatus &&
    isNonEmptyString(record.businessInfoId) &&
    isNonEmptyString(record.userId)
  );
}

function extractMappedFieldErrors(payload: unknown): {
  fieldErrors: EnquiryErrors;
  firstInvalidField: ValidatedFieldId | null;
} {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { fieldErrors: {}, firstInvalidField: null };
  }

  const rawErrors = (payload as Record<string, unknown>).errors;
  if (!rawErrors || typeof rawErrors !== "object" || Array.isArray(rawErrors)) {
    return { fieldErrors: {}, firstInvalidField: null };
  }

  const errorMap = rawErrors as Record<string, unknown>;
  const fieldErrors: EnquiryErrors = {};
  let firstInvalidField: ValidatedFieldId | null = null;

  for (const field of VALIDATED_FIELD_ORDER) {
    const val = errorMap[field];
    if (typeof val === "string" && val.trim().length > 0) {
      fieldErrors[field] = val.trim();
      if (!firstInvalidField) {
        firstInvalidField = field;
      }
    }
  }

  return { fieldErrors, firstInvalidField };
}

function isAbortError(error: unknown, signal: AbortSignal): boolean {
  if (signal.aborted) {
    return true;
  }
  return (
    (error instanceof DOMException && error.name === "AbortError") ||
    (error instanceof Error && error.name === "AbortError")
  );
}

/**
 * Submits a validated enquiry payload to same-origin `POST /api/signup`.
 * Does not retry automatically on timeout and requires explicit server persistence proof.
 */
export async function submitEnquiry(
  values: EnquiryFormValues,
  attributionParams: ApprovedUtmParams | null
): Promise<SubmitEnquiryResult> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);

  try {
    const payload = buildSignupPayload(values, attributionParams);
    const response = await fetch(SIGNUP_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    let json: unknown = null;
    try {
      json = await response.json();
    } catch (parseError: unknown) {
      if (isAbortError(parseError, controller.signal)) {
        return { kind: "timeout" };
      }
      return { kind: "failure" };
    }

    if (
      (response.status === 200 || response.status === 201) &&
      response.ok
    ) {
      return isVerifiedSavedResponse(json)
        ? { kind: "saved" }
        : { kind: "failure" };
    }

    if (response.status === 400) {
      const { fieldErrors, firstInvalidField } =
        extractMappedFieldErrors(json);
      if (Object.keys(fieldErrors).length > 0) {
        return {
          kind: "validation_error",
          fieldErrors,
          firstInvalidField,
        };
      }
    }

    return { kind: "failure" };
  } catch (error: unknown) {
    if (isAbortError(error, controller.signal)) {
      return { kind: "timeout" };
    }
    return { kind: "failure" };
  } finally {
    clearTimeout(timeoutId);
  }
}
