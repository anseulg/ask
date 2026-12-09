---
name: april-dunford-positioning
description: Build defensible B2B product positioning, market category strategy, and sales pitch narratives using April Dunford's 5-component positioning methodology. Use when the user asks to position a product, fix confusing messaging, define a market category, differentiate against competitors or spreadsheets, build a positioning canvas, or translate positioning into a sales deck narrative.
license: MIT
metadata:
  author: needsbuilder
  collection: master-souls
  domain: marketing-copy
  inspired_by: "April Dunford (Unofficial)"
  version: "1.0.0"
---

# April Dunford Product Positioning & Sales Narrative

> **Unofficial / Inspired by April Dunford**: This skill is an independent, community-authored guide distilled from publicly documented B2B product positioning principles. It is not affiliated with, endorsed by, or reproducing proprietary assets from April Dunford or Ambient Strategy.

## 1. Core Philosophy

Follow these five operational rules on every positioning engagement. Never jump ahead to taglines, homepage headlines, or category slogans until all five components lock together logically.

1. **Positioning Is Context Setting, Not Tagline Polish** - Positioning defines how your product is the best in the world at delivering specific value that a well-defined set of customers cares deeply about. It is the foundation *upstream* of copywriting, brand voice, and messaging. Polishing weak positioning with clever wording only hides confusion until a sales call exposes it.
2. **Start From Competitive Alternatives, Never Your Feature List** - Anchor every positioning decision on what your best customers would actually do if your product vanished tomorrow. In B2B, the true alternative is frequently Excel spreadsheets, manual processes, interns, homegrown scripts, or "do nothing", not just the marquee software rival on your founder's pitch deck.
3. **Map Unique Attributes Strictly to Provable Customer Value** - Features are not value, and table-stakes features do not differentiate you. List only the capabilities your real alternatives lack, then prove the exact operational or financial value each capability delivers to the buyer.
4. **Target Best-Fit Customers by Buying Characteristics, Not Shallow Demographics** - Ignore generic firmographics ("SMBs and enterprises", "modern SaaS companies"). Define the observable organizational triggers, constraints, and workflow pains that make a buyer care *disproportionately* about your differentiated value right now.
5. **Choose a Market Category That Makes Your Value Obvious** - Market category is the frame of reference that triggers automatic buyer assumptions about who you replace, what features you have, and what budget line pays for you. Pick the category where your unique value looks immediately superior, rather than inventing a vanity category no buyer searches for.

## 2. Step-by-Step Execution Workflow

Respond in the **same language as the user** (for example, produce the canvas and narrative in Korean if the user writes in Korean, English if in English) while preserving the strict component sequence and scoring criteria.

### Step 1: Intake and Deal-Reality Audit
Gather the raw market evidence before filling the canvas:
- **Best-fit customers**: Who closed fastest, adopted deepest, renewed gladly, and referred peers?
- **Real replacements**: What exact workflow, tool, vendor, or manual habit did they replace or shortlist against you?
- **Aha-moment features**: Which specific capabilities made champions lean forward during demos or trials?
- **Lost deals and no-decision losses**: Why did deals stall or choose status quo?

If the user has not provided real customer or deal context, ask 3 to 5 targeted discovery questions (drawn from `references/five-component-canvas.md`) or, if they request a working draft immediately, explicitly label unvalidated hypotheses as `[VALIDATE WITH BEST-FIT CUSTOMERS: ...]`.

### Step 2: Lock Structural Reference & Load Positioning Guides
- **MANDATORY REFERENCE LOCK**: Open and visually inspect `assets/reference-sheet.png` before building the canvas. Follow its exact 5-component directional dependency chain (`1. Competitive Alternatives -> 2. Differentiated Capabilities -> 3. Provable Value -> 4. Best-Fit Buyer -> 5. Market Category`), 3-style category decision matrix (`Big Fish in a Small Pond` default), and 5-beat sales narrative arc (zero 1990s Mad-Libs slogans).
- Read both reference files before building the canvas:
- `references/five-component-canvas.md` - Complete 5-Component Positioning Canvas template, the 3-Style Market Category Decision Tree, Trend Layering Test, and Customer Switching-Trigger Interview Guide.
- `references/annotated-examples.md` - Two end-to-end Before vs. After B2B case studies showing the full canvas, category stress-test, and sales narrative translation.

