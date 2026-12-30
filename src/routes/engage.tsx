import { createFileRoute } from "@tanstack/react-router";
import { useCopy } from "@/components/site/copy";
import { PageHero, Section, SiteShell } from "@/components/site/shell";

export const Route = createFileRoute("/engage")({ component: Engage });

function Engage() {
  const { t } = useCopy();

  return (
    <SiteShell>
      <PageHero kicker={t("en.kicker")} title={t("en.title")} lede={t("en.lede")} />
      <Section id="useful-conversations" title={t("en.useTitle")}>
        <div className="grid gap-4 md:grid-cols-2">
          {["1", "2", "3", "4"].map((n) => (
            <article key={n} className="rounded-3xl border border-line bg-card p-6">
              <h3 className="font-display text-2xl text-ink">{t(`en.u${n}t`)}</h3>
              <p className="mt-2 text-sm text-muted">{t(`en.u${n}b`)}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section id="contact" title={t("en.formTitle")}>
        <a
          href="mailto:hello@sunforestx.com.au"
          className="font-display text-2xl text-teal underline decoration-gold underline-offset-4"
        >
          {t("en.formIntro")}
        </a>
      </Section>
    </SiteShell>
  );
}