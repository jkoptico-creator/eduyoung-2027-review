# Korean copy across the five 2027 concepts: patterns, glossary, composer copy, disclosure policy

Owner: Korean copy owner · Date: 2026-12-10 · Evidence: **LIVE** captures of the five GitHub Pages sites, taken today in headless Chromium via Playwright at 1440×900 and in Chromium device emulation (390×844, touch). Source reads of `P/10_concepts-2027/` (read-only) are cited as `file:line`. All replacement Korean is **PROPOSED**.
Per-site inventories: `R/pairs/<slug>/COPY-AUDIT.md`. Machine-readable list: `R/cross/copy-findings.json`, 361 rows. Skill register: `R/cross/skill-usage-copy.md`. First-viewport check by the copy owner: `R/tools/copy-owner-firstview.js` → `R/cross/copy-captures/*-first.png`.

## 1. Scorecard

| Site | Findings | Blocker | Major | Minor | First demo moment (step 0 unless stated) | Worst finding |
|---|---|---|---|---|---|---|
| ahead | 71 | 25 | 12 | 34 | "데모" pill beside the logo, then "데모 · 실제 AI가 아닌 예시 응답이에요." under the composer. The same viewport shows 13 empty months with a drag instruction. | Handover: "데모로 보내기" → "여기까지가 데모예요" / "실제 서비스였다면 보냈을 내용". The portal then claims "여권 사본 · 완료" and "첫 상담 시간을 정했어요". |
| atlas | 73 | 27 | 20 | 26 | Header tag "데모 · 실제 AI가 아닌 예시 응답이에요". On mobile the same line sits above the input. | "상담 요청 보내기 (데모)" → "보내지 않았어요 (데모)" → "등록하고 포털 미리 보기 (데모)". Replies are signed "Atlas 데모", including on the printed plan. |
| dossier | 79 | 29 | 20 | 30 | Mobile: the rail notice "데모 실제 AI가 아닌 예시 응답이에요…" is fully visible. Desktop: the notice is cut off at the fold, so the first unmistakable moment is behavioural. The chip "중2 딸 · 골드코스트" fills in the Melbourne accounting sentence. | Team-made fee ranges "A$3x,xxx~4x,xxx · 샘플 수치 · 실제 학비 아님" appear 7+ times per plan and in the PDF. The student's A$35,000 question is never answered. |
| guide | 69 | 26 | 23 | 20 | Under the hero search box: "AI 답변은 데모예요 · 실제 AI가 아닌 예시 응답". | The nursing reply says "도시는 아직 정하지 않았어요" after the student named two cities, and "여정표에는 비교용 샘플 수치만 보여 드리고…". The plan and print are titled "데모 여정표". |
| route | 69 | 29 | 21 | 19 | The badge "데모 · 실제 AI가 아닌 예시 응답" sits beside the H1. "샘플 비용" and "샘플 수치" appear in the same first viewport, next to an empty slip with "도시 ? · 분야 ? · 시작 ?". | After a "submit" that sends nothing, the portal shows "상담 신청 완료", "영어 성적표 완료" (no test was taken) and an invented adviser message. |
| **Total** | **361** | **136** | **96** | **129** | | |

**Worst offender:**
- **Route** gives the worst customer experience. It has three internal labels in the first viewport before any input, the most false-state claims (6), and a portal that confirms events that never happened.
- **Dossier** has the most findings (79) and the same blocker count (29). Most of its findings come from repeating the sample-fee labels, not from new kinds of fault.

**By type:**

| Type | Rows |
|---|---|
| internal-disclosure | 100 |
| sample-data | 39 |
| unrelated-reply | 33 |
| describes-ui | 36 |
| inconsistent-term | 27 |
| meta | 22 |
| false-state | 21 |
| awkward-particle | 15 |
| engine-description | 13 |
| repeated-pattern | 12 |
| design-intent | 9 |
| prototype-instruction | 9 |
| a11y-label | 9 |
| generic-slogan, human-touch-assertion, translationese | 9 together (5, 2 and 2), including the copy-owner addendum |
| register-mix | 4 |
| repetitive-cta | 3 |

## 2. Cross-concept patterns

