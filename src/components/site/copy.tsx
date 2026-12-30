import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { COPY, FIELDS } from "@/lib/copy";

const KEY = "sfx-words-v2";

type CopyValue = {
  t: (id: string) => string;
  setField: (id: string, value: string) => void;
  reset: () => void;
  overrides: Record<string, string>;
};

const CopyContext = createContext<CopyValue | null>(null);

function load(): Record<string, string> {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, string>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function CopyProvider({ children }: { children: ReactNode }) {
  const [overrides, setOverrides] = useState<Record<string, string>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setOverrides(load());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify(overrides));
    const description = overrides["meta.description"] ?? COPY["meta.description"];
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [overrides, ready]);

  const t = useCallback(
    (id: string) => overrides[id] ?? COPY[id] ?? id,
    [overrides],
  );

  const setField = useCallback((id: string, value: string) => {
    setOverrides((prev) => ({ ...prev, [id]: value }));
  }, []);

  const reset = useCallback(() => setOverrides({}), []);

  const value = useMemo(
    () => ({ t, setField, reset, overrides }),
    [t, setField, reset, overrides],
  );

  return <CopyContext.Provider value={value}>{children}</CopyContext.Provider>;
}

export function useCopy() {
  const value = useContext(CopyContext);
  if (!value) throw new Error("Copy is missing");
  return value;
}

export { FIELDS };
