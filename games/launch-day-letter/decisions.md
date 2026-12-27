# Decisions — The Launch Day Letter

## Scope

- Build the second vertical slice: one eight-minute Florida job set in Titusville in 1969, during the Apollo 11 launch.
- Core loop: read a letter → investigate three sources → write a short reply → write a museum label → complete an exhibit.
- Content is Florida-first and spans an earlier Florida job (railroads, 1889) and this space-age job (1969).
- Nia and Eli are fictional characters. The letter is a story; the rocket drawing is based on 1969 photographs of the Saturn V, and the map is a stylized map of Florida. Apollo 11 launched on July 16, 1969. The game says this explicitly.

## Grade band and text

- Target text complexity: grade 4, with supports for grade 3 and extension opportunities for grade 5.
- Keep sentences short, use read-aloud, and provide a word bank and hint.
- The writing task is short (one letter and one museum label), not an essay.

## Assessment

- Source questions are multiple-choice with retry and explanatory feedback; no permanent fail.
- The letter check looks for a greeting (“Dear Eli”), one source fact (rocket/launch/moon/Titusville/Kennedy Space Center), and a closing that includes Nia.
- The label check requires a substantive sentence and a word indicating what the artifact is or what it shows (letter/artifact/shows/tells/source/rocket/moon/launch/space/Titusville/Kennedy/Merritt).
- These are lightweight checks for a vertical slice, not a claims-about-learning assessment system.

## Technical choices

- Separate static game folder so Job 1 remains stable and deployable. Each job is a self-contained slice with its own `index.html`, `styles.css`, `app.js`, README, decisions, and audit.
- Distinct `localStorage` key (`chronical-post-office-launch-v1`) so Job 2 does not read or overwrite Job 1 progress.
- Shared visual language from the bright storybook redesign: same CSS, rounded cards, inline SVG scenes, and a completion seal/badges.
- Static HTML, CSS, and vanilla JavaScript. No build step or runtime framework, so GitHub Pages can serve it directly.
- Single-page app with screens rather than a backend.
- Mobile-first layout, keyboard access, focus management, text-size control, and reduced-motion support.
- Read-aloud uses the browser's speech synthesis for the letter only; recorded narration is a later polish item.

## Visual direction

- Bright storybook palette with rounded cards, strong inline SVG scenes, and a completion seal; no stock assets.
- New scenes: a Saturn V rocket at a launch pad, a Florida map with Titusville and the Kennedy Space Center, a mini postal plane for delivery, and a rocket title illustration.
- Keep the illustration style consistent across future jobs so the game feels like one world.

## Deliberately not in this slice

- A unified job picker or shared content-pack engine. Each job is currently a separate static folder; a shared engine would reduce duplication as the series grows.
- More historical eras or grade bands.
- A teacher dashboard, accounts, or standards-reporting.
- Full audio narration, original music, or a large custom illustration set beyond the inline SVG scenes.
- Branching narrative or a large content library.

## Next logical steps

1. Add a shared engine/content pack and job picker if the series grows beyond a few jobs.
2. Replace the lightweight writing checks with a teacher-reviewed rubric or short constructed-response review.
3. Add recorded narration and a consistent illustration set.
4. Test on real tablets and Chromebooks; tune reading load and writing time.