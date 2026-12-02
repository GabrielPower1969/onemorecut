# onemorecut

Theme for vertical (1080x1920) talking-head films in Remotion, plus the editing skill (`SKILL.md`, Chinese).
This folder is also a Claude Code skill: `SKILL.md` must keep its front matter (`name: onemorecut`).

## Commands
```bash
npm install                 # or link node_modules to a shared env; it is git-ignored
npm run sample              # scripts/make-sample.sh: stand-in demo media (ffmpeg testsrc), never overwrites
npm run check               # tsc --noEmit
npm run preview             # half-size demo render: out/demo-preview.mp4
npm run render              # full demo render: out/demo.mp4
docker compose up           # same render in a Linux container
```

## Map
- `theme/tokens.ts` colours and font stack (one brand colour, one accent).
- `theme/time.ts` `pop`, `ramp`, `inOut`, FPS 30.
- `theme/subrun.ts` subtitle runs: the band stays up while lines follow each other within 10 frames.
- `theme/chrome.tsx` `SubBand`, `ChapterBar`, layout constants `BAND`, `BAR`.
- `theme/stage.tsx` `Speaker`, `cameraZoom` + `ZOOMS`, `Card`, `Chip`, `RollView`, `JoinCard`, `Glass`, `In`, `Label`.
- `demo/src/` a 12 s composition using every piece; media in `demo/public/` (git-ignored except `.gitkeep`).
- `docs/screenshots/` README images: only the author on screen.

## Invariants
- Frame is 1080x1920; subtitle band top 1392, height 152; chapter strip under it.
- The speaker's mouth stays at least 60 px above the band at the closest framing (`Speaker` lift + `mouth` origin).
- Cards sit above the head and in front of the speaker (zIndex 4); B-roll (8) and join cards (9) cover everything below the chrome (20).
- B-roll media is always muted. No channel tag on the band (tried and dropped).
- Render a half-size preview and check frames at joins and close-ups before a full render.

## Verify
`npm run check`, then `npm run preview` and look at frames 1 s, 4 s, 6 s, 7.3 s, 9 s (one per piece).
Docker path: not yet run on Linux (no Docker on the author's Mac when this was written).
