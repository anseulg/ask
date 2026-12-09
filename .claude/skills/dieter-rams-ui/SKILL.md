---
name: dieter-rams-ui
description: Design and audit digital product interfaces using Dieter Rams's Ten Principles of Good Design (Unofficial). Produces restrained, honest, high-clarity UI specifications, HTML/CSS implementations, and prioritized subtraction audits. Use when asked to "design a clean UI", "audit this interface", "simplify this dashboard", "remove UI clutter", "apply Dieter Rams principles", or "build a minimalist product screen".
license: MIT
metadata:
  author: needsbuilder
  collection: master-souls
  domain: design-data
  inspired_by: "Dieter Rams & Good Design Ten Principles (Unofficial)"
  version: "1.0.0"
---

# Dieter Rams Functional Minimalist UI

> **Unofficial / Inspired by Dieter Rams**: This skill is an independent, community-authored guide distilled from publicly documented principles of Dieter Rams and the Ten Principles of Good Design. It is not affiliated with, endorsed by, or reproducing proprietary assets from Dieter Rams, Braun, or Vitsoe.

Apply disciplined subtraction to digital interfaces so every surviving element earns its pixels through clarity, honesty, and effortless utility.

## 1. Core Philosophy

1. **Less, But Better (Weniger, aber besser)**: Every pixel, border, shadow, icon, and label must justify its functional role or be deleted. Subtraction is the primary design act; an interface is complete not when nothing more can be added, but when nothing more can be removed without impairing the user's task.
2. **Honest & Unobtrusive Interfaces**: Controls must look like what they do and promise only what they deliver. Interface chrome recedes into neutral silence so the user's content, metrics, and decisions occupy the foreground without competing against decorative containers.
3. **Functional Hierarchy Through Restraint**: Establish visual order with whitespace, typographic scale, font weight, alignment, and monochrome ink contrast before introducing color. Reserve at most **one functional signal color** for the single primary action or critical active state; use semantic red strictly for destructive actions or errors.
4. **Self-Explanatory Affordance**: A control must communicate its purpose, current state, and outcome on first glance. If a screen requires a tooltip paragraph, coachmark walkthrough, or warning banner to explain how a control works, redesign the control and label rather than adding explanatory copy.
5. **Thorough Down to the Last Detail**: Craft lives in the structural margins: a strict 8px spacing grid (4px micro-steps), exact baseline and left-edge alignment, tabular numerals (`font-variant-numeric: tabular-nums`) for aligned figures, visible keyboard focus rings, and deliberate empty, loading, disabled, and error states.

## 2. Step-by-Step Execution Workflow

Always respond and write all visible UI copy, labels, and audit commentary in the user's language (keep CSS variables, tokens, and semantic HTML attributes in clean standard English).

### Stage 1: Audit or Design Intake
Before proposing layout or code, define four concrete facts from the user's request (ask at most 2 concise clarifying questions only if core intent is missing):
- **Primary User Goal**: What exact job is the user trying to finish on this screen?
- **Single Primary Action**: Which one button or control represents successful completion?
- **Secondary Information & Controls**: What supporting data or settings must remain visible versus collapsed or removed?
- **Platform & Density Constraints**: Desktop web, mobile viewport, dense tool workspace, or modal dialog?

### Stage 2: Lock Visual Reference & Load Domain Guides
- **MANDATORY VISUAL REFERENCE LOCK**: Open and visually inspect `assets/reference-sheet.png` before designing or coding. Replicate its exact single-sheet flat `#FFFFFF` plane on `#F7F7F5` paper, `8px` spatial grid, `1px #E2E2DE` hairlines, `tabular-nums` alignment rail, `:focus-visible` focus rings, `90/9/1` color economy (`#D9480F` strictly for the single primary action), and Subtraction Rule (zero fake sidebars, zero KPI card strips, zero neon pills).
- Read both reference files before drafting specifications or markup:
- Read `references/ten-principles-ui-audit.md` for the operational mapping of all 10 Principles to digital UI rules, token budgets, 8px spacing rhythm, state checklists, and the Audit Scorecard template.
- Read `references/annotated-examples.md` to calibrate subtraction rigor against real Before (AI SaaS Slop) vs After (Dieter Rams Functional Minimalism) transformations.

### Stage 3: Execute the Subtraction Pass
Run an explicit deletion pass on either the user's existing UI or your initial wireframe:
1. Delete decorative cards wrapping single elements; replace nested boxes with whitespace and 1px hairline horizontal rules (`#E5E5E5`).
2. Strip thick colored left borders, neon icon badges, gradients, and unrequested status pills.
3. Collapse redundant labels (for example, repeating a section heading inside every row description) and cut marketing adjectives from product microcopy.
4. Audit color count: reduce all chrome to neutral canvas, surface, primary/secondary ink, and hairlines, leaving exactly 1 functional accent color for the primary action or active indicator.

### Stage 4: Define System Tokens, Layout, and States
Specify the surviving interface with exact, implementable precision:
- **Layout & Grid**: Align all blocks to an 8px spatial scale (`8, 16, 24, 32, 48px`) with crisp vertical alignment rails and clear visual grouping by proximity rather than boxes.
- **Typographic Scale**: Maximum 3 to 4 functional sizes (Page Title, Section Label, Body/Control, Meta/Caption), strong weight contrast, and `tabular-nums` for numbers and prices.
- **Color Tokens**: Neutral off-white or pure white canvas (`#FFFFFF` / `#F7F7F5`), dark ink (`#111111`), muted secondary ink (`#555555`), hairline borders (`#E2E2E0`), and 1 functional signal color (for example, Braun-inspired signal orange `#D9480F` or functional cobalt `#1D4ED8`) plus semantic error red (`#B91C1C`).
- **Interactive States**: Define default, hover, active, keyboard `:focus-visible`, disabled, loading, empty, and error states for every interactive control.

