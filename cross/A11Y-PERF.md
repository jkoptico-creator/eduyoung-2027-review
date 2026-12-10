# Accessibility, performance and mobile gestures: cross-concept comparison

Owner: A11Y-PERF. Date: 2026-12-10. Sites: the five LIVE GitHub Pages prototypes (ahead, atlas, dossier, guide, route). Per the review lead's instruction, this file and `pairs/<slug>/A11Y-PERF.md` are the single source for accessibility. Pair reviewers do not re-test it.

**Labels.** *measured* = scripted, reproducible DOM fact or number. *observed live* = seen in a LIVE capture or interaction. *simulated* = an emulated condition (the virtual keyboard simulated by shrinking the viewport to 390×500 after focusing the composer). Mobile = Chromium device emulation (390×844, touch), not a physical device. No screen reader was run, so announcements are undetermined (○, human check needed).

**Environment.** Headless Chromium through Playwright, on a shared Windows 11 laptop (i7-11370H, 8 logical cores). Host CPU load was recorded before each performance run (9–96 %). axe-core 4.14.1 (wcag2a/aa, 2.1a/aa, 2.2aa, best-practice); accesslint MCP `audit_live` on the homepages. **Constrained** = CDP `Emulation.setCPUThrottlingRate` 4 + `Network.emulateNetworkConditions` with the DevTools "Fast 3G" values (562.5 ms RTT, 180,000 B/s down, 84,375 B/s up), cache disabled, 390×844 touch.

**Method.** Generic pass by the owner (`tools/a11y-generic.js`): homepage axe, a 30-stop real-Tab walk, reflow at 360, 200 % as 720×450 at DPR 2, WCAG 1.4.12 text spacing at 1440/390, reduced motion, generic swipes and double tap, target sizes. Site passes by five subagents under one brief (`tools/A11Y-SUBAGENT-BRIEF.md`): completed-plan and handover axe, keyboard-only flow, Escape/Back, gestures, simulated keyboard, reduced motion during interaction, and a per-site interaction adapter. Performance by the owner, serially and round-robin across sites (`tools/a11y-perf-rr.js`), with a trace breakdown, layout-shift attribution, a font isolation test and a double-send interruption probe.

**Prior audits (cited, not repeated).** The teams' own reviews (`P/10_concepts-2027/sites/*/REVIEW.md`, `SYSTEM-AUDIT.md`, `PROGRAMME-AUDIT.md`) report pass for reduced motion, keyboard, 200 % zoom and 360 overflow on all five, and "axe clean" for route (axe 4.10.2). Today's runs agree on reflow, zoom, text spacing and reduced motion at load. They differ on three points:
- **`label-content-name-mismatch` (WCAG 2.5.3)** on atlas, dossier and route. The team scans did not report it.
- **Interaction-level defects** the team audits did not exercise: focus after re-render, Back history, interruption, the answer position on mobile, and momentum under reduced motion.
- **Performance under constraint.** It was not measured in the earlier programme. `PROGRAMME-AUDIT.md` already noted atlas's ~55 tab stops before the regions, which is consistent with atlas Finding 7.

## Cross-concept comparison

Severity: Critical / Serious / Moderate / Minor. Evidence: `pairs/<slug>/A11Y-PERF.md`, screenshots in `pairs/<slug>/captures/a11y/`, numbers in `cross/perf-measurements.json`.

