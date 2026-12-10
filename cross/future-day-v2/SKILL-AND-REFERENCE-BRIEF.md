# Skill and reference brief: Future Day v2 opening (2026-12-10)

## PART A. Skill rules (all 11 found)

Scope: mobile-first editorial hero, still-photo sequence (cuts, masks, scale), anchored time/place caption, question textarea live from frame 0, reduced-motion version.

**brand-intake** `C:\Users\joyjo\.claude\skills\brand-intake\SKILL.md`
- Read brand.md and MOTION.md before animating; every colour/font/timing value comes from there. Here: 11_review-2027/cross/MOTION.md is the PROPOSED file. Check hero values against its section 4 ranges.
- Mixed references give mixed looks: pick ONE master look for the hero.
- Sampled hex drifts: use typed hex values only (teal #2DB8BC on the single primary action only).
- Where unknown, write OPEN/ASK ME, never guess.
- Finish by checking your own frames against MOTION.md section 13 (Never) before showing.

**reference-to-motion** `...\skills\reference-to-motion\SKILL.md`
- Sort references into MOVES (pace, scene changes, one idea) and LOOK (colour, type, feel). Take neither logo, copy nor colours.
- One visual idea per scene; each scene grows out of the last.
- Every timing in seconds; scenes sum to the exact length (here 10 s).
- Never invent numbers.
- Render a still every 2 s and check for cut-off/unreadable text (adapt: screenshot at 0/2/4/6/8/10 s on 390x844).

**motion-brief-writer** `...\skills\motion-brief-writer\SKILL.md`
- Brief states four states with timings: start, change, hold, return (last frame equals first). Mark exact text and numbers as fixed.
- Include a window.seek(seconds) hook and a reduced-motion setting that shows the HELD frame (not frame 0).
- After build: capture named frames, check overlap, cut-off, changed numbers; keep the earlier version.
- Keep real data apart from sample data; the time/place caption must be a real, verified fact or marked illustrative.

**high-end-visual-design (soft-skill)** `...\plugins\cache\taste-skill\taste-skill\1.0.0\skills\soft-skill\SKILL.md`
- Use `min-h-[100dvh]`, never `100vh` (iOS Safari jump). Mobile collapse below 768px: no rotations, no overlap.
- No `linear`/`ease-in-out`; custom cubic-bezier (e.g. 0.32,0.72,0,1). Check against EduYoung ease-out (0.2,0,0,1) first.
- Animate only `transform`/`opacity`. Never top/left/width/height.
- Use `IntersectionObserver`, not scroll listeners. Grain only on a fixed pointer-events:none layer.
- CONFLICT, do not adopt: blur-md fade-ups of 800ms+, banned-font list, "no element appears statically". MOTION.md (no blur/grain/glow, hero reveal <=600 ms) wins.

**redesign-existing-projects (redesign-skill)** `...\plugins\cache\taste-skill\taste-skill\1.0.0\skills\redesign-skill\SKILL.md`
- Work with the existing stack; small targeted changes, test after each. Fix order: font, palette, states, layout.
- Headline: tight tracking, reduced line-height, `text-wrap: balance`; one accent colour only.
- Depth via a full-width photo with overlay beats a flat text-on-colour hero.
- Visible focus ring and skip link must exist; no `#` dead links.
- Avoid the "AI gradient" look and generic stock "diverse team" photos (matches the project's no-models-as-students rule).

**improve-animations** `...\skills\improve-animations\SKILL.md` (audit-only; plans, does not edit)
- Frequency tier first: the opening is seen once per visit, so it may carry more motion than workspace UI.
- Never `ease-in`, `scale(0)` or `transition: all`; reduced-motion must be present.
- Every animation needs a nameable purpose; interruptible (user input retargets, never stacks).
- Hero cuts: do not make users wait on the opening (see section 4 of MOTION.md; skippable by any input).
- Feel cannot be judged from code: add slow-motion and frame-by-frame checks.

**remove-animations** `...\skills\remove-animations\SKILL.md`
- Gate: keyboard-triggered and 100+/day motion gets deleted. Typing in the textarea must trigger NO animation.
- Removal hazards: delete the hidden start state (opacity:0 / animation-fill-mode:forwards) together with the animation.
- Delete `transitionend`/`onAnimationEnd`/setTimeout waits sized to durations; focus must never wait on motion.
- Repeated scroll reveals fail; keep one hero entrance only.
- Looping decoration (pulses, Ken-Burns drift after settle) fails: stillness after settle.

**better-accessibility** `...\skills\better-accessibility\SKILL.md` (+ `motion-and-zoom.md`)
- Reduced motion: replace slide/scale with opacity crossfade; kill autoplay/parallax; keep brief functional feedback.
- WCAG 2.2.2: anything moving > 5 s needs a visible pause/stop control. A 10 s sequence needs one, or must end by ~5 s into a still.
- Textarea: real `<label for>` (placeholder is not a label), `autocomplete`, never block paste, visible `:focus-visible` ring; hit target >= 44px on touch.
- Decorative caption/overlay layers: `pointer-events:none` + `aria-hidden` so they never swallow taps on the textarea.
- Reflow at 320px and 200% zoom: `min-height`, not fixed height, on text containers. Image alt by purpose (the caption carries the place/time text for AT).

**hyperframes** `...\skills\hyperframes\SKILL.md`
- Rendered sequence is preferable only when the output is a linear, deterministic video (mp4/social/preview, seek-driven, no input).
- Live DOM is required here: textarea works from frame 0, reduced-motion toggle, keyboard, responsive crop, accessibility. Rendering would block all of these.
- Prior decision stands (cross/MOTION.md section 17): HyperFrames rejected for the studies; use WAAPI. Use it only to export a separate 10 s preview clip, if wanted.
- Its one transferable rule: declare scene rhythm up front (e.g. hold-cut-hold-cut-HOLD) and give multi-scene sequences deliberate transitions, not accidental jump cuts.

**animation-performance** `...\skills\animation-performance\SKILL.md`
- Budget 16.7 ms (8 ms at 120 Hz); verify on a mid-range phone, not the dev laptop.
- Photo cuts/scale/masks: `transform`, `opacity`, `clip-path` via WAAPI (off main thread). Never animate width/height/top/margin or `box-shadow`.
- No animated CSS variables read by many descendants; no `setState`/per-frame JS writes; animated `blur()` < 20px (prefer none).
- `will-change: transform` only after a measured shift, on the animating element, never on large containers.
- Preload/decode (`decode()`) every scene image before t=0 so a cut never waits on a network fetch; size images for mobile (about 1000 px wide) to protect composite memory.

Not found: none. (design-systems motion-system skipped as instructed.)

## PART B. Reference decisions (to apply to ORIGINAL EduYoung artwork)

Evidence limits: lithuania.travel is a client-rendered page. One fetch returned markup only (single static winter photo, headline "Lithuania. Co-create Experiences", subline, "Discover more", no slide controls). Framing comes from REVIEW.md captures: full-bleed place photo in a rounded panel, a white card holding title, lilac/green bands below, hero rotates by season. Sofi timings are frame-counted from CALIBRATION.md (LIVE 2026-12-10). Neither was re-crawled.

1. **Image is the focal object.** The opening photo takes about 60-70% of the first mobile viewport (Guide's 64x48 px thumbnails failed). Type is a secondary layer, never a second box competing with it.
2. **Rounded panel, not edge-to-edge bleed.** Photo sits in a large-radius panel with a visible margin strip. One panel, no nested frames (REVIEW flagged Guide's double-framed panels).
3. **Type on a calm zone.** Place the headline on the photo's quiet area (left 40% or lower third) or in a white card overlapping the panel edge, as lithuania.travel does. Shoot/crop the artwork to leave that zone empty.
4. **One promise line, big; support small.** Display line at about 8-10:1 against supporting text (Sofi measures >10:1). Serif KR headline, `word-break: keep-all`, `text-wrap: balance`, never reveal below the 어절.
5. **Scene count: 3 scenes, hold-cut-hold-cut-hold.** About 10 s means roughly 3 s each; a scene should not be shorter than about 2 s. Sofi's per-word cycle is about 1.5-2 s, which is too fast for Korean sentences.
6. **Cut between scenes; use a mask or scale change inside a scene.** Photos change by short hard cut or clip-path wipe (200-300 ms, ease-out). No long dissolves, which blur cut-off captions. Scale 1.00 to 1.04 slow push at most within a hold, and stop it at settle (stillness after settle).
7. **Anchor stays put while images change.** The time/place caption (and the textarea) never moves between scenes; only its text swaps (instant) with the scene. One persistent object carries continuity (Sofi's letterbox/capsule lesson).
8. **Type reveals once, early, short.** Headline beat at about 0.3 s, support line at about 0.4 s (max two beats, <=100 ms apart, <=600 ms total; MOTION.md section 10). Sofi's 12.7 s intro is the anti-example. Readable text from first paint.
9. **Settle by about 5-6 s, then still.** The sequence may continue only as a held final frame; no loops. The textarea is focusable and typeable from frame 0, and any input (focus, tap, key) ends the sequence on the current or final frame instead of queuing more cuts.
10. **Season/time honesty.** Lithuania rotates its hero by season. Do the same with a real, verified moment ("12월, 호주는 여름이에요", Brisbane evening). Never imply a live feed; caption states what the photo is and when/where.
11. **Reduced motion = the held frame.** Show the final composed scene (photo, headline, caption, textarea) as a static first paint. No crossfade needed; optionally the three scenes become a swipeable/tappable row.
12. **Mobile first viewport must contain the headline.** Sofi's mobile capture lost its headline below a banner and a fade-in. At 390x844 the photo, headline, caption and the textarea (or its first line) must all be visible without scrolling, with exactly one teal action.
