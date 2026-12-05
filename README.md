<picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/banner-dark.svg"><img alt="onemorecut: turn to-camera takes into a vertical film that looks like a two-camera talk show." src="docs/readme/banner-light.svg" width="100%"></picture>

<p align="center">
  <img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-008FFE">
  <img alt="Remotion 4" src="https://img.shields.io/badge/Remotion-4.0.543-008FFE">
  <img alt="1080x1920 vertical" src="https://img.shields.io/badge/output-1080×1920-EE6445">
  <img alt="Claude Code skill" src="https://img.shields.io/badge/playbook-Claude%20Code%20skill-EE6445">
</p>

> 第一次用？中文一步一步教程：[docs/QUICKSTART.zh.md](docs/QUICKSTART.zh.md)

## 1 · What it is

**You recorded yourself talking to the camera and want it to look like a real show on a phone screen. onemorecut is a set of [Remotion](https://www.remotion.dev) pieces that do that: subtitles that never cover your mouth, a chapter strip, camera punch-ins, glass info cards, event photos and covers.**

Before: one static shot of a face, with subtitles that blink and cover the mouth. After: a vertical film that cuts between framings like a two-camera talk show, shows the key point in a card above your head as you say it, and hides every join between takes. It comes with the editing playbook (`SKILL.md`, a Claude Code skill, in Chinese) that says how to cut cleanly and to check a half-size preview before the full render.

<img alt="Four frames from a real film made with onemorecut: a card whose points pop in, a card with a keyword chip, a join card between takes, a card with a big number. Each has the subtitle band and chapter strip at the bottom." src="docs/readme/shot-main.jpg" width="100%">

<sub>Frames from the first real film, the CITANZ Christchurch 2026 review (<code>docs/screenshots/</code>).</sub>

## 2 · Architecture

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/architecture-dark.svg"><img alt="Architecture: your footage (take.mp4, optional cut-out matte, photos and clips, subtitles and chapters) feeds the theme (stage.tsx, chrome.tsx, slides.tsx and cover.tsx, tokens.ts), which renders out/demo.mp4, a half-size preview, covers and an upload copy." src="docs/readme/architecture-light.svg" width="100%"></picture>

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/flow-dark.svg"><img alt="The playbook: record, transcribe locally, cut on quiet valleys, check every cut by ear, lay out one idea per screen, preview at half size before the full render." src="docs/readme/flow-light.svg" width="100%"></picture>

## 3 · Screenshots

**The demo, rendered on 2026-12-05.** `npm run sample` makes stand-in media with ffmpeg (a test pattern as the “speaker”, a test card as the photo), so the demo runs with no footage of your own. Swap in your `take.mp4` and `photo.jpg` and the same layout wraps your face.

<img alt="Five frames of the demo render: welcome subtitle, a 'Three things' card, a framed B-roll photo with a glass label, a join card, a '2027' card" src="docs/readme/shot-demo.jpg" width="100%">

**Covers from one component** (`theme/cover.tsx`, `npm run covers`): scene photo, cut-out speaker, two big slanted lines, an accent banner, in 3:4, 9:16 and 16:9.

<img alt="Three covers in 3:4, 9:16 and 16:9" src="docs/screenshots/covers.jpg" width="100%">

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/stats-dark.svg"><img alt="284 lines of theme code in 7 files, 12 React components, 2 colours to change, 35 seconds for the half-size preview of the 12-second demo. Lines per file: stage.tsx 119, cover.tsx 45, chrome.tsx 43, slides.tsx 37, subrun.ts 22, time.ts 10, tokens.ts 8." src="docs/readme/stats-light.svg" width="100%"></picture>

<details><summary><b>Every piece of the theme</b></summary>

| Piece | File | What it does |
|---|---|---|
| Subtitle band | `theme/chrome.tsx` `SubBand` | One full-width translucent band, plain bold white text. Stays up across a run of lines, so it never blinks. |
| Chapter strip | `theme/chrome.tsx` `ChapterBar` | Previous, current and next chapter under the subtitles; the current one fills with the accent colour. |
| Speaker | `theme/stage.tsx` `Speaker` | A 16:9 take filling a 9:16 frame, lifted so the mouth sits well above the subtitles. Optional person matte (VP9 with alpha) laid over it. |
| Punch-ins | `theme/stage.tsx` `cameraZoom` | One framing per beat (wide, close, mid, closer), 9 eased frames, then a slow drift. The zoom grows around the mouth. |
| Beat card | `theme/stage.tsx` `Card` | Frosted-glass card above the head: kicker, title or big number, points that pop in as they are said. |
| B-roll | `theme/stage.tsx` `RollView` | An event photo or clip over the speaker for a line or two, muted, with a glass label. Wide group shots become a framed print. |
| Join card | `theme/stage.tsx` `JoinCard` | Full-frame chapter card over the join of two takes, so the end of a take (a raised hand) is never seen. |
| Slides + speaker | `theme/slides.tsx` `SlideOverSpeaker` | For a talk with slides: speaker fills the lower half, the 16:9 slide is a card above the head (no corner picture-in-picture). |
| Cover | `theme/cover.tsx` `Cover` | Thumbnail in 3:4, 9:16 and 16:9 from one component. |

Colours live in `theme/tokens.ts`: one brand colour (`#008FFE`) and one accent (`#EE6445`). Change them there and nothing else.

</details>

## 4 · Install

```bash
git clone https://github.com/GabrielPower1969/onemore-cut.git && cd onemorecut
npm install
npm run sample      # stand-in media in demo/public (or drop in your own take.mp4 and photo.jpg)
npm run preview     # half size, fast: out/demo-preview.mp4
npm run render      # full 1080x1920: out/demo.mp4
npm run studio      # edit live in the browser
```

<img alt="Terminal: npm install adds 245 packages, npm run sample makes photo.jpg and take.mp4, npm run preview renders 360 frames to out/demo-preview.mp4, 371.9 kB" src="docs/readme/terminal.svg" width="100%">

Never used a terminal? Open the folder in Claude Code or Codex and say “read AGENTS.md and set me up”, or run `bash scripts/setup.sh` yourself: it installs Node.js and ffmpeg if they are missing, then renders the demo. With Docker, `docker compose up` renders the demo to `out/`.

| You need | Version | Why |
|---|---|---|
| Node.js | 18+ | Remotion and TypeScript |
| ffmpeg | any recent | Makes the stand-in media; `npm run upload-version` uses it too |
| Disk and network, first render | about 140 MB | Remotion downloads its own headless Chrome once |
| Claude Code or Codex | optional | Follows `AGENTS.md` and the `SKILL.md` playbook for you |
| Docker | optional | `docker compose up` instead of installing Node |

**Use it in your own film.** Copy `theme/` into your Remotion project and build the composition from the pieces (see [`demo/src/Demo.tsx`](demo/src/Demo.tsx)):

```tsx
<Speaker src="take.mp4" matte="take_alpha.webm" zoom={cameraZoom(frame, beatStarts)} mouth={0.6} />
<Card from={72} to={200} kicker="This video" title="Three things" numbered points={[['The year', 90], ['The people', 115, 'blue']]} />
<RollView r={{a: 142, b: 200, src: 'photo.jpg', kind: 'photo', label: 'Year-end coffee chat'}} />
<JoinCard a={206} b={232} n="02" name="Next year" />
<SubBand subs={subtitles} />
<ChapterBar chapters={chapters} />
```

Measure where the mouth sits in your take (a fraction of its height) and pass it as `mouth`; keep the mouth at least 60 px above the subtitle band at the closest framing.

<details><summary><b>Vertical, horizontal or both? Publishing</b></summary>

Vertical (1080×1920) is the default: one film covers 小红书, 抖音 and 视频号. Add horizontal only for YouTube, B站, LinkedIn or a projector. Covers, copy limits, the upload copy (`npm run upload-version`, about a quarter of the size, because big uploads from outside China crawl and fail) and per-platform publishing notes are in [`docs/PUBLISH.md`](docs/PUBLISH.md).

</details>

## 5 · The architecture in plain words

Think of it as **a TV studio in a box.** You bring the person and what they said. The box brings the studio: the camera operator who punches in, the graphics desk that drops cards and captions in at the right second, the editor who covers every cut, and the poster designer.

| Part | In plain words | Where in the code |
|---|---|---|
| The camera operator | Fills a phone screen with your 16:9 take and changes the framing once per idea, zooming around the mouth | [`theme/stage.tsx`](theme/stage.tsx) (`Speaker`, `cameraZoom`) |
| The graphics desk | Glass cards above the head; points pop in on the word that names them | [`theme/stage.tsx`](theme/stage.tsx) (`Card`, `Chip`) |
| The caption writer | One steady subtitle band and the chapter strip under it | [`theme/chrome.tsx`](theme/chrome.tsx), [`theme/subrun.ts`](theme/subrun.ts) |
| The editor | Event photos over the talk, and a chapter card over each join | [`theme/stage.tsx`](theme/stage.tsx) (`RollView`, `JoinCard`) |
| The poster designer | Covers in three sizes from one component | [`theme/cover.tsx`](theme/cover.tsx) |
| The style guide | Two colours and the font, in one place | [`theme/tokens.ts`](theme/tokens.ts) |
| The running order | A real example that puts every piece on a 12-second timeline | [`demo/src/Demo.tsx`](demo/src/Demo.tsx) |
| The producer's notes | How to transcribe, cut, check and preview, with the mistakes already made | [`SKILL.md`](SKILL.md), [`AGENTS.md`](AGENTS.md) |

**Follow one film:** you record two takes. Following the **producer's notes**, they are transcribed on your machine with a time for every character, cut on quiet moments so no word plays twice, and every cut is checked by ear. The **running order** then places the pieces: the **camera operator** frames each beat, the **graphics desk** shows “Three things” while you say it, the **editor** covers the join between takes with a chapter card, and the **caption writer** keeps the subtitles steady. Remotion renders a half-size preview first; only after you say yes does it render the full 1080×1920 film, and the **poster designer** makes the covers.

**Why it is built this way:** the look is code, so every film is consistent and a brand change is two colours in one file. The theme is small (284 lines) so you can copy it into any Remotion project and read all of it. And the playbook insists on a cheap preview before the expensive render, because that is where the real mistakes (a raised hand at a join, subtitles over the mouth) were caught.

**Credits.** Built for the CITANZ Christchurch 2026 review film. The look follows a talk-show reference Gabriel picked; no code or assets from it are included.

---

<details><summary><b>中文速览</b></summary>

**一句话：** 竖屏对镜头口播的 Remotion 画面主题，加一套剪辑方法（Claude Code skill）：整条半透明字幕带 + 章节条，每个意思段换一个景别（以嘴为中心推近，字幕不挡嘴），磨砂玻璃信息卡在头顶上方、要点随口播弹出，讲到活动就切静音的活动照片，两段录像的接缝用章节转场卡盖住。

**怎么装：** `npm install && npm run sample && npm run preview`（要 Node 18+ 和 ffmpeg；第一次渲染会自动下载约 140 MB 的无头 Chrome），或 `docker compose up`。没用过终端：在 Claude Code 里说「读 AGENTS.md 帮我装好」，或运行 `bash scripts/setup.sh`。一步一步的教程：[docs/QUICKSTART.zh.md](docs/QUICKSTART.zh.md)。

**架构一句话：** 像装在盒子里的电视演播室：`stage.tsx` 是摄像和图文包装（推拉镜头、信息卡、穿插、转场卡），`chrome.tsx` 是字幕和章节条，`cover.tsx` 出封面，颜色只在 `tokens.ts` 改；`SKILL.md` 是剪辑流程，先出半分辨率小样，看过再出全片。

</details>

<sub>MIT · © 2026 Gabriel Chen · Christchurch, New Zealand</sub>
