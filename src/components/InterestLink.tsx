"use client";

import type { ReactNode } from "react";
import type { InterestOption } from "@/data/content";
import { useEnquiryInterest } from "@/components/EnquiryInterestContext";

interface InterestLinkProps {
  href: string;
  className?: string;
  interest: InterestOption;
  children: ReactNode;
}

export function InterestLink({
  href,
  className,
  interest,
  children,
}: InterestLinkProps) {
  const { selectInterest } = useEnquiryInterest();

  return (
    <a
      href={href}
      className={className}
      onClick={() => selectInterest(interest)}
    >
      {children}
    </a>
  );
}
