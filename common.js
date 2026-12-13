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
    name: "Round 2 · Which quadrant?",
    task: "Put each fact in the quadrant it belongs to on the disease card.",
    boxes: [
      { n: "Molecular", s: "Cell of origin, lesion, block or not", c: "#2e5aac" },
      { n: "Clinical", s: "Who gets it, what they notice", c: "#2e7048" },
      { n: "Diagnosis", s: "Sample, what you see, confirming test", c: "#c2622d" },
      { n: "Treatment", s: "Aim and main approach", c: "#a6266b" }
    ],
    cards: [
      { t: "Philadelphia chromosome, t(9;22)", d: "CML", a: 0, w: "A fusion gene, BCR::ABL1, made by a chromosome swap: the lesion itself." },
      { t: "Antibody gene broken", d: "HL", a: 0, w: "What goes wrong inside the cell, so molecular." },
      { t: "Maturation stuck at the blast stage", d: "AML / ALL", a: 0, w: "The differentiation block is the molecular picture of acute leukaemia." },
      { t: "One plasma cell clone makes one immunoglobulin", d: "MM", a: 0, w: "The cell of origin and what it makes: molecular." },
      { t: "Massive splenomegaly", d: "CML", a: 1, w: "A sign on examination: CML's most reliable clinical feature." },
      { t: "Swollen, bleeding gums", d: "AML", a: 1, w: "Blasts infiltrate soft tissue: a clinical feature." },
      { t: "Spreads node to the next node", d: "HL", a: 1, w: "How the disease behaves in the patient: clinical." },
      { t: "Bone pain and fractures", d: "MM", a: 1, w: "The B of CRAB: the clone breaks down bone." },
      { t: "Auer rods on the blood film", d: "AML", a: 2, w: "A microscopic hallmark you see on a film: diagnosis." },
      { t: "Smudge cells on the blood film", d: "CLL", a: 2, w: "Fragile lymphocytes crushed when the film is made: diagnosis." },
      { t: "Reed–Sternberg cells on lymph node biopsy", d: "HL", a: 2, w: "Found on an excisional biopsy: diagnosis." },
      { t: "≥20% blasts in the bone marrow", d: "Acute leukaemia", a: 2, w: "The threshold that makes the diagnosis." },
      { t: "Imatinib blocks the ATP-binding site", d: "CML", a: 3, w: "A tyrosine kinase inhibitor switches BCR::ABL1 off: treatment." },
      { t: "ABVD ± radiotherapy", d: "HL", a: 3, w: "First-line chemotherapy for Hodgkin lymphoma." },
      { t: "Intrathecal methotrexate", d: "ALL", a: 3, w: "CNS-directed therapy: the CNS is a sanctuary site." },
      { t: "Watch and wait", d: "CLL", a: 3, w: "No treatment while there are no symptoms; treating too early can shorten life." }
    ],
    after: "Tip: molecular explains clinical, clinical sends you to diagnosis, diagnosis picks the treatment."
  }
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
