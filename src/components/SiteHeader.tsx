import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, Home, Search, Bot, LifeBuoy, CalendarClock, Mail } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useApp, type Lang } from "@/lib/store";
import { t } from "@/lib/i18n";

export const CONTACT_EMAIL = "raisingstars1@gmail.com";

const LANGS: { id: Lang; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "hi", label: "हिं" },
  { id: "kn", label: "ಕನ್ನ" },
];

export function SiteHeader() {
  const { lang, setLang } = useApp();
  const [open, setOpen] = useState(false);
  const menu = [
    { to: "/", label: "Home", icon: Home },
    { to: "/search", label: "Search schemes", icon: Search },
    { to: "/assistant", label: "AI assistant", icon: Bot },
    { to: "/deadlines", label: t(lang, "navReminders"), icon: CalendarClock },
    { to: "/help", label: "Help center", icon: LifeBuoy },
  ] as const;
  return (
    <header className="sticky top-0 z-30">
      <div className="bg-ink px-4 py-1.5 text-center text-xs text-primary-foreground">
        Developed by <span className="font-semibold text-saffron">Raising Stars</span> ·{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2">{CONTACT_EMAIL}</a>
      </div>
      <div className="border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button type="button" aria-label="Open menu" className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-card">
                  <Menu className="size-5" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72">
                <SheetHeader><SheetTitle className="font-display text-ink">SchemeBridge AI</SheetTitle></SheetHeader>
                <nav className="mt-2 flex flex-col gap-1 px-2">
                  {menu.map(({ to, label, icon: I }) => (
                    <Link key={to} to={to} onClick={() => setOpen(false)} activeOptions={{ exact: true }}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-muted"
                      activeProps={{ className: "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm bg-primary text-primary-foreground" }}>
                      <I className="size-4" /> {label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto border-t border-border p-4 text-xs text-muted-foreground">
                  <p>Developed by <span className="font-semibold text-ink">Raising Stars</span></p>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="mt-1 inline-flex items-center gap-1 text-primary underline"><Mail className="size-3" />{CONTACT_EMAIL}</a>
                </div>
              </SheetContent>
            </Sheet>
            <Link to="/" className="flex min-w-0 items-center gap-2">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary font-display text-lg font-bold text-saffron">S</span>
              <span className="truncate font-display text-lg font-bold text-ink">SchemeBridge<span className="text-saffron"> AI</span></span>
            </Link>
          </div>
          <div role="group" aria-label="Language" className="flex shrink-0 rounded-full border border-border bg-card p-0.5">
            {LANGS.map((l) => (
              <button key={l.id} type="button" onClick={() => setLang(l.id)} aria-pressed={lang === l.id}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${lang === l.id ? "bg-saffron text-saffron-foreground" : "text-muted-foreground"}`}>
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
