# From finished film to three platforms

Verified 2026-12-03 on 小红书, 抖音 and 视频号 (web creator pages, Chrome, uploading from New Zealand).

## 0. Pick the format first (ask once, before cutting)

| Choice | Make | Good for |
|---|---|---|
| **竖屏 (default)** | 1080×1920 film + covers 3:4 and 9:16 | 小红书, 抖音, 视频号. Most viewers are on phones. |
| 横屏 | 1920×1080 film + cover 16:9 | YouTube, B站, LinkedIn, playing on a projector. |
| 都要 | both films, all three covers | When the same talk goes to Chinese and English platforms. Cut the 16:9 film first, then the vertical one reuses its slides through `theme/slides.tsx`. |

If unsure, recommend 竖屏: one film covers all three Chinese platforms, and 横屏 can be added later from the same cut.

## 1. Covers (`theme/cover.tsx`)
Real scene photo behind, the speaker cut out in front, two lines of huge slanted words, one phrase in the accent colour,
a banner with who and what. Write 5–10 word pairs, render them all (`npm run covers` per variant), let the person pick.
- Line 1 is the hook, line 2 ends in the question or the number (`hot`). Plain words a stranger understands; no in-house jargon (say 年度汇报, not AGM).
- No QR codes, no other platforms' names or logos, no children's faces in the background photo.
- One cover set: `3x4` (小红书, 视频号, 抖音竖封面), `9x16`, `16x9` (YouTube, B站, 抖音横封面 4:3 is cropped from it — keep the words left of 60 %).

## 2. Copy, one block for all three
Title per platform (小红书 ≤ 20 chars, 视频号 short title 6–16, 抖音 ≤ 30), one shared body ≤ 1000 chars with no markdown,
hashtags: 小红书 max 10, 视频号 about 6, 抖音 10 + one broad one. Put the English words' Chinese meaning in brackets the first time.

## 3. Upload copy
`npm run upload-version -- film.mp4` → about a quarter of the size. Uploading a 242 MB original from abroad ran at
70–160 KB/s and failed on all three; the 58 MB copy took about a minute each. **One platform at a time.**

## 4. Uploading files bigger than 10 MB with an agent
Browser-extension upload tools stop at 10 MB. Drive the person's own Chrome through the DevTools protocol instead
(e.g. the browser-use plugin): the person ticks *Allow remote debugging* at `chrome://inspect/#remote-debugging`, then
- plain `<input type=file>` (小红书, 抖音): `Runtime.evaluate("document.querySelector('input[type=file]')")` → `DOM.setFileInputFiles(files=[path], objectId=…)`;
- input made on click (视频号, 抖音 cover picker): `Page.setInterceptFileChooserDialog(true)`, click the box, take `Page.fileChooserOpened` → `DOM.setFileInputFiles(backendNodeId=…)`, turn interception off.
Ask the person to untick remote debugging when done. Publishing is public: only with their yes.

## 5. Platform notes
- **小红书**: 上传视频 → title box → body is tiptap; topics one at a time `#词` + Enter from the dropdown, check the count (max 10). Cover: click the thumbnail → 编辑封面 → 上传图片 → 完成. Lands on 发布成功, link only after review.
- **抖音**: body is contenteditable; newline is **Shift+Enter** (Enter picks a topic). Hashtags typed as one line work. Set 竖封面 3:4 and 横封面 4:3 — in the crop box you drag the image, not the frame. 发布 lands on 内容管理.
- **视频号**: the page lives in a `<wujie-app>` shadow root. Set the body with `innerText = text` + an `input` event (typed newlines are lost). 位置 defaults to wherever the account was made — set 不显示位置 unless it is right. 编辑 → 上传封面 → 确认. A reload may raise a beforeunload dialog: accept it via `Page.handleJavaScriptDialog`.
- Never click by coordinates on a note-management list: delete icons sit on every card.
