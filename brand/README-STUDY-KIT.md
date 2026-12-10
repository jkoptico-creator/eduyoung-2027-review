# EduYoung study kit (brand owner, 2026-12-10) — read BRAND-BASELINE.md for the evidence
1. Link it: `<link rel="stylesheet" href="../../../brand/eduyoung-study.css">` from `R/pairs/<slug>/studies/`, then `<body class="ey-study">`. It loads Noto Serif KR (headings) and Noto Sans KR (body) [OBSERVED on eduyoung.com].
2. Every token is labelled VERIFIED / OBSERVED / PROPOSED in the CSS. Never call an OBSERVED or PROPOSED value "official" in a caption.
3. Colour: charcoal `#242425`, white and greys carry the page. Teal `#2DB8BC` only on the ONE primary action per view (`.ey-btn`) and the focus ring on dark. No gradients outside the logo.
4. CTA label is charcoal on teal (6.4:1) [PROPOSED]; the live site's white-on-teal is 2.35:1 and fails WCAG AA. Secondary actions: `.ey-btn--dark` or `.ey-btn--ghost`.
5. Headings: use the signature pairing `.ey-pair__ko` (bold Korean serif) → `.ey-pair__en` (light serif English) → `.ey-pair__lead` (muted sans) [OBSERVED]. Body 16px [PROPOSED; live is 14px].
6. Logos (`brand/logos/`, byte copies of `P/07_brand-current-eduyoung-com/logos/master-2019/svg/`):
   - `eduyoung-stacked-core-color.svg` = PRIMARY [VERIFIED 2026-12-09]; `-reverse` on charcoal/dark photos. viewBox 332.641×184.891 (1.80:1).
   - `eduyoung-inline-color.svg` / `-reverse.svg` = secondary, for headers and tight bars. viewBox 500.026×103.351 (4.84:1). `-solid-o` versions for small sizes.
   - `eduyoung-symbol-u-color.svg` = Ü symbol (favicon, avatar). `eduyoung-symbol-u-reverse-DERIVED.svg` is our white-U fill swap, not a master file: label it PROPOSED if used.
7. Clear space [PROPOSED]: half the cap height of the letters on every side (stacked ≈ 0.087 × logo width; inline ≈ 0.058 × width). The SVGs already hold part of it; `.ey-logo--stacked` / `.ey-logo--inline` with `--ey-logo-w` add the rest.
8. Minimum size [PROPOSED]: stacked 96px wide; inline gradient-O 120px; inline solid-O 88px; Ü symbol 16px. Below these, step down stacked → inline → symbol.
9. Never recolour letters (black or white only), stretch, crop the O, put the gradient-O logo on teal or busy colour photos, or retype the wordmark in a font.
10. Photography [PROPOSED]: people and atmosphere in black-and-white (`.ey-photo--mono`, prefer pre-treated files); colour only for factual place/school content; never both in one band. Assets: `P/07_brand-current-eduyoung-com/imagery-samples/` and `R/media/`.
11. 유미 AI: use the Ü mascot from `P/08_ai-agent-mascot/` (`eduyoung-agent.js`, `states/`) only for the AI adviser. Greeting: "안녕하세요! 에듀영 AI 상담사 유미예요." It is a 2026-12-09 project asset, not a brand animation.
12. Motion [PROPOSED]: UI feedback only (160 ms / 280 ms ease-out), honour reduced motion. EduYoung has no brand animation; do not invent one.
13. Show the human adviser path and the saved itinerary in every concept (see `R/cross/FAMILY-RESEMBLANCE.md`). Per-concept advice: `PER-CONCEPT.md`.
