/**
 * CAMPAIGN ATTRIBUTION UTILITY
 *
 * Approved standard UTM allowlist only:
 * utm_source, utm_medium, utm_campaign, utm_content, utm_term.
 * Excludes unapproved click-ID/ad-platform keys, unknown query parameters, and form PII.
 */
export const APPROVED_ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export type ApprovedAttributionKey = (typeof APPROVED_ATTRIBUTION_KEYS)[number];
export type ApprovedUtmParams = Partial<Record<ApprovedAttributionKey, string>>;

export const ATTRIBUTION_STORAGE_KEY = "ibgf_campaign_attribution_v1";
export const ATTRIBUTION_MAX_VALUE_LENGTH = 100;

let memoryAttributionFallback: ApprovedUtmParams | null = null;
let storageWriteFailed = false;

function sanitizeAttributionRecord(raw: unknown): ApprovedUtmParams {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {};
  }

  const record = raw as Record<string, unknown>;
  const cleaned: ApprovedUtmParams = {};

  for (const key of APPROVED_ATTRIBUTION_KEYS) {
    const rawVal = record[key];
    if (typeof rawVal !== "string") continue;
    const trimmed = rawVal.trim().slice(0, ATTRIBUTION_MAX_VALUE_LENGTH);
    if (trimmed) {
      cleaned[key] = trimmed;
    }
  }

  return cleaned;
}

export function extractApprovedUtmFromSearch(
  search: string,
): ApprovedUtmParams {
  if (!search) return {};

  const query = search.startsWith("?") ? search.slice(1) : search;
  if (!query) return {};

  const params = new URLSearchParams(query);
  const extracted: ApprovedUtmParams = {};

  for (const key of APPROVED_ATTRIBUTION_KEYS) {
    const rawVal = params.get(key);
    if (rawVal === null) continue;
    const trimmed = rawVal.trim().slice(0, ATTRIBUTION_MAX_VALUE_LENGTH);
    if (trimmed) {
      extracted[key] = trimmed;
    }
  }

  return extracted;
}

function getMemoryFallback(): ApprovedUtmParams | null {
  if (
    memoryAttributionFallback &&
    Object.keys(memoryAttributionFallback).length > 0
  ) {
    return { ...memoryAttributionFallback };
  }
  return null;
}

function readStoredAttribution(): ApprovedUtmParams | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (!raw) {
      return storageWriteFailed ? getMemoryFallback() : null;
    }
    const parsed: unknown = JSON.parse(raw);
    const cleaned = sanitizeAttributionRecord(parsed);
    if (Object.keys(cleaned).length > 0) {
      memoryAttributionFallback = cleaned;
      return cleaned;
    }
    return null;
  } catch {
    // Graceful fallback when sessionStorage is restricted or corrupt.
    return getMemoryFallback();
  }
}

function writeStoredAttribution(params: ApprovedUtmParams): void {
  if (typeof window === "undefined") return;
  if (Object.keys(params).length === 0) return;

  memoryAttributionFallback = { ...params };
  storageWriteFailed = false;

  try {
    window.sessionStorage.setItem(
      ATTRIBUTION_STORAGE_KEY,
      JSON.stringify(params),
    );
  } catch {
    // Keep memory fallback when sessionStorage writes fail (e.g. setItem throws).
    storageWriteFailed = true;
  }
}

/**
 * Captures approved UTM parameters from the live URL if present, updating session
 * storage; otherwise preserves previously stored attribution for clean-URL visits.
 */
export function captureAttributionFromLocation(): ApprovedUtmParams | null {
  if (typeof window === "undefined") return null;

  const liveParams = extractApprovedUtmFromSearch(window.location.search);
  if (Object.keys(liveParams).length > 0) {
    writeStoredAttribution(liveParams);
    return liveParams;
  }

  return readStoredAttribution();
}

/**
 * Resolves attribution for submission: live URL parameters take priority;
 * falls back to stored session attribution when the current URL has none.
 */
export function getSubmissionAttribution(): ApprovedUtmParams | null {
  return captureAttributionFromLocation();
}

/**
 * Clears stored attribution only after verified enquiry persistence.
 */
export function clearStoredAttribution(): void {
  memoryAttributionFallback = null;
  storageWriteFailed = false;

  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(ATTRIBUTION_STORAGE_KEY);
  } catch {
    // Ignore storage errors on restricted browsers.
  }
}
