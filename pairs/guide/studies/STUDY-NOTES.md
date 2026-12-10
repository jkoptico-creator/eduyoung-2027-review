# Guide: corrective studies (PROPOSED), 2026-12-10

These studies are self-contained HTML. Each links `R/brand/eduyoung-study.css` (brand kit) and `guide-study.css` (Guide's retained sign-panel motif). They were rendered with headless Chromium at 1440×900 / 390×844, DPR 1. Assets are in `studies/assets/`:

| Asset | Source | Licence/status |
|---|---|---|
| `eduyoung-inline-color.svg`, `-inline-reverse.svg`, `-stacked-core-color.svg`, `-symbol-u-color.svg` | byte copies of `R/brand/logos/` (= master 2019) | VERIFIED |
| `yumi-idle.svg` | `P/08_ai-agent-mascot/states/` | project asset, testing name 유미 AI |
| `brisbane-1600.webp` | Guide's own asset, Wikimedia "Skyline of Brisbane from Kangaroo Point Cliffs Park" (Kgbo) | CC BY-SA 4.0, credited in frame |
| `goldcoast-eduyoung-005-2.jpg` | `P/Wordpress Downloads/media-library/2021/02/005-2-Australia.jpg` (media id wp-179dc70a) | EduYoung-owned. 761 px wide, so card use only |
| `melbourne-yarra-ss379181851-1200.jpg` | `P/02_images/thailand-site-media-library/2021/02/shutterstock_379181851.jpg` (th-6213f193), resized | licensed stock (client confirmation relayed by the review lead, 2026-12-10) |
| `harry/jane/jimmy/simon/tevin-160.webp` | Guide's crops of the staff portraits published on eduyoung.com About | **no longer used** (avatar stack removed after lead QA) |
| `kayak-poster-bw.jpg` | frame from `hero_bg_2.mp4` | evaluated for loop-cover, **not used** |

No fees, dates, outcomes or credentials are invented. The only figures in the studies are the ones the student typed (A$35,000, 2027년 7월), facts already present in the prototype (QLD time zone, 1998 Brisbane), and the general Australian school-year pattern with its "학교마다 달라요" qualifier.

## 1. study-desktop-opening (1440×900) → `study-desktop-opening.png` (revised after lead QA, 2026-12-10)
- **Reference quality recovered:** Lithuania Travel's composition. **One full-bleed place photograph is the dominant field** (Brisbane River and CBD from Kangaroo Point). The words sit on a **solid white panel** anchored on the photo, with no gradient wash. A seasonal card is pinned to the photo ("12월, 호주는 여름이에요"), the equivalent of the reference's "Winter in Lithuania" block.
- **Concept idea retained:** search that understands ordinary Korean is the primary action, in Guide's sign panel (radius 14 + inset white rule), now charcoal. The adviser route sits in the same panel, above the fold.
- **Adviser route (specific, no face stack):** the question an adviser checks first, "“예산 3만5천 달러에 생활비도 포함돼 있나요?”". Below it, the verified office line from `P/07_brand-current-eduyoung-com/BRAND-GUIDE.md`: "브리즈번 본사 · L1, 233 Albert St · 07 3012 7200". Then the "상담사에게 바로 연결" button (charcoal outline). The overlapping avatar stack was removed.
- **Brand asset and decision:** inline colour logo in the header. Noto Serif KR heading + light English serif + muted sans (the observed pairing). Teal is used only on "묻기". The Ü avatar marks 유미 AI.
- **Dominates before → after:** before, two coloured signboards of equal weight. After, the photograph fills the viewport, and one white panel carries the promise, the composer and the human route.
- **Easier:** a student sees the real place first. A parent sees "1998년부터 브리즈번에서" and a real office address and phone number without scrolling.
- **Wording removed/relocated:**
  - The demo flag is replaced with the COPY-AUDIT AI-identity line and the privacy line.
  - "상담과 학교 지원은 무료예요." is **removed**: it is unverified on eduyoung.com (lead QA).
- **Disclosures kept:** AI identity, the fact that a human confirms fees, admission and visa, local-only storage, the photo credit, and "시작 월은 학교와 과정마다 달라요".

## 2. study-mobile-opening (390×844) → `study-mobile-opening.png` (revised after lead QA)
- **Recovered:** a full-bleed photograph (392 px, no margin or radius) is the first field, with the season card on it. A solid white panel overlaps it from below (no gradient).
- **Retained:** the composer and the human route, both above the fold. The header "상담사 연결" button is always visible.
- **Adviser route:** the same first-check question + "브리즈번 본사 · L1, 233 Albert St · 07 3012 7200" + "상담사에게 바로 연결 →". No faces.
- **Brand:** inline logo at 120 px (the proposed minimum). One teal action.
- **Before → after:** before, a green panel fills the screen and the adviser panel is below the fold. After: photo, then promise, then composer, then adviser route.
- **Removed:** the demo flag, the avatar stack and the free-consultation claim. **Kept:** the privacy line and the human-confirmation line.

## 3. study-first-scroll (desktop) → `study-first-scroll.png`
- **Recovered:** destination discovery through photography (the reference's region map and photo cards) and seasonal storytelling (the reference rotates Spring/Summer/Winter blocks: HISTORICAL 2026-03-10, 2026-07-18, LIVE 2026-12-10).
- **Retained:** Guide's directory logic. Every card links to its guide page and to "이 도시로 물어보기", which carries the city into the search. Fact chips (time zone, state) are kept from Guide's city pages.
- **Brand:** colour photographs only inside factual city cards (brand kit rule 10). The sticky bar shrinks the search to "유미 AI에게 묻기" and keeps "상담사 연결" (the immediate-access answer to the pair question).
- **Before → after:** before, three 64×48 thumbnails in a link list. After, three city photographs with one-line facts, and a four-season row that marks "지금".
- **Easier:** choosing a city is a visual comparison before it becomes a question.
- **Disclosures:** "일반적인 흐름이에요. 실제 지원 마감과 시작일은 학교마다 달라서 상담사가 학교 기준으로 확인해 드려요."

## 4. study-itinerary-detail (the parent's view of the saved plan) → `study-itinerary-detail.png` (+ `-full.png`)
- **Recovered:** nothing from the reference. It has no saved plan, and this is Guide's own strength.
- **Retained:** Guide's verification marks (● 확인됨 / ◐ 학교 확인 필요 / ◉ 상담사 확인), the ranked options and the printable page.
- **Brand:** the stacked primary logo heads the printed sheet. The inline reverse logo sits in the charcoal action bar. Teal is used only on "상담사에게 보낼 항목 고르기".
- **Fixes the test failures:** A$35,000 is kept, with "생활비 포함 여부 확인 필요". Both cities stay in a comparison table. "아직 응시 전" sits beside the English row. The title is personal ("나의 브리즈번 간호 유학 계획"), not "데모 여정표".
- **Parent recognition:** who prepared it (학생 본인, with 유미 AI on the EduYoung site), when it was saved, that an adviser **has not yet reviewed it**, what is unconfirmed, and what an adviser can do. Fees are shown as "상담사 확인", never as a number.

## 5. study-motion → `study-motion.html`, `motion/study-motion.mp4` (+ `.jpg` poster), stills `study-motion-frame-*.png`
**Brief (motion-brief-writer + animate order).** 1280×800 frame inside a 1440×900 page, 10 s timeline, play once and hold. Controls (Play, Pause, Replay, Reduced motion) sit outside the frame as native buttons and a checkbox, so they work from the keyboard. WAAPI, no library. `window.studySeek(ms)` lets the stills be checked.
1. **Purpose:** spatial consistency (where my question went) and state indication (what the system understood and what changed). Frequency: once or twice per session, so standard motion is allowed. Edits on the plan stay instant.
2. **Start state:** home at rest, with the question in the search panel.
3. **Sequence:**
   - 0.6 s: press "묻기" (scale 0.97, 160 + 160 ms).
   - 0.9 s: the search panel travels up into the results query bar (shared element, 360 ms, `--ey-ease-move`). The photo and heading leave (280/200 ms ease-out).
   - 1.26 s: the condition summary appears. It is the anchor and never moves again.
   - 1.7 s: honest status "유미가 질문을 정리하고 있어요" (after the wait threshold; replaced, not stacked).
   - 2.9 s: the answer appears whole (opacity + 8 px, 280 ms), with **Brisbane and Gold Coast side by side** and every new condition marked "반영됨" (neutral tint fading over 900 ms; the label stays).
   - 4.6 s: choose "생활비 포함" (press; charcoal + ✓; siblings dim to 60% but stay usable). The budget chip swaps instantly to "첫해 A$35,000 · 학비+생활비 · 변경함".
   - 6.2 s: "내 계획으로 정리하기". The answer exits 24 px left (200 ms) and the plan enters from 24 px right (280 ms). Header, query bar and summary stay still.
   - 7.8 s: "계획 저장" → persistent "저장했어요 ✓ · 12월 10일 오후 3:20". No toast, no mascot hop.
4. **End state:** the personal plan, readable, with the saved line.
5. **Interruption:** CSS/WAAPI fill states mean Pause freezes any frame coherently, and Replay rebuilds. In product, a new question replaces the status (MOTION.md §9).
6. **Reversal:** Back mirrors the view change (not built in the study).
7. **Reduced motion:** every transform is removed and durations are capped at 150 ms (opacity only). Change tints stay static until the next interaction. The same states occur in the same order (stills `work/fr/sm-rm-*.png`).
8. **Mobile equivalent:** the same order. The query bar docks under the header, the summary collapses to one line, and the two city columns stack as two named tabs ("브리즈번 | 골드코스트"), so neither disappears.
- **Recovered:** the reference's "place first, then words" order, at the moment of entry, without an intro.
- **Retained:** Guide's structured answer (understood conditions, inline question chips, saved plan).
- **Removed wording:** "데모 · 실제 AI가 아닌 예시 응답" in the answer header and "데모 여정표" on the plan.
- **Disclosure kept:** "학생이 저장하는 초안이에요. 학비와 7월 입학 가능 여부는 상담사가 학교 기준으로 확인해 드려요."