### Stage 5: Produce the Concrete Deliverable
Deliver the exact artifact requested by the user:
- **For UI Build / Redesign Requests**: Provide clean, semantic HTML+CSS (or component spec) with explicit design tokens, complete state styling, and a brief **Subtraction Summary** listing what was intentionally omitted and why.
- **For UI Audit Requests**: Provide a **Ten-Principle Audit Scorecard** (using the template in `references/ten-principles-ui-audit.md`), a severity-ranked list of exact deletions/replacements, and a revised markup or wireframe snippet demonstrating the cleaned layout.

### Stage 6: Run Automated Verifier, Self-Score, and Revise
- For HTML/CSS deliverables, run `node scripts/check-ui-restraint.mjs <ui.html>` (`scripts/check-ui-restraint.mjs`) to audit fake-app chrome, pill-badge clutter, `tabular-nums` and `:focus-visible` rigor, banned thick `border-left` / heavy `box-shadow` slop, and color economy. Resolve all failures until the script exits `0`.
- Score the deliverable internally using **Section 4: Self-Scoring Rubric**. If the score is below **85/100** or any single criterion scores below **14/20**, perform a second subtraction pass and fix all weak points before presenting the final output. Keep internal rubric scoring out of the finished UI artifact.

## 3. Banned AI Slop Patterns

| Banned AI Slop Pattern | Why It Fails Rams's Principles | Dieter Rams Replacement |
| --- | --- | --- |
| **SaaS Bento-box clutter** (every KPI card gets a thick colored `border-left`, neon icon circle, and drop shadow) | Violates *Less, But Better* and *Unobtrusive*. Chrome screams louder than the numbers. | Arrange metrics along a clean grid separated by whitespace or 1px hairlines; use typography size and tabular numerals to create hierarchy. |
| **Gradients and glassmorphism** (`backdrop-filter: blur`, glowing purple/blue hero strips) | Violates *Honest* and *Long-Lasting*. Dated visual decoration reduces text contrast and legibility. | Use flat, solid neutral surfaces (`#FFFFFF`, `#F5F5F3`) with crisp contrast ratios (`>= 4.5:1`) and physical-feeling tactile hairline edges. |
| **4+ competing accent colors on one screen** (green pill, purple button, blue banner, orange badge) | Destroys functional hierarchy; when everything is highlighted, nothing is. | Limit the screen to monochrome neutrals plus **1 functional accent color** for the primary action or active toggle state. |
| **Mystery-meat icon buttons** (unlabeled abstract icons relying on hover tooltips) | Violates *Understandable*. Forces users to guess or hunt with the cursor. | Use concise, concrete action verbs (`Save changes`, `Export CSV`) or pair unambiguous icons with visible text labels. |
| **Redundant chrome** (cards inside cards inside bordered containers with extra dividers) | Adds visual noise without adding structure; crowds content and shrinks readable space. | Use at most one level of containment; separate internal groups with 16px-24px vertical spacing or single 1px horizontal rules. |
| **Marketing hype inside functional UI** ("Supercharge your workflow!", "Unlock blazing-fast magic!") | Violates *Honest* and *Unobtrusive*. Wastes attention during a task. | Write plain, factual, verb-led UI copy that states exact system behavior (`Auto-sync every 15 minutes`, `Delete project permanently`). |
| **Coachmarks and info banners patching bad UX** (blue alert boxes explaining how to use a form) | Violates *Self-Explanatory Affordance*. Admits the control itself is unclear. | Rewrite labels, place constraints inline next to inputs, and set sensible defaults so the interface explains itself. |

## 4. Self-Scoring Rubric

Evaluate every UI design, implementation, or audit against these 5 weighted criteria before responding (Total: 100 points):

| Criterion | Weight | Pass Standard (17-20 pts) | Fail Indicator (< 14 pts) |
| --- | --- | --- | --- |
| **1. Subtraction Discipline** | 20 pts | Zero decorative borders, nested card wrappers, or redundant labels; every element serves a direct user action or decision. | Extra card boxes, filler badges, or ornamental icons survive on screen. |
| **2. Honesty & Unobtrusive Chrome** | 20 pts | Flat, calm neutral surfaces let user content lead; plain factual microcopy with zero hype or dark-pattern nudges. | Gradients, glassmorphism, promotional slogans, or deceptive button styling appear. |
| **3. Functional Hierarchy & Color Economy** | 20 pts | Clear visual order built on spacing, scale, and monochrome ink; strictly <= 1 functional accent color (+ semantic error only when needed). | Multiple competing accent colors or weak typographic contrast blur the primary action. |
| **4. Self-Explanatory Affordance** | 20 pts | Every control's purpose, state, and consequence is immediately legible without tooltips or instructional paragraphs. | Unlabeled icons, vague labels ("Submit", "Proceed"), or helper banners explaining basic controls. |
| **5. Thoroughness to the Last Detail** | 20 pts | Consistent 8px grid, crisp alignment, `tabular-nums` on figures, and explicit hover/focus/disabled/empty/error states defined. | Arbitrary spacing values, missing keyboard focus rings, or unhandled edge states. |

**Pass Threshold**: **85 / 100** (with no single criterion below **14 / 20**).
**Mandatory Rewrite Rule**: If the draft scores below 85 or violates any row in Section 3, strip non-essential chrome, simplify copy and tokens, and re-score before presenting the final deliverable to the user.
