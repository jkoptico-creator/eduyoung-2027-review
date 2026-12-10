# STUDY-NOTES · route (PROPOSED)

All studies are self-contained HTML in this folder, linked to `R/brand/eduyoung-study.css` plus `route-study.css` (no new colours). Logos and the Ü symbol are byte copies in `assets/` of `R/brand/logos/` (= `P/07_brand-current-eduyoung-com/logos/master-2019/svg/`). No photography: Route is the working tool (`R/brand/PER-CONCEPT.md`: "Do not flatten: no photography"), and imagery would achieve little here. Figures come only from the student's question (A$35,000, 2027-07, nursing), the Route engine's own outputs (46–51개월, 3–8개월, 36개월, 43개월, 37–55개월, 2030.10–2031.03, the 2028.02 schedule), arithmetic on them, and the verified office facts in `BRAND-GUIDE.md` §1. No fee, eligibility or adviser name is invented; every cost cell says who confirms it.

Lead QA rules applied from the start: (a) no adviser avatar stacks, the specific first question is shown instead; (b) no "상담 무료" or other unverified claims; (c) no split hero with a rounded inset image, inputs and result share one field; (d) no "상담 신청 완료"/"전달됨"; the itinerary says it has not been sent.

## 1. study-desktop-opening (1440×900) · `study-desktop-opening.png`
- **Reference quality recovered:** Chargetrip's homepage composition: a confident serif headline, then a field where the settings card, the computed result and a detail card float together over one ground (Chargetrip: a map; here: a month ruler from 오늘 2026.12 to 2031 with the plan drawn as a band). Dashed wires show which condition drives which row.
- **Concept idea retained:** the 경로표 slip (dot leaders, double rule, perforated edge), editable conditions ("계산에 쓴 조건"), alternative paths, Yumi as the entry.
- **Brand:** inline colour logo in the bar, inline logo as the slip's issuer; Noto Serif KR headline in the observed pairing (bold Korean / light English serif / sans lead); charcoal and white; teal only on "내 계획 만들기".
- **Dominates before → after:** before, the "데모 · 실제 AI가 아닌 예시 응답" badge and an empty slip of "—" and "도시 ? · 분야 ? · 시작 ?". After, the promise ("조건을 바꾸면 계획이 그 자리에서 다시 계산돼요") and a filled, labelled example.
- **Easier:** a visitor understands what the tool does before typing (inputs → result is visible), and can reach a person without the AI (bar button).
- **Wording removed:** 데모 badge, "샘플 비용", "샘플 수치", "아직 비어 있어요", "계산 전", "도시 ? · 분야 ? · 시작 ?" (per `COPY-AUDIT.md`).
- **Disclosures kept:** "여정표 예시" badge; "개강 확인 중", "입학 기준 학교 확인", the footnote that durations are estimates and schools set intake, entry and fees.

## 2. study-mobile-opening (390×844) · `study-mobile-opening.png`
- **Recovered:** the same one-field idea at phone size: the ruler strip above the slip, the condition chips inside the slip directly above the rows they drive.
- **Retained:** chips, slip, Yumi composer pinned at the bottom.
- **Brand:** inline logo ≥120 px; serif pairing; teal only on "만들기".
- **Before → after:** chat log with two demo labels → headline, example slip and composer in one viewport.
- **Easier:** "상담사와 이야기하기" in the header; the example shows the result shape before typing.
- **Removed:** "데모 · 예시 응답", "실제 AI가 아닌 예시 응답".
- **Kept:** "여정표 예시", "7월 개강·입학 기준·학비는 학교마다 달라 상담사가 확인해요".

## 3. study-first-scroll (desktop workspace after the question) · `study-first-scroll.png`
- **Recovered:** Chargetrip's result-beside-settings, plus what Chargetrip lacks: the change is marked.
- **Retained:** two-pane operate mode, chips, slip, chat log as the audit trail, KINHIVE-style reason ("영어 시험 전이라 영어 과정부터 시작하는 길을 먼저").
- **Brand / decisions:** change mark = #EEEEEE tint + struck previous value + "변경함"/"다시 계산됨" labels (family standard, MOTION §7, without the 2.6 s fade); summary line "조건 1개를 바꿔 항목 4개가 다시 계산됐어요"; teal only on "계획 저장·인쇄".
- **Before → after:** one city at a time, budget dropped, generic sample-cost note → both cities side by side ("도시에 따라 달라지는 것"), A$35,000 kept as a condition with "생활비 포함 여부 확인 중", Yumi asks "35,000호주달러에 생활비도 포함인가요?" with three answers.
- **Easier:** answers checks 1–5 of the consultation test honestly: what is known, what changed, what only a school can confirm.
- **Removed:** "[샘플 수치]", "A$4xx–5xx" masked figures, "데모 기준".
- **Kept:** "학교 확인 중", "견적 확인 후 답변", "상담사 확인 전".

## 4. study-itinerary-detail (saved plan as a parent receives it) · `study-itinerary-detail.png` (+ `-full.png`)
- **Recovered:** Chargetrip's receipt-like result card, turned into a document a parent can read without the app.
- **Retained:** slip language (double rules, dated rows, open/closed marks), the change log.
- **Brand:** stacked colour logo (primary) as issuer; serif pairing for headings; office block with the Brisbane head office and Sydney branch addresses and phone numbers from `BRAND-GUIDE.md`; "1998년 브리즈번에서 시작한 에듀영".
- **Before → after:** a print sheet headed "데모 · 금액은 샘플 수치" → "에듀영 유학 계획서 · 상담사 확인 전".
- **Easier:** answers the parent's three questions: who prepared it (the student with 유미 AI, not yet checked by an adviser), what is confirmed (● student-stated facts) vs open (○ school or adviser to confirm), what an adviser can help with.
- **Removed:** 데모, 샘플 수치.
- **Kept:** "아직 에듀영 상담사가 확인하지 않았어요", "상담을 신청하기 전에는 에듀영에 전달되지 않아요", qualifiers beside each open row.

## 5. study-motion · `study-motion.html` → `../motion/study-motion.mp4`
- **Recovered:** Chargetrip's honest recalculation (real work only, no theatre), without its weakness (nothing marks what changed; the form disappears behind the result).
- **Retained:** Route's own previous-value mark, now the family standard.
- **Decisions:** instant value swap; tint 600 ms hold + 900 ms fade; labels and struck values persist per condition; 1.2 s merge window for quick successive picks; no loader (synchronous engine). Spec: `../motion/MOTION-CARD.md` §3.
- **Before → after:** diffs that vanish after 2.6 s or on the next edit → a slip that still shows "~~2028.02~~ 2028.07" after the budget answer is given.
- **Controls:** 재생 / 일시정지 / 처음부터 / 움직임 줄이기 outside the frame; keyboard reachable (Tab → 재생 → 일시정지, verified).
- **Disclosures kept:** "상담사 확인 전", "견적 확인 후".
