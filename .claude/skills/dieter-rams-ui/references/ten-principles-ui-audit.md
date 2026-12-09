# Ten Principles of Good Design: Digital UI Audit & System Reference

This reference translates Dieter Rams's Ten Principles of Good Design into concrete, falsifiable engineering and UI/UX checks for web, desktop, and mobile interfaces.

## 1. Operational Mapping of the 10 Principles

| # | Principle | Operational Digital UI Rule | Concrete Do | Concrete Don't | Measurable Check |
| --- | --- | --- | --- | --- | --- |
| 1 | **Good design is innovative** | Use native capabilities (instant search, keyboard shortcuts, inline autosave, responsive defaults) to eliminate steps rather than inventing novelty widgets. | Replace a 4-step modal wizard with a single direct-manipulation control that updates state predictably. | Invent custom scrollbars, mystery radial menus, or animated transitions that slow repeat tasks. | Does the interaction reduce clicks or cognitive steps compared to the conventional baseline? |
| 2 | **Good design makes a product useful** | Prioritize the user's primary workflow above secondary telemetry, upsells, and administrative chrome. | Place the core working canvas and primary action within immediate reach at `100%` viewport scale. | Bury primary controls beneath KPI banners, promotional strips, or oversized headers. | Can a user complete the top task within 2 focused interactions without scrolling past filler? |
| 3 | **Good design is aesthetic** | Visual calm comes from proportion, alignment, rhythm, and crisp typography, not surface decoration. | Align every label, input, and metric to shared vertical rails on an 8px grid. | Compensate for misaligned layouts by wrapping every block in a rounded shadowed card. | Turn off borders mentally: do elements still form unmistakable visual groups via spacing? |
| 4 | **Good design makes a product understandable** | Controls must expose their state, affordance, and consequence directly through form and concise text. | Label actions with exact verbs and objects (`Archive 3 invoices`, `Reset filter`). | Use unlabeled icons, ambiguous labels (`OK`, `Continue`), or info-banner essays explaining a toggle. | Can a first-time user predict what every clickable element does before hovering or clicking? |
| 5 | **Good design is unobtrusive** | Interface chrome acts like a precision tool: neutral, quiet, and subordinate to user content. | Keep canvas, surfaces, and borders in neutral monochrome; reserve color strictly for status or primary action. | Compete with user work using saturated headers, rainbow tags, or pulsing notification dots. | Does user data occupy > 70% of visual attention compared to navigation and containers? |
| 6 | **Good design is honest** | Never exaggerate capability, hide costs, or disguise destructive/paid actions with manipulative hierarchy. | Display exact pricing, billing cadence, and irreversible consequences at equal readability beside the action button. | Make "Upgrade" giant neon while hiding "Cancel" in 11px low-contrast gray text. | Are costs, limits, and irreversible outcomes stated plainly with >= 4.5:1 contrast? |
| 7 | **Good design is long-lasting** | Avoid ephemeral visual trends (glassmorphism, neon gradients, exaggerated shadows) that age within a year. | Rely on geometric sans/mono typography, solid neutral planes, hairline rules, and timeless proportion. | Build UI identity on blur filters, animated mesh gradients, or trendy 3D plastic buttons. | Will this screen still look clean, legible, and professional five years from now? |
| 8 | **Good design is thorough down to the last detail** | Edge states, keyboard navigation, number formatting, and alignment receive the same care as the happy path. | Specify `:focus-visible` rings, `tabular-nums`, loading skeletons, empty states, and inline validation errors. | Leave default browser outlines broken, numbers jittering on update, or empty screens completely blank. | Are all 8 interactive/data states accounted for in the spec or CSS? |
| 9 | **Good design is environmentally friendly** | Respect human attention, device battery, bandwidth, and compute as finite resources. | Ship lean semantic HTML/CSS, zero gratuitous animations, and minimal DOM/network payload. | Bundle heavy animation libraries, continuous background polling, or oversized decorative assets. | Are animations purely functional (`<= 180ms`, `prefers-reduced-motion` respected) and assets minimal? |
| 10 | **Good design is as little design as possible** | Strip away everything not essential to function until removing one more piece breaks usability. | Delete duplicate labels, decorative dividers, redundant status badges, and secondary boxes in a final pass. | Keep elements "just in case" or fill whitespace with decorative micro-widgets. | For every remaining border, icon, and label, can you name the exact user decision it supports? |

## 2. Token Budget & Visual Constraints

Use this restrained token architecture as the default starting point for Rams-inspired product interfaces:

```css
:root {
  /* Neutral Surfaces & Ink (90%+ of screen area) */
  --canvas: #f7f7f5;        /* Quiet warm off-white page ground */
  --surface: #ffffff;       /* Crisp working plane */
  --surface-subtle: #efefec;/* Recessed input or table header fill */
  --ink-primary: #111111;   /* Primary text and key figures (contrast > 16:1 on white) */
  --ink-secondary: #555552; /* Supporting labels and metadata (contrast > 7:1 on white) */
  --ink-muted: #767672;     /* Placeholders, disabled text (contrast >= 4.5:1 on white) */
  --rule-hairline: #e2e2de; /* Structural 1px dividers */
  --rule-strong: #bdbdb7;   /* Input borders and active control edges */

  /* Single Functional Signal Color (max 1 per interface) */
  --signal-accent: #d9480f;       /* Braun-inspired signal orange for primary action / active state */
  --signal-accent-hover: #b83b0a;
  --signal-accent-ink: #ffffff;

  /* Semantic Feedback (strictly reserved for real system states) */
  --state-danger: #b91c1c;
  --state-danger-bg: #fef2f2;
  --state-success: #166534;

  /* Strict 8px Spatial Rhythm (4px micro-grid) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 16px;
  --space-4: 24px;
  --space-5: 32px;
  --space-6: 48px;

  /* Tactile, Restrained Geometry */
  --radius-control: 4px;    /* Buttons, inputs, toggles */
  --radius-surface: 6px;    /* Dialogs or primary panels (avoid 20px+ bubbly cards) */
  --focus-ring: 0 0 0 2px #ffffff, 0 0 0 4px #111111;
}
```