| Check | ahead | atlas | dossier | guide | route |
|---|---|---|---|---|---|
| axe homepage / accesslint (measured) | 0 / 0 | 1 serious (2.5.3 ×9) / 3 moderate landmark | 1 serious (2.5.3 brand link) / 0 | 0 / 0 | 1 serious (2.5.3 ×4) / 1 moderate |
| axe completed plan + handover (measured) | serious contrast: alt lane 4.33:1 and 3.63:1; `#human-top` 4.42:1 | 2.5.3 ×16 / ×23; `aria-allowed-role` | 2.5.3 on every page | 1 moderate `landmark-unique` (search page); journey, handover, portal clean | 2.5.3 ×8; `aria-allowed-role` (`#slip`) |
| Keyboard: composer + main control + consent operable without mouse (measured) | yes. Slider has role, arrows, Home/End and Korean `aria-valuetext`. 13–56 duplicate month buttons in Tab order | yes. Arrows, + − 0 /, list view. Zoom buttons 38 Tabs away | **partly (Serious)**: a condition `<select>` applies on each arrow key and rewrites all 7 sections; focus drops to body | yes. Arrow keys in selects recalculate per keystroke (Minor) | **yes**, everything including consent switches |
| Focus visible (measured + observed live) | yes (composer `:focus-within` ring) | **city nodes ~invisible (Serious)**: 1×0 px button box | yes | yes, but **focus lands off-screen** after a chip choice and on `<body>` after undo (Moderate) | yes. Focus goes to the wrong place after a token-opened editor, and to body after a backdrop tap (Moderate/Minor) |
| Escape (measured) | dialog closes, focus returns | both overlays close, focus returns | mobile menu yes; inline editors ignore Escape (Minor) | mobile menu needs focus inside (Moderate) | editor closes; wrong return target from token |
| Back (measured; Alt+← undetermined headless) | first Back after plan **leaves site** (`replaceState`) | **leaves site** with inspector, sheet or map open; Back **re-opens** a closed handover | in-page; no SPA history issues found | handover confirmation not a history entry | first Back after plan **leaves site** |
| Reflow 360 / 200 % / text spacing (measured) | pass / pass / pass | pass / pass / pass | pass / **TOC and follow-up composer hidden ≤900 px** / pass | pass / pass / pass | pass / pass / pass |
| Reduced motion (measured) | content complete, 0 running animations. **Drag steps to month centres** (loses 1:1) | content complete. **Fling momentum still applied as a ~190 px jump** | complete, 0 animations | complete, durations ~0 | complete. 2.6 s highlight timer persists (Minor) |
| Vertical scroll / horizontal capture / trapping (measured) | **mobile rail captures scroll** (`touch-action:none`, no hysteresis): month 04 → 오늘, page +546 px | map view takes all swipes by design; list is the default exit | none | none | none; chip row scrolls horizontally only |
| Drag 1:1 · reversal · non-drag alternative (measured) | mouse 1:1; touch reversal overshoots 1 month; slider + month buttons | map + sheet 1:1, clean reversal; list view | no drags | no drags | no drags; sheet has no drag-to-dismiss (✕, Escape, backdrop) |
| Double tap / pinch (measured) | no action / zoom allowed | no action / map pinch | no action / zoom allowed | no action / zoom allowed | chip: opens then closes (net no change) / zoom allowed |
| Composer + answer with keyboard open (simulated 390×500) | composer visible | composer visible; **answer below the dock, no auto-scroll** (also at 390×844) | composer visible but ~6,600 px from section 7 | all fields visible | composer visible; **new answer pushed out of a 210 px log** |
| Interruption: 2 follow-ups 150 ms apart (measured) | **2nd dropped silently**, text left in field | not exercised (composer hidden in plan state) | 2nd left unsent; **focus moved to `#qnote` mid-typing** | not exercised (multi-page); 350 ms click guard drops early clicks | **both processed** |
| Constrained LCP, median (measured) | 2.04 s | 2.62 s | 3.04 s | 2.80 s | 2.06 s |
| Constrained load long tasks, median total / longest (measured) | 1.23 s / 0.38 s | 0.90 s / 0.52 s | **4.62 s / 0.83 s** | 1.95 s / 0.88 s | 0.81 s / 0.34 s |
| Desktop CLS, worst of 3 (measured) | **0.124** (band grows) | 0.002 | **0.121** (sheet footer, CTA, serif swap) | 0.013 | 0.025 |
| Main interaction under 4× CPU, longest task (measured) | scrub 0–62 ms | pan + zoom 388–412 ms | follow-up 139–402 ms | city change 254–275 ms | edit 341–422 ms |
| Transferred, desktop (fonts) (measured) | 419 KB (318 KB) | 621 KB (549 KB, one file) | **1,281 KB (1,065 KB)** | 918 KB (598 KB) | 427 KB (354 KB) |
| Highest severity | Serious (contrast) | Serious (node focus) | Serious (select commits on arrow) | Moderate | Moderate (axe calls 2.5.3 serious) |

Overall, route and guide are the most operable. Route is also the lightest and the only one that survived the double-send probe. Dossier carries the most combined risk: keyboard commits, a hidden follow-up path on phones, and the heaviest load. Atlas has the best gesture engineering (1:1 map and sheet, momentum interruptible, list alternative) and the weakest keyboard focus visibility.

## Top 3 issues overall

