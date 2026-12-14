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
      { t: "ALL", d: "Acute lymphoblastic leukaemia", a: 0, w: "Lymphoid arm blocked at the blast stage, so lymphoblasts pile up." },
      { t: "AML", d: "Acute myeloid leukaemia", a: 0, w: "Myeloid arm blocked at the blast stage, so myeloblasts pile up." },
      { t: "CML", d: "Chronic myeloid leukaemia", a: 1, w: "No block: BCR::ABL1 keeps the growth switch on, so mature granulocytes pile up." },
      { t: "CLL", d: "Chronic lymphocytic leukaemia", a: 1, w: "No block: mature B lymphocytes fail to die and build up." },
      { t: "HL", d: "Hodgkin lymphoma", a: 2, w: "A B cell in the lymph node; the antibody gene is broken. Lymphoma because the clone settles in the node." },
      { t: "NHL", d: "Non-Hodgkin lymphoma", a: 2, w: "Mostly a B cell in the lymph node; the antibody gene is hijacked by an oncogene." },
      { t: "MM", d: "Multiple myeloma", a: 3, w: "The plasma cell is already fully differentiated; the clone expands at the end of the line." }
    ],
    after: "Leukaemia or lymphoma? It depends on where the clone settles: blood or marrow means leukaemia, lymph node means lymphoma."
  },
  r2: {
    name: "Round 2 · Spot it",
    task: "Which disease does each picture show? Put each image in the right box.",
    boxes: [
      { n: "AML", s: "Acute myeloid leukaemia", c: "#2e5aac" },
      { n: "ALL", s: "Acute lymphoblastic leukaemia", c: "#6a4fb3" },
      { n: "CML", s: "Chronic myeloid leukaemia", c: "#2e7048" },
      { n: "CLL", s: "Chronic lymphocytic leukaemia", c: "#1f7a7a" },
      { n: "HL", s: "Hodgkin lymphoma", c: "#c2622d" },
      { n: "MM", s: "Multiple myeloma", c: "#a6266b" }
    ],
    cards: [
      { t: "Image A", img: "img/aml.jpg", a: 0, w: "Large myeloblasts with granular cytoplasm and nucleoli. In the exam, name a feature you can see (Auer rods, granular cytoplasm)." },
      { t: "Image B", img: "img/all.jpg", a: 1, w: "Lymphoblasts: scanty, agranular cytoplasm and a high nuclear-to-cytoplasmic ratio. 'No Auer rods' alone does not score." },
      { t: "Image C", img: "img/cml.jpg", a: 2, w: "Granulocytes at every stage of maturation, from myelocyte to neutrophil: no block." },
      { t: "Image D", img: "img/cll.jpg", a: 3, w: "Sheets of small, mature lymphocytes with smudge cells." },
      { t: "Image E", img: "img/hl.jpg", a: 4, w: "Lymph node biopsy: a large Reed–Sternberg cell with mirror-image ('owl-eye') nuclei among small lymphocytes." },
      { t: "Image F", img: "img/mm.jpg", a: 5, w: "Skull X-ray with many punched-out lytic lesions: the B (bone) of CRAB." }
    ],
    after: "Identify first, then name ONE feature you can actually see. In the exam the feature mark needs the right disease."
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
      { t: "Auer rods in the blasts", a: 0, w: "Needle-shaped rods in the cytoplasm of myeloblasts." },
      { t: "MPO and Sudan black B positive", a: 0, w: "Myeloid enzymes, so the blasts are myeloid." },
      { t: "TdT positive, MPO negative", a: 1, w: "TdT marks an immature lymphoid blast." },
      { t: "Peaks at age 3–7 years", a: 1, w: "ALL is the leukaemia of young children; AML rises with age." },
      { t: "Philadelphia chromosome, t(9;22)", a: 2, w: "Makes the BCR::ABL1 fusion gene." },
      { t: "Treated with imatinib", a: 2, w: "Imatinib switches off the BCR::ABL1 tyrosine kinase." },
      { t: "Smudge cells on the film", a: 3, w: "Fragile lymphocytes crushed when the film is made." },
      { t: "High white count, yet recurrent infections", a: 3, w: "The clonal B cells make little working antibody." },
      { t: "Reed–Sternberg (owl-eye) cell", a: 4, w: "Seen on lymph node biopsy. First-line treatment is ABVD." },
      { t: "Spreads node to the next node", a: 4, w: "Orderly, contiguous spread, unlike NHL." },
      { t: "CRAB: calcium, renal, anaemia, bone", a: 5, w: "The features that say myeloma needs treating." },
      { t: "Autologous stem cell transplant", a: 5, w: "After induction, for a fit patient under 70." }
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
        { t: "Myeloid lineage blocked at the blast stage", a: 0, w: "The differentiation block: the molecular picture." },
        { t: "Older adults, median age about 65", a: 1, w: "Who gets it: clinical." },
        { t: "Tiredness, infections and bruising", a: 1, w: "Marrow failure: anaemia, neutropenia, thrombocytopenia." },
        { t: "Swollen, bleeding gums", a: 1, w: "Blasts infiltrate soft tissue: a clinical sign." },
        { t: "Auer rods in the blasts", a: 2, w: "A microscopic hallmark on the film: diagnosis." },
        { t: "MPO and Sudan black B positive", a: 2, w: "Cytochemistry confirms the blasts are myeloid." },
        { t: "≥20% blasts in the bone marrow", a: 2, w: "The threshold that makes the diagnosis." },
        { t: "Induction chemotherapy to reach complete remission (<5% blasts)", a: 3, w: "The first aim of treatment." }
      ]},
      all: { n: "ALL", s: "Acute lymphoblastic leukaemia", cards: [
        { t: "Lymphoid (B or T) lineage blocked at the blast stage", a: 0, w: "The differentiation block: the molecular picture." },
        { t: "Peaks at age 3–7 years", a: 1, w: "Who gets it: clinical." },
        { t: "Bone pain and limping", a: 1, w: "Blasts packing the marrow: a symptom." },
        { t: "Enlarged lymph nodes, liver and spleen", a: 1, w: "Blasts infiltrate organs: signs on examination." },
        { t: "TdT positive, MPO negative", a: 2, w: "Marks the blasts as lymphoid: diagnosis." },
        { t: "Blasts with scanty cytoplasm, high N:C ratio", a: 2, w: "What you see on the film: diagnosis." },
        { t: "Intrathecal methotrexate", a: 3, w: "CNS-directed phase: the CNS is a sanctuary site." },
        { t: "Treatment goes on about 2 years after remission", a: 3, w: "Remission is not cure: minimal residual disease remains." }
      ]},
      cml: { n: "CML", s: "Chronic myeloid leukaemia", cards: [
        { t: "Philadelphia chromosome, t(9;22)", a: 0, w: "The chromosome swap: the lesion itself." },
        { t: "BCR::ABL1 kinase permanently switched on", a: 0, w: "The fusion protein drives growth, with no block." },
        { t: "Massive splenomegaly", a: 1, w: "The most reliable sign on examination." },
        { t: "Abdominal fullness and weight loss", a: 1, w: "What the patient notices." },
        { t: "Years later: blast crisis (≥20% blasts)", a: 1, w: "How the disease behaves over time: it can turn acute." },
        { t: "Very high white count, all stages of granulocyte maturation", a: 2, w: "What you see on the blood film: diagnosis." },
        { t: "Imatinib blocks the ATP-binding site", a: 3, w: "A tyrosine kinase inhibitor switches BCR::ABL1 off." }
      ]},
      mm: { n: "MM", s: "Multiple myeloma", cards: [
        { t: "Clone of terminally differentiated plasma cells", a: 0, w: "The cell of origin: no block, end of the line." },
        { t: "One clone makes one immunoglobulin (paraprotein)", a: 0, w: "What the clone makes: molecular." },
        { t: "Bone pain and fractures", a: 1, w: "The B of CRAB: the clone breaks down bone." },
        { t: "High calcium, kidney damage, anaemia", a: 1, w: "The C, R and A of CRAB." },
        { t: "Paraprotein band on serum electrophoresis", a: 2, w: "One sharp band: the confirming test." },
        { t: "Increased plasma cells in the bone marrow", a: 2, w: "What you see on the marrow: diagnosis." },
        { t: "Induction, then autologous stem cell transplant", a: 3, w: "For a fit patient under 70." }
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
