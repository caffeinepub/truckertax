# Design Brief

**Purpose**: Trucker Tax Filing App — financial software for independent contractors tracking expenses, mileage, and tax obligations. Precision and trustworthiness paramount.

**Tone**: Utilitarian, professional, precise. No playfulness; financial clarity.

**Differentiation**: Dark-first design. Minimal, rectilinear card-based layout. Sidebar navigation for efficiency. Muted, intentional accent colors (sage green for positive, amber for warnings, muted red for destructive).

## Color Palette

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| Background | `0.98 0 0` | `0.13 0 0` | Page background, main surface |
| Foreground | `0.12 0 0` | `0.92 0 0` | Body text, primary readable content |
| Card | `1.0 0 0` | `0.16 0 0` | Expense cards, form containers, data cards |
| Primary (Action Blue) | `0.52 0.11 177` | `0.7 0.14 178` | Primary buttons, key interactive elements |
| Accent (Sage Green) | `0.62 0.13 83` | `0.72 0.16 83` | Positive indicators, success states |
| Secondary | `0.88 0.04 142` | `0.25 0.04 142` | Muted UI chrome, subtle accents |
| Muted | `0.92 0 0` | `0.2 0 0` | Borders, dividers, disabled states |
| Destructive (Red) | `0.58 0.2 22` | `0.65 0.18 22` | Delete actions, warnings, error states |

## Typography

| Level | Font | Size/Weight | Usage |
|-------|------|-------------|-------|
| Display | General Sans, Bold | 32px, 700 | Page headings, dashboard totals |
| Heading 2 | General Sans, Semibold | 20px, 600 | Section titles, form labels |
| Heading 3 | General Sans, Medium | 16px, 500 | Card titles, subsection heads |
| Body | DM Sans, Regular | 14px, 400 | Form inputs, expense entries, descriptions |
| Small | DM Sans, Regular | 12px, 400 | Helper text, metadata, secondary info |
| Mono | Geist Mono, Regular | 13px, 400 | Financial numbers, transaction IDs, amounts |

## Structural Zones

| Zone | Treatment | Notes |
|------|-----------|-------|
| Sidebar | `bg-sidebar` with `border-r` | Left navigation, profile quick view |
| Header | Minimal, integrated in main content | No separate top bar; title in main content area |
| Content | `bg-background` | Card-based grid layout for expenses/reports |
| Card | `bg-card` with `border` and `.card-elevated` shadow | Data containers, expense items, totals |
| Footer | Integrated in content, light border-top | Action buttons, pagination if needed |

## Elevation & Depth

- **Flat cards**: `border: 1px solid --border` for definition without weight
- **Elevated cards** (active focus): `.card-elevated` shadow (subtle 0.08-0.04 opacity shadow)
- **No gradients, no heavy shadows** — precision over decoration

## Spacing & Rhythm

- Grid: 8px base unit. Cards use `p-6`, sections use `gap-4`, mobile stack to single column
- Density: Tight but readable — 48px min tap targets for form inputs, 40px for buttons
- Margins: `my-8` between major sections, `my-4` between cards

## Component Patterns

- **Forms**: Input fields with clear labels, no floating labels. Validation via color on `input` border. Submit buttons use `btn-primary`.
- **Data tables**: Monospace for numbers. Row hover with `bg-muted/50`. Sticky headers.
- **Tabs/Toggles**: Use secondary color to indicate inactive; primary for active.
- **Buttons**: Primary (blue) for main actions, secondary for alternatives, destructive (red) for delete/confirm warnings

## Motion & Interaction

- Smooth transitions on hover via `transition-smooth` utility (0.3s easing)
- Focus states via `.focus-ring` (ring-2, ring-offset-2, ring-primary)
- No entrance animations; interaction is immediate

## Constraints

- Mobile-first responsive: `sm:`, `md:`, `lg:` breakpoints
- Minimum 48px tap targets for all interactive elements
- WCAG AA contrast minimum maintained in both light and dark modes
- No custom colors in components; use semantic tokens only

## Dark Mode First

Default to dark mode for night-shift truckers. Light mode available as toggle. Carefully tuned lightness and chroma to maintain readability and hierarchy in both themes.

## Signature Detail

Monospace financial numbers throughout the app (amounts, mileage totals, tax summaries). This creates visual distinction for numerical data and reinforces the precision tone of financial software.
