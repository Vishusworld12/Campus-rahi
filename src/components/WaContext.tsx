"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { WhatsAppWidget } from "./WhatsAppWidget";

/** Lets any page set the context string (college/course name) that the
 *  global WhatsApp widget appends to its prefilled messages. */
const Ctx = createContext<{ set: (v: string | undefined) => void }>({ set: () => {} });

export function WaProvider({ children }: { children: ReactNode }) {
  const [context, setContext] = useState<string | undefined>(undefined);
  return (
    <Ctx.Provider value={{ set: setContext }}>
      {children}
      <WhatsAppWidget context={context} />
    </Ctx.Provider>
  );
}

/** Mount on a page to give the widget page context (cleans up on unmount). */
export function WaContext({ value }: { value: string }) {
  const { set } = useContext(Ctx);
  useEffect(() => {
    set(value);
    return () => set(undefined);
  }, [value, set]);
  return null;
}
