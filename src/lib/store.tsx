"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { EnquiryData } from "./wa";

/**
 * Client-side preferences store.
 * - Shortlist & compare selections persist in localStorage (non-sensitive slugs only).
 * - Enquiry details live ONLY in in-memory session state — never persisted.
 */

const LS_SHORTLIST = "cr_shortlist_v1";
const LS_COMPARE = "cr_compare_v1";
export const COMPARE_LIMIT = 4;

interface Store {
  shortlist: string[];
  toggleShortlist: (slug: string) => void;
  inShortlist: (slug: string) => boolean;
  compare: string[];
  toggleCompare: (slug: string) => void;
  inCompare: (slug: string) => boolean;
  clearCompare: () => void;
  enquiry: Partial<EnquiryData>;
  setEnquiry: (d: Partial<EnquiryData>) => void;
  clearEnquiry: () => void;
  ready: boolean;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [shortlist, setShortlist] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [enquiry, setEnquiryState] = useState<Partial<EnquiryData>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // One-time hydration from localStorage (not available during SSR).
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShortlist(JSON.parse(localStorage.getItem(LS_SHORTLIST) ?? "[]"));
       
      setCompare(JSON.parse(localStorage.getItem(LS_COMPARE) ?? "[]"));
    } catch {
      /* corrupted storage — start fresh */
    }
     
    setReady(true);
  }, []);

  const persist = (key: string, value: string[]) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable (private mode) — in-memory only */
    }
  };

  const toggleShortlist = useCallback((slug: string) => {
    setShortlist((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      persist(LS_SHORTLIST, next);
      return next;
    });
  }, []);

  const toggleCompare = useCallback((slug: string) => {
    setCompare((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : prev.length >= COMPARE_LIMIT
          ? prev
          : [...prev, slug];
      persist(LS_COMPARE, next);
      return next;
    });
  }, []);

  const clearCompare = useCallback(() => {
    setCompare([]);
    persist(LS_COMPARE, []);
  }, []);

  const setEnquiry = useCallback((d: Partial<EnquiryData>) => {
    setEnquiryState((prev) => ({ ...prev, ...d }));
  }, []);

  const clearEnquiry = useCallback(() => setEnquiryState({}), []);

  const value = useMemo<Store>(
    () => ({
      shortlist,
      toggleShortlist,
      inShortlist: (slug) => shortlist.includes(slug),
      compare,
      toggleCompare,
      inCompare: (slug) => compare.includes(slug),
      clearCompare,
      enquiry,
      setEnquiry,
      clearEnquiry,
      ready,
    }),
    [shortlist, compare, enquiry, ready, toggleShortlist, toggleCompare, clearCompare, setEnquiry, clearEnquiry]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