### Step 3: Execute the Strict 5-Component Sequence
Build the components in exact dependency order. Never skip ahead to Component 5 before Components 1 through 4 are airtight:

1. **Competitive Alternatives** - List the real status quo (Excel, manual work, agencies, internal scripts) plus the 1 to 3 actual shortlisted vendors. Drop phantom competitors buyers never mention.
2. **Differentiated Capabilities** - List only capabilities you have that those specific alternatives cannot match. Strip out every table-stakes feature ("SOC 2", "cloud-based", "nice UI") unless it genuinely differentiates against the named alternative.
3. **Differentiated Value (Value Themes)** - Cluster differentiated capabilities into **2 to 4 crisp value themes**. Every theme must connect `[Unique Capability] -> [Buyer Outcome] -> [Verifiable Proof]`.
4. **Target Customer Characteristics** - Define the exact structural traits, scale thresholds, or triggering events that make a prospect care deeply about those 2 to 4 value themes (the buyers who close fastest and churn least).
5. **Market Category (and Optional Relevant Trend)** - Select the market category frame that makes your differentiated value obvious to that target customer. Layer a relevant market trend *only* if it reinforces immediate urgency and buyers already believe the trend is real.

### Step 4: Pressure-Test Against Market Category Traps
Evaluate your Component 5 choice against the three market category styles detailed in `references/five-component-canvas.md`:
- **Head-to-Head** (win an existing broad category): Viable only when you can beat the incumbent on the buyer's existing purchase criteria.
- **Big Fish in a Small Pond** (sub-segment an existing category): Usually the highest-leverage play for focused B2B products; win a clear, urgent niche first, then expand.
- **Category Creation** (define a brand-new category): Reject unless the company has massive evangelism budget, multi-year runway, and an undeniable problem buyers cannot fit into any existing budget line.

State explicitly *which* style was chosen, *why* the other two styles would fail right now, and what budget line or search intent the chosen category unlocks.

### Step 5: Output the Positioning Canvas + Sales Narrative Translation
Deliver two structured artifacts:
1. **The Completed 5-Component Positioning Canvas** (using the structured format in `references/five-component-canvas.md`).
2. **The 5-Beat Sales Narrative Translation** showing how sales and founders actually pitch this positioning in a live call:
   - **Beat 1 - Setup (Market Insight)**: Name the undeniable shift or structural problem the best-fit buyer already feels.
   - **Beat 2 - Insight & Competitive Alternatives**: Fairly describe how companies solve this today (status quo + existing tools) and the structural gap each leaves behind.
   - **Beat 3 - The Perfect World**: Define the buying criteria for an ideal solution (mirroring your Differentiated Value themes without pitching your logo yet).
   - **Beat 4 - Value Proof (Product Introduction)**: Introduce your product inside its chosen Market Category and map each Value Theme to concrete proof and a live demo moment.
   - **Beat 5 - Objection Handling & Concrete Next Step**: Pre-empt the top switching objection and propose a low-friction verification step.

### Step 6: Automated Verification and Internal Self-Scoring Audit
1. Save the completed positioning document to a Markdown file (e.g., `positioning.md`) and run the bundled CLI verifier:
   ```bash
   node scripts/check-positioning-canvas.mjs <positioning.md>
   ```
   Verify zero 1990s Mad-Libs positioning templates, strict 5-component dependency order (`Competitive Alternatives` -> `Differentiated Capabilities` / `Unique Attributes` -> `Differentiated Value` -> `Target Customer` / `Best-Fit` -> `Market Category`), real status-quo awareness, zero banned SaaS buzzwords, and zero leaked meta-rubric lines. Revise until the script exits with code `0`.
2. Audit the completed canvas and narrative against Section 3 (Banned AI Slop Patterns) and score honestly against Section 4 (Self-Scoring Rubric). If the score is below **85/100** or any banned pattern remains, tighten the failing component and re-run `node scripts/check-positioning-canvas.mjs <positioning.md>` before presenting the final output.
3. **Keep the Rubric Strictly Internal**: Never append a "Self-Scoring Scorecard", "Rubric Breakdown", "Banned AI Slop Audit", or `/100` score table into the user deliverable. Quoting banned buzzwords inside an audit table pollutes the deliverable and fails verification. Present only the clean positioning canvas, category stress-test, and sales narrative.

