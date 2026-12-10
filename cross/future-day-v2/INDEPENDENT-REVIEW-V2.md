# Future Day v2: independent review and the final correction

The reviewer was a separate agent that had not seen the work, the notes or the source. They judged only the running preview (Chromium phone emulation 390×844, desktop 1440×900, reduced motion), on 2026-12-10.

## The two questions, answered after one viewing

The reviewer watched the first ten seconds on a phone once, untouched, and answered before using anything.

- **"What visual moment do you remember?"** "Sydney Opera House with a ferry in the harbour. Photo strips slide across from it to a sandstone city street to the Sydney Uni quadrangle, under a '오전 7:40 시드니, 첫 수업 가는 길' caption with progress dashes. Then a small '계획표 예시' card pops up over the quad."
- **"What do you receive before speaking to a consultant?"** "A plan sheet: start date (2028년 2월), two cities compared (시드니·멜버른), and a next step: 2월 개강 학교·학비 확인 and being connected to a named consultant."

Both answers match the intent. The morning commute is the remembered moment, and the plan is the thing received.

## What the reviewer found, and what was done

| Finding | Action |
|---|---|
| Frame 0 doesn't show what you'll receive: the plan card only appears at ~4 s | **Fixed.** A tab reading "● 내 계획표 예시" now sits on the caption from frame 0 and opens into the plan fragment at the end. |
| On a phone at frame 0, the two narrow right strips look like a crop glitch | **Fixed.** Each panel carries a step number (1 · 2 · 3), so the strips read as the next steps of a route. |
| Heavy black bar on the focused textarea | **Fixed.** The box keeps its teal focus ring and the inner bar is gone. |
| "가능할까요?" is never answered: with living costs included, the budget looks short | **Fixed.** For an AUD budget that includes living costs, the comparison states the student-visa living-cost figure (A$29,710 a year, Home Affairs subclass 500, from the cited 2026-12-10 reference). It then states what is left for tuition and whether EduYoung's featured courses fit. Sydney/Melbourne design: about A$12,290 left, against tuition from A$40,140, so the budget is short and the student is told so plainly. The consultant's core question now leads with this. For a KRW budget the figure is stated without converting currency. |
| A stated reason ("생활비 덜 드는") was lost | **Fixed.** It is kept as a priority ("중요하게 보는 것 · 생활비가 덜 드는 도시"), shown in the handover chips, switched on to share, and used in the core question: "브리즈번과 퍼스 중 생활비가 더 적게 드는 곳은 어디인지, …". |
| The timeline skips the English course that 유미 suggests looking at first | **Partly fixed.** When English is untested or below entry, the plan now includes "영어 과정 먼저 가는 경우: 출국 시기 다시 잡기". It does not yet re-date the whole plan around an English course of unknown length, which depends on a level test. |
| Curtin/ECU courses showed as "Bachelor of Science" | **Fixed.** The data cleaner now keeps meaningful brackets: "Bachelor of Science (Nursing)", "(Advanced Nursing)", "Master of Nursing Practice (Preregistration)". Perth fees that aren't published per year still read "연간 학비는 상담사 확인", which is accurate but uneven. |
| Korean: "IELTS 5.5이", "30분예요", "시작 연도년", doubled "시작", "준비 —", "바뀐 항목 35개" | **Fixed:** 가/이 particle rule, "30분이에요", no placeholder year, "시작 · …", a sentence instead of the dash, no change count. |
| "유학 계획 전체" stays off after saving | **Fixed.** Saving turns it on, unless the student has touched that switch. Nothing is sent either way. |
| The Brisbane arrival photo is mono and hard to recognise | **Not changed.** It is the only Brisbane transport image with clear rights (Wikimedia CC BY-SA). A colour EduYoung shoot of a CityCat is the right fix; recommended. |
| A possible unscaled flash on very slow loads | **Not reproduced** after load. The CSS is render-blocking, so this was most likely a capture taken before the stylesheet arrived. |
| The default start month in the editor (2027년 1월) is unrealistic | **Not changed** in this round. It's a minor editor default. |

**After the corrections:** engine tests 278/278 and 11/11, browser acceptance 21/21 on the published URL.
