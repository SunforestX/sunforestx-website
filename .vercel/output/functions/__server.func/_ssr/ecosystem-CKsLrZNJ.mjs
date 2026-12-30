import { n as Section, r as SiteShell, t as PageHero } from "./shell-Lvxw43AO.mjs";
import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/ecosystem-CKsLrZNJ.js
var import_jsx_runtime = require_jsx_runtime();
function Ecosystem() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			kicker: "Ecosystem",
			title: "An Australian program with the partners the work actually needs.",
			lede: "SunforestX does not try to own every assay. The company concentrates the program — the hypothesis, the gates, the chemistry logic, the commercial path — and places biology, clinical judgement and specialist studies with institutes and contract partners who already do that work."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "Program sites",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: [
					["Company platform", "Holds the thread: which series is alive, which vendor is doing which study, what the intellectual property position is, and whether the next experiment answers a decision."],
					["Murdoch Children’s Research Institute", "Paediatric and genomic-medicine context. Connects a cellular result to what would be meaningful in a child, and to how a future chronic-use study would have to be designed."],
					["Adelaide University", "Home for disease models: patient-derived cells, organoids, GAG measurement, and the cellular readouts that tell optimisation whether a molecule is doing the job."],
					["University of Melbourne", "Mechanism. Binding, biophysics and synthesis so a ‘hit’ is a characterised interaction, not a black-box phenotype."],
					["Jinan University", "Additional synthetic-chemistry depth for analogue generation, route thinking and later manufacturing control. A small, capped share of the program."],
					["Contract research", "Once a regimen is nominated, specialised pharmacokinetics, brain penetration, efficacy and toxicology are commissioned under scoped work packages, with alternate providers identified in advance."]
				].map(([t, b]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-3xl border border-line bg-card p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl text-teal-deep",
						children: t
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: b
					})]
				}, t))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "National capabilities the program can draw on",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-4 max-w-3xl text-muted",
				children: "These are facilities named in the program plan as places screening, profiling or characterisation can be run. Listing them is not a claim that each logo below is a signed collaboration."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid gap-3 md:grid-cols-2",
				children: [
					"Victorian Centre for Functional Genomics — high-throughput and high-content screening, including fee-for-service synergy screens.",
					"WEHI and Compounds Australia — compound access and hit-identification infrastructure.",
					"Monash drug-target identification capability — extra orthogonal validation and biomarker work when needed.",
					"Monash Centre for Drug Candidate Optimisation — physicochemical and pharmacokinetic characterisation.",
					"Specialist chemistry groups for extra synthesis capacity during lead optimisation.",
					"Integrated preclinical organisations for study design through to an IND-ready data package, commissioned only when a gate justifies the spend."
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "rounded-2xl bg-foam px-4 py-3 text-sm",
					children: item
				}, item))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "Melbourne’s biomedical neighbourhood",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-4 max-w-3xl text-muted",
				children: "The company sits beside one of the denser biomedical precincts in the country. The map is orientation — hospitals, institutes and companies in and around Parkville — not a partnership roster."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/media/precinct.png",
				alt: "Aerial view of the Melbourne biomedical precinct with institutional labels for orientation",
				className: "rounded-3xl border border-line"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "Advocacy is a design input",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-3xl",
				children: "Therapeutic priorities are checked against what people who live with MPS, and the organisations that represent them, say they need: benefit in the brain, a treatment that can be given by mouth, a cost that health systems can carry, and a change in daily life rather than a biomarker alone. Rare Voices Australia and the paediatric hospital network around the clinical partners are part of that conversation. The site does not publish anyone’s personal story."
			})
		})
	] });
}
export { Ecosystem as component };
