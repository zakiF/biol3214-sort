# Sort it: live warm-up (Slido-style)

Students scan a QR code, sort cards on their phones, and the instructor screen shows
the class's answers live. Answers stay hidden from students until the instructor
presses **Reveal answers**.

| File | What it is |
|---|---|
| `index.html` | Student page (phones). Anonymous: no names collected. |
| `host.html` | Instructor screen (projector). Google sign-in, instructor account only. |
| `common.js` | The card content for both rounds. Edit cards here. |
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
2. Students scan and sort. Watch the "joined / finished" count.
3. **Hide live bars** if you don't want the room to see the majority answer early.
4. Press **Reveal answers**: students' phones show ticks, crosses, their score and the
   explanations; your screen shows % correct per card and the three most-missed cards.
5. Press **Round 2**: every phone switches round.
6. **Clear this round** (tap twice) wipes answers for a fresh group.

Several classes at once: add `?s=group-b` to both links, for example
`host.html?s=group-b`. The QR code on the host screen includes it.
