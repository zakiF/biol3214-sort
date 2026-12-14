# Sort it: live warm-up (Slido-style)

Students scan a QR code, sort cards on their phones, and the instructor screen shows
the class's answers live. Answers stay hidden from students until the instructor
presses **Reveal answers**.

| File | What it is |
|---|---|
| `index.html` | Student page (phones). Anonymous: no names collected. |
| `host.html` | Instructor screen (projector). Google sign-in, instructor account only. |
| `common.js` | The card content for all four rounds. Edit cards here. |
| `img/` | Images for Round 2. |
| `firebase-config.js` | Your Firebase project's web config (paste it in). |
| `database.rules.json` | Who can read/write what. Paste into Firebase console. |

## How it syncs

Firebase Realtime Database pushes each change to every open screen as it happens
(well under a second), so nothing polls every 2 seconds.

- Students write only their own answer: `sessions/<code>/responses/<round>/<their id>`.
- Only the instructor account can switch rounds, reveal answers, read results or clear a round.
- Once a round is revealed, the database refuses further student changes to it.

## One-time setup (about 10 minutes)

1. Go to https://console.firebase.google.com, **Add project** (Analytics not needed).
2. **Build > Realtime Database > Create database**. Location: Singapore (asia-southeast1). Start in **locked mode**.
3. **Rules** tab: paste `database.rules.json`, replace each `INSTRUCTOR_EMAIL_HERE`
   with the Google account you will run the session from, then **Publish**.
4. **Build > Authentication > Get started**. Enable **Anonymous** and **Google**.
5. **Project settings > Your apps > Web (</>)**: register an app, copy the config
   into `firebase-config.js` (apiKey, authDomain, databaseURL, projectId, appId).
6. Host the folder (GitHub Pages or Firebase Hosting), then in
   **Authentication > Settings > Authorized domains** add the hosting domain
   (for example `yourname.github.io`).

## Running the session

1. Open `host.html` on the lecture PC and sign in. Press **Full-screen QR**.
2. **Round 1 · Block or no block?** (individual, about 2 min): 6 diseases into 4 boxes.
3. **Round 2 · Spot it** (individual, about 2 min): 7 images (4 practical blood films, textbook AML and ALL films, a Reed–Sternberg cell)
   into 5 disease boxes. Click an image to enlarge; "Show labels" shows the annotations.
4. **Round 3 · Which disease?** (individual, about 4 min): 13 exam facts into the 6 disease boxes.
   Reveal before moving on.
5. **Round 4 · The case** (individual, about 8 min): a parallel version of the exam ALL case
   (5-year-old boy, blood count table), answered part by part: i) name the abnormality,
   ii) link to a clinical feature, iii) what disease, iv) complete remission. Use **Next part**
   / **Previous part** on your screen; phones show only the current part. Reveal each part, discuss, then move on.
6. **Round 5 · Disease cards** (4 groups, about 10 min): each phone asks "Which disease is your
   group building?" (ALL, CML, HL or AML). The card is already sorted into molecular, clinical,
   diagnosis and treatment; each question has 3 options and students tap the right one (options
   are shuffled per phone). The instructor screen shows a disease × quadrant grid with the votes.
7. **Hide live counts** if you don't want the room to see the majority answer early.
8. **Reveal answers**: phones show ticks, crosses, score and explanations; your screen marks each
   card and lists the three most-missed.
9. **Clear this round** (tap twice) wipes answers for a fresh group.

Several classes at once: add `?s=group-b` to both links, for example
`host.html?s=group-b`. The QR code on the host screen includes it.
