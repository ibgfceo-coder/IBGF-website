"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import type { InterestOption } from "@/data/content";

type InterestHandler = (interest: InterestOption) => void;

interface SelectInterestOptions {
  focusName?: boolean;
  navigateToConnect?: boolean;
}

interface EnquiryInterestContextValue {
  selectInterest: (
    interest: InterestOption,
    options?: SelectInterestOptions,
  ) => void;
  registerInterestHandler: (handler: InterestHandler | null) => void;
  registerNameInput: (input: HTMLInputElement | null) => void;
}

const EnquiryInterestContext =
  createContext<EnquiryInterestContextValue | null>(null);

export function EnquiryInterestProvider({ children }: { children: ReactNode }) {
  const interestHandlerRef = useRef<InterestHandler | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const registerInterestHandler = useCallback(
    (handler: InterestHandler | null) => {
      interestHandlerRef.current = handler;
    },
    [],
  );

  const registerNameInput = useCallback((input: HTMLInputElement | null) => {
    nameInputRef.current = input;
  }, []);

  const selectInterest = useCallback(
    (interest: InterestOption, options?: SelectInterestOptions) => {
      interestHandlerRef.current?.(interest);

      if (options?.navigateToConnect) {
        const connectSection = document.getElementById("connect");
        if (window.location.hash !== "#connect") {
          window.location.hash = "connect";
        } else {
          connectSection?.scrollIntoView();
        }
      }

      if (options?.focusName) {
        nameInputRef.current?.focus({ preventScroll: true });
      }
    },
    [],
  );

  const value = useMemo<EnquiryInterestContextValue>(
    () => ({
      selectInterest,
      registerInterestHandler,
      registerNameInput,
    }),
    [selectInterest, registerInterestHandler, registerNameInput],
  );

  return (
    <EnquiryInterestContext.Provider value={value}>
      {children}
    </EnquiryInterestContext.Provider>
  );
}

export function useEnquiryInterest(): EnquiryInterestContextValue {
  const context = useContext(EnquiryInterestContext);
  if (!context) {
    throw new Error(
      "useEnquiryInterest must be used within an EnquiryInterestProvider.",
    );
  }
  return context;
}
