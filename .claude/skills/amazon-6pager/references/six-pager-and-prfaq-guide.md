# Amazon 6-Pager & Working Backwards PR/FAQ Craft Guide

This guide details the exact structural anatomy, word budgets, tenet tests, hard Internal FAQ checklists, and weasel-word replacements used in Working Backwards narrative writing.

---

## 1. Anatomy of the 6-Pager Narrative Decision Memo

A 6-pager is built for a 20-minute silent read at the start of a decision meeting. Because readers cannot ask clarifying questions while reading, every paragraph must stand on its own without speaker voiceover.

| Section | Recommended Budget | Core Job in the Narrative |
| :--- | :--- | :--- |
| **1. Introduction & Context** | 0.5 to 0.75 pages (300-450 words) | State the exact decision ("The Ask") in the opening two paragraphs. Establish what changed in the market or business and why waiting costs real money or trust. |
| **2. Goals & Success Metrics** | 0.5 to 0.75 pages (300-450 words) | Separate **controllable input metrics** (e.g., checkout latency, defect rate, onboarding completion time) from **output metrics** (revenue, retention). Include current baseline, target, deadline, and single-threaded owner. |
| **3. Tenets** | 0.4 to 0.5 pages (200-300 words) | State 3 to 5 ranked principles that govern hard trade-offs. Each tenet has a sharp headline and two sentences explaining what gets sacrificed when two goals collide. |
| **4. Current State & Lessons Learned** | 1.0 to 1.25 pages (600-750 words) | Report actual performance against prior goals without spin. Explain root causes of misses using concrete data, customer verbatim quotes, or operational post-mortems. |
| **5. Strategic Plan & Trade-Offs** | 1.75 to 2.25 pages (1,050-1,350 words) | Walk through the chosen solution mechanism step by step in full prose. Explicitly explain 2 to 3 rejected alternatives and name the exact scope the team will NOT pursue this cycle. |
| **6. Risks, Mitigations & The Ask** | 0.75 to 1.0 pages (450-600 words) | Confront the top 3 to 5 failure modes (adoption, unit economics, operational load, compliance), name the early-warning trigger and mitigation for each, and close with the concrete approval, headcount, or budget request. |
| **Appendix** | Unlimited (after page 6) | Detailed P&L models, full customer survey breakdowns, system architecture diagrams, cohort tables, and competitive feature matrices. |

### The 6-Page Ceiling Rule
- At standard 10pt to 11pt print typography on Letter or A4 paper with 18mm to 20mm margins, one dense page of narrative prose holds roughly **550 to 620 words**.
- Keep the core narrative (Sections 1 through 6) between **1,800 and 3,600 words** (3 to 6 pages). If the core exceeds 3,600 words, move raw tables, technical schemas, and supporting evidence to the Appendix rather than shrinking the font size.

---

## 2. Anatomy of the PR/FAQ (Working Backwards Document)

A PR/FAQ starts by writing the future launch Press Release as if the product already shipped, followed by the hardest questions customers and executives will ask.

### Part A: The 1-Page Press Release (Strict 1-Page Ceiling, ~450-650 Words)

1. **Heading**: Plain-language headline naming the product, the target customer, and the primary concrete benefit. Zero internal codenames unless customer-facing.
2. **Subhead**: One sentence quantifying the relief or naming who benefits and how fast.
3. **Dateline & Opening Summary Paragraph**: `CITY, State - Month Day, Year -` followed by 2 to 3 sentences stating what launched, who it serves, and the headline customer outcome.
4. **Customer Problem Paragraph**: Describe the current broken experience from the customer's chair. Quantify the cost in hours wasted, dollars lost, or error rates. Never blame the customer.
5. **Solution Paragraph**: Explain clearly how the product removes that specific friction. Avoid internal architecture words ("microservices", "vector pipeline", "multi-agent orchestration"). Describe observable behavior.
6. **Internal Executive Quote**: 2 to 3 sentences from a real-sounding product leader explaining *why* the company built this and what customer truth drove the design. Avoid empty hype ("We are thrilled to announce our game-changing platform").
7. **How to Get Started**: Concrete onboarding steps, pricing, availability, and time to first value ("Existing merchants enable X in two clicks from Settings; first shipment clears within 15 minutes").
8. **Customer Quote**: 2 to 3 sentences from a realistic target customer naming a specific before-and-after operational shift they experienced.
9. **Closing Call to Action**: One clean sentence with where to sign up, read documentation, or try the workflow.

### Part B: External FAQs (Customer & Press Perspective)
Answer 5 to 8 practical questions a skeptical buyer would ask before switching:
- How much does this cost, and what triggers extra charges?
- How long does setup take, and what breaks during migration?
- What happens when the automated system gets a case wrong?
- What does this product NOT support at launch?
- How is my data isolated, retained, or deleted?

