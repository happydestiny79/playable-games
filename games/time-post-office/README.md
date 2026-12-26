# The Chronical Post Office

A web-based time-travel history game for grades 3–5. This is the first vertical slice: one eight-minute Florida job that combines social studies, reading, and short writing.

## The job

Lottie, a ten-year-old in the fictional Florida town of Cypress Grove, 1889, wants to write to her cousin Minnie in Jacksonville but does not know what to say about her town. The player is a junior courier for the Chronical Post Office, a secret mail service that runs between moments.

The player:

1. Reads Lottie's letter.
2. Investigates three sources: the letter, an illustration of a train at a depot, and a map of a railroad line.
3. Answers a short source-detective question for each source.
4. Helps Lottie write a short letter to Minnie.
5. Writes a museum label and seals the exhibit.

The letter is a fictional story set in a realistic historical context. The photograph is an illustration based on period sources; the map marks Cypress Grove as a fictional town on a railroad line.

## What is included

- One complete core loop: letter → sources → written reply → museum exhibit.
- Three sources with multiple-choice source questions, gentle retry, and short explanatory feedback.
- A guided letter-writing screen with a word bank, hint, and a check for a greeting, one source fact, and a closing.
- A museum-label task with a short content check.
- Read-aloud for Lottie's letter (browser speech synthesis).
- Text-size control (A+).
- Progress saved in `localStorage`; a completed job can be replayed.
- Responsive mobile-first layout and keyboard-accessible controls.
- Teacher notes and Florida B.E.S.T. standards on the completion screen.

## Standards notes

The job is written at grade 4 complexity, with supports that can help grade 3 students and extension opportunities for grade 5.

- Social studies: primary and secondary sources; chronology; geography/transportation; Florida history.
- ELA: key details and text-dependent questions; citing evidence; short friendly/informative letter writing.

The completion screen lists `SS.3.A.1.1`, `SS.4.A.1.1`, and `SS.5.A.1.1` (analyze primary and secondary sources) and describes the ELA reading/writing connections. Teachers should map these to their district's current standards and any required local additions.

## Files

- `index.html` — page shell and stylesheet/script links.
- `styles.css` — visual design, layout, responsive rules, reduced-motion support.
- `app.js` — content, state, rendering, checks, speech, and storage.

No build step or runtime dependencies are required. Google Fonts is loaded from the Google Fonts CDN; the game falls back to system fonts if it is unavailable.

## Hosting

This folder is part of the public `happydestiny79/playable-games` repository, which is served by GitHub Pages. The game is available at:

`https://happydestiny79.github.io/playable-games/games/time-post-office/`

To update it, commit and push to `main`; GitHub Pages rebuilds the site.
