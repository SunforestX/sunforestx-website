import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as HeartHandshake, c as ArrowRight, o as FlaskConical, r as Pill, s as Brain } from "../_libs/lucide-react.mjs";
import { n as Section, r as SiteShell, t as PageHero } from "./shell-Lvxw43AO.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-BK0EOzQl.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			kicker: "SunforestX Therapeutics",
			title: "An oral medicine aimed at many forms of MPS.",
			lede: "We are a research-stage therapeutics company building a synergistic, dual-mechanism small molecule for pan-mucopolysaccharidosis. The intent is one brain-penetrant oral regimen that can help several subtypes — not one infusion for one enzyme."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2 md:px-6 md:py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/media/lab.png",
				alt: "Scientists reviewing a molecular model in a laboratory, with the SunforestX mark",
				className: "h-full w-full rounded-3xl object-cover"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col justify-center gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl text-teal-deep",
						children: "What the company is"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "SunforestX exists to move a specific idea out of the laboratory and toward families living with mucopolysaccharidosis (MPS): a small-molecule substrate reduction therapy that acts on biology shared across most MPS subtypes, and that is designed to reach the brain." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The five-year program is to validate both arms of that idea in patient-derived cells, find and optimise chemical series with AI-guided design-make-test-learn cycles, and nominate one lead regimen with backups. The ten-year ambition is a treatment that can be taken at home, rather than as a lifelong hospital infusion or a high-risk transplant." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Tagline we work under: accelerating personalized medicine for MPS. Science with heart. Priorities — central-nervous-system benefit, oral dosing, access, and quality of life — are shaped with clinical partners and patient advocacy, including Rare Voices Australia."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/approach",
						className: "inline-flex h-11 items-center gap-2 self-start rounded-full bg-teal px-5 font-medium text-card",
						children: ["Read the science ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-teal-deep text-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 md:grid-cols-4 md:px-6",
				children: [
					["~1 in 30,000", "Combined MPS incidence cited for Australian live births"],
					["8 subtypes", "In scope: I, II, IIIA–D, VI and VII"],
					["Oral", "Designed as a medicine taken at home, not an infusion"],
					["Brain", "Blood–brain-barrier penetration is a design requirement"]
				].map(([n, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-3xl text-gold-soft",
					children: n
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-foam",
					children: l
				})] }, n))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "What we are building toward",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: [
					{
						icon: Pill,
						title: "One chemical modality, many subtypes",
						body: "Instead of replacing a single missing enzyme, the program targets a shared step in glycosaminoglycan (GAG) construction. That is why one series could, in principle, matter for about four in five people with MPS."
					},
					{
						icon: Brain,
						title: "Slow the build-up, and help clear what is there",
						body: "Arm one reduces new GAG synthesis. Arm two is meant to speed clearance of GAG already stored in the lysosome, including in the brain, by engaging the cell’s own cleanup pathway."
					},
					{
						icon: FlaskConical,
						title: "Designed, made, tested, learned",
						body: "Hits come from virtual screening, high-throughput screens and orthogonal checks. Lead series are refined in cycles that join computation, synthesis and disease-cell assays, with explicit stop rules."
					},
					{
						icon: HeartHandshake,
						title: "Built for how families actually live",
						body: "The product concept is paediatric-aware and chronic-use aware: an oral medicine that lowers GAG without wiping out the sugars tissues still need while a child is growing."
					}
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-3xl border border-line bg-card p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
							className: "text-teal",
							"aria-hidden": true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display mt-4 text-2xl text-teal-deep",
							children: item.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-muted",
							children: item.body
						})
					]
				}, item.title))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl items-center gap-8 px-4 pb-16 md:grid-cols-5 md:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/media/family.png",
				alt: "A family outdoors, overlaid with cells and DNA to suggest science in service of ordinary life",
				className: "rounded-3xl object-cover md:col-span-3"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl text-teal-deep",
						children: "Why a company, not only a paper"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-muted",
						children: "The work is organised as a milestone-gated development program: biology first, then chemistry, then a translational package a regulator can read. Each gate is meant to add evidence — and to stop work that does not earn the next dollar."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								className: "font-medium text-teal",
								to: "/condition",
								children: "What MPS is, in plain language →"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								className: "font-medium text-teal",
								to: "/program",
								children: "The five-year project and ten-year path →"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								className: "font-medium text-teal",
								to: "/landscape",
								children: "How this differs from infusions, transplant and gene therapy →"
							}) })
						]
					})
				]
			})]
		})
	] });
}
export { Home as component };
