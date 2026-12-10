# Ahead studies: notes (PROPOSED)

Shared basis: `R/brand/eduyoung-study.css` (Noto Serif KR headings, Noto Sans KR body, charcoal and white, teal only on 물어보기, charcoal-on-teal label) plus `ahead-study.css`. Logos are byte copies from `R/brand/logos/` in `assets/`. Photos are converted to B&W in `assets/`:
- `brisbane-southbank-bw.jpg`: th-39ac3e6a, EduYoung-licensed stock, client-confirmed 2026-12-10.
- `campus-walk-bw.jpg`: th-8aeac50f, licensed. The people are models, captioned by month only, never as students.
- `study-table-bw.jpg`: th-cba22c63, licensed, same rule.
- `seoul-winter-bw.jpg` (CC BY 3.0, Kang Byeong Kee) and `incheon-bw.jpg` (CC BY 2.5, Kanchi1979): the team's Wikimedia files. Their credits must stay in the footer.
- 유미 avatar: `P/08_ai-agent-mascot` idle still, used only beside the composer.

The facts used are only those verified in BRAND-GUIDE.md (Since 1998, Brisbane HQ address and phone). There is no "무료" claim, no adviser faces and no fee figure. The ruler runs past arrival ("그 다음"), as PER-CONCEPT asks.

## 1. `study-desktop-opening` (1440×900)
- **Reference quality recovered:** one anchored subject at full scale, centred, with time moving along a hairline beneath it and real images floating around it, each pinned to a moment (Getty's Kalf chapter). It keeps one serif sentence of meaning under the subject.
- **Concept idea retained:** the month ruler from 오늘 to the end of the first semester, now extended into 그 다음 with Ü marks where an adviser acts.
- **Brand:** inline logo in the header (Verified secondary). Observed pairing: Korean serif title "오늘부터 첫 학기, 그 다음까지." with the light serif line "Your Australia Starts Here" (Observed line). B&W photography (Proposed rule). One teal action.
- **Dominates before → after:** a hairline "12" and a "?" → a labelled example week ("7월, 브리즈번 도착 첫 주").
- **Easier:** a student sees what a week in Brisbane actually holds before typing anything. A parent sees the place, the season, the time difference and what still needs checking.
- **Wording removed:** the "데모" pill, "데모 · 실제 AI가 아닌 예시 응답이에요.", the drag hint and "지금은 앞으로 지나갈 계절만 표시돼 있어요." Replaced with the house 유미 disclosure.
- **Disclosures kept:** "여정표 예시" on the card; "일정 학교 확인 / 학교 확인 필요 / 개강일 확인 중" beside the facts they qualify; the human route with the first question an adviser checks.

## 2. `study-mobile-opening` (390×844)
- **Recovered:** the same single anchor at full width; a single pinned photo (Getty mobile floats artworks around the painting).
- **Retained:** month navigation, as a tappable strip with 48 px targets, the selected month in charcoal, and 그 다음 peeking at the right edge as a scroll cue.
- **Brand:** inline logo, serif pairing, docked composer with one teal button.
- **Before → after:** a question with three chips and an empty ruler under a docked "데모" line → the example week, its sentence and the strip.
- **Easier:** no right-edge rail, so the thumb's scroll gesture is never captured (fixes A11Y-PERF #1). Every month is one tap.
- **Removed:** the "데모" pill and the demo line under the composer.
- **Kept:** the 유미 disclosure and the "상담사와 직접 이야기하기" link inside the dock.

## 3. `study-first-scroll` (1440×900): what scrubbing changes
- **Recovered:** time moves and the subject stays. The same card position now holds 5월, and the place line changes to "서울은 봄 · 브리즈번은 가을". The 6월 · 출국 image is the next moment and is half-emphasised.
- **Retained:** Ahead's lanes on the same axis, reduced to the two routes this student actually has (영어 먼저 / 바로 입학), each with its condition in words.
- **Brand:** charcoal lanes with a grey hatch for "depends on a score". No amber, no teal.
- **Before → after:** five dropdowns, a chat column, "07", three lanes and a diamond ruler at once → one week, one sentence and two lanes.
- **Easier:** the pair question "does scrubbing show how a student's circumstances change?" now has a yes. Seoul paperwork in May, Brisbane registration in July.
- **Removed:** "샘플 기간 · 학교 확인 필요", "비용은 샘플" and the lane legend.
- **Kept:** "이민 담당 상담사 확인" on the visa row, "생활비 포함 여부 확인" on the budget row, and "학교 확인 필요" on the English-course row.

## 4. `study-itinerary-detail` (1440×900 + `-full.png`): the saved plan a parent receives
- **Recovered:** Getty's restraint: a white sheet, one serif title and quiet captions.
- **Retained:** the month list (Ahead's list view) and per-month owners.
- **Brand:** the stacked colour logo as the sheet's primary mark (Verified primary), with the company line and Brisbane HQ in the footer.
- **Before → after:** "브리즈번에서 간호 공부 · 2027년 7월 시작 희망 · … · 데모" with "샘플" fees → "나의 브리즈번 간호 유학 계획", the date, "유미 AI와 함께 정리한 초안 · 담당 상담사 검토 전" and a five-cell condition row that keeps **A$35,000 (생활비 포함 여부 확인 필요)**, **영어 시험 전** and **브리즈번 · 골드코스트 비교 중**.
- **Easier:** a parent can tell who prepared it, that nothing is confirmed yet, who confirms each item (○ + owner), and what the adviser will check first.
- **Removed:** all "데모 / 샘플" labels, every invented fee range and the "대화에서 남긴 표시" log.
- **Kept:** "개강일 학교 확인 중", "이민 담당 상담사 확인", the nursing registration caveat ("졸업 후 간호사 등록 요건은 별도 기관 기준"), "이 기기에만 저장돼 있어요" and the per-item sharing note. There is no "전달됨" or "예약" state.

## 5. `study-motion` (+ `../motion/study-motion.mp4`)
See `../motion/MOTION-CARD.md` §3.
- **Recovered:** "the subject stays, time moves around it".
- **Retained:** the scrubber, the one-time travel to the start month, and keyboard steps that stay instant.
- **Before → after:** a five-month strobe and an instant layout swap → one travel and one swap on arrival.
- **Easier:** changing a condition mid-plan keeps the month and marks only what changed, with the previous value.
- **Disclosures:** "개강 확인 중" and "생활비 포함 여부 확인" stay on the condition chips throughout.

## Pair questions answered by the studies
- **What stays anchored, and why the visitor cares about the next moment:** the student's week. The next moment changes *their* city, season and tasks.
- **One piece of student-life content that makes the timeline meaningful immediately:** "7월, 브리즈번 도착 첫 주": orientation and student card, a transport card and phone, a bank account, confirming subjects, the first class (start date being confirmed with the school), and a weekend call home. Brisbane in July is winter, and Brisbane is one hour ahead of Seoul (Queensland has no daylight saving). Every school-dependent item carries its qualifier; no date, fee or work-hour figure is stated.
