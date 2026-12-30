import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useCopy } from "@/components/site/copy";
import { EditableSection, EditorProvider, slugId } from "@/components/site/editor";

const NAV = [
  { to: "/", id: "nav.company" },
  { to: "/condition", id: "nav.mps" },
  { to: "/approach", id: "nav.approach" },
  { to: "/program", id: "nav.program" },
  { to: "/landscape", id: "nav.landscape" },
  { to: "/ecosystem", id: "nav.ecosystem" },
  { to: "/engage", id: "nav.engage" },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <EditorProvider>
      <ShellFrame>{children}</ShellFrame>
    </EditorProvider>
  );
}

function ShellFrame({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const { t } = useCopy();

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <Link to="/" className="flex shrink-0 items-center gap-2.5 text-teal-deep">
            <img src="/media/logo.jpg" alt="" className="h-11 w-auto rounded-md" />
            <span className="font-display text-xl tracking-tight">
              SUNFOREST<span className="text-gold">X</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-full px-3 py-2 text-sm font-medium ${
                    active ? "bg-teal text-card" : "text-ink hover:bg-foam"
                  }`}
                >
                  {t(item.id)}
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open ? (
          <nav className="border-t border-line px-4 py-3 lg:hidden" aria-label="Mobile">
            <ul className="flex flex-col gap-1">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-3 text-base font-medium hover:bg-foam"
                  >
                    {t(item.id)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>
      <main id="content">{children}</main>
      <footer className="border-t border-line bg-teal-deep text-card">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3 md:px-6">
          <div>
            <img
              src="/media/logo.jpg"
              alt="SunforestX Therapeutics. Science with Heart."
              className="h-24 w-auto rounded-lg"
            />
            <p className="mt-2 text-sm text-foam">{t("foot.tag")}</p>
          </div>
          <div className="text-sm text-foam">
            <p className="font-semibold text-card">{t("foot.col")}</p>
            <ul className="mt-2 space-y-1">
              {NAV.slice(1).map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-card">
                    {t(item.id)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-sm leading-relaxed text-foam">{t("foot.disclaimer")}</p>
        </div>
        <div className="border-t border-teal px-4 py-4 text-center text-xs text-foam">
          © {new Date().getFullYear()} SunforestX Therapeutics | ABN 66 682 702 914
        </div>
      </footer>
    </div>
  );
}

export function PageHero({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede: string;
}) {
  return (
    <EditableSection id="hero" label={title}>
      <header className="border-b border-line bg-foam">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">{kicker}</p>
          <h1 className="font-display mt-4 max-w-4xl text-[2.6rem] leading-[1.05] text-teal-deep md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">{lede}</p>
        </div>
      </header>
    </EditableSection>
  );
}

export function Section({
  title,
  children,
  id,
  label,
  text = true,
}: {
  title?: string;
  children: ReactNode;
  id?: string;
  label?: string;
  text?: boolean;
}) {
  const name = label ?? title ?? "Section";
  return (
    <EditableSection id={id ?? slugId(name)} label={name} text={text}>
      <section id={id} className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        {title ? (
          <h2 className="font-display mb-8 max-w-2xl text-2xl leading-snug text-teal-deep md:text-3xl">{title}</h2>
        ) : null}
        {children}
      </section>
    </EditableSection>
  );
}
