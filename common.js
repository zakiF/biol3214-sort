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
      { t: "Image A", img: "img/aml.jpg", a: 0, src: "Practical 3 blood film",
        id: "Acute myeloid leukaemia (AML)",
        feat: "Large blasts with fine chromatin and a rim of blue cytoplasm; some have granules. At 100× oil, look for Auer rods.",
        desc: "Many blasts and no neutrophils: maturation has stopped (the block).",
        marks: [{ n: 1, x: 9.3, y: 57.3 }, { n: 1, x: 66.1, y: 40.4 }, { n: 2, x: 81.6, y: 19.5 }],
        legend: ["Myeloblast: big cell, fine chromatin, rim of blue cytoplasm.", "Myeloblast with granules: check at 100× oil for an Auer rod."],
        w: "Large blasts, granular cytoplasm; look for Auer rods." },
      { t: "Image B", img: "img/all.jpg", a: 1, src: "Practical 3 blood film",
        id: "Acute lymphoblastic leukaemia (ALL)",
        feat: "Blasts with only a thin rim of cytoplasm and no granules in it: the nucleus fills almost the whole cell (high nuclear-to-cytoplasmic ratio).",
        desc: "Smaller blasts than AML. Never Auer rods, but saying 'no Auer rods' alone is not enough: name what you do see.",
        marks: [{ n: 1, x: 87.2, y: 67.2 }, { n: 1, x: 12.2, y: 22.0 }, { n: 1, x: 46.1, y: 79.8 }, { n: 2, x: 64.3, y: 48.3 }],
        legend: ["Lymphoblast: almost no cytoplasm, no granules.", "Normal lymphocyte for comparison: small, dark, clumped chromatin."],
        w: "Thin rim of cytoplasm, no granules; nucleus fills the cell." },
      { t: "Image C", img: "img/cml.jpg", a: 2, src: "Practical 3 blood film",
        id: "Chronic myeloid leukaemia (CML)",
        feat: "Granulocytes at every stage of maturation together (myelocytes next to mature neutrophils); a very high white cell count.",
        desc: "Mature and immature cells side by side, as if the marrow has spilled into the blood. No block.",
        marks: [{ n: 1, x: 55.2, y: 24.6 }, { n: 2, x: 81.4, y: 49.3 }],
        legend: ["Myelocyte: round nucleus, granules. Normally stays in the marrow.", "Neutrophil: 3–5 lobes. Fully mature."],
        w: "Every stage of granulocyte maturation; very high white count." },
      { t: "Image D", img: "img/cll.jpg", a: 3, src: "Practical 3 blood film",
        id: "Chronic lymphocytic leukaemia (CLL)",
        feat: "Many small, mature lymphocytes with clumped ('soccer-ball') chromatin; smudge cells.",
        desc: "Small dark lymphocytes everywhere; fragile CLL cells crushed into smudge cells when the film was spread.",
        marks: [{ n: 1, x: 61.4, y: 87.5 }, { n: 2, x: 30.1, y: 22.7 }, { n: 2, x: 82.9, y: 54.5 }],
        legend: ["Lymphocyte (the CLL cell): small, mature, 'soccer-ball' chromatin.", "Smudge cell: a fragile CLL cell crushed on spreading."],
        w: "Small mature lymphocytes; smudge cells." },
      { t: "Image E", img: "img/hl.jpg", a: 4, src: "Lecture figure (textbook)",
        id: "Hodgkin lymphoma (HL)",
        feat: "Reed–Sternberg cell: a large cell with two mirror-image nuclei, each with a big nucleolus ('owl eyes').",
        desc: "Lymph node biopsy, not a blood film: one large Reed–Sternberg cell among many small cells.",
        marks: [{ n: 1, x: 35.8, y: 58.4 }, { n: 2, x: 73.0, y: 70.0 }],
        legend: ["Reed–Sternberg cell: two mirror-image nuclei with big nucleoli.", "Small background cells around it."],
        w: "Reed–Sternberg cell: mirror-image 'owl-eye' nuclei." },
      { t: "Image F", img: "img/aml_tb.jpg", a: 0, src: "Lecture figure (textbook)",
        id: "Acute myeloid leukaemia (AML)",
        feat: "Auer rods: needle-shaped, pink-purple rods in the cytoplasm. Here they lie in bundles. Granular cytoplasm.",
        desc: "One blast packed with bundles of Auer rods (a 'faggot cell'). Auer rods only occur in myeloid blasts.",
        marks: [{ n: 1, x: 63, y: 28 }, { n: 2, x: 38, y: 70 }],
        legend: ["Bundle of Auer rods: needle-shaped rods in the cytoplasm.", "The blast's nucleus."],
        w: "Auer rods: needle-shaped rods in the cytoplasm." },
      { t: "Image G", img: "img/all_tb.jpg", a: 1, src: "Lecture figure (textbook)",
        id: "Acute lymphoblastic leukaemia (ALL)",
        feat: "Blasts with only a thin rim of cytoplasm and no granules; the nucleus fills almost the whole cell.",
        desc: "A cluster of lymphoblasts. Compare the pale thin rim here with the granular AML blasts.",
        marks: [{ n: 1, x: 51, y: 49 }, { n: 2, x: 29.6, y: 25 }],
        legend: ["Lymphoblast: the nucleus fills almost the whole cell.", "Thin, pale rim of cytoplasm with no granules."],
        w: "Thin rim of cytoplasm, no granules; nucleus fills the cell." }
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
      { t: "Bone pain, enlarged lymph nodes, liver and spleen", a: 1, w: "ALL: lots of blasts in the blood infiltrate bone, lymph nodes, liver and spleen." },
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
  // Shown as "Round 4" (stored as r5 so the disease-card round keeps key r4).
  r5: {
    name: "Round 4 · The case",
    task: "Read the case, then answer the part your tutor has opened.",
    caseText: "A 5-year-old boy has had three weeks of tiredness, nosebleeds, bruises and fevers that keep coming back. He looks pale and has stopped wanting to walk because his legs hurt. He has enlarged lymph nodes in his neck and an enlarged liver and spleen.",
    table: [["Haemoglobin (g/dL)", "7.1", "11.5–13.5"], ["White cell count (× 10⁹/L)", "38", "5.0–15.0"], ["Neutrophils (× 10⁹/L)", "0.4", "1.5–8.5"], ["Platelets (× 10⁹/L)", "22", "150–400"], ["Blasts in blood (%)", "65", "0"]],
    parts: ["Part i · Name the abnormality", "Part ii · Link to a clinical feature", "Part iii · What disease is this?", "Part iv · Complete remission"],
    // pt = part, o = options, a = right option, w = why
    cards: [
      { pt: 0, t: "Haemoglobin 7.1 g/dL", o: ["Anaemia", "Neutropenia", "Thrombocytopenia"], a: 0, w: "Low haemoglobin: anaemia." },
      { pt: 0, t: "Neutrophils 0.4 × 10⁹/L", o: ["Anaemia", "Neutropenia", "Thrombocytopenia"], a: 1, w: "Low neutrophils: neutropenia." },
      { pt: 0, t: "Platelets 22 × 10⁹/L", o: ["Anaemia", "Neutropenia", "Thrombocytopenia"], a: 2, w: "Low platelets: thrombocytopenia." },
      { pt: 1, t: "Anaemia explains…", o: ["Tiredness and looking pale", "Fevers that keep coming back", "Nosebleeds and bruises"], a: 0, w: "Too little haemoglobin to carry oxygen: tiredness, pallor." },
      { pt: 1, t: "Neutropenia explains…", o: ["Tiredness and looking pale", "Fevers that keep coming back", "Nosebleeds and bruises"], a: 1, w: "Too few neutrophils to fight infection: recurrent fevers." },
      { pt: 1, t: "Thrombocytopenia explains…", o: ["Tiredness and looking pale", "Fevers that keep coming back", "Nosebleeds and bruises"], a: 2, w: "Too few platelets to stop bleeding: nosebleeds, bruising." },
      { pt: 2, t: "Most likely diagnosis?", o: ["Acute myeloid leukaemia (AML)", "Acute lymphoblastic leukaemia (ALL)", "Chronic myeloid leukaemia (CML)"], a: 1, w: "A young child with blasts in the blood and marrow failure: ALL." },
      { pt: 2, t: "Which clue points most to ALL rather than AML?", o: ["His age: 5 years", "The low platelets", "The low haemoglobin"], a: 0, w: "ALL peaks at age 3–7; AML is mostly a disease of older adults. Low counts happen in both." },
      { pt: 3, t: "Treatment first aims for complete remission. What does that mean?", o: ["No blasts left in the blood", "Fewer than 5% blasts in the bone marrow", "Fewer than 20% blasts in the bone marrow"], a: 1, w: "Fewer than 5% blasts in the marrow, with normal counts coming back. (20% is the cut-off for diagnosing acute leukaemia.)" }
    ],
    after: "Exam tip: name the term (anaemia, neutropenia, thrombocytopenia), then link ONE matching symptom to each."
  },
  r4: {
    name: "Round 5 · Disease cards",
    task: "Your disease card is already sorted into quadrants. In each question, tap the right answer.",
    boxes: [
      { n: "Molecular", s: "Cell of origin, lesion, block or not", c: "#2e5aac" },
      { n: "Clinical", s: "Who gets it, what they notice", c: "#2e7048" },
      { n: "Diagnosis", s: "Sample, what you see, confirming test", c: "#c2622d" },
      { n: "Treatment", s: "Aim and main approach", c: "#a6266b" }
    ],
    // b = quadrant, o = three options, a = index of the right option, w = why
    groups: {
      all: { n: "ALL", s: "Acute lymphoblastic leukaemia", cards: [
        { b: 0, t: "Which lineage is blocked?", o: ["No block: the cells still mature", "Myeloid lineage, at the blast stage", "Lymphoid (B or T) lineage, at the blast stage"], a: 2, w: "ALL is a block in the lymphoid lineage: lymphoblasts cannot mature." },
        { b: 0, t: "Where do the blasts build up?", o: ["In the bone marrow, then they spill into the blood", "Only in one lymph node", "Only in the spleen"], a: 0, w: "Blasts keep dividing in the marrow, crowd out normal cells and spill into the blood." },
        { b: 1, t: "Who typically gets it?", o: ["Older adults, median age about 65", "Children aged 3–7", "A 55-year-old man with a big spleen"], a: 1, w: "ALL peaks sharply in early childhood (3–7 years)." },


        { b: 2, t: "Which test result fits ALL blasts?", o: ["MPO and Sudan black B positive", "TdT positive, MPO negative", "Reed–Sternberg cells on biopsy"], a: 1, w: "Lymphoid blasts are TdT positive and MPO negative." },
        { b: 2, t: "What do the blasts look like?", o: ["Auer rods in granular cytoplasm", "Granulocytes at every stage", "Thin rim of cytoplasm, no granules"], a: 2, w: "The nucleus fills almost the whole cell; no granules and never Auer rods." },
        { b: 3, t: "Why is there a CNS-directed phase?", o: ["Most drugs reach the CSF poorly, so blasts can hide there", "To switch off the BCR::ABL1 kinase", "To shrink the spleen"], a: 0, w: "The CNS is a sanctuary site, so methotrexate is given straight into the CSF." },
        { b: 3, t: "After complete remission, why continue for about 2 years?", o: ["To prevent blast crisis", "Remission is not cure: hidden leukaemic cells remain", "To bring the calcium down"], a: 1, w: "Leukaemic cells too few to see can remain; stopping early lets them regrow (relapse)." }
      ]},
      cml: { n: "CML", s: "Chronic myeloid leukaemia", cards: [
        { b: 0, t: "Is there a differentiation block?", o: ["Yes, at the blast stage", "No: the cells still mature", "Only in lymphoid cells"], a: 1, w: "Chronic leukaemia has no block: mature granulocytes are made, just far too many." },
        { b: 0, t: "What does the BCR::ABL1 gene make?", o: ["A protein that blocks maturation", "Antibodies (paraprotein)", "A tyrosine kinase that is always switched on"], a: 2, w: "The always-on kinase keeps telling the cells to grow." },
        { b: 1, t: "A 55-year-old has abdominal fullness and weight loss. Key sign?", o: ["Massive splenomegaly", "A painless lump in the neck", "Bone pain and limping"], a: 0, w: "The spleen fills with granulocytes and becomes massive." },
        { b: 1, t: "Years later the marrow has 30% blasts. This is…", o: ["The chronic phase", "Blast crisis", "Complete remission"], a: 1, w: "Blast crisis: CML transforms into an acute leukaemia (≥20% blasts)." },
        { b: 2, t: "What does the blood film show?", o: ["Very high white count, granulocytes at every stage", "Mostly blasts with Auer rods", "Small mature lymphocytes and smudge cells"], a: 0, w: "Mature and immature granulocytes side by side." },
        { b: 2, t: "Which result confirms it?", o: ["TdT positive blasts", "Philadelphia chromosome t(9;22) / BCR::ABL1", "Lymph node biopsy"], a: 1, w: "Philadelphia chromosome t(9;22) makes the BCR::ABL1 fusion gene." },
        { b: 3, t: "How does imatinib work?", o: ["It kills blasts hiding in the CSF", "It replaces the marrow with the patient's own stem cells", "It blocks the kinase's ATP-binding site, switching the signal off"], a: 2, w: "Imatinib is a tyrosine kinase inhibitor that blocks BCR::ABL1." }
      ]},
      hl: { n: "HL", s: "Hodgkin lymphoma", cards: [
        { b: 0, t: "Which is the cancer cell?", o: ["Reed–Sternberg cell", "Plasma cell", "Myeloblast"], a: 0, w: "A few large Reed–Sternberg cells among many normal small cells." },
        { b: 1, t: "Typical patient?", o: ["A child aged 3–7 with bone pain", "A young adult with a painless lump in the neck", "An older adult with bone pain and high calcium"], a: 1, w: "Painless enlarged lymph node, often in the neck, in a young adult." },
        { b: 1, t: "How does it spread?", o: ["Through the CSF", "Straight to the bone marrow", "From one lymph node to the next, in order"], a: 2, w: "Orderly spread to the adjacent lymph node group." },
        { b: 2, t: "Which sample makes the diagnosis?", o: ["Lymph node biopsy", "Blood film", "Bone marrow aspirate"], a: 0, w: "A lymphoma is a tumour of the lymph node, so the node is biopsied." },
        { b: 2, t: "What does the Reed–Sternberg cell look like?", o: ["Small cell, nucleus fills the cell", "Large cell, two mirror-image nuclei ('owl eyes')", "Needle-shaped rods in the cytoplasm"], a: 1, w: "Large cell with two mirror-image nuclei, each with a big nucleolus." },
        { b: 3, t: "First-line treatment?", o: ["Imatinib", "Intrathecal methotrexate", "ABVD chemotherapy"], a: 2, w: "ABVD is the first-line chemotherapy regimen." }
      ]},
      aml: { n: "AML", s: "Acute myeloid leukaemia", cards: [
        { b: 0, t: "Which lineage is blocked?", o: ["Myeloid lineage, at the blast stage", "Lymphoid (B or T) lineage, at the blast stage", "No block: the cells still mature"], a: 0, w: "AML is a block in the myeloid (granulocyte/monocyte) lineage." },
        { b: 0, t: "What does the block cause?", o: ["Granulocytes at every stage pile up", "Blasts pile up; few mature cells are made", "Plasma cells fill the marrow"], a: 1, w: "Blasts accumulate in the marrow and no mature cells of that lineage are made." },
        { b: 1, t: "Who typically gets it?", o: ["Children aged 3–7", "Young adults with a neck lump", "Older adults, median age about 65"], a: 2, w: "Incidence rises with age; the main acute leukaemia of adults." },
        { b: 1, t: "Where do the symptoms come from?", o: ["Marrow failure: anaemia, infections, bleeding", "A massively enlarged spleen", "A painless lump in the neck"], a: 0, w: "Blasts crowd out normal blood cell production." },
        { b: 2, t: "What might you see inside the blasts?", o: ["Thin rim of cytoplasm, no granules", "Auer rods", "Two mirror-image nuclei"], a: 1, w: "Auer rods: needle-shaped rods in the cytoplasm, only in myeloid blasts." },
        { b: 2, t: "Which test result fits AML blasts?", o: ["TdT positive, MPO negative", "Reed–Sternberg cells on biopsy", "MPO and Sudan black B positive"], a: 2, w: "Myeloid blasts are MPO and Sudan black B positive." },
        { b: 3, t: "What is the first aim of treatment?", o: ["Complete remission: fewer than 5% blasts in the marrow", "Switch off the BCR::ABL1 kinase", "Shrink the lymph nodes one by one"], a: 0, w: "Induction chemotherapy aims for complete remission." }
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
window.schemeHtml = r => !r.scheme ? "" : `<div class="scheme"><h3>Check yourself</h3><p class="sany">Answer in your head first, then tap. The answer appears after 10 seconds.</p>${r.scheme.map(x=>`<div class="sqbox"><p class="sq">${window.esc(x.q)}</p><button type="button" class="showans">Show answer</button><div class="ansbody" hidden><ul>${x.a.map(t=>`<li>${window.esc(t)}</li>`).join("")}</ul>${x.note?`<p class="snote">${window.esc(x.note)}</p>`:""}</div></div>`).join("")}</div>`;

// Figure with numbered labels (hidden until "Show labels"); click the image to enlarge.
window.figHtml = (c, big) => {
  const e = window.esc;
  const mk = (c.marks || []).map(m => `<span class="pin" style="left:${m.x}%;top:${m.y}%">${m.n}</span>`).join("");
  const lg = (c.legend || []).map((t, i) => `<li><span class="pin s">${i + 1}</span>${e(t)}</li>`).join("");
  return `<div class="figw${big ? " big" : ""}"><div class="fig" data-img="${e(c.img)}" data-t="${e(c.t + ": " + (c.id || ""))}" title="Click to enlarge"><img src="${e(c.img)}" alt="${e(c.t)}">${mk}</div>`
    + (lg ? `<button type="button" class="lbtn">Show labels</button><ol class="legend" hidden>${lg}</ol>` : "")
    + (c.src ? `<p class="src">${e(c.src)}</p>` : "")
    + (c.feat ? `<div class="lbtext" hidden><p><b>What to look for:</b> ${e(c.feat)}</p>${c.desc ? `<p class="lbd">${e(c.desc)}</p>` : ""}</div>` : "") + `</div>`;
};

// One delegated handler for both pages: think timer, labels, lightbox.
(() => {
  if (typeof document === "undefined") return;
  document.addEventListener("click", ev => {
    const sb = ev.target.closest(".showans");
    if (sb) {
      ev.stopPropagation();
      const box = sb.nextElementSibling;
      if (sb.dataset.state === "open") { box.hidden = true; sb.dataset.state = ""; sb.textContent = "Show answer"; return; }
      if (sb.dataset.state === "wait") return;
      let n = 10; sb.dataset.state = "wait"; sb.classList.add("wait");
      sb.innerHTML = `<span class="spin"></span> Think… ${n}`;
      const t = setInterval(() => {
        n--;
        if (n > 0) { sb.innerHTML = `<span class="spin"></span> Think… ${n}`; return; }
        clearInterval(t); sb.classList.remove("wait"); sb.dataset.state = "open"; sb.textContent = "Hide answer"; box.hidden = false;
      }, 1000);
      return;
    }
    const lb = ev.target.closest(".lbtn");
    if (lb) {
      ev.stopPropagation();
      const w = lb.closest(".figw"), on = !w.classList.contains("labels");
      w.classList.toggle("labels", on); lb.nextElementSibling.hidden = !on; lb.textContent = on ? "Hide labels" : "Show labels";
      return;
    }
    const f = ev.target.closest(".fig");
    if (f && f.closest("#lightbox")) {
      ev.stopPropagation();
      const g = f.closest(".lbgrid"), z = !g.classList.contains("zoom");
      g.classList.toggle("zoom", z);
      const h = document.querySelector("#lightbox .zhint"); if (h) h.textContent = z ? "Click the image again to zoom out" : "Click the image to zoom in";
      return;
    }
    // host tally thumbnails: open the same big view for that picture
    const th = ev.target.closest("img.th");
    if (th && !f) {
      const c = (((window.SORT || {}).r2 || {}).cards || []).find(x => x.img === th.getAttribute("src"));
      if (c) {
        ev.stopPropagation();
        let tmp = document.getElementById("thfig");
        if (!tmp) { tmp = document.createElement("div"); tmp.id = "thfig"; tmp.hidden = true; document.body.appendChild(tmp); }
        tmp.innerHTML = window.figHtml(c, true);
        openLB(tmp.querySelector(".fig"));
        return;
      }
    }
    if (f) {
      ev.stopPropagation();
      openLB(f);
      return;
    }
    if (ev.target.closest(".lbx") || ev.target.id === "lightbox") { document.getElementById("lightbox").className = ""; }
  }, true);
  function openLB(f) {
    {
      const w = f.closest(".figw"), on = w.classList.contains("labels");
      let bx = document.getElementById("lightbox");
      if (!bx) { bx = document.createElement("div"); bx.id = "lightbox"; document.body.appendChild(bx); }
      const lg = w.querySelector(".legend"), tx = w.querySelector(".lbtext");
      bx.innerHTML = `<div class="lbin"><p class="lbt">${f.dataset.t}</p><div class="figw big lbgrid${on ? " labels" : ""}"><div class="lbimg">${f.outerHTML}<p class="zhint">Click the image to zoom in</p></div><div class="lbside">${tx ? tx.innerHTML : ""}${lg ? `<button type="button" class="lbtn">${on ? "Hide labels" : "Show labels"}</button>${lg.outerHTML.replace(" hidden", on ? "" : " hidden")}` : ""}</div></div><button type="button" class="lbx">Close</button></div>`;
      bx.scrollTop = 0;
      // fit the image as large as the screen allows (keeps the label pins aligned)
      const im = bx.querySelector(".lbgrid .fig img"), fit = () => { if (im.naturalWidth) bx.querySelector(".lbgrid").style.setProperty("--ar", im.naturalWidth / im.naturalHeight); };
      if (im) { im.complete ? fit() : im.addEventListener("load", fit); }
      bx.className = "on";
    }
  }
  document.addEventListener("keydown", ev => { if (ev.key === "Escape") { const b = document.getElementById("lightbox"); if (b) b.className = ""; } });
})();

window.caseHtml = r => !r.caseText ? "" : `<div class="case"><p>${window.esc(r.caseText)}</p><table><tr><th>Test</th><th>Result</th><th>Normal</th></tr>${r.table.map(x=>`<tr><td>${window.esc(x[0]).replace(/ \((.*)\)$/,'<span class="unit">$1</span>')}</td><td><b>${window.esc(x[1])}</b></td><td>${window.esc(x[2])}</td></tr>`).join("")}</table></div>`;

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
