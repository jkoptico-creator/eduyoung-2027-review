# Design notes · EduYoung "future day" build (review layer)

Lead: one coherent build covering four roles (visual art director, motion designer, Korean editorial/UX reviewer, frontend implementer). Date: 2026-12-10. Site: `site/` (static, no build step, relative URLs, `noindex,nofollow`, robots.txt disallows all). Serve with `python -m http.server <port> --directory site`.

## Prototype disclosures (for the review board, never in the customer interface)

- **유미's answers come from a rule-based engine.** There is no AI model and no server. The engine is `site/js/ey-engine.js`, derived from `10_concepts-2027/shared/ey-engine.js`, which was left unmodified.
- **Nothing is sent anywhere.** "이 내용으로 상담 요청 준비하기" only assembles the text on the device. The status says so: "요청 내용이 준비됐어요 · 아직 보내지 않았어요". The real channels offered are the Brisbane office phone and the eduyoung.com contact page (URL verified in `P/Wordpress Downloads/content-markdown/pages.md`: `https://eduyoung.com/contact-us/`).
- **Saving** uses `localStorage` (`eyfd27:plan`) on the device only. Print/PDF uses the browser.
- **The site shows no fees, eligibility, visa outcomes, adviser names or testimonials.** The only number derived from money is the student's own budget divided by 12, shown only when the student says the budget includes living costs.
- **General facts used** (checkable, worded carefully): southern-hemisphere seasons by month; UTC offsets and the Oct–Mar daylight-saving window at month level, with a note that it differs in the changeover weeks; Brisbane CityCat ferries and Translink, go card (South East Queensland), Gold Coast G:link, Sydney Opal, Melbourne myki and the free tram zone, Perth Transperth/SmartRider, Adelaide Metro/metroCARD. Office facts come from BRAND-GUIDE: Brisbane HQ L1, 233 Albert St, (+61) 07 3012 7200; Sydney 903/250 Pitt St, (+61) 02 8040 8877; since 1998.
- **The 07:40 stamp** is a planned moment in the student's day. The photograph was taken on 2013-01-08 in the early afternoon. Neither the copy nor the alt text claims a time or season for the photo.
- **Test hooks** (not linked from the interface): `?still=1` skips the opening, `?freeze=1` pauses it at t=0, and `window.EYApp` exists for scripted tests.

## Creative idea

**"그날 아침까지, 함께 준비합니다."** The opening shows one ordinary morning in Brisbane: a CityCat crossing under the Story Bridge. A hairline **ribbon** runs under the page: 오늘 → 준비 → 출국 → **도착 첫 주 · 월요일**, then the hours of that one morning. Its marker travels to **07:40**, a leader line rises to the ferry, and a place-time **stamp** settles: `07:40 · 브리즈번강, 캥거루 포인트`.

When the student asks, the same idea becomes their plan:

- the itinerary cover carries the stamp `07:40 · 2027년 7월 · 도착 첫 주 월요일` and "그날 아침까지 약 7개월";
- the arrival week opens on the same photo and stamp, and its first dated entry is "월 07:40 · 첫 통학길 미리 가 보기", written per city (시티캣 페리 / G:link 트램);
- the ribbon turns vertical as the itinerary's spine (준비 → 출국 → 도착 첫 주 → 정착 → 그 다음).

## Chosen media and credits

| File | Source | Licence / rights | Treatment |
|---|---|---|---|
| `site/img/river-1500.webp`, `river-900.webp`, `river-crossing-840.webp` | Wikimedia Commons, "Story Bridge and CityCat Tugulawa from Holman Street Ferry Terminal Kangaroo Point P1290386.jpg", John Robert McPherson. Original 3000×4000 fetched once (the brief allowed it) | **CC BY-SA 4.0**. Credited in the footer with links to the file page and the licence. The adapted files are share-alike | Mono grade and crops (see ART-DIRECTION.md) |
| `site/brand/*.svg` | Byte copies of `R/brand/logos/` (master 2019) | Verified brand assets | Unchanged: stacked colour on the itinerary cover, stacked reverse in the footer, inline in the header, Ü symbol as Yumi's 26–28 px avatar and favicon |

Rejected media and the reasons are in `ART-DIRECTION.md`. No stock people and no staff portraits are used. The consultant is made tangible through the office address and phone and through **what the consultant will check for this student**.

