"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { CursorVariant } from "@/types";

interface CursorContextValue {
  variant: CursorVariant;
  setVariant: (v: CursorVariant) => void;
  resetVariant: () => void;
}

const CursorContext = createContext<CursorContextValue | null>(null);

export function CursorProvider({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useState<CursorVariant>("default");
  const resetVariant = useCallback(() => setVariant("default"), []);

  return (
    <CursorContext.Provider value={{ variant, setVariant, resetVariant }}>
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  const ctx = useContext(CursorContext);
  if (!ctx) throw new Error("useCursor must be used inside <CursorProvider>");
  return ctx;
}

/**
 * Spread onto any element to switch the cursor while hovering it:
 *   <div {...cursorProps(setVariant, resetVariant, "view")} />
 * Or use the useCursorHover convenience hook below.
 */
export function useCursorHover(variant: CursorVariant) {
  const { setVariant, resetVariant } = useCursor();
  return {
    onMouseEnter: () => setVariant(variant),
    onMouseLeave: resetVariant,
  };
}