1. **The service calls itself fake at step 0, on all five sites.** My own first-viewport check (LIVE, both viewports) found "데모" or "실제 AI가 아닌 예시 응답" visible on every homepage before any input. The cause is upstream: the shared engine's header comment tells every concept to label the experience (`shared/ey-engine.js:5`, "Every concept must label…"). The teams complied at every decision point: header, composer, reply speaker, plan title, handover button, portal, footer, `<title>` and print. Fix the instruction once; see §6.
2. **About a quarter of all findings come from shared engine strings.** 89 of the 350 per-site rows point to `shared/ey-engine.js`. One edit there clears them on all five sites:
   - `:726` `DEMO_NOTICE` "데모라서 실제로 전송되지 않아요. 상담사가 이 내용을 받지 않았어요."
   - `:660` disclaimer "데모 여정표예요. 금액은 샘플 수치이고…"
   - `:377` `SAMPLE` "샘플 수치 · 실제 학비 아님"
   - `:341` cost note "…비교용 샘플 수치만 보여 드리고…"
   - `:628` "학비와 생활비 — 여정표의 금액은 비교용 샘플이에요."
   - `:339` "비자 가능 여부나 조건은 이 데모가 판단하지 않아요."
   - `:760` "데모 시간이에요. 실제 예약이 아니에요."
   - `:744-745` portal documents preset to `done` and `review` ("상담사가 검토 중이에요")
   - `:762` an invented adviser message, "공유해 주신 여정표 잘 봤어요…"
   - `:693` "분위기를 상상하기 위한 묘사예요…" (copy describing the design intent)
   - `:682` the Gold Coast line "아이의 등굣길이 짧은 동네", shown to adult nursing students
3. **The fee labels are honest about one thing and wrong about another.** Every site keeps the uncertainty next to the figure, which is the right instinct. But the label is the internal word "샘플", and the figures themselves are invented masked ranges ("A$3x,xxx~4x,xxx", "주당 A$4xx~5xx"). A parent reads that as "this is fake", not "this needs checking". The policy is in §4.
4. **False events in the handover and portal.** No prototype sends anything, yet the flows say "보낼 준비가 끝났어요", "요청서가 만들어졌어요 → 이제 일어나는 일…" and "상담 신청 완료". The portals show "여권 사본 · 완료", "상담사가 검토 중이에요" and an adviser message. Some sites then contradict themselves with "(데모)" in the same line. Under the customer standard these are blockers either way. The flow should end on the pre-submission screen, and the portal should be presented as an example with neutral statuses (§5).
5. **The engine drops what the student said, and the copy then asks for it again.** There are 33 unrelated-reply rows. The engine never reads the budget. The regex `ey-engine.js:153` (`시험\s*(안|못)\s*봤`) misses "시험은 아직 안 봤어요", so four sites ask for an English score after being told there is none. Two named cities collapse into one, and the city question (`:303`) ignores the budget question that was actually asked; Dossier titles the plan "도시 미정". No site asks the question an adviser would ask first: "35,000호주달러에 생활비도 포함된 금액인가요?" These are engine defects, but they are experienced as copy. A reply that ignores the question feels like a demo even when no "데모" label is present.
6. **The copy describes the interface instead of answering.** Examples: "이해한 2가지를 위에 놓았어요. 아래 질문 하나만 답해 주세요." (atlas), "이렇게 적어도 돼요 · 누르면 칸에 채워져요" (dossier), "달을 끌거나 ← → 키로 옮겨 보세요." (ahead), "접힌 5개월" (ahead), "경로를 다시 그렸어요" when nothing changed (atlas, route). Keep only the instruction a person needs at the moment they need it. Answer first, then point.
7. **Term drift.** The plan is called 여정표, 계획서, 경로표, 내 여정 and 여정 초안 (engine strings say 여정표 inside dossier's 계획서 and route's 경로표, and several sites patch this with `.replace(/여정표/g…)`). The human path has up to five labels per site. The request is 상담 신청, 상담 요청, 신청서 or 요청서. The AI is named 유미 on only one site (route), and that site labels it "실제 AI가 아닌 예시 응답". The other four sites speak as "Atlas 데모", "데모 응답:", or no one.
8. **Korean quality is clean but generic.** The register is a consistent, calm 해요체. Translationese is rare (2 rows), there are almost no AI clichés, and there are no emoji. The humanize-korean checklist found little to fix in A–J terms, apart from machine josa in guide ("도시을(를)…(으)로", "기준로") and duplicated sentences ("빠듯해요… 일정이 빠듯해요"). The real gap is **voice**:
   - No concept uses EduYoung's established lines: "호주 유학, 그 다음까지 함께 생각합니다.", "좋은 유학은, 좋은 선택에서 시작됩니다.", the five proof points, or the four-step process.
   - Headlines name the mechanism ("호주 유학 경로 플래너", "받게 될 유학 계획서를 먼저 보여 드려요.") rather than the relationship and the long view.
   - "Human" sections list first names, or assert "도착한 뒤에도 현지에서 도와요", instead of showing what an adviser would actually ask.
