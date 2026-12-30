import { createFileRoute } from "@tanstack/react-router";
import { useCopy } from "@/components/site/copy";
import { PageHero, Section, SiteShell } from "@/components/site/shell";

export const Route = createFileRoute("/approach")({ component: Approach });

function Approach() {
  const { t } = useCopy();
  const steps = ["1", "2", "3", "4"];
  return (
    <SiteShell>
      <PageHero kicker={t("ap.kicker")} title={t("ap.title")} lede={t("ap.lede")} />
      <Section id="arms" label="The two arms">
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-3xl bg-teal-deep p-7 text-card">
            <p className="text-sm font-semibold uppercase tracking-widest text-gold-soft">{t("ap.a1k")}</p>
            <h2 className="font-display mt-2 text-3xl">{t("ap.a1t")}</h2>
            <p className="mt-4 text-foam">{t("ap.a1a")}</p>
            <p className="mt-3 text-foam">{t("ap.a1b")}</p>
          </article>
          <article className="rounded-3xl border border-line bg-card p-7">
            <p className="text-sm font-semibold uppercase tracking-widest text-gold">{t("ap.a2k")}</p>
            <h2 className="font-display mt-2 text-3xl text-teal-deep">{t("ap.a2t")}</h2>
            <p className="mt-4 text-muted">{t("ap.a2a")}</p>
            <p className="mt-3 text-muted">{t("ap.a2b")}</p>
          </article>
        </div>
        <p className="mt-4 rounded-2xl bg-foam px-5 py-4 text-sm leading-relaxed text-muted">{t("ap.bridge")}</p>
      </Section>
      <Section id="how-molecules" title={t("ap.stepsTitle")}>
        <ol className="grid max-w-3xl gap-6">
          {steps.map((n, i) => (
            <li key={n} className="flex gap-4">
              <span className="font-display text-2xl text-gold">{i + 1}</span>
              <div>
                <h3 className="font-medium text-ink">{t(`ap.s${n}t`)}</h3>
                <p className="text-sm text-muted">{t(`ap.s${n}b`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="second-idea" title={t("ap.secondTitle")}>
        <p className="max-w-3xl text-muted">{t("ap.secondBody")}</p>
      </Section>
    </SiteShell>
  );
}
