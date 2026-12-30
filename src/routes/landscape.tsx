import { createFileRoute } from "@tanstack/react-router";
import { useCopy } from "@/components/site/copy";
import { Figure, FlowChart, FlowDown, FlowNode } from "@/components/site/flow";
import { PageHero, Section, SiteShell } from "@/components/site/shell";

export const Route = createFileRoute("/landscape")({ component: Landscape });

function Landscape() {
  const { t } = useCopy();
  const products = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
  const compare = ["1", "2", "3", "4", "5", "6", "7"];
  return (
    <SiteShell>
      <PageHero kicker={t("ls.kicker")} title={t("ls.title")} lede={t("ls.lede")} />
      <Section id="diagnosis" title={t("ls.diagTitle")}>
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <FlowChart label={t("ls.flowLabel")}>
            <FlowNode title={t("ls.d1t")} note={t("ls.d1n")} />
            <FlowDown />
            <div className="grid gap-3">
              <FlowNode title={t("ls.d2t")} note={t("ls.d2n")} />
              <FlowNode title={t("ls.d3t")} note={t("ls.d3n")} />
              <FlowNode title={t("ls.d4t")} note={t("ls.d4n")} />
            </div>
            <FlowDown />
            <FlowNode title={t("ls.d5t")} note={t("ls.d5n")} />
          </FlowChart>
          <Figure src="/media/modalities.jpg" alt={t("ls.modAlt")} caption={t("ls.modCap")} />
        </div>
      </Section>
      <Section id="products" title={t("ls.prodTitle")}>
        <p className="mb-4 max-w-3xl text-sm text-muted">{t("ls.prodIntro")}</p>
        <div className="overflow-x-auto rounded-3xl border border-line bg-card">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-foam text-teal-deep">
              <tr>
                {["ls.thProduct", "ls.thSubtype", "ls.thStatus", "ls.thGiven", "ls.thBrain"].map((id) => (
                  <th key={id} className="px-4 py-3 font-semibold">{t(id)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((n) => (
                <tr key={n} className="border-t border-line align-top">
                  {["a", "b", "c", "d", "e"].map((col) => (
                    <td key={col} className="px-4 py-3">{t(`ls.p${n}${col}`)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section id="classes" title={t("ls.classTitle")}>
        <div className="overflow-x-auto rounded-3xl border border-line bg-card">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-foam text-teal-deep">
              <tr>
                {["ls.thQ", "ls.thErt", "ls.thBert", "ls.thGene"].map((id) => (
                  <th key={id} className="px-4 py-3 font-semibold">{t(id)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compare.map((n) => (
                <tr key={n} className="border-t border-line align-top">
                  {["a", "b", "c", "d"].map((col, i) => (
                    <td key={col} className={`px-4 py-3 ${i === 0 ? "font-medium" : "text-muted"}`}>
                      {t(`ls.x${n}${col}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section id="ert-progress" title={t("ls.ertTitle")}>
        <p className="mb-6 max-w-3xl text-muted">{t("ls.ertIntro")}</p>
        <div className="grid gap-4 md:grid-cols-2">
          {["1", "2"].map((n) => (
            <article key={n} className="rounded-3xl border border-line bg-card p-6">
              <h3 className="font-display text-2xl text-ink">{t(`ls.ert${n}t`)}</h3>
              <p className="mt-3 text-sm text-muted">{t(`ls.ert${n}b`)}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm text-muted">{t("ls.ertNote")}</p>
      </Section>
      <Section id="ert-limits" title={t("ls.drawTitle")}>
        <div className="mb-8 grid items-center gap-6 lg:grid-cols-2">
          <Figure src="/media/barrier.jpg" alt={t("ls.barAlt")} caption={t("ls.barCap")} />
          <p className="text-muted">{t("ls.barBody")}</p>
        </div>
        <ul className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-card">
          {["1", "2", "3", "4", "5", "6"].map((n) => (
            <li key={n} className="px-6 py-5">
              <h3 className="font-medium text-ink">{t(`ls.l${n}t`)}</h3>
              <p className="mt-1 max-w-3xl text-sm text-muted">{t(`ls.l${n}b`)}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="gene-progress" title={t("ls.geneTitle")}>
        <div className="rounded-3xl border border-line bg-card p-6 md:p-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">{t("ls.geneKicker")}</p>
          <h3 className="font-display mt-2 text-3xl text-teal-deep">{t("ls.geneHead")}</h3>
          <div className="mt-4 grid gap-4 text-sm text-muted md:grid-cols-2">
            <p>{t("ls.geneA")}</p>
            <p>{t("ls.geneB")}</p>
          </div>
        </div>
      </Section>
      <Section id="gene-limits" title={t("ls.gdTitle")}>
        <ul className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-card">
          {["1", "2", "3", "4", "5", "6"].map((n) => (
            <li key={n} className="px-6 py-5">
              <h3 className="font-medium text-ink">{t(`ls.g${n}t`)}</h3>
              <p className="mt-1 max-w-3xl text-sm text-muted">{t(`ls.g${n}b`)}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="gap" title={t("ls.gapTitle")}>
        <p className="max-w-3xl">{t("ls.gapBody")}</p>
      </Section>
      <Section id="will-not-say" title={t("ls.wontTitle")}>
        <ul className="max-w-3xl list-disc space-y-2 pl-5 text-muted">
          {["1", "2", "3", "4"].map((n) => (
            <li key={n}>{t(`ls.w${n}`)}</li>
          ))}
        </ul>
      </Section>
    </SiteShell>
  );
}