9. **Print carries the internal language to parents.** The printed or PDF plan is titled "데모 여정표" or "내 유학 여정표 (데모)", repeats "샘플 수치 · 실제 학비 아님", and signs replies "Atlas 데모". Atlas prints only the last exchange, so the parent's original question isn't on paper. Print is where a parent decides whether EduYoung prepared this, so it needs the most care (§3, print rows).

**Worth keeping:**
- Ahead's opening question "무엇을, 어디서, 언제부터 공부하고 싶어요?" is the best first line of the five.
- Dossier puts uncertainty next to each figure.
- Dossier's spot-check reply sets English-first and direct entry side by side.
- Guide's own guide-page Korean is clean.
- Every site has privacy wording near the composer ("연락처는 묻지 않아요" or similar). It is in the right place and only needs rewording.

## 3. Consolidated replacement glossary

| Internal / weak wording (seen on) | Use instead (customer Korean) | Notes |
|---|---|---|
| "데모", "(데모)", "Atlas 데모", "데모 응답:" (all) | delete; speaker label "유미 AI" | The disclosure moves to the comparison index (§6). |
| "실제 AI가 아닌 예시 응답(이에요)" (all) | "유미는 에듀영의 AI 상담사예요. 학비·입학·비자 조건은 담당 상담사가 학교 기준으로 다시 확인해 드려요." | Once, beside the composer. Identifying Yumi as AI is fine. |
| "입력한 내용은 이 브라우저에만 저장돼요 / 어디에도 보내지 않아요" | "상담 요청을 보내기 전까지 입력한 내용은 이 기기에만 저장돼요." | Privacy at the point of decision. |
| "AI 답변(데모)이 여정 초안을 만들어요" (guide) | "유미가 답하면서 나의 유학 계획 초안을 함께 정리해요." | |
| "이 사이트는 2027 콘셉트 데모예요." (dossier footer) | delete (relocate to index) | |
| "샘플 수치 · 실제 학비 아님", "샘플 비용", "비용은 샘플" | beside a figure: "학비 확인 필요"; row header: "학비" | No invented number (see §4). |
| "여정표의 금액은 비교용 샘플이에요." | "2027년 학비는 학교 공지 기준으로 담당 상담사가 확인해 드려요." | Section note, once per plan. |
| "A$3x,xxx~4x,xxx", "주당 A$4xx~5xx" (team-made) | "학비 확인 필요" | Show a figure only if it has a dated school source. |
| "비자 가능 여부나 조건은 이 데모가 판단하지 않아요." | "비자 조건은 에듀영의 등록 이민 상담사가 직접 확인해 드려요." | "Registered migration agent" is a verified proof point (BRAND-GUIDE §7). |
| "데모 시간이에요. 실제 예약이 아니에요." | "희망 시간을 고르시면 상담사가 확인 후 확정해 드려요." | Never "예약 확정". |
| "데모로 보내기", "상담 요청 보내기 (데모)", "데모로 보내 보기" | "이 내용으로 상담 요청하기" | In the prototype, the flow stops at the pre-submission screen. |
| "여기까지가 데모예요", "보내지 않았어요 (데모)", "보낼 준비가 끝났어요", "요청서가 만들어졌어요", "상담 신청 완료" | prototype: no post-send screen. Real service only after a real send: "상담 요청을 보냈어요. 담당 상담사가 이 계획을 보고 연락드려요." | |
| "여권 사본 · 완료", "상담사가 검토 중이에요", "영어 성적표 완료" | example portal: "제출 전" for every item; section title "포털 예시 · 등록하면 이렇게 이어져요" | |
| invented adviser message "공유해 주신 여정표 잘 봤어요…" | delete; empty state "상담사 메시지는 상담 요청 후 이곳에 와요." | |
| "분위기를 상상하기 위한 묘사예요." | delete | Describes design intent. |
| "이해한 2가지를 위에 놓았어요. 아래 질문 하나만 답해 주세요." | "간호학 · 2027년 7월 · 첫해 35,000호주달러로 이해했어요. 35,000호주달러에 생활비도 포함된 금액인가요?" | Answer, then ask one question. |
| "현재 영어 점수가 있어요?" asked after "아직 안 봤어요" | "영어 점수 없음 · 시험 일정부터 정해요" | Also an engine regex fix (`:153`). |
| "도시 미정", "도시는 아직 정하지 않았어요" after two cities were named | "브리즈번과 골드코스트를 나란히 비교해요" | Keep both cities visible. |
| "7월 시작 가능" (unchecked) | "2027년 7월 개강 여부 확인 중" | Uncertainty beside the fact. |
| "누르면 칸에 채워져요", "이렇게 적어도 돼요" | "이렇게 물어보셔도 돼요" | |
| "달을 끌거나 ← → 키로 옮겨 보세요." (on an empty state) | delete in the empty state; after a plan exists: "달을 눌러 그 달에 할 일을 볼 수 있어요." | |
| "경로를 다시 그렸어요" (nothing changed) | only when something changed: "시작 시기를 2027년 3월로 바꿔 2·3절을 다시 정리했어요." | Name what changed. |
| 여정표 / 계획서 / 경로표 / 내 여정 / 여정 초안 | prewritten: "여정표 예시"; personalised: "나의 <도시> <전공> 유학 계획" (e.g. "나의 브리즈번·골드코스트 간호학 유학 계획") | Pick one noun per site and use it in the engine too. |
| "사람과 먼저 이야기하고 싶다면", "상담사 연결", "상담사와 직접 상담 신청", "상담사와 이야기하기 무료" | "상담사와 바로 이야기하기" | One label everywhere. |
| 상담 신청 / 상담 요청 / 신청서 / 요청서 | "상담 요청" | |
| "계획서를 함께 읽는 사람들" + first names only | "이 계획서를 읽을 상담팀". Show the adviser's first questions, e.g. "35,000호주달러에 생활비도 포함된 금액인가요?" | No invented roles or credentials. |
| "도착한 뒤에도 현지에서 도와요" as a bare assertion | "호주 유학, 그 다음까지 함께 생각합니다." plus a concrete line, e.g. "도착 후 첫 학기 서류도 브리즈번·시드니 사무소에서 이어서 확인해 드려요." | Offices are verified in BRAND-GUIDE §1. |
| "EduYoung은 이런 곳이에요 / …돕고 있어요." | "1998년 브리즈번에서 시작한 호주 전문 유학원" | |
| "호주 유학 경로 플래너" (H1) | "나에게 맞는 호주 유학 경로 찾기" | |
| "받게 될 유학 계획서를 먼저 보여 드려요." | "상담 전에, 내 유학 계획서부터 받아 보세요." | |
| "도시을(를)…(으)로", "기준로" (guide) | use the site's existing josa helper: "도시를…으로", "기준으로" | |
| "EduYoung" inside Korean sentences | "에듀영" (keep "EduYoung" in logo and title pairs) | |
| `<title>` "… (데모)" | "<page purpose> \| 에듀영 EduYoung" | |
| print header and footer "데모 여정표 · 인쇄일 …" | header: "에듀영 유학 계획 · 2026년 12월 10일 작성"; footer: "학비·입학·비자 조건은 담당 상담사가 학교 기준으로 확인해 드려요. 에듀영 브리즈번 본사 (+61) 07 3012 7200" | Print the student's original question at the top. |

