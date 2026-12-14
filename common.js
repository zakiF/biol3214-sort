// Shared content and helpers for the live sort (student + host pages).
// Card text uses only items taught on the L7/L8 slides.
window.SORT = {
  r1: {
    name: "Round 1 · Block or no block?",
    task: "Where does each disease go? Think: is there a block in differentiation, and where does the clone settle?",
    boxes: [
      { n: "Block in differentiation", s: "Maturation stops at the blast stage; blasts pile up", c: "#2e5aac" },
      { n: "No block: mature cells pile up", s: "In the blood and bone marrow", c: "#2e7048" },
      { n: "No block: B-cell clone in the lymph node", s: "The clone settles in a node", c: "#c2622d" },
      { n: "Fully mature end-stage cell expands", s: "Clonal expansion at the end of the line", c: "#a6266b" }
    ],
    cards: [
      { t: "ALL", d: "Acute lymphoblastic leukaemia", a: 0, w: "Blocked: lymphoid cells stop at the blast stage, so lymphoblasts pile up." },
      { t: "AML", d: "Acute myeloid leukaemia", a: 0, w: "Blocked: myeloid cells stop at the blast stage, so myeloblasts pile up." },
      { t: "CML", d: "Chronic myeloid leukaemia", a: 1, w: "No block: mature granulocytes (mostly neutrophils and myelocytes) build up." },
      { t: "CLL", d: "Chronic lymphocytic leukaemia", a: 1, w: "No block: mature B lymphocytes build up." },
      { t: "HL", d: "Hodgkin lymphoma", a: 2, w: "A B-cell clone that settles in the lymph node (Reed–Sternberg cell on biopsy)." },
      { t: "MM", d: "Multiple myeloma", a: 3, w: "The plasma cell is already fully mature; one clone of it expands. Not a B lymphocyte, not a blast." }
    ],
    after: "Leukaemia or lymphoma? It depends on where the clone settles: blood or marrow means leukaemia, lymph node means lymphoma.",
    scheme: [
      { q: "What is a differentiation block?", a: ["Maturation stops at the blast stage.", "The blocked cells never become mature, working cells."] },
      { q: "Why do blasts build up in the bone marrow?", a: ["Blasts can still divide.", "So they pile up in the marrow and overflow into the blood.", "No mature cells of that lineage are made."] },
      { q: "With no block, which cell builds up in CML, and which in CLL?", a: ["CML: mature granulocytes, mostly neutrophils and myelocytes.", "CLL: mature B lymphocytes."] },
      { q: "Which cell expands in multiple myeloma?", a: ["The plasma cell: a fully mature (terminally differentiated) cell."], note: "Careful: not a 'B lymphocyte' and not a 'blast'." }
    ]
  },
  r2: {
    name: "Round 2 · Spot it",
    task: "Which disease does each picture show? Put each image in the right box.",
    boxes: [
      { n: "AML", s: "Acute myeloid leukaemia", c: "#2e5aac" },
      { n: "ALL", s: "Acute lymphoblastic leukaemia", c: "#6a4fb3" },
      { n: "CML", s: "Chronic myeloid leukaemia", c: "#2e7048" },
      { n: "CLL", s: "Chronic lymphocytic leukaemia", c: "#1f7a7a" },
      { n: "HL", s: "Hodgkin lymphoma", c: "#c2622d" }
    ],
    cards: [
      { t: "Image A", img: "img/aml.jpg", a: 0,
        id: "Acute myeloid leukaemia (AML)",
        feat: "Large blasts with fine chromatin and a rim of blue cytoplasm; granular cytoplasm; Auer rods (needle-shaped, azurophilic rods in the cytoplasm) if seen at 100× oil.",
        desc: "Blood film from the practical: many large blasts and no neutrophils, so maturation has stopped (the block).",
        w: "Large blasts, granular cytoplasm; look for Auer rods." },
      { t: "Image B", img: "img/all.jpg", a: 1,
        id: "Acute lymphoblastic leukaemia (ALL)",
        feat: "Scanty, agranular cytoplasm; high nuclear-to-cytoplasmic ratio.",
        desc: "Blood film from the practical: smaller blasts with almost no cytoplasm and no granules. Never Auer rods. Saying 'no Auer rods' is not enough on its own.",
        w: "Scanty, agranular cytoplasm; high N:C ratio." },
      { t: "Image C", img: "img/cml.jpg", a: 2,
        id: "Chronic myeloid leukaemia (CML)",
        feat: "Granulocytes at every stage of maturation (myelocytes alongside mature neutrophils); very high white cell count.",
        desc: "Blood film from the practical: packed with white cells, mature and immature together, as if the marrow has spilled into the blood. No block.",
        w: "Every stage of granulocyte maturation; very high white count." },
      { t: "Image D", img: "img/cll.jpg", a: 3,
        id: "Chronic lymphocytic leukaemia (CLL)",
        feat: "Many small, mature lymphocytes with clumped ('soccer-ball') chromatin; smudge cells.",
        desc: "Blood film from the practical: small dark lymphocytes everywhere, plus fragile CLL cells crushed into smudge cells when the film was spread.",
        w: "Small mature lymphocytes; smudge cells." },
      { t: "Image E", img: "img/hl.jpg", a: 4,
        id: "Hodgkin lymphoma (HL)",
        feat: "Reed–Sternberg cell: a large cell with two mirror-image nuclei ('owl-eye'), each with a prominent nucleolus.",
        desc: "Lymph node biopsy, not a blood film: one large Reed–Sternberg cell among many small lymphocytes.",
        w: "Reed–Sternberg cell: large, mirror-image 'owl-eye' nuclei." }
    ],
    after: "Name the disease first, then ONE feature you can actually see in the picture."
  },
  r3: {
    name: "Round 3 · Which disease?",
    task: "Each fact belongs to one disease. Put it in the right box.",
    boxes: [
      { n: "AML", s: "Acute myeloid leukaemia", c: "#2e5aac" },
      { n: "ALL", s: "Acute lymphoblastic leukaemia", c: "#6a4fb3" },
      { n: "CML", s: "Chronic myeloid leukaemia", c: "#2e7048" },
      { n: "CLL", s: "Chronic lymphocytic leukaemia", c: "#1f7a7a" },
      { n: "HL", s: "Hodgkin lymphoma", c: "#c2622d" },
      { n: "MM", s: "Multiple myeloma", c: "#a6266b" }
    ],
    cards: [
      { t: "Auer rods in the blasts", a: 0, w: "AML: Auer rods, needle-shaped azurophilic rods in the cytoplasm." },
      { t: "MPO and Sudan black B positive", a: 0, w: "AML: blasts are MPO and Sudan black B positive." },
      { t: "TdT positive, MPO negative", a: 1, w: "ALL: blasts are TdT positive, MPO negative." },
      { t: "Peaks at age 3–7 years", a: 1, w: "ALL: peaks sharply in early childhood (3–7 years). AML rises with age (median about 65)." },
      { t: "Philadelphia chromosome, t(9;22)", a: 2, w: "CML: Philadelphia chromosome / t(9;22); fusion gene BCR::ABL1." },
      { t: "Treated with imatinib", a: 2, w: "CML: BCR::ABL1 makes a tyrosine kinase that is always on; imatinib blocks its ATP-binding site." },
      { t: "Mature B lymphocytes pile up", a: 3, w: "CLL: mature B lymphocytes accumulate." },
      { t: "High white count, yet recurrent infections", a: 3, w: "CLL: the clonal B cells are non-functional; they crowd out normal B cells; little effective antibody is made." },
      { t: "Reed–Sternberg (owl-eye) cell", a: 4, w: "HL: Reed–Sternberg cell on lymph node biopsy. First-line chemotherapy: ABVD." },
      { t: "Spreads node to the next node", a: 4, w: "HL: spreads in an orderly way, from one lymph node to the adjacent node (contiguity)." },
      { t: "CRAB: calcium, renal, anaemia, bone", a: 5, w: "MM: hypercalcaemia, renal impairment, anaemia, bone lesions. Name the feature, not just the letter." },
      { t: "Autologous stem cell transplant", a: 5, w: "MM: induction therapy, then autologous stem cell transplant, for a fit patient under 70. (Their own stem cells, not a donor's.)" }
    ],
    after: "Next: each group takes one disease and builds its full card."
  },
  r4: {
    name: "Round 4 · Build your disease card",
    task: "Put each fact about your group's disease in its quadrant.",
    boxes: [
      { n: "Molecular", s: "Cell of origin, lesion, block or not", c: "#2e5aac" },
      { n: "Clinical", s: "Who gets it, what they notice", c: "#2e7048" },
      { n: "Diagnosis", s: "Sample, what you see, confirming test", c: "#c2622d" },
      { n: "Treatment", s: "Aim and main approach", c: "#a6266b" }
    ],
    groups: {
      aml: { n: "AML", s: "Acute myeloid leukaemia", cards: [
        { t: "Myeloid lineage blocked at the blast stage", a: 0, w: "Maturation arrested at the blast stage; lineage: myeloid." },
        { t: "Older adults, median age about 65", a: 1, w: "Incidence rises with age; the main acute leukaemia of adults." },
        { t: "Tiredness, infections and bruising", a: 1, w: "Anaemia: tiredness/pallor; neutropenia: infections; thrombocytopenia: bruising." },
        { t: "Auer rods in the blasts", a: 2, w: "Auer rods: needle-shaped, azurophilic rods in the cytoplasm." },
        { t: "MPO and Sudan black B positive", a: 2, w: "Myeloid blasts: MPO and Sudan black B positive." },
        { t: "≥20% blasts in the bone marrow", a: 2, w: "20% or more blasts in the bone marrow makes the diagnosis." },
        { t: "Chemotherapy to reach complete remission", a: 3, w: "Induction chemotherapy aims for complete remission: fewer than 5% blasts in the marrow." }
      ]},
      all: { n: "ALL", s: "Acute lymphoblastic leukaemia", cards: [
        { t: "Lymphoid (B or T) lineage blocked at the blast stage", a: 0, w: "Maturation arrested at the blast stage; lineage: lymphoid." },
        { t: "Peaks at age 3–7 years", a: 1, w: "Peaks sharply in early childhood (3–7 years)." },
        { t: "Bone pain and limping", a: 1, w: "Blasts infiltrate bone." },
        { t: "Enlarged lymph nodes, liver and spleen", a: 1, w: "Blasts infiltrate lymph nodes, liver and spleen (lymphadenopathy, hepatosplenomegaly)." },
        { t: "TdT positive, MPO negative", a: 2, w: "Lymphoid blasts: TdT positive, MPO negative." },
        { t: "Blasts with scanty cytoplasm, high N:C ratio", a: 2, w: "Scanty, agranular cytoplasm; high nuclear-to-cytoplasmic ratio." },
        { t: "Intrathecal methotrexate", a: 3, w: "Blasts infiltrate the CNS, a sanctuary site that most drugs reach poorly; so methotrexate goes straight into the CSF." },
        { t: "Treatment goes on about 2 years after remission", a: 3, w: "Remission is not cure: minimal residual disease remains." }
      ]},
      cml: { n: "CML", s: "Chronic myeloid leukaemia", cards: [
        { t: "Philadelphia chromosome, t(9;22)", a: 0, w: "Philadelphia chromosome / t(9;22)." },
        { t: "BCR::ABL1 kinase permanently switched on", a: 0, w: "BCR::ABL1 makes a tyrosine kinase that is always on and drives growth." },
        { t: "Massive splenomegaly", a: 1, w: "Massive splenomegaly supports CML." },
        { t: "Abdominal fullness and weight loss", a: 1, w: "Symptoms of the enlarged spleen." },
        { t: "Years later: blast crisis (≥20% blasts)", a: 1, w: "Blast crisis: transformation to acute leukaemia." },
        { t: "Very high white count, all stages of granulocyte maturation", a: 2, w: "Very high white cell count; all stages of granulocyte maturation on the film." },
        { t: "Imatinib blocks the ATP-binding site", a: 3, w: "Imatinib blocks the kinase's ATP-binding site, switching the signal off." }
      ]},
      mm: { n: "MM", s: "Multiple myeloma", cards: [
        { t: "Clone of terminally differentiated plasma cells", a: 0, w: "Plasma cells. Not 'B lymphocytes' or 'blasts'." },
        { t: "Bone pain and fractures", a: 1, w: "Bone lesions: the B of CRAB." },
        { t: "High calcium, kidney damage, anaemia", a: 1, w: "Hypercalcaemia, renal impairment, anaemia: the C, R and A of CRAB." },
        { t: "Increased plasma cells in the bone marrow", a: 2, w: "The clone fills the marrow." },
        { t: "Induction, then autologous stem cell transplant", a: 3, w: "Induction therapy, then autologous stem cell transplant (fit, under 70). (Their own stem cells, not a donor's.)" }
      ]}
    },
    after: "Report back: molecular explains clinical, clinical sends you to diagnosis, diagnosis picks the treatment."
  }
};

