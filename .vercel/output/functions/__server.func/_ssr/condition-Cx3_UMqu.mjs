import { i as FlowNode, n as FlowChart, r as FlowDown, t as Figure } from "./flow-XKB5kAES.mjs";
import { n as Section, r as SiteShell, t as PageHero } from "./shell-Lvxw43AO.mjs";
import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/condition-Cx3_UMqu.js
var import_jsx_runtime = require_jsx_runtime();
var ENZYMES = [
	[
		"MPS I",
		"α-L-iduronidase",
		"Heparan and dermatan sulphate"
	],
	[
		"MPS II",
		"Iduronate-2-sulfatase",
		"Heparan and dermatan sulphate"
	],
	[
		"MPS IIIA",
		"Heparan-N-sulfatase",
		"Heparan sulphate"
	],
	[
		"MPS IIIB",
		"α-N-acetylglucosaminidase",
		"Heparan sulphate"
	],
	[
		"MPS IIIC",
		"Heparan acetyl-CoA transferase",
		"Heparan sulphate"
	],
	[
		"MPS IIID",
		"N-acetylglucosamine-6-sulfatase",
		"Heparan sulphate"
	],
	[
		"MPS VI",
		"Arylsulfatase B",
		"Dermatan sulphate"
	],
	[
		"MPS VII",
		"β-glucuronidase",
		"Heparan, dermatan and chondroitin sulphate"
	]
];
var ROWS = [
	[
		"MPS I",
		"Hurler / Scheie spectrum",
		"In scope",
		"Heparan & dermatan sulphate"
	],
	[
		"MPS II",
		"Hunter",
		"In scope",
		"Heparan & dermatan sulphate"
	],
	[
		"MPS IIIA–D",
		"Sanfilippo",
		"In scope",
		"Heparan sulphate"
	],
	[
		"MPS VI",
		"Maroteaux–Lamy",
		"In scope",
		"Dermatan sulphate"
	],
	[
		"MPS VII",
		"Sly",
		"In scope",
		"Heparan, dermatan & chondroitin sulphate"
	],
	[
		"MPS IVA",
		"Morquio A",
		"Out of current scope",
		"Keratan sulphate dominant"
	],
	[
		"MPS IVB",
		"Morquio B",
		"Out of current scope",
		"Keratan sulphate dominant"
	],
	[
		"MPS IX",
		"Hyaluronidase deficiency",
		"Out of current scope",
		"Hyaluronan"
	]
];
function Condition() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			kicker: "The condition",
			title: "MPS is a family of rare diseases, not a single diagnosis.",
			lede: "Children and adults with mucopolysaccharidosis are missing one of the enzymes that break down long sugar chains called glycosaminoglycans. Those chains build up in lysosomes — the cell’s recycling compartments — and injure organs, bone, heart, and often the brain."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "What families are dealing with",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 md:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The combined incidence used in the company’s program materials is about 1 in 30,000 live births in Australia. Worldwide, estimates in those materials put the number of people affected in the tens of thousands, with diagnoses rising as newborn screening expands — on the order of 15% a year in the figures the program uses." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Without a therapy that is both effective and actually reachable, many people with severe MPS die in adolescence or early adulthood. People who live longer often carry profound physical disability and, in several subtypes, progressive cognitive loss." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Care today is real, and for some subtypes it changes the body. It is also narrow: usually one enzyme, one disease, given as a recurring hospital infusion, with little or no effect on the brain. Some subtypes still have no targeted treatment at all." })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "How the disease works",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-8 max-w-3xl text-muted",
					children: "Every MPS subtype is the same kind of failure in a different place. Cells build long sugar chains, use them, then must take them apart inside the lysosome. One missing enzyme stops that disassembly. What follows is storage, then injury."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-10 grid items-start gap-6 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FlowChart, {
						label: "Disease mechanism, from chain synthesis to organ injury",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowNode, {
								kicker: "01",
								title: "Shared linker is built",
								note: "Xylose–galactose–galactose–glucuronic acid on a core protein."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowDown, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowNode, {
								kicker: "02",
								title: "Chain is used, then endocytosed",
								note: "Surface and matrix glycosaminoglycan returns to the lysosome."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowDown, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowNode, {
								kicker: "03",
								title: "One enzyme in the sequence is missing",
								note: "Disassembly stops. Fragments remain."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowDown, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowNode, {
								kicker: "04",
								title: "Lysosome fills and autophagy stalls",
								note: "Secondary storage of gangliosides and cholesterol."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowDown, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowNode, {
								kicker: "05",
								title: "Matrix and brain are injured",
								note: "Bone, heart, airway, cornea — and neuroinflammation."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Figure, {
						src: "/media/lysosome.jpg",
						alt: "Illustration of a cell crowded with enlarged organelles around the nucleus",
						caption: "A drawing of a crowded cell, not a micrograph and not a labelled lysosome. The flowchart is the mechanism. The picture only suggests a cell whose compartments have swollen."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "grid gap-4 md:grid-cols-2",
					children: [
						[
							"01",
							"Chains are built on a shared linker",
							"Heparan sulphate, heparin, chondroitin sulphate and dermatan sulphate are not free sugars. They are grown on a core protein, starting with the same four-sugar linker: xylose, galactose, galactose, glucuronic acid, attached to a serine. After that linker the paths split — toward heparan and heparin, or toward chondroitin and dermatan. Keratan sulphate and hyaluronan do not use this linker, which is why MPS IVA, IVB and IX sit outside the current program."
						],
						[
							"02",
							"Cells take the chains back in",
							"On the cell surface and in the matrix, these chains present growth factors and hold tissue together. When they are worn out, the cell endocytoses them and delivers them to the lysosome, the acidic compartment that finishes recycling."
						],
						[
							"03",
							"One enzyme in a sequence is missing",
							"Lysosomal breakdown proceeds from the outer end of the chain, one sugar or sulfate at a time. Each MPS subtype is the loss of a single enzyme in that sequence. The chain cannot pass that step, so partly digested fragments stay inside the lysosome."
						],
						[
							"04",
							"Storage becomes a traffic jam",
							"Lysosomes swell. Autophagy — the route that delivers worn-out cell parts for recycling — stalls because its destination is already full. Neurons in particular then store secondary material, including gangliosides and cholesterol, even though those were not the original substrate."
						],
						[
							"05",
							"The matrix and the brain both pay",
							"Outside the cell, undegraded glycosaminoglycan distorts connective tissue, bone, airways, heart valves and corneas. Inside the brain, the same storage drives neuroinflammation. Circulating enzyme replacement does not cross the blood–brain barrier in ordinary form, so the neurologic disease continues even when the body is partly treated."
						]
					].map(([n, t, b]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-3xl border border-line bg-card p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-2xl text-gold",
								children: n
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 text-xl font-medium text-teal-deep",
								children: t
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: b
							})
						]
					}, n))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "Lysosomal storage pathology",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-8 max-w-3xl text-muted",
					children: "The lysosome does not simply fill with intact sugar chains. A block in a sequential pathway leaves partly digested fragments, and those fragments disable other jobs the same organelle was supposed to do. The disease is primary storage plus the failures that follow it."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FlowChart, {
					label: "How primary lysosomal storage spreads",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowNode, {
							title: "Partly digested glycosaminoglycan stays in the lysosome",
							note: "Charged fragments pull in water. The organelle swells."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowDown, { label: "Then, together" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 md:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowNode, {
									title: "Other hydrolases are inhibited",
									note: "GM2, GM3 and cholesterol accumulate too."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowNode, {
									title: "Autophagy cannot finish",
									note: "Mitochondria and aggregates are not cleared."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowNode, {
									title: "Heparan fragments signal danger",
									note: "TLR4 keeps microglia and macrophages active."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowDown, { label: "So" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowNode, {
							title: "The organ shows the storage",
							note: "Brain and meninges, bone and joints, heart valves, airway, liver, spleen, cornea and ear. Not every person develops every feature."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-4 md:grid-cols-2",
					children: [
						["Primary storage", "Degradation starts at the outer end of the chain and must finish in order. When one enzyme is absent, oligosaccharide fragments that still carry the uncleaved sugar or sulfate stay in the lysosome. They are highly charged, so water follows them in. Lysosomes enlarge, multiply, and crowd the cytoplasm. Under the microscope this is the vacuolated, ballooned cell classically described in liver, spleen, heart valves, meninges and connective tissue."],
						["Secondary enzyme failure", "The stored fragments are not inert. Heparan and dermatan sulphate can inhibit other lysosomal hydrolases that have nothing to do with the original gene. Cells then store substrates those enzymes should have cleared: GM2 and GM3 gangliosides, free cholesterol, and, in some models, subunit c of mitochondrial ATP synthase. A single enzyme defect becomes a broader storage disease."],
						["Autophagy stalls", "Autophagy delivers worn mitochondria and protein aggregates to the lysosome for destruction. When lysosomes are full and their membranes and pH are disturbed, autophagosomes are not cleared. Markers of failed flux — undegraded autophagic vacuoles, p62, ubiquitinated protein — accumulate. Post-mitotic neurons cannot dilute this by dividing, so the stall is especially damaging in the brain."],
						["Inflammation as a second injury", "Partly degraded heparan sulphate can act as a danger signal and engage innate immune receptors, including TLR4. Microglia and other macrophages stay activated. Neuroinflammation and systemic inflammation then amplify the original storage rather than resolving it. Treating only the downstream inflammation would not remove the material that keeps the signal on."]
					].map(([t, b]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-3xl border border-line bg-card p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-2xl text-teal-deep",
							children: t
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted",
							children: b
						})]
					}, t))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "From the lysosome to the organ",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-6 max-w-3xl text-muted",
					children: "Which chain is stored predicts much of the clinical picture. Heparan sulphate storage tracks more closely with brain disease. Dermatan sulphate storage tracks more closely with bone, cornea, skin and heart valves. Most in-scope subtypes store one or both. Not every person develops every feature below."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto rounded-3xl border border-line bg-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[640px] text-left text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-foam text-teal-deep",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3 font-semibold",
								children: "Where"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3 font-semibold",
								children: "What storage does there"
							})] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: [
							["Brain and meninges", "Neurons accumulate secondary gangliosides and cholesterol. Microglia activate. Storage in the meninges can impair cerebrospinal-fluid resorption, so communicating hydrocephalus and raised intracranial pressure occur in several neuronopathic forms. Ordinary circulating enzyme does not cross the blood–brain barrier, so this compartment is left untreated by standard infusions."],
							["Skeleton and joints", "Excess glycosaminoglycan in cartilage and bone disrupts the growth-factor gradients those tissues use to ossify. The result is the pattern called dysostosis multiplex: thickened bones, abnormal vertebrae, joint restriction, and short stature. Airway cartilage and soft tissue are part of the same problem."],
							["Heart and vessels", "Valve leaflets thicken with stored material and regurgitate. Some subtypes also develop cardiomyopathy or coronary narrowing. This is progressive connective-tissue disease, not a one-time developmental error."],
							["Airway", "Deposition in the tongue, adenoids, tonsils and tracheal wall narrows the airway. Obstructive sleep apnoea is common, and the airway can be difficult for anaesthesia. This is storage plus inflammation, not infection alone."],
							["Liver, spleen, cornea, ear", "Kupffer cells and hepatocytes store material, so the liver and spleen enlarge. Corneal stroma clouds when dermatan sulphate accumulates between collagen fibres. Hearing loss is both conductive, from middle-ear disease, and sensorineural, from cochlear and neural storage."]
						].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-t border-line align-top",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3 font-medium",
								children: row[0]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3 text-muted",
								children: row[1]
							})]
						}, row[0])) })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-3xl text-sm text-muted",
					children: "This is why a medicine that only slows new chain synthesis still leaves the lysosome full, and why a medicine that only tries to empty it does not stop new chains arriving. The program’s two arms are aimed at those two halves of the same pathology. Nothing here is a claim that either arm already works in people."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "The missing enzyme, by subtype in scope",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-6 max-w-3xl text-muted",
					children: "Names below are the lysosomal step that fails. They are why a one-enzyme medicine is locked to one diagnosis. A therapy aimed at the shared linker, upstream of all of these steps, is aimed at the load those enzymes would otherwise have to clear."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto rounded-3xl border border-line bg-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[640px] text-left text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-foam text-teal-deep",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-semibold",
									children: "Subtype"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-semibold",
									children: "Deficient enzyme"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3 font-semibold",
									children: "Chains that accumulate"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: ENZYMES.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
							className: "border-t border-line",
							children: row.map((cell) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3",
								children: cell
							}, cell))
						}, row[0])) })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-3xl text-sm text-muted",
					children: "MPS IIIC’s enzyme is not a hydrolase. It is a lysosomal transferase that acetylates the glucosamine residue so the next enzyme can cut it. The result is the same: heparan fragments that cannot be finished."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "Which subtypes this program is for",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-6 max-w-3xl text-muted",
				children: "Heparan sulphate, heparin, chondroitin sulphate and dermatan sulphate are built on a shared sugar linker. A medicine that turns that linker down could, in principle, help the subtypes that store those chains — about 80% of MPS. Subtypes driven mainly by other sugars are outside the current plan."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto rounded-3xl border border-line bg-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[640px] text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-foam text-teal-deep",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3 font-semibold",
								children: "Subtype"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3 font-semibold",
								children: "Also called"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3 font-semibold",
								children: "This program"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3 font-semibold",
								children: "Stored chains"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: ROWS.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
						className: "border-t border-line",
						children: row.map((cell) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: cell
						}, cell))
					}, row[0])) })]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "Questions people ask",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: [
					["Is this a cure?", "No claim like that is being made. The program aims at a disease-modifying oral medicine. It is preclinical in intent: nothing on this site is an approved treatment."],
					["Why not just replace the missing enzyme?", "Enzyme replacement is the backbone of care where it exists. It does not cross into the brain in ordinary form, it does not cover every subtype, and it ties families to regular infusions and very high ongoing cost. A small molecule is a different tool, not a dismissal of what enzymes already do."],
					["Will lowering GAGs harm a growing child?", "That is a design constraint, not an afterthought. The therapeutic idea is a rheostat: reduce excess storage while leaving enough GAG for the extracellular matrix to keep signalling. Whether any future molecule achieves that has to be shown in models, then in people. It has not been shown yet."],
					["Who is this information for?", "Families, clinicians, advocates, research partners and anyone assessing the company. It is background, not personal medical guidance. Decisions about an individual’s care belong with their specialist."]
				].map(([q, a]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
					className: "rounded-2xl border border-line bg-card px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
						className: "cursor-pointer text-lg font-medium text-teal-deep",
						children: q
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-muted",
						children: a
					})]
				}, q))
			})
		})
	] });
}
export { Condition as component };
