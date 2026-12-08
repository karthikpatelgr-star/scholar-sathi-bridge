import { Link } from "@tanstack/react-router";
import { useApp, type Lang } from "@/lib/store";
import { t } from "@/lib/i18n";

const LANGS: { id: Lang; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "hi", label: "हिं" },
  { id: "kn", label: "ಕನ್ನ" },
];

export function SiteHeader() {
  const { lang, setLang } = useApp();
  const link = "rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground";
  const active = { className: "rounded-full px-3 py-1.5 text-sm bg-primary text-primary-foreground" };
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-primary font-display text-lg font-bold text-saffron">S</span>
          <span className="font-display text-lg font-bold text-ink">SchemeBridge<span className="text-saffron"> AI</span></span>
        </Link>
        <nav className="order-3 flex w-full gap-1 overflow-x-auto sm:order-none sm:w-auto">
          <Link to="/" className={link} activeProps={active} activeOptions={{ exact: true }}>{t(lang, "navMatch")}</Link>
          <Link to="/assistant" className={link} activeProps={active}>{t(lang, "navAssistant")}</Link>
          <Link to="/deadlines" className={link} activeProps={active}>{t(lang, "navReminders")}</Link>
        </nav>
        <div role="group" aria-label="Language" className="flex rounded-full border border-border bg-card p-0.5">
          {LANGS.map((l) => (
            <button key={l.id} type="button" onClick={() => setLang(l.id)} aria-pressed={lang === l.id}
              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${lang === l.id ? "bg-saffron text-saffron-foreground" : "text-muted-foreground"}`}>
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
