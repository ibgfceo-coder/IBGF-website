"use client";

import { useEffect } from "react";
import { captureAttributionFromLocation } from "@/lib/attribution";

/**
 * Lightweight Client Component that captures approved UTM query parameters on landing
 * and preserves them across clean-URL navigation while keeping layout/page server-rendered.
 */
export function AttributionCapture() {
  useEffect(() => {
    captureAttributionFromLocation();
  }, []);

  return null;
}
