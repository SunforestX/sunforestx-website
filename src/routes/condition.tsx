import { createFileRoute } from "@tanstack/react-router";
import { useCopy } from "@/components/site/copy";
import { FlowChart, FlowDown, FlowNode } from "@/components/site/flow";
import { PageHero, Section, SiteShell } from "@/components/site/shell";

export const Route = createFileRoute("/condition")({ component: Condition });

function Condition() {
  const { t } = useCopy();
  const enzymes = ["1", "2", "3", "4", "5", "6", "7", "8"];
  const scope = ["1", "2", "3", "4", "5", "6", "7", "8"];
  return (
    <SiteShell>
      <PageHero kicker={t("mps.kicker")} title={t("mps.title")} lede={t("mps.lede")} />
      <Section id="families" title={t("mps.famTitle")}>
        <div className="grid gap-6 md:grid-cols-3">
          <p>{t("mps.fam1")}</p>
          <p>{t("mps.fam2")}</p>
          <p>{t("mps.fam3")}</p>
        </div>
      </Section>
      <Section id="how-it-works" title={t("mps.howTitle")}>
        <p className="mb-8 max-w-3xl text-muted">{t("mps.howIntro")}</p>
        <div className="mb-10">
          <FlowChart label={t("mps.flowLabel")}>
            <FlowNode kicker="01" title={t("mps.fn1t")} note={t("mps.fn1n")} />
            <FlowDown />
            <FlowNode kicker="02" title={t("mps.fn2t")} note={t("mps.fn2n")} />
            <FlowDown />
            <FlowNode kicker="03" title={t("mps.fn3t")} note={t("mps.fn3n")} />
            <FlowDown />
            <FlowNode kicker="04" title={t("mps.fn4t")} note={t("mps.fn4n")} />
            <FlowDown />
            <FlowNode kicker="05" title={t("mps.fn5t")} note={t("mps.fn5n")} />
          </FlowChart>
        </div>
        <ol className="grid gap-4 md:grid-cols-2">
          {["1", "2", "3", "4", "5"].map((n) => (
            <li key={n} className="rounded-3xl border border-line bg-card p-6">
              <p className="font-display text-2xl text-gold">0{n}</p>
              <h3 className="mt-2 text-xl font-medium text-ink">{t(`mps.c${n}t`)}</h3>
              <p className="mt-2 text-sm text-muted">{t(`mps.c${n}b`)}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="pathology" title={t("mps.pathTitle")}>
        <p className="mb-8 max-w-3xl text-muted">{t("mps.pathIntro")}</p>
        <FlowChart label={t("mps.pathFlow")}>
          <FlowNode title={t("mps.pf1t")} note={t("mps.pf1n")} />
          <FlowDown label={t("mps.pfThen")} />
          <div className="grid gap-3 md:grid-cols-3">
            <FlowNode title={t("mps.pf2t")} note={t("mps.pf2n")} />
            <FlowNode title={t("mps.pf3t")} note={t("mps.pf3n")} />
            <FlowNode title={t("mps.pf4t")} note={t("mps.pf4n")} />
          </div>
          <FlowDown label={t("mps.pfSo")} />
          <FlowNode title={t("mps.pf5t")} note={t("mps.pf5n")} />
        </FlowChart>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {["1", "2", "3", "4"].map((n) => (
            <article key={n} className="rounded-3xl border border-line bg-card p-6">
              <h3 className="font-display text-2xl text-ink">{t(`mps.ps${n}t`)}</h3>
              <p className="mt-3 text-sm text-muted">{t(`mps.ps${n}b`)}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section id="organs" title={t("mps.organTitle")}>
        <p className="mb-6 max-w-3xl text-muted">{t("mps.organIntro")}</p>
        <div className="overflow-x-auto rounded-3xl border border-line bg-card">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-foam text-teal-deep">
              <tr>
                <th className="px-4 py-3 font-semibold">{t("mps.thWhere")}</th>
                <th className="px-4 py-3 font-semibold">{t("mps.thDoes")}</th>
              </tr>
            </thead>
            <tbody>
              {["1", "2", "3", "4", "5"].map((n) => (
                <tr key={n} className="border-t border-line align-top">
                  <td className="px-4 py-3 font-medium">{t(`mps.o${n}w`)}</td>
                  <td className="px-4 py-3 text-muted">{t(`mps.o${n}d`)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-sm text-muted">{t("mps.organClose")}</p>
      </Section>
      <Section id="enzymes" title={t("mps.enzTitle")}>
        <p className="mb-6 max-w-3xl text-muted">{t("mps.enzIntro")}</p>
        <div className="overflow-x-auto rounded-3xl border border-line bg-card">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-foam text-teal-deep">
              <tr>
                <th className="px-4 py-3 font-semibold">{t("mps.thSub")}</th>
                <th className="px-4 py-3 font-semibold">{t("mps.thEnz")}</th>
                <th className="px-4 py-3 font-semibold">{t("mps.thChain")}</th>
              </tr>
            </thead>
            <tbody>
              {enzymes.map((n) => (
                <tr key={n} className="border-t border-line">
                  <td className="px-4 py-3">{t(`mps.e${n}a`)}</td>
                  <td className="px-4 py-3">{t(`mps.e${n}b`)}</td>
                  <td className="px-4 py-3">{t(`mps.e${n}c`)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-sm text-muted">{t("mps.enzNote")}</p>
      </Section>
      <Section id="scope" title={t("mps.scopeTitle")}>
        <p className="mb-6 max-w-3xl text-muted">{t("mps.scopeIntro")}</p>
        <div className="overflow-x-auto rounded-3xl border border-line bg-card">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-foam text-teal-deep">
              <tr>
                <th className="px-4 py-3 font-semibold">{t("mps.thSub")}</th>
                <th className="px-4 py-3 font-semibold">{t("mps.thAlso")}</th>
                <th className="px-4 py-3 font-semibold">{t("mps.thProg")}</th>
                <th className="px-4 py-3 font-semibold">{t("mps.thStored")}</th>
              </tr>
            </thead>
            <tbody>
              {scope.map((n) => (
                <tr key={n} className="border-t border-line">
                  <td className="px-4 py-3">{t(`mps.r${n}a`)}</td>
                  <td className="px-4 py-3">{t(`mps.r${n}b`)}</td>
                  <td className="px-4 py-3">{t(`mps.r${n}c`)}</td>
                  <td className="px-4 py-3">{t(`mps.r${n}d`)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section id="questions" title={t("mps.faqTitle")}>
        <div className="space-y-3">
          {["1", "2", "3", "4"].map((n) => (
            <details key={n} className="rounded-2xl border border-line bg-card px-5 py-4">
              <summary className="cursor-pointer text-lg font-medium text-teal-deep">{t(`mps.q${n}`)}</summary>
              <p className="mt-3 text-muted">{t(`mps.a${n}`)}</p>
            </details>
          ))}
        </div>
      </Section>
    </SiteShell>
  );
}
