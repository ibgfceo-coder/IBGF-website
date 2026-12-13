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
 * Validates a single enquiry field using the approved client-side rules.
 * Keeps demo acknowledgement (`consent`) distinct from any future privacy/terms consent.
 */
export function validateEnquiryField(
  field: ValidatedFieldId,
  values: EnquiryFormValues
): string {
  switch (field) {
    case "consent":
      return values.consent ? "" : "Please acknowledge the demo notice.";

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

export function trimEnquiryValues(values: EnquiryFormValues): EnquiryFormValues {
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
 * REQUIRED INFORMATION BEFORE LIVE BACKEND INTEGRATION
 *
 * This frontend currently operates strictly in demo mode (`UI DEMO · No information is sent or saved.`).
 * Before connecting any live enquiry service, the backend developer and client must confirm:
 *
 * 1. Endpoint & Contract:
 *    - Authorized API URL, HTTP method, authentication/CORS headers, exact request payload field names,
 *      and expected success / validation-error / server-error response shapes.
 * 2. Server-Side Validation Parity:
 *    - Equivalent trimming and validation rules for name (2–80, >=1 Unicode letter), email (syntax, <=254),
 *      organisation (optional, <=120), country/region (2–80, >=1 Unicode letter), interest (allowlisted
 *      against INTEREST_OPTIONS), message (10–2000), and explicit consent/privacy confirmation.
 *    - Candidate schema libraries (such as Zod) may be evaluated during implementation, not assumed now.
 * 3. Spam & Abuse Protection:
 *    - Agreed anti-bot strategy (e.g., Turnstile / reCAPTCHA / server-side honeypot verification —
 *      candidate mechanisms only until approved) and per-IP/per-session rate-limiting thresholds & 429 handling.
 * 4. Privacy & Delivery Policy:
 *    - Approved privacy notice text, operating entity disclosure, data retention schedule, and
 *      confirmed delivery/storage destination (replacing the current demo acknowledgement checkbox).
 * 5. Verified Success Gate:
 *    - Live UI may display a delivery confirmation only after receiving a verified 2xx success response
 *      from the authorized endpoint, and must preserve user input on network/validation failure.
 */
