# Skills used for Future Day v2

Each skill's SKILL.md was read by a delegated subagent on 2026-12-10, which extracted the rules that apply to this opening (`SKILL-AND-REFERENCE-BRIEF.md`). Skills already read for v1 were not read again; their rules are in `12_future-day-2027/skill-usage.md`.

**Roles**
- Art direction, motion and frontend: the lead.
- Korean editorial/UX: a separate reviewer subagent.
- Running preview: an independent reviewer subagent that had not seen the work.

| Skill | Role | Decision it affected |
|---|---|---|
| brand-intake | Art director | One master look. Typed hex values only: teal #2DB8BC on the single primary action ("내 계획 알아보기") and on the caption's current-step tick. Official logos only, never redrawn. |
| reference-to-motion | Motion | References were split into *moves* and *look*, and no logo, copy or colour was taken. One idea per scene, each scene growing out of the last. Stills checked every ~1 s at 390×844 (`shots/v2*-sheet.png`). |
| motion-brief-writer | Motion | States written as start (ferry open), change (two panel trades), hold (settled at 4.5 s). Exact text and numbers are fixed. Reduced motion shows the held frame, not frame 0. `EYOpening.play()` and `finish()` act as the seek hooks for capture. |
| taste-skill · high-end-visual-design | Art director | `svh` heights, custom cubic-béziers, transform / opacity / clip-path only. **Rejected:** its 800 ms blurred fade-ups and "nothing appears static", because they conflict with MOTION.md (no blur; type is static and readable from the first paint). |
| taste-skill · redesign-existing-projects | Art director / frontend | Kept the existing stack and engine, with targeted changes. A full-width photo instead of the split brochure layout. One accent. Skip link and focus ring kept. |
| choreograph (v1 reading) | Motion | Roles: the photo panels lead, the caption supports, and the progress ticks are decoration. Headline and question box never move. |
| waapi | Frontend | The whole opening runs as WAAPI: finite, `fill: both`, and `finish()`/`cancel()` return to the plain-CSS end state. |
| gsap | Motion | Considered and rejected again. Five animations and no scroll timeline, so WAAPI is enough and saves about 70 KB. |
| hyperframes | Motion | Rejected for the live opening. A rendered video would block typing from frame 0, reduced motion and responsive crops. It is suitable only for an exported preview clip. |
| improve-animations | Review | Frequency tier: seen once per visit, so it can carry expressive motion. Never ease-in, never `transition: all`. Input retargets the sequence instead of stacking. |
| remove-animations | Review | Typing triggers no animation. Nothing loops after settle. Focus never waits on motion. |
| animation-performance | Frontend | Three images decoded before the first cut, waiting at most 3 s, otherwise the composed still is shown. Mobile files are 960 px wide (91–110 KB). No `will-change` on large containers. |
| better-accessibility | Review | The sequence ends by 4.5 s (WCAG 2.2.2). The decorative slip is `aria-hidden`, and the strip has one descriptive `aria-label` that says the morning is illustrative. Targets ≥ 44 px. A real `<label for="q">`. AccessLint scan: 0 violations. |
| better-typography / better-layout (v1 reading) | Art director | `keep-all`, balance on headline and lead, a non-breaking space so "내" isn't orphaned, tabular numerals in the caption. Gaps between groups at least twice the gaps within them. |
| humanize-korean (v1 reading) + Korean reviewer | Korean editorial | 30 findings. All seven must-fix items were applied: the particle error "멜버른를"; OSHC moved before the visa lodgement; "현지 사무소" corrected to "담당 상담사"; intakes dated "2027년 기준"; the pickup question rewritten as a full sentence; "핵심 질문" / "확인할 것" naming; the cover line made consistent with the arrival week. Most should-fix items were applied too (see `V2-NOTES.md`). |
| emil-design-eng, ui-design:responsive-audit (v1 reading) | Review | Press feedback kept. Checked at 390, 390×470 (keyboard open) and 1440, with no horizontal overflow. |
| impeccable, frontend-design (v1 reading) | Art director | One authored moment (the route strip), no eyebrow label above the H1, craft-floor contrast. |

**Unavailable or not used:** Remotion (not needed: no rendered sequence). There is no physical-device testing tool, so only Chromium emulation was used.