## What happens in the three moments

1. **Opening** (`#top`). The composer accepts typing at t=0. "상담사와 바로 이야기하기" is in the header and beside the composer, and the Brisbane phone is beside it. The itinerary glimpse is the ribbon plus the line "질문 하나로 준비 → 출국 → 도착 첫 주 → 정착 → 그다음까지 달별 계획을 받아 보세요." The office address, the English line ("Your Australia Starts Here · Since 1998") and the service explanations sit in the footer and the consultant step.
2. **Question → plan** (`#plan`). The student's words stay visible as "내가 물은 것", with each recognised phrase marked. The phrases travel into "유미가 이해한 조건" (도시 · 분야 · 시작 · 첫해 예산 · 영어). Yumi answers the real question first ("어느 도시가 예산에 더 맞는지는 학교별 학비와 숙소 견적이 나와야 말씀드릴 수 있어요…"), then asks one question: "35,000호주달러는 학비만인가요, 생활비까지 포함인가요?" The answer changes the plan, and the previous value stays struck through. A two-column comparison follows (시작과 준비 기간 · 예산 · 영어 · 도착하는 계절 · 과정 · 통학 · 서울과 시차 · 생활비), then the routes ("어떤 길로 시작할까요") and a follow-up composer. Every condition chip opens an inline editor (적용/취소, Escape, and focus returns to the chip).
3. **Itinerary** (`#itinerary`). Issued by EduYoung with the stacked logo and a date, under a personal title such as "나의 브리즈번·골드코스트 간호학 유학 계획" ("자녀의 …" for parents). Chapters: 준비 (dated rows; overdue steps are pulled into "지금") → 출국 → **도착 첫 주** (charcoal band, photo + stamp, day-by-day rows with times and per-city lines) → 정착 → 그 다음 (beyond the first semester, including nursing registration and visas). ◐ marks school-dependent facts. Save and print come before any contact step. **Consultant step** (`#consult`): the issue to discuss, what the consultant checks first, per-item share switches (all off), the prepare button and the honest status, a preview of exactly what would be sent, copy-to-clipboard, phone, and the contact page.

## Engine fixes (all in `site/js/ey-engine.js`; tests in `tests/engine-test.js`: 124 checks)

- **Cities:** every city mentioned is kept, in order (up to 3), and compared side by side. "골드코스트 말고/대신 시드니" replaces one city, "…는 어때요?" adds one, and mentioning a city that is already compared changes nothing.
- **Budget:** parses "35,000호주달러", "3만5천 달러", "$35k", "A$35,000", "35000불", "3천만 원", "1억 2천만 원" and "예산은 3만 5천", and keeps the amount, currency and period (첫해). Years, months, durations and scores are not read as money. A KRW budget gets a note about the exchange rate, and nothing is converted. "달러/불" is read as AUD and Yumi says so.
- **Scope:** if it is ambiguous, Yumi asks "학비만인가요, 생활비까지 포함인가요?" first. Each answer (학비만 / 생활비 포함 / 잘 모르겠어요) changes the meaning line, the consultant's budget check, the preparation steps (adds "숙소 형태별 생활비 확인") and the monthly split.
- **English:** understands "영어 시험은 아직 안 봤어요", "시험은 아직이에요", "점수는 없어요" and "haven't taken IELTS", and after any of them never asks for a score. It plans an English route instead (diagnosis and test booking in preparation; English-first vs direct entry; a consultant check on pathway courses). When the English level is simply unknown, Yumi asks gently and does not assume.
- **Plan:** fees are removed. Every value has a stable id, and `diffPlans` returns previous and next values plus newly added rows, which drives the struck-through marks. Timeline rows are compressed into "지금" when they fall in the past. City facts (season, time difference including daylight saving, transport) are computed per month.
- **Copy:** no "데모/샘플" strings. The header comment no longer tells sites to label themselves a demo. The adviser messages and seeded portal statuses from the original are gone.

## Reused from the review (kept findings)

