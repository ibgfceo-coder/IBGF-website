"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { INTEREST_OPTIONS, type InterestOption } from "@/data/content";
import { useEnquiryInterest } from "@/components/EnquiryInterestContext";
import {
  clearStoredAttribution,
  getSubmissionAttribution,
} from "@/lib/attribution";
import { submitEnquiry } from "@/lib/enquiry-api";
import {
  INITIAL_ENQUIRY_VALUES,
  VALIDATED_FIELD_ORDER,
  validateAllEnquiryFields,
  validateEnquiryField,
  type EnquiryErrors,
  type EnquiryFormValues,
  type ValidatedFieldId,
} from "@/lib/enquiry-validation";

// Final privacy/legal consent wording remains flagged for client approval before public launch.
const FORM_NOTICE_MESSAGE = "Submit an enquiry to IBGF.";
const CONSENT_LABEL =
  "I agree that the information I provide may be used to respond to my enquiry.";
const SUBMIT_BUTTON_IDLE = "Submit enquiry";
const SUBMIT_BUTTON_PENDING = "Submitting…";
const STATUS_LOADING_MESSAGE = "Submitting…";
const STATUS_SAVED_MESSAGE = "Your enquiry has been saved.";
const STATUS_VALIDATION_MESSAGE =
  "Please check the highlighted fields and try again.";
const STATUS_FAILURE_MESSAGE =
  "We couldn’t confirm your enquiry was saved. Please try again.";
const STATUS_TIMEOUT_MESSAGE =
  "We couldn’t confirm whether your enquiry was saved. Please wait before trying again.";

type StatusTone = "idle" | "pending" | "success" | "error";

