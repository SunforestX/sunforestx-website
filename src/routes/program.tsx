import { createFileRoute } from "@tanstack/react-router";
import { useCopy } from "@/components/site/copy";
import { PageHero, Section, SiteShell } from "@/components/site/shell";

export const Route = createFileRoute("/program")({ component: Program });

function Program() {
  const { t } = useCopy();
  return (
    <SiteShell>
      <PageHero kicker={t("pr.kicker")} title={t("pr.title")} lede={t("pr.lede")} />
      <Section id="five-years" title={t("pr.fiveTitle")}>
        <div className="grid gap-4 md:grid-cols-2">
          {["1", "2", "3", "4"].map((n) => (
            <article key={n} className="rounded-3xl border border-line bg-card p-6">
              <h3 className="font-display text-2xl text-ink">{t(`pr.g${n}t`)}</h3>
              <p className="mt-2 text-muted">{t(`pr.g${n}b`)}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section id="longer-arc" title={t("pr.arcTitle")}>
        <ol className="grid gap-4 md:grid-cols-3">
          {["1", "2", "3"].map((n) => (
            <li key={n} className="rounded-3xl bg-foam p-6">
              <h3 className="font-display text-2xl text-teal">{t(`pr.y${n}t`)}</h3>
              <p className="mt-2 text-sm text-ink">{t(`pr.y${n}b`)}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-sm text-muted">{t("pr.arcNote")}</p>
      </Section>
      <Section id="decisions" title={t("pr.decideTitle")}>
        <div className="grid gap-6 md:grid-cols-2">
          <p>{t("pr.decideA")}</p>
          <p>{t("pr.decideB")}</p>
        </div>
      </Section>
    </SiteShell>
  );
}