## 4. Sample-fee policy (applies to all five)
- Never show a figure the team made up, masked or not. Replace each with **"학비 확인 필요"** in the cell where the figure was.
- Keep one section note per plan: **"2027년 학비는 학교 공지 기준으로 담당 상담사가 확인해 드려요."** Don't repeat it in every card, the footer, the FAQ and the print footer.
- Repeat the student's own number back, because it is a real fact: "첫해 예산 35,000호주달러". Then ask: **"35,000호주달러에 생활비도 포함된 금액인가요?"**
- Living costs: "생활비는 도시와 숙소 형태에 따라 차이가 커서 담당 상담사가 함께 확인해 드려요." No figure.
- A real figure can return only with a source and date next to it, e.g. "학교 공지 기준 · 확인일 표기". This review supplies none.

## 5. Recommended composer copy (one spec for all concepts)

| Element | Korean |
|---|---|
| First message / greeting | 안녕하세요! 에듀영 AI 상담사 유미예요. |
| Composer visible label (if any) | 유미에게 물어보기 |
| Placeholder | 유미에게 물어보세요. 도시·전공·시작 시기·예산을 함께 적으면 더 정확해요. |
| Input `aria-label` | 유미에게 보낼 질문 |
| Send button | 물어보기 |
| Disclosure (once, under the composer, also `aria-describedby`) | 유미는 에듀영의 AI 상담사예요. 학비·입학·비자 조건은 담당 상담사가 학교 기준으로 다시 확인해 드려요. |
| Privacy (same block) | 상담 요청을 보내기 전까지 입력한 내용은 이 기기에만 저장돼요. |
| Sample prompts heading | 이렇게 물어보셔도 돼요 |
| Sample prompt chips (label = text sent) | 중학생 자녀 · 골드코스트 학교 / 회계 졸업 · 멜버른 3월 시작 / 간호학 · 영어 먼저? 바로 입학? |
| Empty submit | 질문을 한 줄 적어 주세요. |
| Loading (`aria-live="polite"`) | 유미가 답을 정리하고 있어요 |
| Reply speaker label | 유미 AI |
| Recalculation done (name the change) | 시작 시기를 2027년 7월로 바꿔 일정과 확인할 점을 다시 정리했어요. |
| Human path (always visible, outside the chat) | 상담사와 바로 이야기하기 |
| Handover title / group / button | 상담사에게 보내기 전에 확인해 주세요 / 함께 보낼 내용 고르기 / 이 내용으로 상담 요청하기 |

