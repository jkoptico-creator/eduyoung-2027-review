# EduYoung brand baseline for the 2027 review

Brand owner · 2026-12-10 · applies to every pair study in `R/pairs/*/studies/`.
Study kit: `R/brand/eduyoung-study.css`, `R/brand/logos/`, `R/brand/README-STUDY-KIT.md`. Visual board: `R/brand/brand-board.html` / `.png`. Family-resemblance rules and drift table: `R/cross/FAMILY-RESEMBLANCE.md`. Per-concept advice: `R/brand/PER-CONCEPT.md`.

**Client decision this baseline serves:** EduYoung returns to its established identity. The five concepts' replacement palettes, fonts and sign systems were an experiment. They are not carried forward as brand.

## How to read the labels

| Label | Meaning | Examples of acceptable evidence |
|---|---|---|
| **Verified** | An approved asset or a documented decision. | The 2019 master logo files (`P/07_brand-current-eduyoung-com/logos/master-2019/`), the user's 2026-12-09 decision that the stacked gradient-O logo is primary, the 2026-12-09 decision to name the AI adviser 유미 AI for testing. |
| **Observed** | On eduyoung.com today. No evidence that it is mandatory. | LIVE captures made today (`R/brand/captures/`, 2026-12-10), the 2026-12-09 extraction (`BRAND-GUIDE.md`, `brand-tokens.css`), the Divi theme export (`P/Wordpress Downloads/Divi 테마 옵션.json`). |
| **Proposed** | This review's recommendation for the new digital experience. | `eduyoung-study.css` tokens marked PROPOSED. |

**There is no EduYoung brand book.** Nobody has documented an official font, UI colour, spacing rule, clear-space rule or brand animation. The master README says only which file to use where. `BRAND-GUIDE.md` §2 labels its usage notes "suggested starting rules, not from an existing guideline". So everything outside the logo files and the two decisions is Observed or Proposed.

## Evidence used

- **LIVE (today, 2026-12-10, headless Chromium via `R/brand/tools/brand-live.js` and `brand-live2.js`):**
  - `captures/live-home-1440-top.png`, `live-home-390-top.png`, `live-home-*-full.png`;
  - `captures/live-study-migration-1440-top.png` (+ `-top-12s.png` re-check), `live-study-migration-*-full.png`;
  - `captures/live-footer-1440.png`, `live-footer-390.png`;
  - computed styles in `captures/live-computed-styles.json`. Provenance is in `captures/captures.json`. Mobile = Chromium device emulation (390×844, touch).
- **Project sources:** `P/07_brand-current-eduyoung-com/` (BRAND-GUIDE.md, brand-tokens.css/json, logos, imagery-samples, screenshots dated 2026-12-09), `P/01_brand/` (older PNG logos and favicons), `P/08_ai-agent-mascot/`, `P/Wordpress Downloads/Divi 테마 옵션.json`.
- **Logo geometry:** measured with `getBBox()` in Chromium (`R/brand/tools/brand-bbox.js`).

---

## 1. Logo usage

### 1a. File paths: the four study logos plus the symbol

Every path below is under `P/07_brand-current-eduyoung-com/logos/master-2019/svg/`. Byte copies are in `R/brand/logos/`.

| Role | File | viewBox (w × h) | Aspect | Artwork box inside the viewBox | Built-in padding | Label |
|---|---|---|---|---|---|---|
| **Primary, light background** (stacked, colour) | `eduyoung-stacked-core-color.svg` | 332.641 × 184.891 | **1.80 : 1** | x 12.75, y 12.75, 307.14 × 159.39 (1.93 : 1) | 12.75 units on every side | **Verified** (decision 2026-12-09) |
| **Primary, dark background** (stacked, reverse) | `eduyoung-stacked-core-reverse.svg` | 332.641 × 184.891 | 1.80 : 1 | same geometry; letters `#FFFFFF`, dots and gradient O unchanged | 12.75 | **Verified** (master system: "reverse on charcoal/dark") |
| **Secondary, light** (inline, colour) | `eduyoung-inline-color.svg` | 500.026 × 103.351 | **4.84 : 1** | x 10, y 10, 480.03 × 83.35 (5.76 : 1) | 10 units on every side | **Verified** as an asset built from master paths (README: "nothing was redrawn"); secondary status decided 2026-12-09 |
| **Secondary, dark** (inline, reverse) | `eduyoung-inline-reverse.svg` | 500.026 × 103.351 | 4.84 : 1 | same; letters `#FFFFFF` | 10 | **Verified** |
| Small-size inline | `eduyoung-inline-color-solid-o.svg`, `eduyoung-inline-reverse-solid-o.svg` | 500.026 × 103.351 | 4.84 : 1 | black (or white) O, no gradient | 10 | **Verified** file. A solid-O wordmark is what the live site shows (as PNG) |
| Ü symbol | `eduyoung-symbol-u-color.svg` | 100 × 100 (width/height attr 600) | 1 : 1 | U 46.74 × 54.89; dots 10.71 each; artwork 46.74 × 76 at x 26.63, y 12 | ~12–27 units | **Verified** geometry (exact master Ü). The SVG is new (2026-12-09); the PNG `logos/eduyoung-u-symbol_600.png` was already in use |
| Ü symbol, dark | `R/brand/logos/eduyoung-symbol-u-reverse-DERIVED.svg` | 100 × 100 | 1 : 1 | fill swap only (U → `#FFFFFF`) | — | **Proposed** (our derivative, not a master file) |

