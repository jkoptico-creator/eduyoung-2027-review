# Spot-check journeys: independent re-run on 2026-12-10 (LIVE)

On 2026-12-10 the review lead ran the original team's own live journey suites (`10_concepts-2027/tools/live-*.js`) again, unchanged, against the GitHub Pages deployments. They cover:
- the Melbourne accounting graduate (March);
- the Gold Coast parent of a secondary student;
- the Brisbane nursing student choosing between English first and direct entry;
- plus mobile, 360px, reduced motion and print checks.

The team reported 219/219 on 2026-12-09.

| Site | Result 2026-12-10 | Log |
|---|---|---|
| Ahead | **37/38**: E6 FAILED | `live-ahead-tests-2026-12-10.log` |
| Atlas | 42/42 | `live-atlas-journeys-2026-12-10.log` |
| Dossier | 48/48 | `live-dossier-test-2026-12-10.log` |
| Guide | 49/49 | `live-guide-tests-2026-12-10.log` |
| Route | 42/42 (no console errors) | `live-route-journeys-2026-12-10.log` |

**Independently observed defect (Ahead, E6, rapid repeat sends).** Pressing send repeatedly in quick succession posts one message, as intended. It also shows the false error "한 줄이라도 적어 주세요. 예: 멜버른에서 회계, 3월 시작" ("Please write at least one line"), even though the student did write a question. The same check passed on 2026-12-09, so the defect is timing-dependent (a race). It fits the client's interruption criterion (check 10).

**Limits of these suites:**
- They are the original team's own tests. They check what the team chose to check, and they use prepared inputs, not the client's typed nursing question; the pair reviewers test that one separately.
- A pass here means the functions run. It does not show that the design is good.
- Side effect, for the record: the Dossier suite writes its print test file to `10_concepts-2027/sites/dossier/review/print-j1.pdf` on every run, so this re-run regenerated that local test artefact. No source file, repository or deployment changed.
