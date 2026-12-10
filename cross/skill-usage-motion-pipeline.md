# Review skill usage: lead register

> Created by the motion director only to record the production-pipeline decision that REVIEW-COMMON assigns to this file. The review lead owns this file and will merge the pair registers (`pairs/<slug>/skill-usage.md`) and the cross registers (`cross/skill-usage-motion.md`, …) below this section.

## Production pipeline decision (motion director, 2026-12-10)

**Decision: keep the lead's default pipeline.** HyperFrames (`hyperframes`, `hyperframes-cli`, `hyperframes-media`, `hyperframes-registry`), `website-to-hyperframes`, `remotion-to-hyperframes` and `remotion-video` are **evaluated-rejected** for this review.

| Need | Chosen tool | Why not HyperFrames / Remotion |
|---|---|---|
| Recorded behaviour of live sites (references, prototypes) | Playwright `recordVideo` → ffmpeg H.264 mp4 + poster (`tools/cap.js` `toMp4`). On GPU-heavy pages where `recordVideo` drops frames, use CDP `Page.startScreencast` and re-time frames from their timestamps (`tools/sofi-screencast.js`, used for the Sofi benchmark: 1,067 frames over 19.2 s). | Both render **authored, seek-driven compositions**. Neither records a live site's real interaction. `website-to-hyperframes` captures a site's look and assets to build a narrated **promo video** (script → storyboard → TTS → render), which would be a PROPOSED artefact presented as if it were evidence. |
| Proposed motion that reviewers compare interactively | Self-contained HTML/CSS/WAAPI study with Play / Pause / Replay, a reduced-motion toggle and keyboard operation (e.g. `cross/motion-system-demo.html`), plus a Playwright recording to mp4 for the board thumbnail (`cross/study-motion-system-demo.mp4`) | The board needs pause mid-motion, replay, a reduced-motion switch and real input (Tab/Enter, interruption tests). A rendered mp4 can only show one fixed path. The studies are already HTML, so HyperFrames would only add a render step to produce what the Playwright recording already gives. |
| Board thumbnails / clips | mp4 (H.264, muted, 4–15 s) from the steps above | Same output; no added value. |

**Can they render here?** Not tested by rendering. The environment has Node v24.14.1 and ffmpeg 9.1 (HyperFrames' stated requirements are Node ≥ 22 and FFmpeg), but neither `hyperframes` nor `remotion` is installed (global npm and the npx cache were checked). Running `npx hyperframes doctor` or `render` would download and execute an npm package, which this review did not do. Feasibility is therefore **not verified**. The decision rests on fit, not on a failed render.

**Where they could add value later (out of scope now):** a linear, narrated walkthrough film for a client presentation, made from the final chosen direction. Even then, `remotion-to-hyperframes` applies only if a Remotion project exists (none does). `hyperframes-media` TTS has no Korean voice listed (languages listed: en, es, fr, hi, it, ja, pt-br, zh), so Korean narration would need another source.

**Presentation formats** (`launch-video`, `apple-launch-film`, `title-sequence-3d`, `vox-explainer`, `stageshow`, `reel-export`, `motion-effects`, `loop-cover`, `milestone-reveal`, `animated-chart`): none demonstrates a reviewed interaction better than a recorded clip next to an interactive study, so none is used for board evidence. Details per skill: `cross/skill-usage-motion.md`.
