# onemorecut

> 第一次用？中文一步一步教程：[docs/QUICKSTART.zh.md](docs/QUICKSTART.zh.md)

A broadcast-style theme for **vertical talking-head films** made with [Remotion](https://www.remotion.dev),
plus the editing playbook (a Claude Code skill) that goes with it.

You record yourself to camera. onemorecut makes it look like a two-camera talk show on a phone screen:

| | |
|---|---|
| <img src="docs/screenshots/1-card-points.jpg" width="260"> | <img src="docs/screenshots/2-card-number.jpg" width="260"> |
| <img src="docs/screenshots/3-join-card.jpg" width="260"> | <img src="docs/screenshots/4-big-year.jpg" width="260"> |

## What is in the theme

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
| Cover | `theme/cover.tsx` `Cover` | Thumbnail in 3:4, 9:16 and 16:9 from one component: scene photo, cut-out speaker, two huge slanted lines, accent banner. `npm run covers`. |

Colours live in `theme/tokens.ts`: one brand colour and one accent. Change them there and nothing else.

## Run the demo

Easiest: open the folder in Claude Code or Codex and say "read AGENTS.md and set me up". Or run `bash scripts/setup.sh` yourself — it installs Node 18+ and ffmpeg if missing, then renders the demo.

Manual: needs Node 18+ and ffmpeg.

```bash
npm install
npm run sample      # stand-in media in demo/public (or drop in your own take.mp4 and photo.jpg)
npm run preview     # half size, fast: out/demo-preview.mp4
npm run render      # full 1080x1920: out/demo.mp4
npm run studio      # edit live in the browser
```

Or with Docker, one command (renders the demo to `out/`):

```bash
docker compose up
```

<img src="docs/screenshots/demo-sheet.jpg" width="640">

## Use it in your film

Copy `theme/` into your Remotion project and build your composition from the pieces (see `demo/src/Demo.tsx`):

```tsx
<Speaker src="take.mp4" matte="take_alpha.webm" zoom={cameraZoom(frame, beatStarts)} mouth={0.6} />
<Card from={72} to={200} kicker="This video" title="Three things" numbered points={[['The year', 90], ['The people', 115, 'blue']]} />
<RollView r={{a: 142, b: 200, src: 'photo.jpg', kind: 'photo', label: 'Year-end coffee chat'}} />
<JoinCard a={206} b={232} n="02" name="Next year" />
<SubBand subs={subtitles} />
<ChapterBar chapters={chapters} />
```

Measure where the mouth sits in your take (a fraction of its height) and pass it as `mouth`; keep the mouth at least
60 px above the subtitle band at the closest framing.

## The playbook

`SKILL.md` is the working method behind the theme, written for Claude Code (in Chinese): transcribe locally with
character timings, cut on energy valleys so nothing plays twice, verify every cut by ear, and **send a half-size
preview with frames from the risky spots before rendering the full film**. Its "pitfalls" section is the list of
mistakes that were actually made.

## Credits

Built for the CITANZ Christchurch 2026 review film. The look follows a talk-show reference Gabriel picked;
no code or assets from it are included. MIT licence.

## 中文速览

**onemorecut**：竖屏对镜头口播的 Remotion 画面主题，加一套剪辑方法（Claude Code skill）。

- 整条半透明字幕带 + 章节条（上一章、当前章、下一章）。
- 每个意思段换一个景别，推近镜头以嘴为中心，字幕永远不挡嘴。
- 磨砂玻璃信息卡放在头顶上方，要点随口播逐个弹出。
- 讲到活动就切活动照片或视频（静音），两段录像的接缝用章节转场卡盖住。
- 颜色只在 `theme/tokens.ts` 改。试跑：`npm install && npm run sample && npm run preview`，或 `docker compose up`。
- 先出半分辨率小样，看过再出全片。

## Vertical, horizontal or both?

Vertical (1080×1920) is the default: one film covers 小红书, 抖音 and 视频号. Add horizontal only for YouTube, B站,
LinkedIn or a projector. Covers, copy limits, the upload copy (`npm run upload-version`) and per-platform publishing
notes are in [docs/PUBLISH.md](docs/PUBLISH.md).

<img src="docs/screenshots/covers.jpg" width="640">