export function EnquiryForm() {
  const [values, setValues] = useState<EnquiryFormValues>(
    INITIAL_ENQUIRY_VALUES,
  );
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [validatedFields, setValidatedFields] = useState<
    Partial<Record<ValidatedFieldId, boolean>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusTone, setStatusTone] = useState<StatusTone>("idle");

  const { registerInterestHandler, registerNameInput } = useEnquiryInterest();

  const submittingRef = useRef(false);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const organisationRef = useRef<HTMLInputElement | null>(null);
  const countryRef = useRef<HTMLInputElement | null>(null);
  const interestRef = useRef<HTMLSelectElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const consentRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    registerNameInput(nameRef.current);
    registerInterestHandler((interest: InterestOption) => {
      setValues((prev) => ({ ...prev, interest }));
      if (!submittingRef.current) {
        setStatusMessage("");
        setStatusTone("idle");
      }
      setErrors((prev) => {
        if (!prev.interest) return prev;
        const next = { ...prev };
        delete next.interest;
        return next;
      });
    });

    return () => {
      registerNameInput(null);
      registerInterestHandler(null);
    };
  }, [registerInterestHandler, registerNameInput]);

  const focusField = (field: ValidatedFieldId) => {
    const targetMap: Record<ValidatedFieldId, HTMLElement | null> = {
      name: nameRef.current,
      email: emailRef.current,
      organisation: organisationRef.current,
      country: countryRef.current,
      interest: interestRef.current,
      message: messageRef.current,
      consent: consentRef.current,
    };
    targetMap[field]?.focus();
  };

  const updateField = <K extends keyof EnquiryFormValues>(
    field: K,
    value: EnquiryFormValues[K],
  ) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (!submittingRef.current) {
      setStatusMessage("");
      setStatusTone("idle");
    }

    if (field !== "website") {
      const validatedField = field as ValidatedFieldId;
      if (validatedFields[validatedField]) {
        const nextError = validateEnquiryField(validatedField, nextValues);
        setErrors((prev) => {
          const next = { ...prev };
          if (nextError) {
            next[validatedField] = nextError;
          } else {
            delete next[validatedField];
          }
          return next;
        });
      }
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submittingRef.current) {
      return;
    }

    if (values.website) {
      return;
    }

    const { errors: nextErrors, firstInvalidField } =
      validateAllEnquiryFields(values);

    const allValidated: Partial<Record<ValidatedFieldId, boolean>> = {};
    for (const field of VALIDATED_FIELD_ORDER) {
      allValidated[field] = true;
    }
    setValidatedFields(allValidated);
    setErrors(nextErrors);

    if (firstInvalidField) {
      setStatusMessage("");
      setStatusTone("idle");
      focusField(firstInvalidField);
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setStatusTone("pending");
    setStatusMessage(STATUS_LOADING_MESSAGE);

    try {
      const attribution = getSubmissionAttribution();
      const result = await submitEnquiry(values, attribution);

      if (result.kind === "saved") {
        clearStoredAttribution();
        setValues(INITIAL_ENQUIRY_VALUES);
        setErrors({});
        setValidatedFields({});
        setStatusTone("success");
        setStatusMessage(STATUS_SAVED_MESSAGE);
        return;
      }

      if (result.kind === "validation_error") {
        setErrors(result.fieldErrors);
        setStatusTone("error");
        setStatusMessage(STATUS_VALIDATION_MESSAGE);
        if (result.firstInvalidField) {
          focusField(result.firstInvalidField);
        }
        return;
      }

      setStatusTone("error");
      setStatusMessage(
        result.kind === "timeout"
          ? STATUS_TIMEOUT_MESSAGE
          : STATUS_FAILURE_MESSAGE,
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const getAriaInvalid = (
    field: ValidatedFieldId,
  ): "true" | "false" | undefined => {
    if (!validatedFields[field]) return undefined;
    return errors[field] ? "true" : "false";
  };

  return (
    <form
      id="enquiry"
      noValidate
      aria-busy={isSubmitting}
      onSubmit={handleSubmit}
    >
      <p className="form-note">{FORM_NOTICE_MESSAGE}</p>

      <div className="form-row">
        <div className="field">
          <label htmlFor="name">Full name *</label>
          <input
            ref={nameRef}
            id="name"
            name="name"
            autoComplete="name"
            maxLength={80}
            required
            value={values.name}
            aria-invalid={getAriaInvalid("name")}
            aria-describedby="name-error"
            onChange={(e) => updateField("name", e.target.value)}
          />
          <span className="error" id="name-error">
            {errors.name ?? ""}
          </span>
        </div>

        <div className="field">
          <label htmlFor="email">Email address *</label>
          <input
            ref={emailRef}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            value={values.email}
            aria-invalid={getAriaInvalid("email")}
            aria-describedby="email-error"
            onChange={(e) => updateField("email", e.target.value)}
          />
          <span className="error" id="email-error">
            {errors.email ?? ""}
          </span>
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="organisation">Organisation</label>
          <input
            ref={organisationRef}
            id="organisation"
            name="organisation"
            autoComplete="organization"
            maxLength={120}
            value={values.organisation}
            aria-invalid={getAriaInvalid("organisation")}
            aria-describedby={
              errors.organisation ? "organisation-error" : undefined
            }
            onChange={(e) => updateField("organisation", e.target.value)}
          />
          {errors.organisation ? (
            <span className="error" id="organisation-error">
              {errors.organisation}
            </span>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="country">Country / region *</label>
          <input
            ref={countryRef}
            id="country"
            name="country"
            autoComplete="country-name"
            maxLength={80}
            required
            value={values.country}
            aria-invalid={getAriaInvalid("country")}
            aria-describedby="country-error"
            onChange={(e) => updateField("country", e.target.value)}
          />
          <span className="error" id="country-error">
            {errors.country ?? ""}
          </span>
        </div>
      </div>

      <div className="field">
        <label htmlFor="interest">I&apos;m interested in *</label>
        <select
          ref={interestRef}
          id="interest"
          name="interest"
          required
          value={values.interest}
          aria-invalid={getAriaInvalid("interest")}
          aria-describedby="interest-error"
          onChange={(e) =>
            updateField(
              "interest",
              e.target.value as EnquiryFormValues["interest"],
            )
          }
        >
          <option value="">Select an area of interest</option>
          {INTEREST_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <span className="error" id="interest-error">
          {errors.interest ?? ""}
        </span>
      </div>

      <div className="field">
        <label htmlFor="message">Tell us about your idea *</label>
        <textarea
          ref={messageRef}
          id="message"
          name="message"
          rows={3}
          maxLength={2000}
          required
          value={values.message}
          aria-invalid={getAriaInvalid("message")}
          aria-describedby="message-error"
          onChange={(e) => updateField("message", e.target.value)}
        />
        <span className="error" id="message-error">
          {errors.message ?? ""}
        </span>
      </div>

      <div className="honey" aria-hidden="true">
        <label htmlFor="website">Leave blank</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <label className="check">
        <input
          ref={consentRef}
          type="checkbox"
          id="consent"
          checked={values.consent}
          aria-invalid={getAriaInvalid("consent")}
          aria-describedby="consent-error"
          onChange={(e) => updateField("consent", e.target.checked)}
        />{" "}
        {CONSENT_LABEL} *
      </label>
      <span className="error" id="consent-error">
        {errors.consent ?? ""}
      </span>

      <button
        type="submit"
        className="button red"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
      >
        {isSubmitting ? SUBMIT_BUTTON_PENDING : SUBMIT_BUTTON_IDLE}
      </button>

      <p
        id="form-status"
        role="status"
        className={statusTone === "error" ? "error-status" : undefined}
      >
        {statusMessage}
      </p>
    </form>
  );
}
