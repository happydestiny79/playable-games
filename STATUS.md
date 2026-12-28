# Status — The Chronical Post Office series (Launch Day Letter)

_Updated: 2026-12-28 by Hermes_

## Live URL

- Launcher: https://happydestiny79.github.io/playable-games/
- Job 2 (this slice): https://happydestiny79.github.io/playable-games/games/launch-day-letter/
- Job 1 (stable): https://happydestiny79.github.io/playable-games/games/time-post-office/
- Source of truth: `main`; this file is updated in the same PR as the change.

## What's playable

- Job 2 full loop: title → letter → three sources → letter → delivery → museum label → sealed exhibit, with four badges and teacher notes.
- Job 1 full loop: same core loop in the 1889 Florida railroad setting.
- Not playable yet: unified job picker/content-pack engine; third job; teacher dashboard; recorded audio.

## Test results

- Branch full loop: Playwright at 390×844 @2x touch and 1440×900, including a deliberate wrong answer and correct retry.
- Live full loop: the same script against the live GitHub Pages URL.
- Console/page errors: 0 observed on branch and live, phone and desktop; the workflow fails on any.
- Screenshots: title and completion at both viewports; each is non-blank (minimum 12 colors, >2% non-white).
- CI run: https://github.com/happydestiny79/playable-games/actions/runs/52241093523 (green; branch and live full loops).
- Screenshots artifact: https://github.com/happydestiny79/playable-games/actions/runs/52241093523/artifacts/18027214595 (`shots`; branch + live; phone 390×844 @2x and desktop 1440×900; title + completion).
- Ready gate: live URL loads ✅; CI tests ✅; full loop ✅.
- Device: not device-tested yet; CI viewport tests only.

## Known bugs

- No real-device pass; the phone check is a 390×844 browser viewport, not a hardware phone.
- No recorded audio or music; read-aloud is browser speech synthesis.
- No full screen-reader/accessibility audit.
- Writing checks are keyword/pattern checks, not teacher-reviewed.
- Job code is duplicated between Job 1 and Job 2; no shared engine/content pack.
- The launcher card displays the Job 2 slug (`launch-day-letter`) as its title; the game page itself has the correct title.

## Next step

Review and merge this PR, then use the `Ready for playtest` issue for the first real phone/tablet pass; after that, build the shared content-pack engine and Job 3.