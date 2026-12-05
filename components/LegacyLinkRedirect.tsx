"use client";

import { useEffect } from "react";

// Links shared before the move point at the site root (apnajoda.com/?post=...).
// The app now lives under /app, so those links are handed on with their query.
const APP_LINK_KEYS = ["invite", "post", "story", "chat", "ludo", "share"];

export function LegacyLinkRedirect() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (APP_LINK_KEYS.some((key) => params.has(key))) {
      window.location.replace(`/app/${window.location.search}${window.location.hash}`);
    }
  }, []);
  return null;
}
