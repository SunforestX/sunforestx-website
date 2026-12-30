import { r as __toESM } from "../_runtime.mjs";
import { Kt as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Section, r as SiteShell, t as PageHero } from "./shell-Lvxw43AO.mjs";
// node_modules/.nitro/vite/services/ssr/assets/engage-C0H_hOnB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var INTERESTS = [
	"Clinical or translational collaboration",
	"Patient advocacy",
	"Preclinical or chemistry services",
	"Investment or partnership",
	"Something else"
];
function Engage() {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [note, setNote] = (0, import_react.useState)("");
	function onSubmit(e) {
		e.preventDefault();
		const data = new FormData(e.currentTarget);
		const text = [
			"SunforestX Therapeutics — introduction",
			`Organisation: ${data.get("org") || "—"}`,
			`Interest: ${data.get("interest") || "—"}`,
			"",
			String(data.get("message") || "")
		].join("\n");
		setNote(text);
		setCopied(false);
	}
	async function copy() {
		try {
			await navigator.clipboard.writeText(note);
			setCopied(true);
		} catch {
			setCopied(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			kicker: "Engage",
			title: "Talk to the company about the work, not about a person.",
			lede: "SunforestX is set up to work with clinicians, advocacy groups, contract laboratories and groups who fund or partner rare-disease programs. This page says what those conversations are for. It does not publish private contact details."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "Useful conversations",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: [
					["Clinicians", "Paediatric metabolic and genetics groups who can pressure-test endpoints, natural history and what a future chronic-use study would have to respect."],
					["Advocacy", "Organisations that can say, early, whether a proposed benefit would matter to families — and what would not."],
					["Laboratories and CROs", "Groups who can run a scoped package: GAG analytics, screening, DMPK, toxicology or synthesis, with a named deliverable."],
					["Investors and industry", "Partners who want a milestone-gated, capital-efficient rare-disease program and will read a data package rather than a slogan."]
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
			title: "Draft an introduction",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-6 max-w-2xl text-muted",
					children: "No public inbox is listed, because none is being published here. Write the note, then copy it and send it through an introduction you already have. Nothing on this form is transmitted or stored by SunforestX."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit,
					className: "grid max-w-2xl gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "grid gap-1 text-sm font-medium",
							children: ["Organisation", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "org",
								required: true,
								className: "h-11 rounded-xl border border-line bg-card px-3 font-normal",
								autoComplete: "organization"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "grid gap-1 text-sm font-medium",
							children: ["What this is about", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								name: "interest",
								className: "h-11 rounded-xl border border-line bg-card px-3 font-normal",
								children: INTERESTS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item }, item))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "grid gap-1 text-sm font-medium",
							children: ["Note", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								name: "message",
								required: true,
								rows: 5,
								className: "rounded-xl border border-line bg-card px-3 py-2 font-normal"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "h-11 rounded-full bg-teal px-5 font-medium text-card",
							children: "Prepare note"
						})
					]
				}),
				note ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 max-w-2xl rounded-3xl border border-line bg-foam p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "whitespace-pre-wrap font-sans text-sm",
						children: note
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: copy,
						className: "mt-4 h-11 rounded-full border border-teal px-5 text-sm font-medium text-teal",
						children: copied ? "Copied" : "Copy note"
					})]
				}) : null
			]
		})
	] });
}
export { Engage as component };
