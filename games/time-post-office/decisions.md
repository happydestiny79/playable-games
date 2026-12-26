# Decisions — The Chronical Post Office

## Scope

- Build one vertical slice, not a full course: a single eight-minute Florida job with one core loop.
- Core loop: read a letter → investigate three sources → write a short reply → write a museum label → complete an exhibit.
- Content is Florida-first: Cypress Grove, Florida, 1889; a railroad depot and a rail line toward Jacksonville.
- The child character and the town are fictional; the source types and historical context are grounded in the era. The game says this explicitly.

## Grade band and text

- Target text complexity: grade 4, with supports for grade 3 and extension opportunities for grade 5.
- Keep sentences short, use read-aloud, and provide a word bank and hint.
- The writing task is short (one letter and one museum label), not an essay.

## Assessment

- Source questions are multiple-choice with retry and explanatory feedback; no permanent fail.
- The letter check looks for a greeting, one source fact (railroad/train/depot/tracks/goods), and a closing.
- The label check requires a substantive sentence and a word indicating what the artifact is or shows.
- These are lightweight checks for a vertical slice, not a claims-about-learning assessment system.

## Technical choices

- Static HTML, CSS, and vanilla JavaScript. No build step or runtime framework, so GitHub Pages can serve it directly.
- Single-page app with screens rather than a backend.
- Progress and completed state are stored in `localStorage`; no accounts or teacher dashboard in this slice.
- Mobile-first layout, keyboard access, focus management, text-size control, and reduced-motion support.
- Read-aloud uses the browser's speech synthesis for the letter only; recorded narration is a later polish item.

## Visual direction

- Bright storybook palette with rounded cards, strong inline SVG scenes, and a completion seal; no stock assets.
- Keep the illustration style consistent across future jobs so the game feels like one world.

## Deliberately not in this slice

- More historical eras or grade bands.
- A teacher dashboard, accounts, or standards-reporting.
- Full audio narration, original music, or a large custom illustration set beyond the inline SVG scenes.
- Branching narrative or a large content library.

## Next logical steps

1. Add a second Florida job and a simple content/content-pack structure.
2. Replace the lightweight writing checks with a teacher-reviewed rubric or short constructed-response review.
3. Add recorded narration and a consistent illustration set.
4. Test on real tablets and Chromebooks; tune reading load and writing time.