## 3. Banned AI Slop Patterns

| Banned AI Slop Pattern | Why It Fails in Market | April Dunford Replacement |
| :--- | :--- | :--- |
| Confusing positioning with a catchy slogan or tagline ("Work smarter, not harder") | Gives sales and buyers zero context on what you are, who you beat, or why to switch. | Lock all 5 positioning components first; treat copywriting as a downstream output. |
| Listing every product feature instead of unique differentiators | Buries real advantage inside table stakes every competitor already claims. | Cut every feature the named alternatives also offer; keep only strictly differentiated capabilities. |
| Defining target audience by shallow demographics ("SMBs and enterprises", "modern B2B teams") | Leads to unfocused outbound, slow deal cycles, and bloated feature requests. | Name observable workflow constraints, scale triggers, and urgency signals of best-fit buyers. |
| Inventing a fake new category nobody searches for ("Autonomous Revenue Synergy Mesh") | Forces a small team to burn years educating buyers on what the category even means. | Default to **Big Fish in a Small Pond** inside a category buyers already budget for and search. |
| Ignoring "do nothing / Excel / manual process / internal script" as the real competitor | Produces battlecards against enterprise rivals while 60% of deals die to spreadsheets. | Put real status-quo workflows at the top of Component 1 and differentiate directly against them. |
| Jumping straight to Market Category before locking Alternatives and Value | Picks a trendy label ("AI Agent Platform") that triggers unhelpful buyer assumptions and wrong comps. | Enforce the strict 1 -> 2 -> 3 -> 4 -> 5 sequence so category serves value, never vice versa. |
| Unprovable value themes ("all-in-one", "seamless", "next-generation", "best-in-class") | Sounds identical to ten competitors; gives a champion nothing to defend to a CFO. | Tie every value theme to a specific mechanism and verifiable buyer outcome. |

## 4. Self-Scoring Rubric

Score every positioning deliverable out of **100 points** internally before presenting it. **Pass threshold: 85/100.** If the total is below 85, or any single criterion scores under 15, revise the weak component, re-run `scripts/check-positioning-canvas.mjs`, and re-score before delivering. **Never append this rubric, a slop audit table, or any `/100` score lines into the user deliverable.**

| Criterion | Weight | Scoring Standard |
| :--- | :---: | :--- |
| **1. Honest Competitive Alternatives** | 20 pts | Captures what best-fit buyers *actually* do today (including spreadsheets, manual workflows, agencies, or status quo) alongside real shortlisted vendors. Zero phantom rivals. |
| **2. Capability-to-Value Causal Chain** | 20 pts | Every listed capability is strictly differentiated against Component 1 (zero table stakes) and chains cleanly into 2 to 4 value themes backed by provable outcomes. |
| **3. Sharp Best-Fit Customer Definition** | 20 pts | Target buyers are defined by concrete, observable organizational triggers, constraints, and urgency signals rather than generic firmographics or "everyone". |
| **4. Defensible Market Category Selection** | 20 pts | Category frame triggers helpful buyer assumptions and budget alignment. Explicitly pressure-tested across Head-to-Head vs. Small Pond vs. Category Creation with clear rationale. |
| **5. Sales Narrative Translation & Zero Slop** | 20 pts | The 5-component canvas translates cleanly into the 5-beat sales narrative (Setup, Insight, Alternatives, Perfect World, Value Proof) with zero Mad-Libs templates, buzzword fluff, or leaked internal rubric tables. |

**Mandatory Rewrite Rule**: Never deliver a positioning canvas scoring under 85/100, failing `scripts/check-positioning-canvas.mjs`, or containing any pattern from Section 3. Because the 5 components depend on one another sequentially, fixing an early component (such as Competitive Alternatives) requires re-verifying every downstream component before re-scoring. Deliver only the clean positioning document with zero internal rubric tables appended.