### Strict Color Economy Rules
1. **90 / 9 / 1 Ratio**: At least 90% neutral canvas and surfaces, up to 9% dark/gray ink and hairline rules, and <= 1% functional signal accent.
2. **One Primary Action Per Viewport**: Only one button or active control per view/dialog receives `--signal-accent`. All sibling actions use neutral secondary styling (white background + 1px `--rule-strong` border + `--ink-primary` text) or plain text links.
3. **No Decorative Color Coding**: Never color-code arbitrary categories (like 5 settings tabs or 4 KPI blocks) with distinct rainbow hues unless color maps to a verified semantic threshold (such as error or threshold breach).

## 3. Spatial Grid & Typographic Scale

### Spacing Rules
- **Internal Control Padding**: `8px 16px` for standard buttons; `8px 12px` for text inputs (minimum target height `36px` desktop, `44px` touch).
- **Proximity Grouping**: Use `8px` between a label and its own input, `16px` between sibling fields in one group, `24px` to `32px` between distinct sections, and `48px` for major page margins.
- **Line Measure**: Constrain instructional or body text to `52ch` - `68ch` (`~520px` - `640px`) for comfortable scanning.

### Typographic Scale (Maximum 4 Functional Levels)
- **Page / Dialog Title**: `20px` - `24px`, weight `600`, line-height `1.25`, tracking `-0.02em`.
- **Section Heading**: `14px` - `15px`, weight `600`, line-height `1.4`, sentence case (avoid gratuitous all-caps kickers).
- **Body & Controls**: `14px`, weight `400` (`500` for button labels), line-height `1.5`.
- **Meta & Technical Captions**: `12px`, weight `400`, `--ink-secondary`, line-height `1.4`.
- **Figures & Prices**: Always apply `font-variant-numeric: tabular-nums;` so columns align vertically and live values never jitter horizontally.

## 4. Contrast & Interactive States Checklist

Before signing off on any UI component or screen, verify all 8 states:

- [ ] **Default**: Visual weight matches action priority; text contrast >= `4.5:1` (`>= 3:1` for UI boundaries and icons).
- [ ] **Hover**: Subtle, immediate surface or border shift (never jarring bounce/scale jumps).
- [ ] **Active / Pressed**: Crisp tactile confirmation (for example, `1px` darker border or slight background darken).
- [ ] **Focus (`:focus-visible`)**: Unmistakable high-contrast keyboard focus ring (`2px` offset + `2px` ink ring) on every interactive control; never `outline: none` without a replacement.
- [ ] **Disabled**: Visually muted (`opacity` or muted ink/border) with `disabled` attribute and a clear nearby reason if the user must act to unlock it.
- [ ] **Loading**: Inline, layout-stable indicator (`Saving...` inside the button or subtle hairline progress) with zero layout shift (CLS = 0).
- [ ] **Empty**: Plain statement of current state plus one direct action to create/import the first item (no cute mascot illustrations or motivational slogans).
- [ ] **Error**: Positioned immediately beside the offending input or action, written in plain cause-and-fix language (`Enter a valid billing email, such as name@company.com`, not `Oops! Something went wrong!`).

## 5. UI Audit Scorecard Template

Use this structure when auditing an existing product screen, wireframe, or code snippet:

```markdown
### Dieter Rams UI Audit Scorecard

**Screen Audited**: <Name / Route>
**Primary User Goal**: <One sentence>
**Overall Score**: <XX> / 100

| Principle | Status (Pass / Warn / Fail) | Concrete Observation | Exact Subtraction or Fix |
| --- | --- | --- | --- |
| 1. Innovative (workflow efficiency) | ... | ... | ... |
| 2. Useful (task priority) | ... | ... | ... |
| 3. Aesthetic (proportion & alignment) | ... | ... | ... |
| 4. Understandable (self-explanatory) | ... | ... | ... |
| 5. Unobtrusive (chrome recedes) | ... | ... | ... |
| 6. Honest (no hype or dark patterns) | ... | ... | ... |
| 7. Long-lasting (trend-free clarity) | ... | ... | ... |
| 8. Thorough (grid, numerals, states) | ... | ... | ... |
| 9. Environmentally friendly (lean) | ... | ... | ... |
| 10. As little design as possible | ... | ... | ... |

#### Prioritized Subtraction Backlog
1. **[P0 - Remove Chrome]**: ...
2. **[P0 - Clarify Affordance]**: ...
3. **[P1 - Enforce Color Economy]**: ...
4. **[P1 - Align Grid & States]**: ...
```
