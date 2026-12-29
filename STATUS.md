# Status — Game Launcher (playable-games)

_Updated: 2026-12-29 by Hermes_

## Live URL

- Launcher: https://happydestiny79.github.io/playable-games/
- Job 2 standalone: https://happydestiny79.github.io/launch-day-letter/
- Job 1: https://happydestiny79.github.io/playable-games/games/time-post-office/
- Source of truth: `main`; this file is updated in the same PR as the change.

## What's playable

- Job 1 full loop: 1889 Florida railroad job, in the launcher subfolder.
- Job 2 now lives in its own repo; the launcher card points to the standalone live URL and the old `games/launch-day-letter/` folder is removed in this PR.
- Other launcher games remain playable from their cards.
- Not playable yet: unified job picker/content-pack engine; third job; teacher dashboard; recorded audio.

## Test results

- Launcher card: this PR updates the title to "The Launch Day Letter" and the href to the standalone live URL; verify the live hub with a cache-busting query after merge.
- Game gate: the standalone `launch-day-letter` repo is green — run 52451751101, branch + live full loops at 390×844 @2x and 1440×900, 4 badges, 0 console errors, non-blank screenshots.
- The old playable-games full-loop CI slice is retired; the game now has its own gate in `launch-day-letter`.
- Ready gate: not applicable to the launcher hub; the standalone game is ready (see its STATUS/issue).
- Device: not device-tested yet; CI viewport tests only.

## Known bugs

- No real-device pass for the launcher/hub; phone checks are browser viewports if tested.
- No recorded audio/music for the hub; game read-aloud is browser speech synthesis.
- No full screen-reader/accessibility audit for the hub.
- The launcher has no unified job picker/content-pack engine; jobs are separate folders/repos.

## Next step

After this PR merges and the live hub card is verified, keep the standalone `Ready for playtest` issue as the playtest queue; the next content slice is the shared engine/Job 3.