// The deck for a round. Round 4 depends on the group's disease (g).
window.deck = (k, g) => {
  const r = window.SORT[k];
  if (k !== "r4") return r;
  const G = r.groups[g];
  return G ? { name: r.name, task: r.task, boxes: r.boxes, cards: G.cards, after: r.after, g, gn: G.n, gs: G.s } : null;
};

// "Check yourself" questions shown when answers are revealed (tap to show each answer).
window.schemeHtml = r => !r.scheme ? "" : `<div class="scheme"><h3>Check yourself</h3><p class="sany">Answer in your head first, then tap.</p>${r.scheme.map(x=>`<div class="sqbox"><p class="sq">${window.esc(x.q)}</p><details><summary>Show answer</summary><ul>${x.a.map(t=>`<li>${window.esc(t)}</li>`).join("")}</ul>${x.note?`<p class="snote">${window.esc(x.note)}</p>`:""}</details></div>`).join("")}</div>`;

window.esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Session code from ?s=..., letters/digits/hyphen only. Default "biol3214".
window.sessionCode = () => {
  const s = new URLSearchParams(location.search).get("s") || "biol3214";
  return s.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 32) || "biol3214";
};

window.fbReady = () => {
  const c = window.FIREBASE_CONFIG;
  if (!c || !c.apiKey || c.apiKey.startsWith("PASTE")) return false;
  if (!firebase.apps.length) firebase.initializeApp(c);
  return true;
};
