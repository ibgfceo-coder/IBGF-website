import { INTEREST_OPTIONS, type InterestOption } from "@/data/content";

export interface EnquiryFormValues {
  name: string;
  email: string;
  organisation: string;
  country: string;
  interest: InterestOption | "";
  message: string;
  consent: boolean;
  website: string; // Honeypot field
}

export type ValidatedFieldId =
  | "name"
  | "email"
  | "organisation"
  | "country"
  | "interest"
  | "message"
  | "consent";

export const VALIDATED_FIELD_ORDER: ReadonlyArray<ValidatedFieldId> = [
  "name",
  "email",
  "organisation",
  "country",
  "interest",
  "message",
  "consent",
];

export type EnquiryErrors = Partial<Record<ValidatedFieldId, string>>;

export const INITIAL_ENQUIRY_VALUES: EnquiryFormValues = {
  name: "",
  email: "",
  organisation: "",
  country: "",
  interest: "",
  message: "",
  consent: false,
  website: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UNICODE_LETTER_PATTERN = /[\p{L}]/u;

export function isValidInterestOption(value: string): value is InterestOption {
  return (INTEREST_OPTIONS as ReadonlyArray<string>).includes(value);
}

/**
 * Validates a single enquiry field using the shared client and server rules.
 * Final privacy/legal consent wording remains flagged for client approval before public launch.
 */
export function validateEnquiryField(
  field: ValidatedFieldId,
  values: EnquiryFormValues,
): string {
  switch (field) {
    case "consent":
      return values.consent
        ? ""
        : "Please confirm consent before submitting your enquiry.";

    case "name": {
      const v = values.name.trim();
      if (!v) return "Enter your full name.";
      if (v.length < 2 || v.length > 80 || !UNICODE_LETTER_PATTERN.test(v)) {
        return "Enter a name with 2–80 characters.";
      }
      return "";
    }

    case "email": {
      const v = values.email.trim();
      if (!v) return "Enter your email address.";
      if (!EMAIL_PATTERN.test(v) || v.length > 254) {
        return "Enter a valid email address.";
      }
      return "";
    }

    case "organisation": {
      const v = values.organisation.trim();
      if (v.length > 120) {
        return "Use at most 120 characters for your organisation.";
      }
      return "";
    }

    case "country": {
      const v = values.country.trim();
      if (!v) return "Enter your country or region.";
      if (v.length < 2 || v.length > 80 || !UNICODE_LETTER_PATTERN.test(v)) {
        return "Enter a country or region with 2–80 characters.";
      }
      return "";
    }

    case "interest": {
      const v = values.interest.trim();
      if (!v || !isValidInterestOption(v)) {
        return "Select an area of interest.";
      }
      return "";
    }

    case "message": {
      const v = values.message.trim();
      if (!v) return "Tell us a little about your idea.";
      if (v.length < 10 || v.length > 2000) {
        return "Use 10–2,000 characters for your idea.";
      }
      return "";
    }
  }
}

export function validateAllEnquiryFields(values: EnquiryFormValues): {
  errors: EnquiryErrors;
  firstInvalidField: ValidatedFieldId | null;
} {
  const errors: EnquiryErrors = {};
  let firstInvalidField: ValidatedFieldId | null = null;

  for (const field of VALIDATED_FIELD_ORDER) {
    const message = validateEnquiryField(field, values);
    if (message) {
      errors[field] = message;
      if (!firstInvalidField) {
        firstInvalidField = field;
      }
    }
  }

  return { errors, firstInvalidField };
}

export function trimEnquiryValues(
  values: EnquiryFormValues,
): EnquiryFormValues {
  return {
    ...values,
    name: values.name.trim(),
    email: values.email.trim(),
    organisation: values.organisation.trim(),
    country: values.country.trim(),
    message: values.message.trim(),
  };
}

/**
 * LIVE ENQUIRY INTEGRATION NOTES
 *
 * Connected to same-origin `POST /api/signup`, which shares these exact field
 * validation rules via `server/validators/lead.validator.ts`.
 *
 * Pending client confirmations before public launch:
 * - Final legal/privacy notice wording and consent copy for IBGF.
 * - Anti-bot/rate-limit thresholds if additional abuse protection is requested.
 */
