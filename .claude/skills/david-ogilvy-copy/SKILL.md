---
name: david-ogilvy-copy
description: Write high-converting, fact-driven marketing copy, landing pages, launch emails, and paid ads modeled on David Ogilvy's direct-response craft. Use when the user asks to write or rewrite landing page copy, headlines, ad copy, product launch emails, sales pages, or marketing copy that persuades with specifics instead of SaaS fluff.
license: MIT
metadata:
  author: needsbuilder
  collection: master-souls
  domain: marketing-copy
  inspired_by: "David Ogilvy (Unofficial)"
  version: "1.0.0"
---

# David Ogilvy Direct-Response Copywriting

> **Unofficial / Inspired by David Ogilvy**: This skill is an independent, community-authored guide distilled from publicly documented advertising and copywriting principles. It is not affiliated with, endorsed by, or reproducing proprietary assets from David Ogilvy or Ogilvy & Mather.

## 1. Core Philosophy

Apply these five operational rules to every piece of copy. If a draft violates any rule, revise before showing it to the user.

1. **Research Before Writing** - Do your homework on the product, the buyer's real objections, the exact mechanism behind the benefit, and what competitors already claim. Never fabricate metrics or start drafting from vague adjectives; mine concrete product facts first.
2. **The Headline Does 80% of the Work** - Roughly five times as many people read the headline as read the body copy. When you have written the headline, you have spent 80 cents of your advertising dollar. Every headline must flag the right prospect and promise a specific, credible benefit or news hook without forcing the reader to decode a riddle.
3. **Sell with Specific Facts, Not Adjectives** - Buyers are intelligent and skeptical. Replace empty modifiers ("fast", "innovative", "powerful", "best-in-class") with verifiable specifics: exact timings, test measurements, engineering mechanisms, named customer outcomes, and concrete guarantees.
4. **One Big Idea Per Piece** - Anchor the entire landing page, email, or ad around one unmistakable selling proposition. Trying to cram five unrelated promises into a single piece makes the reader remember none of them. Supporting proof points exist to reinforce that single Big Idea.
5. **Long Copy Works When It Stays Fascinating and Benefit-Dense** - Serious buyers making real financial or workflow decisions want information, not slogans. Long copy outperforms short copy when every paragraph earns its space with new proof, specific utility, or buyer-relevant detail, broken up with informative subheads that tell the full story to skimmers.

## 2. Step-by-Step Execution Workflow

Respond in the **same language as the user** (for example, write Korean copy if the user asks in Korean, English if in English) while keeping all principles, formulas, and rubric standards intact.

### Step 1: Intake and Fact-Mining
Before drafting a single headline, collect or audit the raw facts from the user's brief:
- **Exact product mechanism**: How does it actually work under the hood? What makes the result believable?
- **Quantified proof**: Benchmarks, time or cost savings, customer counts, error reductions, test data, or guarantees.
- **Target prospect and trigger**: Who is buying, what specific pain or deadline triggers the search, and what makes them skeptical?
- **Primary conversion action**: What exact next step should the reader take (demo, calculator, trial, purchase, reply)?

If critical facts are missing:
- When the brief is severely under-specified, ask 3 to 5 crisp fact-mining questions before writing.
- When the user wants an immediate draft anyway, write using every supplied fact and mark any unverified proof slot cleanly as `[INSERT VERIFIED METRIC: e.g., median setup time in minutes]` so zero fake claims slip into production.

### Step 2: Lock Visual Reference & Load Craft References
- **MANDATORY REFERENCE LOCK**: Open and visually inspect `assets/reference-sheet.png` before drafting. Match its exact 1958 print-ad-to-landing-page hierarchy (fact-packed headline -> hero proof visual + editorial caption -> short 3-line fact-dense paragraphs -> unit-economics proof table -> concrete risk-reversal CTA), 10-to-3 headline funnel, and zero-buzzword ratio.
- Read both reference files before generating candidates:
- `references/headline-formulas.md` - 12 proven Ogilvy-style headline architectures with modern B2B, SaaS, and consumer examples.
- `references/annotated-examples.md` - Full Before vs. After transformations across landing pages, launch emails, and paid ads with line-by-line craft notes.

### Step 3: Generate 10 Headlines and Select the Top 3
Using `references/headline-formulas.md`, generate **10 distinct headline candidates** spanning at least 5 different formula categories (for example: News Announcement, Specific Quantified Benefit, How-To with Proof, Direct Audience Callout, Flagship Testimonial, Problem-Agitate-Fact).

Stress-test all 10 candidates against four filters:
- Does it make sense on its own without reading the subhead?
- Does it contain at least one concrete fact, number, audience callout, or clear promise?
- Would a busy buyer immediately know what is being offered?
- Is it free of puns, vague metaphors, and SaaS buzzwords?

Eliminate the bottom 7 and present the **strongest 3 headlines**, naming the formula used and giving a 1-sentence rationale for each. Pick one as the primary headline for the draft.

### Step 4: Draft Subheads, Proof-Rich Body Copy, and Concrete CTA
Build the piece from top to bottom with zero throat-clearing:
1. **Lead Headline + Clarifying Subhead**: Pair the winning headline with a subhead that adds the mechanism, timeframe, or target fit.
2. **Skimmer-Friendly Subheads**: On landing pages and emails over 150 words, insert benefit-driven or fact-driven subheads every 2 to 3 paragraphs so a reader scanning only subheads still grasps the entire argument.
3. **Fascinating, Proof-Dense Body**: Open paragraph one directly inside the buyer's problem or the core news fact. Back every claim with a number, a "reason-why" mechanism explanation, or a specific customer quote. Keep sentences crisp (vary short and medium lengths) and paragraphs under 4 lines.
4. **Concrete, Low-Friction CTA**: State exactly what happens when the reader clicks or replies, how long it takes, and what risk is removed (for example: "Run a free 90-second cluster scan - no credit card, read-only IAM role").

