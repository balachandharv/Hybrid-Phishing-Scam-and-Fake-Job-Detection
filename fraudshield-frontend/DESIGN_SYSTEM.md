# FraudShield Design System

## 1. Color Tokens (`src/styles/variables.css`)

| Token | CSS Variable | Dark Value | Purpose |
| :--- | :--- | :--- | :--- |
| Background | `--fs-bg` | `#0B1120` | Primary application canvas |
| Surface | `--fs-surface` | `#111B2E` | Sidebar, header, table headers |
| Card | `--fs-card` | `#162238` | Elevated content cards & modals |
| Accent (Primary) | `--fs-accent` | `#22D3EE` | Primary CTAs, active states, focus rings |
| Accent (Secondary) | `--fs-accent-secondary` | `#3B82F6` | Informational accents, Needs Verification |
| Text Primary | `--fs-text` | `#F8FAFC` | Primary readable headings & body text |
| Text Muted | `--fs-text-muted` | `#94A3B8` | Labels, metadata, helper copy |
| Success | `--fs-success` | `#22C55E` | `Likely Genuine` / Low risk |
| Warning | `--fs-warning` | `#F59E0B` | `Suspicious` / Medium risk / Demo banner |
| Danger | `--fs-danger` | `#EF4444` | `Likely Fraudulent` / High risk |
| Border | `--fs-border` | `#263449` | 1px subtle dividers and outlines |

Light mode (`[data-theme='light']`) reuses the exact same token names and will be activated in Phase 13.

## 2. Typography, Spacing & Radii

- **Font Family:** Local `@fontsource/inter` (`--fs-font-sans`) with `ui-monospace` (`--fs-font-mono`) for defanged URLs, IDs, and tokens.
- **Spacing Grid:** Multiples of `4px` and `8px` (`p-4`, `p-6`, `gap-4`, `space-y-6`).
- **Corner Radii:** `6px` (`--fs-radius-sm` / `rounded-sm` for buttons, inputs, badges), `10px` (`--fs-radius-md`), `14px` (`--fs-radius-lg` / `rounded-lg` for cards and dialogs).
- **Motion:** `150ms–200ms` transitions; fully disabled under `@media (prefers-reduced-motion: reduce)`.

## 3. Accessibility & Visual Discipline

- **Iconography:** Lucide React icons only — never emojis.
- **Focus Indicators:** Global 2px `#22D3EE` focus ring with `2px` offset (`:focus-visible`).
- **Verdict Presentation:** Never rely on color alone. Pair status badges with a Lucide icon and explicit text (`Likely Genuine`, `Needs Verification`, `Suspicious`, `Likely Fraudulent`).
- **No heavy gradients or glassmorphism:** Keep surfaces solid, crisp, and high-contrast (WCAG 2.2 AA).
