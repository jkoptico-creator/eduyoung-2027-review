# Consultation test matrix

Typed question (no example button), tested LIVE on 2026-12-10:

> 브리즈번과 골드코스트 중 어디가 제 예산에 더 맞을까요? 내년 7월에 간호학을 시작하고 싶고, 첫해 예산은 35,000호주달러예요. 영어 시험은 아직 안 봤어요.

| # | Check | Ahead | Guide | Route |
|---|---|---|---|---|
| 1 | Both cities stay visible as alternatives | **fail** Asked to pick one city; Gold Coast then disappears; the goal line holds one city | **partial** Chips for both, but the summary says 도시 미정; choosing Brisbane removes Gold Coast | **fail** Yumi asks to pick one city; routes A/B/C are pathways, not cities |
| 2 | Nursing, 2027-07 and A$35,000 kept | **partial** Nursing and July kept everywhere; the budget is never repeated (no budget slot) | **fail** Nursing and July kept; A$35,000 dropped everywhere (engine) | **partial** Nursing and 2027.07 kept; A$35,000 dropped everywhere (engine does not parse amounts) |
| 3 | Asks whether the budget includes living costs | **fail** Generic '샘플 수치' note instead | **fail** Generic cost disclaimer only | **fail** Not asked |
| 4 | Respects no English score | **fail** Asks '현재 영어 점수가 있어요?' after '아직 안 봤어요' (engine parse miss) | **pass** '영어 점수는 아직 몰라요'; English-first ranked first; score optional | **partial** English-first route ranked first, but the English chip stays '정하기' and Yumi asks for a score |
| 5 | Changing city/date/budget changes the result | **partial** Date recalculates the ruler; city changes only the photo and season line; budget not editable | **partial** City and date recalculate with notice + undo; no budget control; identical masked fees per city | **partial** Date recalculates correctly; city changes only the question count; budget has no control |
| 6 | Inspect and save/print before contact details | **pass** List view and 저장·인쇄 without contact fields; subtitle ends '· 데모', fees '샘플' | **pass** Open without saving, save, print all without contact details; title still '데모 여정표' | **pass** Print sheet without contact; header says '데모 · 금액은 샘플 수치' |
| 7 | Student controls what is shared | **pass** 9 opt-in checkboxes, none pre-ticked, live count | **pass** 6 items, none pre-checked, live preview, 대화 기록 needs separate tick | **pass** Per-line switches, all off by default |
| 8 | Portal continues the same case | **partial** Same plan, but seeded '여권 사본 · 완료' and '검토 중' statuses (fake progress) | **pass** 브리즈번 간호 여정 continues; labelled 데모 계정 | **partial** Same route carries over, but shows '상담 신청 · 완료' although nothing was sent |
| 9 | Direct human path without the AI | **pass** Header and text link on every screen; leads to the same demo form, no office/phone | **pass** Header 상담사 연결 on every page + home adviser panel | **pass** '상담사와 직접 상담 신청' on every view |
| 10 | States stay correct under interruption | **partial** Mid-drag city edit and double edits correct; E6 false error on rapid repeat sends (lead re-run 12-10); second send within 350 ms dropped silently; reversed touc | **partial** Rapid edits end correct; back restores the answer; empty interim state flashes on search load; focus issues in A11Y-PERF | **partial** No fake progress, double sends de-duplicated; but quick second edit replaces the first diff and another edit erases marks; mobile keyboard hides the newest answ |
| | **pass / partial / fail** | 3 / 4 / 3 | 5 / 3 / 2 | 3 / 5 / 2 |

Engine defects shared by all three: the budget is dropped, living cost is never asked about, and the two cities collapse into one. Ahead and Route also re-ask for an English score. Interface defects are listed in each pair's TEST-NURSING.

## Spot-check journeys

The original team's live suites were re-run on 2026-12-10: Ahead 37/38 (E6 failed: rapid repeat sends show a false error), Guide 49/49, Route 42/42. Atlas 42/42 and Dossier 48/48 were also run, but those reviews are paused. See [SPOTCHECK](spotcheck/SPOTCHECK.html). The earlier team reported 219/219 on 2026-12-09.

## Reported vs verified

The team's TESTS.md files used prepared inputs. The typed nursing question had not been tested before this review, and none of the three passes it on substance.