1. **The interface changes things, or moves focus, without being asked.** Dossier's condition select commits on a single arrow key and rewrites the plan while focus falls to `<body>` (Serious). Dossier also moves focus to the margin note while the user is typing a follow-up. Guide sends focus off-screen after a chip choice and to `<body>` after undo. Route returns focus to the wrong control after a token-opened editor. Atlas city nodes take focus with an almost invisible ring (Serious). *Smallest fix:* apply selects on `blur`/Enter or via an explicit "적용" button, not on `change`. After any re-render, return focus to the control that caused it and `scrollIntoView({block:'nearest'})`. Never move focus on a rewrite the user did not start from that control. Give `.nbtn` a real box (a `::before` ring sized to dot + label).
2. **After sending, the student cannot see the result, or the input silently disappears.** Atlas puts the reply below the mobile dock with no scroll. Route's 210 px log loses the new answer with the keyboard open (*simulated*). Dossier hides its follow-up composer at ≤900 px, leaving the only input ~6,600 px from the last section. Ahead drops a second send within 350 ms with no message, and guide ignores early clicks the same way. Route alone processed both rapid follow-ups. *Smallest fix:* after each answer, scroll the newest answer's first line into view above any dock (`scroll-margin-bottom` = dock height). Hide the summary/tab bars while the composer has focus (use `visualViewport` resize, not only `interactive-widget`). Queue rather than drop rapid sends, with a visible "앞의 질문을 정리하는 중이에요" line beside the field. On dossier, keep a compact follow-up box at the end of the plan on narrow screens.
3. **Web fonts block the main thread and shift layout, worst on dossier.** Dossier transfers ~1,065 KB of fonts (55 requests in total) (Gowun Batang + Noto Serif KR in 3 weights + Pretendard). Constrained, it has 4.6–6.2 s of long tasks. Blocking fonts halved them (`perf-dossier-isolation.json`); hiding the paper texture did not help. Atlas ships one 549 KB SUIT file. Guide loads 4 weights of IBM Plex Sans KR. Ahead's band and dossier's sheet footer/CTA cause desktop CLS 0.12. *Smallest fix:* one heading serif at one or two weights (Noto Serif KR, matching the observed brand) plus Pretendard or the system stack for body text. Subset atlas's SUIT. Reserve the final heights of ahead's `#band` and dossier's example sheet and CTA in CSS.

Also systemic but lower: first Back after a plan leaves ahead, atlas and route (use `pushState` for the plan view, and `history.back()` when closing overlays that pushed an entry). `label-content-name-mismatch` on atlas, dossier and route (start each `aria-label` with the visible text, e.g. "도시 정하기 — 아직 모름").

## Benchmarks (gestures, apple-design, 8C)

- **1:1 tracking.** Pass: atlas map and sheet, ahead mouse scrub. Fail: ahead touch rail (month steps, no ~10 px hysteresis, momentum overshoot on reversal) and ahead reduced-motion drag (steps instead of following).
- **Release and interruptibility.** Pass: atlas releases from velocity and a grab mid-glide stops it. Fail: atlas under reduced motion keeps the momentum as a jump; the benchmark keeps direct manipulation and drops momentum.
- **Non-drag alternative.** Every drag has one: ahead slider and month buttons, atlas list view and zoom buttons, route ✕/Escape/backdrop.
- **Targets.** Against 44 pt / 48 dp (animate-expo, android-ux), several controls are 36–40 px (route chips and tabs, atlas zoom, dossier chips). All pass WCAG 2.5.8 except a few text links (brand links, guide "홈", ahead `#log-open`).
- **Haptics.** Correctly absent on the web; animate-expo's rule ("never the only feedback") is met.
- **Predictive back** (compose, android-ux): Back should step within the app before it leaves. Ahead, atlas and route fail this on first Back.

## Files

- Per site: `pairs/{ahead,atlas,dossier,guide,route}/A11Y-PERF.md`, `captures/a11y/` (screenshots with provenance in `captures.json`, JSON evidence), `scripts/a11y-adapter.js`.
- Cross: `cross/perf-measurements.json` (summary, label = measured). Raw: `cross/perf-rr.json` (primary), `cross/perf-raw.json` (first pass while other jobs loaded the machine: noisier, not used for conclusions), `cross/perf-profile.json`, `cross/perf-cls-attribution.json`, `cross/perf-dossier-isolation.json`, `cross/interrupt-probe.json`. Skill register: `cross/skill-usage-a11y.md`.
- Tools: `tools/a11y-lib.js`, `a11y-generic.js`, `a11y-perf.js`, `a11y-perf-rr.js`, `a11y-profile.js`, `a11y-cls.js`, `a11y-dossier-cause.js`, `a11y-interrupt.js`, `a11y-perf-report.js`.
- **Tooling note:** `R/tools/node_modules/playwright` and `playwright-core` are junctions to `P/10_concepts-2027/tools/node_modules`. Running `npm i` in `R/tools` deletes them. That happened once today and they were restored; `axe-core` is now installed locally beside them.