Every chip label must match the text it inserts. Dossier currently swaps two of them.

## 6. Where the prototype disclosures go (stated once)

**Principle:** inside each concept, the customer sees only what a real EduYoung customer would see. Every prototype disclosure lives in one place, the comparison index, plus an opt-in reviewer layer that never prints and never enters titles, meta or the reply stream.

**A. Comparison index** (`https://jkoptico-creator.github.io/eduyoung-2027-compare/`). The index currently says, in English only, "local demo AI (no data is sent)" and "labelled samples". Replace both with one bilingual block above the five links.

> **검토용 웹사이트 콘셉트 5종**
> 유미 AI의 답변은 정해진 규칙으로 만든 예시이며, 실제 AI가 아닙니다. 입력한 내용은 어디에도 전송되지 않고, 상담 요청과 학생 포털 화면은 실제로 처리되지 않습니다. 학비와 입학·비자 정보는 확인되지 않은 값이어서, 각 사이트에서는 ‘학비 확인 필요’처럼 확인이 필요한 항목으로 표시합니다. 검색엔진에는 노출되지 않습니다.
>
> *Five website concepts for review. Yumi's answers are rule-based examples, not a live AI. Nothing you type is sent anywhere; adviser requests and the student portal are not processed. Fees, entry and visa details are unverified and are shown in each site as items to confirm.*

**B. Reviewer layer** (optional, for people who open a concept directly):
- It appears only when the URL carries `?review=1`. The index links add this parameter.
- It shows one slim chip, fixed at the bottom-left and outside the content frame: **"검토용 콘셉트 · 답변은 예시이고 전송되지 않아요 · 비교 페이지로"**. The chip links back to the index.
- It is hidden in `@media print`, absent from `<title>` and meta, and dismissible.
- It is not repeated at the handover. The index already says nothing is sent.
- The handover therefore ends on the pre-submission screen, with no "(데모)" or "sent" screen.

**C. Engine:**
- Rewrite the header instruction at `shared/ey-engine.js:5` so concepts do not label the experience in-site.
- Expose `DEMO_NOTICE` only to the reviewer layer.
- Replace `SAMPLE`, `disclaimer`, the cost note, the visa note, the appointment note, the preset portal statuses and the adviser message with the §3 wording.

**D. Robots:** keep `noindex`. It is the honest technical safeguard, so the customer copy doesn't need to carry the disclosure.
