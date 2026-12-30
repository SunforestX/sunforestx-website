import { createFileRoute, Link } from "@tanstack/react-router";
import { useCopy } from "@/components/site/copy";
import { EditableSection } from "@/components/site/editor";
import { SiteShell } from "@/components/site/shell";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const { t } = useCopy();
  const building = [
    ["home.b1t", "home.b1b"],
    ["home.b2t", "home.b2b"],
    ["home.b3t", "home.b3b"],
    ["home.b4t", "home.b4b"],
  ];
  return (
    <SiteShell>
      <EditableSection id="opening" label="Opening">
        <section className="border-b border-line bg-foam">
          <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
            <img
              src="/media/logo.jpg"
              alt="SunforestX Therapeutics. Science with Heart."
              className="mb-10 h-auto w-full rounded-3xl"
            />
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">{t("home.kicker")}</p>
            <h1 className="font-display mt-4 max-w-4xl text-5xl leading-[1.02] text-teal-deep md:text-7xl">{t("home.title")}</h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted">{t("home.lede")}</p>
            <Link to="/approach" className="mt-8 inline-flex h-11 items-center rounded-full bg-teal px-5 font-medium text-card">
              {t("home.cta")}
            </Link>
            <figure className="mt-10">
              <img src="/media/lab.png" alt={t("home.labAlt")} className="h-auto w-full rounded-3xl" />
              <figcaption className="mt-2 text-xs text-muted">{t("home.labCap")}</figcaption>
            </figure>
          </div>
        </section>
      </EditableSection>

      <EditableSection id="figures" label="Key figures">
        <section className="bg-teal-deep text-card">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-12 md:px-6">
            <div className="md:col-span-5">
              <p className="font-display text-6xl leading-none text-card md:text-7xl">{t("home.stat")}</p>
              <p className="mt-3 max-w-xs text-sm text-foam">{t("home.statNote")}</p>
            </div>
            <dl className="grid content-end gap-6 sm:grid-cols-3 md:col-span-7">
              {[
                ["home.fig1n", "home.fig1l"],
                ["home.fig2n", "home.fig2l"],
                ["home.fig3n", "home.fig3l"],
              ].map(([n, l]) => (
                <div key={n}>
                  <dt className="font-display text-3xl text-card">{t(n)}</dt>
                  <dd className="mt-1 text-sm text-foam">{t(l)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </EditableSection>

      <EditableSection id="company" label="The company">
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">{t("home.companyKicker")}</p>
          <p className="font-display mt-3 max-w-3xl text-3xl leading-snug text-teal-deep md:text-4xl">{t("home.companyLead")}</p>
          <div className="mt-8 grid gap-8 md:grid-cols-12">
            <p className="text-muted md:col-span-7">{t("home.companyA")}</p>
            <p className="text-sm text-muted md:col-span-5">{t("home.companyB")}</p>
          </div>
        </section>
      </EditableSection>

      <EditableSection id="building" label="What we are building toward">
        <section className="mx-auto max-w-6xl px-4 pb-8 md:px-6">
          <h2 className="font-display text-2xl text-teal-deep">{t("home.buildTitle")}</h2>
          <ol className="mt-6 border-l border-gold/50">
            {building.map(([title, body], i) => (
              <li key={title} className="grid gap-1 py-7 pl-6 md:grid-cols-12 md:items-baseline md:gap-x-8">
                <p className="font-display text-3xl leading-none text-gold md:col-span-1">0{i + 1}</p>
                <h3 className="font-display text-2xl leading-tight text-ink md:col-span-4">{t(title)}</h3>
                <p className="text-sm leading-relaxed text-muted md:col-span-7">{t(body)}</p>
              </li>
            ))}
          </ol>
        </section>
      </EditableSection>

      <EditableSection id="why" label="Why a company">
        <section className="mt-8 bg-warm">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-12 md:px-6">
            <div className="md:col-span-5">
              <h2 className="font-display text-3xl leading-snug text-teal-deep">{t("home.whyTitle")}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">{t("home.whyBody")}</p>
              <div className="mt-6 flex flex-col items-start gap-3">
                <Link to="/program" className="font-medium text-teal">{t("home.why1")}</Link>
                <Link to="/condition" className="text-sm text-muted">{t("home.why2")}</Link>
                <Link to="/landscape" className="text-sm text-muted">{t("home.why3")}</Link>
              </div>
            </div>
            <figure className="md:col-span-7">
              <img src="/media/family.png" alt={t("home.familyAlt")} className="h-auto w-full rounded-3xl" />
              <figcaption className="mt-2 text-xs text-muted">{t("home.familyCap")}</figcaption>
            </figure>
          </div>
        </section>
      </EditableSection>
    </SiteShell>
  );
}
