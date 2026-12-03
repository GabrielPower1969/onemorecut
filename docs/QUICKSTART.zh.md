# 新手一步一步做（Baby steps）

照着做，每一步做完再做下一步。不懂代码也没关系：这些步骤都交给 Claude Code 做，你只负责录像、挑选、点头。

```mermaid
flowchart LR
  A[1 装好工具] --> B[2 拿到模板] --> C[3 选竖屏/横屏] --> D[4 录像]
  D --> E[5 交给 Claude 剪] --> F[6 看小样] --> G[7 挑封面] --> H[8 发布]
```

## 1. 装好工具（只做一次，约 20 分钟）
- 装 [Node.js](https://nodejs.org)（选 LTS）和 [ffmpeg](https://ffmpeg.org/download.html)（Mac：`brew install ffmpeg`）。
- 装 [Claude Code](https://claude.com/claude-code)。
- 检查：在终端里输入 `node -v` 和 `ffmpeg -version`，都有版本号就行。

## 2. 拿到模板
```bash
git clone https://github.com/GabrielPower1969/onemorecut.git
cd onemorecut
npm install
npm run sample && npm run preview
```
打开 `out/demo-preview.mp4`，看到一条带字幕带、信息卡的竖屏小片，就说明装好了。

## 3. 选一个：竖屏、横屏还是都要？
- **只发小红书 / 抖音 / 视频号 → 竖屏**（不确定就选这个）。
- 发 YouTube / B站 / LinkedIn → 横屏。
- 都要发 → 都要（先做横屏，再出竖屏）。

## 4. 录像
- 手机或相机横着放，人脸在画面中间偏上，背后是真实的活动场地更好。
- 光从正面来，戴领夹麦。
- 说错了不用停，停一秒重说那一句，剪的时候会去掉。
- 有幻灯片的讲座：另外把屏幕录下来（16:9）。
- 活动照片、短视频放进一个文件夹；**有小孩正脸的、有二维码的不要用**。

## 5. 交给 Claude 剪
在 `onemorecut` 文件夹里打开 Claude Code，说：

> 用 onemorecut 的 SKILL.md，把 `<我的录像文件>` 剪成竖屏片，照片在 `<文件夹>`。主题是：……

它会自己转写、去口癖、加字幕、加信息卡。录音只在你电脑上处理，不上传。

## 6. 看小样，提意见
- 它先给你一个**半分辨率小样**。看完直接说哪里不好：“字幕挡嘴了”“这段太长”“这里换张照片”。
- 改到满意，说“出全片”。

## 7. 挑封面
- 给它一张现场照片，再给一张你**笑着**的截图（它会抠出人像）。
- 说：“出 10 个封面让我挑”。挑一个，它出 3:4、9:16、16:9 三个尺寸。
- 封面上的字：第一行是钩子，第二行是问题或数字；用陌生人看得懂的词。

## 8. 发布
- 说：“写三个平台的标题、正文和话题”。改到满意。
- 说：“压一个上传版”（`npm run upload-version`，大文件从国外传会失败）。
- 自己登录小红书 / 抖音 / 视频号的网页创作中心。想让 Claude 代传，按 [PUBLISH.md](PUBLISH.md) 第 4 节开 Chrome 的远程调试，传完记得关掉。
- **点“发布”前你自己看一遍。** 发出去就是公开的。

## 卡住了？
- 先把报错原文发给 Claude Code。
- 详细规则：[PUBLISH.md](PUBLISH.md)（封面、文案、各平台的坑），`../SKILL.md`（剪辑规则）。
