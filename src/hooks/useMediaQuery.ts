"use client";

import { useCallback, useSyncExternalStore } from "react";

/** SSR-safe media query hook. Returns false on the server. */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const usePrefersReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");

/** Coarse pointer ≈ touch device: used to disable cursor/hover effects. */
export const useIsTouchDevice = () => useMediaQuery("(pointer: coarse)");
