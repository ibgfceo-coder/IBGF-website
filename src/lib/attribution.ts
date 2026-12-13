/**
 * CAMPAIGN ATTRIBUTION PLACEHOLDER (INACTIVE)
 *
 * No tracking allowlist, analytics tool, or backend tracking contract has been approved.
 * Do NOT read URL query parameters, write to sessionStorage/localStorage, or load pixels here yet.
 *
 * Pending client & backend approvals required before implementing live attribution:
 * 1. Exact allowlisted query parameter keys (e.g., approved UTM / campaign / referral keys).
 * 2. Maximum character lengths, sanitization/normalization rules, and allowed character sets.
 * 3. Approved storage key and lifetime rules in client-only `sessionStorage`.
 * 4. Backend payload field mapping (if any) once the live enquiry API contract is finalized.
 *
 * Required behavior once approved (using a lightweight Client Component + this module):
 * - Capture ONLY explicitly approved keys; trim and bound values; ignore unknown query params.
 * - Never store form PII or sensitive fields in attribution storage.
 * - Preserve captured attribution across clean-URL client navigation.
 * - Allow enquiry submission even when no attribution parameters are present.
 * - Never clear attribution on demo submissions, validation failures, or failed API requests.
 * - Clear consumed attribution ONLY after a verified successful response from the authorized live API.
 */
export type PendingAttributionAllowlist = ReadonlyArray<never>;

export const APPROVED_ATTRIBUTION_KEYS: PendingAttributionAllowlist = [];