### Part C: Hard Internal FAQs (Executive & Operator Scrutiny)
This is where weak ideas die early and strong ideas get sharper. Address at least 6 of these categories with concrete numbers:
1. **Unit Economics & Payback**: What is the gross margin per transaction or per active customer at 50% of projected volume? What is the payback period on engineering and GTM investment?
2. **Customer Acquisition & Adoption Friction**: Why will customers switch away from their current spreadsheet, agency, or incumbent tool? What is the switching cost?
3. **Cannibalization**: Does this product erode revenue or margin from an existing line of business? Why is controlled self-cannibalization better than letting a competitor take it?
4. **Dependencies & Bottlenecks**: Which external teams, regulatory approvals, or third-party vendors sit on the critical path? What is the fallback if a partner slips by 60 days?
5. **One-Way vs Two-Way Door**: Which decisions here are hard to reverse (pricing lock-in, public API contracts, compliance commitments) versus easy to revert via feature flag?
6. **Staffing & Opportunity Cost**: What exact work stops or delays if we assign these engineers and operators here?
7. **Pre-Mortem Failure Modes**: Assume it is 12 months after launch and adoption is 20% of goal. What are the two most likely reasons it failed?

---

## 3. Writing Tenets That Actually Break Ties

Apply the **Opposite Test** to every tenet: *Could a smart, competent leader argue for the opposite principle in another business?*
- **Fails the Opposite Test (Platitude)**: "We obsess over quality and delight customers." (No sane leader argues for bad quality.)
- **Passes the Opposite Test (Real Tenet)**: "Accuracy over speed: when automated classification confidence falls below 98%, we hold the filing for a 4-hour human review rather than submitting an unverified form that risks a 14-day port seizure."

Rank tenets in priority order so teams know which principle wins when Tenet 1 and Tenet 3 conflict.

---

## 4. The Weasel-Word Replacement Table

Never leave an unquantified qualitative modifier standing alone. Use this table during drafting and editing.

| Banned Weasel Word / Phrase | Why It Fails | Precision Replacement Pattern |
| :--- | :--- | :--- |
| "Significantly improved" | Could mean 2% or 200%. | "Cut median turnaround from 42 hours to 6.5 hours (-85%)." |
| "Substantially reduced cost" | Hides unit economics. | "Lowered unit processing cost from $18.40 to $4.10 per order." |
| "Vast majority of users" | Unverified guess. | "78% of active accounts (1,420 of 1,820) during Q2 2026." |
| "Many customers complain" | Anecdote disguised as data. | "312 support tickets in 30 days (19% of total volume) cited this error." |
| "Various teams" / "Numerous issues" | Signals missing inventory. | Name the exact teams or exact count ("4 teams: Billing, Tax, Risk, and Support"). |
| "Soon" / "In the near term" | Unaccountable schedule. | State the exact calendar date or milestone ("by October 15, 2026"). |
| "Quickly" / "Fast" | Subjective speed. | State the latency or elapsed time ("under 90 seconds from upload to receipt"). |
| "Best-in-class" / "World-class" | Unfalsifiable marketing puffery. | Benchmark against a named competitor or percentile ("faster than DHL's 24h SLA"). |
| "Cutting-edge" / "Innovative" / "Revolutionary" | Hype replacing mechanism. | Describe the actual mechanism ("pre-validates HS codes against live customs tariffs"). |
| "Leverage" / "Synergy" / "Holistic" | Corporate filler verbs. | Use plain action verbs ("reuse existing billing ledger", "share one verification queue"). |
| "Seamless" / "Robust" | Hides failure modes. | State the actual error rate or step count ("2 clicks with 99.4% first-pass acceptance"). |
| "Strong growth" | Hides small base effects. | State both percentage and absolute delta ("grew 34% QoQ, from $1.2M to $1.61M ARR"). |

---

## 5. Silent-Read Formatting Checklist

- **Paragraph length**: Target 4 to 7 lines per paragraph (roughly 75 to 140 words). Long 25-line walls of text cause readers to skim; 1-line fragments look like hidden bullet points.
- **Data tables over bullet lists**: Whenever presenting 3 or more metrics, milestones, or risk items with parallel attributes (Metric, Baseline, Target, Owner, Date), use a compact, hairline-bordered table instead of nested bullets.
- **Number every page and appendix item**: Readers in a 6-pager meeting refer to "Page 3, paragraph 2" or "Appendix Table B2" aloud during Q&A.
- **Single-threaded ownership**: Every goal, mitigation, and milestone names one specific role or person, never "the team" or "cross-functional stakeholders".
