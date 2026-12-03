# AGENTS.md — for any coding agent (Codex, Claude Code, Cursor, …)

This repository turns a recorded talk or to-camera takes into a polished talk-show-style film, covers, and
posts for 小红书 / 抖音 / 视频号 (and YouTube / B站 for the horizontal version).

The person using you may have never used a terminal. Do the technical work yourself; ask them only to record,
choose, and approve.

## First thing, every new machine
Run `bash scripts/setup.sh`. It installs whatever is missing (Node.js 18+, ffmpeg, npm packages) and does a test
render. Do not ask the person to install anything by hand. The only thing they may need to do is type their
computer password when an installer asks — tell them that before you start. On Windows run it in Git Bash; after
winget installs, reopen the terminal and run it again.

Then show them `out/demo-preview.mp4` and `out/cover-3x4.jpg`.

## Then follow, in order
1. `docs/QUICKSTART.zh.md` — the 8 steps from the person's side. Step 3 is the one question to ask:
   竖屏 (default), 横屏, or both.
2. `SKILL.md` — the editing playbook and the style rules (subtitle band, chapter strip, punch-ins, cards, B-roll).
3. `docs/PUBLISH.md` — covers, copy limits, the upload copy, and per-platform publishing notes.

## Rules that are easy to miss
- Always render a half-size preview first (`--scale=0.5`); full resolution only after the person says yes.
- Recordings stay on the machine: transcribe locally, never upload audio to a service.
- English words in Chinese subtitles get their Chinese meaning in full-width brackets the first time.
- Covers and B-roll: no QR codes, no other platforms' logos, no children's faces.
- Publishing is public. Fill everything in, then let the person look and say yes before you click 发布 / 发表.
- If you need to change the person's browser settings (remote debugging for big uploads), ask them to do it and
  to turn it off afterwards.
