import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Profile } from "./schemes";

export type Lang = "en" | "hi" | "kn";

interface State {
  lang: Lang;
  profile: Profile | null;
  saved: string[]; // scheme ids with reminders
  docs: Record<string, string[]>; // schemeId -> docs marked ready
}
const initial: State = { lang: "en", profile: null, saved: [], docs: {} };
const KEY = "schemebridge.v1";

interface Ctx extends State {
  ready: boolean;
  setLang: (l: Lang) => void;
  setProfile: (p: Profile) => void;
  toggleSaved: (id: string) => void;
  toggleDoc: (schemeId: string, doc: string) => void;
}
const C = createContext<Ctx | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<State>(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setS({ ...initial, ...(JSON.parse(raw) as Partial<State>) });
    } catch { /* ignore */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(s));
  }, [s, ready]);

  const value: Ctx = {
    ...s,
    ready,
    setLang: (lang) => setS((p) => ({ ...p, lang })),
    setProfile: (profile) => setS((p) => ({ ...p, profile })),
    toggleSaved: (id) => setS((p) => ({ ...p, saved: p.saved.includes(id) ? p.saved.filter((x) => x !== id) : [...p.saved, id] })),
    toggleDoc: (schemeId, doc) =>
      setS((p) => {
        const cur = p.docs[schemeId] ?? [];
        return { ...p, docs: { ...p.docs, [schemeId]: cur.includes(doc) ? cur.filter((d) => d !== doc) : [...cur, doc] } };
      }),
  };
  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useApp(): Ctx {
  const v = useContext(C);
  if (!v) throw new Error("useApp outside provider");
  return v;
}

export function profileSummary(p: Profile | null): string {
  if (!p) return "";
  return `${p.age}-year-old ${p.gender}, ${p.state}, category ${p.category}, family income ₹${p.annualIncome}, studying ${p.level}, marks ${p.marksPercent}%${p.disability ? ", has disability" : ""}${p.minority ? ", minority community" : ""}`;
}
