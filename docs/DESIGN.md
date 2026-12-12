# Plan My Admission Website: Design

Signed off on 13 December 2026. The HTML mockups in `docs/design-plan/` are the visual reference; `src/styles/tokens.css` holds the real values. Light theme only.

## Colour

| Role                                         | Token                             |
| -------------------------------------------- | --------------------------------- |
| Headings, dark panels                        | `--color-navy`                    |
| Buttons and links                            | `--color-action` (white text 4.9) |
| Brand accent: wordmark, bars, list markers   | `--color-coral`, never for text   |
| Page and alternating bands                   | `--color-page`, `--color-band`    |
| Soft highlights: icon tiles, call to actions | `--color-coral-50`, `-100`        |

Coral is too light for text or for buttons with white labels. Use the darker `--color-action` there.

## Type

Headings use Manrope, everything else Inter, both loaded with `next/font`. Sizes are tokens (`--size-*`); body text never goes below 14px except captions and photo credits.

## Pieces

Reuse these before making anything new:

| Piece                                              | Where                                |
| -------------------------------------------------- | ------------------------------------ |
| Page width, sections, bands, cards, panels         | `styles/layout.module.css`, composed |
| `Button`, `ButtonLink`, `Tag`, `Icon`, `Faq`, etc. | `components/ui/`                     |
| Fields, selects, option tiles, consent, file input | `components/forms/`                  |
| University and guide cards                         | `components/`                        |

Select arrows are drawn once in `styles.css`, so every dropdown matches.

## Rules

- One clear main action per screen. Tap targets are at least 44px.
- Every field has a visible label. Errors sit under the field, say how to fix it, and the first one gets focus.
- Every AI review and shortlist is labelled as AI, and says it can be wrong.
- Never show a figure we can't source. Say what to check instead.
- Campus photos show the credit on the picture.
- Motion is limited to hover and loading states, and stops when the visitor asks for reduced motion.

## Copy

- Plain counsellor speech in Indian English: lakh, CGPA, Class 12.
- No slogans. Avoid seamless, journey, dream, unlock and empower.
- No em or en dashes. Write ranges with "to".