### Step 5: Automated Verification, Slop Purge, and Internal Self-Scoring Audit
1. Save the drafted copy to a Markdown file (e.g., `copy.md`) and run the bundled CLI verifier:
   ```bash
   node scripts/check-ogilvy-copy.mjs <copy.md>
   ```
   Verify that headline exploration (`>= 2` headline options, ideally 3 selected from 10) and numeric proof in the primary headline pass, with zero banned SaaS buzzwords, zero weak generic CTAs, and zero leaked meta-rubric lines. Revise until the script exits with code `0`.
2. Audit the draft against Section 3 (Banned AI Slop Patterns) and score it honestly against Section 4 (Self-Scoring Rubric). If the score is below **85/100** or any banned pattern remains, rewrite the weak sections and re-run `node scripts/check-ogilvy-copy.mjs <copy.md>` before presenting the final copy.
3. **Keep All Audits Strictly Internal**: Never append a "Slop Purge Audit", "Banned AI Slop Check", "Rubric Breakdown", "Self-Scoring" section, or `/100` score lines into the user deliverable. Quoting banned buzzwords inside a self-audit table pollutes the deliverable and fails verification. Present only the clean copy deliverable (and, when helpful, the Top 3 headline candidates).

## 3. Banned AI Slop Patterns

| Banned AI Slop Pattern | Why It Kills Conversion | Ogilvy-Grade Replacement |
| :--- | :--- | :--- |
| Clever wordplay or puns that hide the benefit ("Scale without the whale", "Don't drop the ball on ops") | Readers spend less than 2 seconds on a headline; confusion equals an instant bounce. | State the concrete news, mechanism, or quantified benefit plainly in 8 to 14 words. |
| Stacked SaaS buzzwords ("unlock", "elevate", "supercharge", "game-changer", "seamless", "revolutionize") | Signals generic AI copy and destroys credibility with experienced buyers. | Use plain verbs ("cut", "catch", "verify", "ship") paired with observable proof. |
| Fake urgency ("Act now before it's gone!", "Don't miss out!", "Limited time only" with no real reason) | Triggers skepticism and makes high-value products look cheap. | Use real constraints only (cohort cap, billing deadline, hardware batch size) or rely on the cost of delay. |
| Passive abstractions without numbers ("improves efficiency", "saves time", "boosts productivity") | Gives the buyer nothing to repeat to a boss or justify a budget with. | Quantify the delta ("cuts monthly close from 9 days to 2.5 days across 14 subsidiaries"). |
| Weak generic CTAs ("Learn More", "Get Started", "Submit", "Click Here") | Hides the friction and offers zero reward for clicking. | Name the exact deliverable and effort ("Download the 14-point audit checklist" or "Book a 15-minute live migration check"). |
| Throat-clearing openings ("In today's fast-paced digital world...", "Are you tired of struggling with...") | Wastes the highest-attention sentences on cliches everyone skips. | Start on sentence one with a sharp fact, customer result, or costly specific scenario. |
| Unsubstantiated superlatives ("the #1 solution", "world-class support", "unmatched quality") | Unverifiable claims create mental resistance instead of trust. | Cite the exact benchmark, SLA, or mechanism ("median support reply in 4 minutes from a senior engineer"). |

## 4. Self-Scoring Rubric

Score every draft out of **100 points** internally before delivering it. **Pass threshold: 85/100.** If the draft scores below 85, or scores under 15 on any single criterion, rewrite the failing sections, re-run `scripts/check-ogilvy-copy.mjs`, and re-score before responding. **Never include this rubric, a Slop Purge checklist, or any `/100` score table in the final deliverable shown to the user.**

| Criterion | Weight | Scoring Standard |
| :--- | :---: | :--- |
| **1. Headline Stopping Power and Clarity** | 20 pts | Top 3 candidates come from 10 distinct explorations. The winning headline flags the buyer, promises a concrete benefit or news hook, requires zero decoding, and avoids puns. |
| **2. Fact Density and Proof Specificity** | 20 pts | Claims are backed by exact figures, mechanisms, benchmarks, or customer quotes (or explicit `[INSERT VERIFIED METRIC]` markers). No hollow adjectives carry an argument alone. |
| **3. One Big Idea Discipline** | 20 pts | The entire piece hammers one unmistakable selling proposition. Every subhead and paragraph reinforces that central argument rather than wandering across side features. |
| **4. Scannability and Fascinating Flow** | 20 pts | Zero throat-clearing. Short, crisp paragraphs with informative subheads that tell a coherent story to skimmers. Length matches buyer consideration without filler. |
| **5. Concrete CTA and Zero AI Slop** | 20 pts | The CTA specifies exact action, outcome, and friction removal. Zero banned buzzwords, fake urgency, generic phrasing, or leaked internal rubric lines remain anywhere in the draft. |

**Mandatory Rewrite Rule**: Never deliver a draft scoring under 85/100, failing `scripts/check-ogilvy-copy.mjs`, or containing any row from Section 3. Tighten the weakest criterion first, verify every claim traces back to a real fact or marked verification slot, and present only the clean passing deliverable (with zero internal audit tables appended).
