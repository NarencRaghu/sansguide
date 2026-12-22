"use client";

import { useEffect } from "react";

/**
 * On a full page load (including refresh), start at the top instead of
 * letting the browser restore the previous scroll position.
 */
export function ScrollToTopOnLoad() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  return null;
}