- **Route:** the previous value stays struck through after a recalculation (it persists, with no 2.6 s fade), and the per-line share switches default to off.
- **Guide:** the chain from answer to editable plan to consent, and print/save placed before contact details. The verification marks became ◐ + Korean text.
- **Ahead:** one anchored arrival week with its own visual identity, and a timeline that runs past arrival (정착 → 그 다음).
- **MOTION.md:** the tokens, the change-mark rules, the never list and the reduced-motion table.
- **COPY-KOREAN.md:** the composer copy (greeting and disclosure lines), the human-route label "상담사와 바로 이야기하기", and the "상담 요청" noun.
- **A11Y-PERF.md:** focus returns to the control after an edit, the composer is never hidden on mobile, there is no scroll capture or `touch-action` override, fonts stay at 3 weights, and `pushState` on the first plan so Back stays in the site.

## Korean editorial pass

An independent Korean reviewer (subagent) read every customer string against COPY-KOREAN.md and the humanize-korean checklist. No blockers apart from one fact (go card in Cairns), now fixed. Applied:

- honorific questions ("생각하고 계세요?");
- no sentences ending in a bare label ("…학교 확인 필요.");
- one money format ("35,000호주달러");
- recalculation lines that name the change;
- the scope-answer copy;
- the lead and peek copy;
- "자녀의 …" titles for parents;
- "보냄/안 보냄";
- a printed plan that shows current values only.

## Limitations (honest)

- A rule-based parser misses phrasings it hasn't seen. Unknown input falls back to one clear question or the human route.
- City-level facts are general. Intakes, entry requirements, fees and living costs are always marked for checking. Daylight saving is handled at month level only.
- Gold Coast has no owned photo. Plans without Brisbane show the stamp without a photo.
- The opening's frame timing was measured in headless Chromium, not on a physical phone. No screen reader was run. The Playwright video drops frames, so the recordings look a little less smooth than the live page.
- The share preview is copy-to-clipboard only. A real service needs a backend, and only then a "보냈어요" state.

---

## Fix round (2026-12-10, after the independent review)

**Opening photo changed.** The first frame now shows a person's point of view: a hand holds a transport card at **Circular Quay, Sydney** (licensed Shutterstock `th-5ebe6fa4`, `02_images/thailand-site-media-library/2020/04/shutterstock_357552836.jpg`, client-confirmed rights). It is converted to mono and cropped to `img/quay-1800.webp` / `quay-1100.webp`.
- The place was identified from the Circular Quay wharf, the railway viaduct and the Quay towers. The caption says "서큘러 키, 시드니" and never Brisbane.
- The hand is a model's. It is never captioned as a student.
- The Story Bridge photo (CC BY-SA 4.0) now opens the arrival week, at `img/river-crossing-1680.webp`. The footer credits both photos.

**Sourcing.** No new Wikimedia file was downloaded. A new download needs the user's own approval, and the authorised library already gave a strong person-led frame. The second candidate, students walking (`th-8aeac50f`), was rendered and rejected: generic models, unknown location, and the headline lands on faces.

**Test hook.** `window.EY_SCENE` (focus and point) lets the candidate renderer `work/cand2.js` swap the scene without a second page. It is not used by the interface.

**Engine additions.**
- `degree` (study level), with `degreeOf()` and `fieldLabel()`.
- Year-only start with `part`, a provisional month and a `startMonth` chip question.
- `whv` / `whvMonths`, with a WHV phase, comparison row and check.
- "확인 필요" replaces "확인 중".
- The living-cost consequence wording.

**Interface additions:**
- current values only in the itinerary and consultant summary, plus the "최근 바뀐 조건" note;
- the sticky phase index;
- chapter numerals and pull facts;
- the 1050 ms flight with "다시 보기";
- composer visibility and focus;
- the one-line composer note, with the full AI disclosure moved to the consultant step and the footer.


---

## Fix round 2

- **Engine:**
  - background phrases (… 졸업/나왔/마치고) are masked before the target is read;
  - the applicant is the student by default;
  - new fields: cookery, hospitality, hairdressing, aviation maintenance, winemaking;
  - an unknown field is kept verbatim as 'other' with "상담사 확인";
  - seasons and half-years keep the year;
  - an English target score ("7 목표") does not count as a score;
  - new budget forms: "만 불", "2천이면", "호주달러로 4만", "1억 정도";
  - "범위 미정".
- **Tests:** 26 independent questions (`tests/questions-25.jsonl`, `tests/q26.js`).
- **Opening:** frame 0 is a 1.2× crop. Desktop uses `img/quay-wide-2400.webp` (full frame), and the stamp is placed over the card's printed wordmark. The desktop left column starts with a serif kicker.
