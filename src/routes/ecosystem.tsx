import { createFileRoute } from "@tanstack/react-router";
import { useCopy } from "@/components/site/copy";
import { PageHero, Section, SiteShell } from "@/components/site/shell";

export const Route = createFileRoute("/ecosystem")({ component: Ecosystem });

function Ecosystem() {
  const { t } = useCopy();
  return (
    <SiteShell>
      <PageHero kicker={t("eco.kicker")} title={t("eco.title")} lede={t("eco.lede")} />
      <Section id="program-sites" title={t("eco.sitesTitle")}>
        <div className="grid gap-4 md:grid-cols-2">
          {["1", "2", "3", "4", "5", "6"].map((n) => (
            <article key={n} className="rounded-3xl border border-line bg-card p-6">
              <h3 className="font-display text-2xl text-ink">{t(`eco.p${n}t`)}</h3>
              <p className="mt-2 text-sm text-muted">{t(`eco.p${n}b`)}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section id="capabilities" title={t("eco.capTitle")}>
        <p className="mb-4 max-w-3xl text-muted">{t("eco.capIntro")}</p>
        <ul className="grid gap-3 md:grid-cols-2">
          {["1", "2", "3", "4", "5", "6"].map((n) => (
            <li key={n} className="rounded-2xl bg-foam px-4 py-3 text-sm">{t(`eco.c${n}`)}</li>
          ))}
        </ul>
      </Section>
      <Section id="neighbourhood" title={t("eco.mapTitle")}>
        <p className="mb-4 max-w-3xl text-muted">{t("eco.mapBody")}</p>
        <figure>
          <img src="/media/precinct.png" alt={t("eco.mapAlt")} className="h-auto w-full rounded-3xl border border-line" />
          <figcaption className="mt-2 text-sm text-muted">{t("eco.mapCap")}</figcaption>
        </figure>
      </Section>
      <Section id="advocacy" title={t("eco.advTitle")}>
        <p className="max-w-3xl">{t("eco.advBody")}</p>
      </Section>
    </SiteShell>
  );
}