Geometry notes (measured):

- The letters are identical in both lockups. "E" cap height = 57.87 units, stroke = 15.87 units. Ü dots = 11.57 units, sitting 11.24 units above the U.
- In the stacked lockup "YOUNG" is wider than "EDÜ". The "O" ring is 63.59 units and carries the gradient (userSpace x 67.93 → 131.52 stacked; 238.06 → 301.65 inline).
- Location lockups (`eduyoung-stacked-{brisbane|sydney|korea|…}-*.svg`) have different viewBoxes, e.g. Brisbane = 339.341 × 233.396. Use them only for that office's own material.

### 1b. Rules

| Item | Rule | Label | Evidence |
|---|---|---|---|
| Primary logo | Stacked gradient-O, `eduyoung-stacked-core-color` | **Verified** | User decision 2026-12-09; master README "Primary logo" |
| Secondary logo | Inline, for wide short spaces (header, sticky bar, footer, email signature) | **Verified** (decision) | BRAND-GUIDE §2; master README |
| Versions | `color` on white/light · `reverse` on charcoal/dark · `mono-black` one-colour print · `mono-white` on teal, photos or dark single-colour | **Verified** (master README) | `logos/master-2019/README.md` |
| Logo colours | Letters `#1D1D1B` (K100) · dots `#3CB8BB` · O gradient `#6CBC88 → #3DB8BB`, linear, left to right | **Verified** | Master file values |
| Construction | Outlined vector, no live font. Never rebuild the wordmark from a font | **Verified** (fact) / **Proposed** (rule) | README "letters are outlined" |
| What the site shows today | Inline **solid-O white PNG** (`/wp-content/uploads/2021/02/Light_300.png`) over the home hero, in the sticky charcoal header and in the footer. `Dark_300.png` on inner pages | **Observed** (LIVE) | `live-home-1440-top.png`, `live-footer-1440.png`, computed `logos` in `live-computed-styles.json` |
| Stacked logo on the site | **Not used anywhere** on the live site | **Observed** (LIVE) | All captures. The primary logo is a decision, not yet a habit |
| Logo failure on the site | On `/study-migration/` the dark wordmark (`Dark_300.png`) sits on a black hero. Only the two teal dots are visible, and the dark nav text is barely legible. Same after 12 s | **Observed** (LIVE defect) | `live-study-migration-1440-top.png`, `-top-12s.png` |
| Clear space | Half the cap height of the letters, on every side, measured from the artwork. Stacked ≈ 0.087 × displayed width (the viewBox already holds 0.038 W); inline ≈ 0.058 × width (viewBox holds 0.020 W) | **Proposed** | Derived from measured geometry. BRAND-GUIDE's own suggestion ("about the stroke width") is smaller; ours is safer for busy photo bands |
| Minimum size | Stacked 96 px wide (cap ≈ 17 px, dots ≈ 3.3 px) · inline gradient-O 120 px (cap ≈ 14 px) · inline solid-O 88 px · symbol 16 px. Below each, step down: stacked → inline → symbol | **Proposed** | Computed dot diameters: stacked 96 px → 3.3 px, inline 120 px → 2.8 px, solid-O 88 px → 2.0 px, symbol 16 px → 1.7 px (favicon only). The gradient reads as two hues on the board render at 120 px; not tested on devices |
| Gradient-O on colour | Never on teal, saturated colour or busy colour photos. Use `mono-white` or `reverse` | **Proposed** (extends README's mono-white guidance) | — |
| Where the primary appears | At least once per journey at a size where the stacked form reads (e.g. hero or first screen, the saved-itinerary cover, the footer). The inline form runs the header | **Proposed** | None of the five prototypes gives the stacked logo a primary role (see drift table) |

## 2. Primary colour

| Item | Value | Label | Evidence |
|---|---|---|---|
| Logo teal (Ü dots, gradient end) | `#3CB8BB` (CMYK 68.5/0/30.7/0); gradient end `#3DB8BB` | **Verified** | Master file |
| Site teal (accent) | `#2DB8BC`, on every home-page button ("더보기"), the active nav and hovers. Divi palette slot 3 | **Observed** (LIVE: home buttons computed `rgb(45,184,188)`) | `live-computed-styles.json`; Divi palette `#242425\|#fcfcfc\|#2db8bc\|#208a8d\|…` |
| Teal hover | `#208A8D` (Divi slot 4) | **Observed** | brand-tokens.css; Divi export |
| How teal is spent | Only on calls to action and the logo dots. Charcoal, white and greys carry the layout | **Observed** on the home page | `live-home-1440-full.png` |
| Teal exceptions today | `/study-migration/` uses a **square `#008972` "문의하기" button** (radius 0, weight 600) and a **neon gradient band `#00F48F → #00FCD5`** (sampled at y≈5400–5650 of the full capture), plus a bright aqua "SCROLL DOWN" disc | **Observed** (LIVE) inconsistencies; **not** brand | `live-study-migration-1440-full.png`, `live-computed-styles.json` |
| Teal is the one primary-action colour | One teal-filled action per view; never a background band, gradient, link colour or decoration | **Proposed** (codifies the home-page habit) | better-colors principle 8 |
| CTA label colour | **Charcoal `#242425` on teal `#2DB8BC` = 6.42 : 1.** The live label `#FCFCFC` on `#2DB8BC` = **2.35 : 1** and fails WCAG AA for 16 px bold text | **Proposed** (fix) vs **Observed** (current) | Contrast computed with the WCAG 2.x formula |
| Teal as text | Never use `#2DB8BC` as text on white (2.42 : 1). If teal must carry text, use `--ey-teal-ink #17696C` (6.41 : 1 with white) | **Proposed** | — |

## 3. Korean typography

| Item | Value | Label | Evidence |
|---|---|---|---|
| Official typeface | **None documented.** The logo is outlined artwork, not a font | — | Master README |
| Headings | **Noto Serif KR**, loaded at 300/500/700. H1 41 px / 700 / line-height 1.0 ("Your Australia Starts Here", "호주 유학 후 이민") | **Observed** (LIVE) | `document.fonts` loaded list + computed H1 in `live-computed-styles.json` |
| Signature pairing | Bold Korean serif title → light serif English subtitle (24 px / **300** on the home page, e.g. "Study & Migration") → muted sans lead (18 px / 400 / `#6F6F73`) | **Observed** (LIVE, home). **Inconsistent** on `/study-migration/`, where the same subtitle renders at **700** | Home vs study-migration H3 in `live-computed-styles.json` |
| Body | **Noto Sans KR** 14 px / 500 / line-height 1.7 / `#666666` | **Observed** (LIVE, footer/header containers) | computed styles |
| Navigation | Latin items ("EDUYOUNG") compute in **Noto Sans** 14 px / 500 (LIVE). BRAND-GUIDE recorded 16 px; Korean items fall back to Noto Sans KR | **Observed** | computed `nav` |
| Leftover font | "Hanna" is still requested for "Read More" links (13 px / 700) and never loads, so it falls back | **Observed** (LIVE) defect | `btns` in `live-computed-styles.json` |
| Study type scale | Fluid H1 30→48 px, H2 24→34 px, English eyebrow 18→24 px / 300, lead 18 px, **body 16 px**, small 14 px, heading line-height 1.3, body 1.7, no tracking on Hangul, `word-break: keep-all` | **Proposed** | Observed 41/32/24/18/14 sit inside the ranges. 16 px body for long Korean reading and the composer; 1.0 heading leading clips two-line Hangul titles |
| Font families in studies | Noto Serif KR + Noto Sans KR only. No Pretendard, SUIT, IBM Plex, Gowun Batang or mono faces unless a study justifies one as Proposed (e.g. tabular figures in a fee table) | **Proposed** | Keeps the observed pairing that every service section repeats |

## 4. Secondary palette

| Token | Hex | Role | Label |
|---|---|---|---|
| Charcoal | `#242425` | Sticky header, footer, headings, dark buttons ("더보기" on Story) | **Observed** (LIVE footer, Divi slot 1) |
| Off-white | `#FCFCFC` | Text on dark, light bands (Story band) | **Observed** (Divi slot 2) |
| Strong text | `#333333` | Some headings (e.g. "World Class Study") | **Observed** (LIVE) |
| Body grey | `#666666` | Body copy (5.74 : 1 on white) | **Observed** |
| Muted grey | `#6F6F73` | Lead lines (5.00 : 1 on white; 4.88 on `#FCFCFC`) | **Observed** (Divi slot 8) |
| Border / band | `#DDDDDD` / `#EEEEEE` | Dividers, light bands | **Observed** |
| Logo black | `#1D1D1B` | Logo letters only | **Verified** |
| Logo green | `#6CBC88` | Gradient-O start; logo only | **Verified** |
| Divi defaults `#EDF000`, `#7CDA24`, `#0C71C3`; core-CSS `#2EA3F2`, `#29C4A9`, `#82C0C7` | — | Leftovers, not brand | **Observed**, excluded |
| On-dark secondary text | `#BDBDBF` (8.27 : 1 on charcoal) | Lead text on charcoal bands | **Proposed** |
| Teal ink | `#17696C` | Teal text or white-on-teal when unavoidable | **Proposed** |
| Status | Shape + Korean text first (확인 필요 · 확인됨). Colour comes from greys and charcoal, not new hues. A study that needs a warning hue must label it Proposed and keep it off the CTA | **Proposed** | — |

There are no gradients in the observed home-page UI. The `/study-migration/` neon band is the exception, and it should not be carried forward.

## 5. Voice

| Item | Content | Label | Evidence |
|---|---|---|---|
| Register | Polite Korean (-ㅂ니다 on the main pages, -해요 in places), warm, calm, advisory. Short headlines that turn on a comma | **Observed** | BRAND-GUIDE §7; LIVE lead "호주 유학, 그 다음까지 함께 생각합니다." |
| Positioning lines | "Your Australia Starts Here" · "호주에서 시작하는, 나다운 미래" · "누구랑 함께하느냐에 따라, 호주 유학의 다음이 달라집니다." · "좋은 유학은, 좋은 선택에서 시작됩니다." | **Observed** (LIVE hero shows the first two) | `live-home-1440-top.png` |
| Proof points | Since 1998 · 호주 교육기관 공식 에이전트 · 유학 그리고 이민 · 무료 상담 · 무료 입학 수속 · 호주 현지에서 이어지는 관리 | **Observed** (site copy). Claims belong to EduYoung; studies must not add to them | BRAND-GUIDE §7 |
| Process | 철저한 사전조사 → 심도 있는 상담 → 투명한 진행 → 진심 어린 케어 | **Observed** | Services page |
| Blog tone | Casual ([유튜브]/[블로그] prefixes, "다 알랴줌", emoji) | **Observed**. Keep it out of the advisory experience | LIVE Story band |
| AI adviser | "안녕하세요! 에듀영 AI 상담사 유미예요." 해요체; names itself as AI; never claims bookings, eligibility or outcomes it cannot know | **Verified** (name and greeting, testing stage, 2026-12-09) / **Proposed** (behaviour) | `P/08_ai-agent-mascot/README.md`; REVIEW-COMMON |
| Voice attributes for 2027 | **Experienced (since 1998), calm, specific, accompanying.** We say what is known, who confirms the rest and what happens next. Not salesy, not playful, not "AI-magic" | **Proposed** (brand-voice-guidelines) | Derived from observed messages |
| Tone matrix | Marketing page: warm, confident, 합니다. Workspace and AI: 해요체, plain, one question at a time. Uncertainty: next to the fact ("7월 개강 여부 확인 중"). Handover: explicit about what is shared. Errors: humble, with a human route | **Proposed** | — |
| Forbidden in the customer frame | Internal words (데모, 프로토타입, 샘플 데이터, 시안…), "예약 확정" / "상담사에게 전달됨" before the event, invented fees or outcomes | **Verified** (review rule) | REVIEW-COMMON |

## 6. Photography

| Item | Content | Label | Evidence |
|---|---|---|---|
| Home and services | **Black-and-white** photography in every service split (flag in hand, university staircase, friends, mother and child, convertible on a desert road) | **Observed** (LIVE) | `live-home-1440-full.png` |
| Home hero | One **colour** aerial video (kayaker on turquoise water, `hero_bg_2.mp4`) | **Observed** (LIVE) | `live-home-1440-top.png` |
| Inner pages | Mixed. `/study-migration/` has B&W bands, then full-colour stock cards with drop shadows and colour career cards; About and listings are colour | **Observed** (LIVE) inconsistency | `live-study-migration-1440-full.png` |
| Staff portraits | Colour environmental portraits of named specialists (About page) | **Observed** | `imagery-samples/about-us/*-scaled.jpg` |
| Licence | Mostly licensed stock plus partner and staff photos. The licence terms of individual files were not checked in this review | **Observed** / not verified | BRAND-GUIDE §6 |
| Rule for 2027 | Atmosphere and people in **monochrome**. Colour only where it carries information (a specific campus or city in a factual card, a map). Never mix both in one band. Prefer pre-treated files over CSS filters in production. Real staff only with their published names and roles; never caption an unidentified person as an adviser or student | **Proposed** | Resolves the observed inconsistency in favour of the home page, the most distinctive use |
| Mood | Human, quiet, adult: people with Australia as context, not landmarks as postcards | **Proposed** | — |

## 7. Motion

| Item | Content | Label | Evidence |
|---|---|---|---|
| Brand animation | **None exists.** No logo animation, no motion guideline | — | No source in P/ |
| Site motion today | A background-video hero on the home page. Transparent header turns into a sticky charcoal bar on scroll. A "SCROLL DOWN" disc on inner heroes. Timing, easing and duration: **not measured** | **Observed** (stills only; a still cannot establish timing) | LIVE captures |
| Ü mascot motion | 8 states (idle, greeting, listening, thinking, speaking, success, confused, loading), loops 2.4–6.0 s as documented by its author, with reduced-motion still poses. Made 2026-12-09 for 유미 AI from the exact master Ü | **Proposed** (project asset, testing stage). Not an approved brand animation | `P/08_ai-agent-mascot/README.md` |
| UI motion for studies | Feedback only: 160 ms press/toggle, 280 ms panel or result change, ease-out `cubic-bezier(0.2,0,0,1)`. Every animated change has a readable end state and a reduced-motion equivalent. No logo animation, no gradient sweeps | **Proposed** | `eduyoung-study.css` §6. Defer to `R/cross/MOTION.md` where it is more specific |

## 8. The AI adviser and the human adviser

| Item | Content | Label |
|---|---|---|
| Name | 유미 AI / Yumi AI (testing; trademark search pending) | **Verified** (decision 2026-12-09) |
| Avatar | The Ü mascot (`P/08_ai-agent-mascot/eduyoung-agent.js`, `states/`, `states-on-dark/`). It uses the exact master Ü, so the AI is visibly part of the logo family | **Proposed** (asset exists) |
| Coral "?" badge `#E8735A` | The mascot's only non-brand colour, paired with a glyph | **Proposed** (asset) |
| Human route | A named route to a person ("상담사와 직접 이야기하기") reachable without the AI, on every screen | **Proposed** (family rule). Adviser names and credentials must never be invented |
| Kakao channel button | Yellow KakaoTalk button bottom-right on every page today | **Observed** (LIVE) — keep a direct-channel equivalent; its styling is Kakao's, not EduYoung's |

## 9. What changed since the 2026-12-09 extraction (LIVE today vs BRAND-GUIDE)

1. Home buttons match BRAND-GUIDE (teal pill, 5px 30px, 700). `/study-migration/` does not (square `#008972`, 600). BRAND-GUIDE describes the home pattern as site-wide; it is not.
2. The English subtitle weight is 300 on the home page and 700 on the `/study-migration/` hero.
3. Nav Latin computes at 14 px Noto Sans, not 16 px Noto Sans KR.
4. A neon gradient band on `/study-migration/` contradicts BRAND-GUIDE's "no gradients".
5. The dark-on-black logo on `/study-migration/` is a defect that BRAND-GUIDE did not record.

None of these changes the baseline. They confirm that the home page is the most disciplined expression of the observed brand, and that is what the study kit follows.

## 10. Gaps the client should close (not decided here)

- A written logo guideline (clear space, minimum size, misuse). We supply Proposed values only.
- A typeface decision. Noto Serif KR + Noto Sans KR are observed and free, but nobody has approved them.
- Photography licences per file, and consent for staff portraits in a new site.
- 유미 AI trademark search (KIPRIS, IP Australia, Thailand DIP), as noted in the mascot README.
