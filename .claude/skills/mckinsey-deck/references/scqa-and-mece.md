# SCQA Storylines, Dot-Dash Storyboarding, and MECE Trees

Use this operational guide to structure board-ready consulting arguments before writing slide HTML.

---

## 1. Building the SCQA Executive Spine

Every strong consulting deck opens with an Answer-First Executive Summary grounded in four tight elements:

1. **Situation (S)**: One factual, undisputed baseline statement that the audience already agrees with. Keep it brief (1 sentence).
   - *Example*: "Northstar SaaS grew ARR 24% year-over-year to $68M in FY25 across mid-market and enterprise accounts."
2. **Complication (C)**: The specific shift, bottleneck, or risk that broke the status quo and makes inaction costly.
   - *Example*: "However, gross margin slipped 540 bps to 69.2% as custom onboarding costs doubled and legacy compute spend outpaced seat growth."
3. **Question (Q)**: The sharp strategic question naturally triggered by the Complication (often implied in the deck, always explicit during planning).
   - *Example*: "How can Northstar restore 75%+ gross margin within 12 months without slowing enterprise ARR growth?"
4. **Answer (A)**: The single governing recommendation with quantified impact and clear pillars.
   - *Example*: "Executing three MECE margin levers (tiered onboarding automation, reserved cloud commitments, and legacy plan repricing) restores gross margin to 76.0% and adds $4.6M in annual gross profit by Q4 FY26."

---

## 2. The Dot-Dash Storyboard Test

Before drawing a single chart, write out **only** the Action Titles of every slide in sequence. Read them top to bottom. If they do not form a complete, persuasive executive memo on their own, the deck logic is broken.

### Example Passing Dot-Dash Sequence (4-Slide Board Deck)
- **Slide 1 (SCQA Synthesis)**: "Three targeted operating levers can lift gross margin by 680 bps and unlock $4.6M in annual profit by Q4 FY26."
- **Slide 2 (Bridge / Proof)**: "Cloud optimization and onboarding automation drive 74% of the $4.6M margin recovery bridge."
- **Slide 3 (MECE Lever Sizing)**: "Each lever carries distinct ownership and payback speed, led by immediate cloud renegotiation in Q1."
- **Slide 4 (Execution Roadmap)**: "Phased 4-quarter execution captures 60% of run-rate savings within 180 days with zero customer disruption."

Notice how each title states a concrete claim (subject + active verb + quantified takeaway). Zero slides are titled "Executive Summary", "Margin Analysis", "Initiatives", or "Roadmap".

---

## 3. MECE Decomposition Patterns

**MECE** stands for **Mutually Exclusive** (no item belongs in two buckets) and **Collectively Exhaustive** (all buckets together equal 100% of the whole). When stuck, lean on proven mathematical or structural MECE cuts:

| Problem Type | Clean MECE Breakdown | Common Non-MECE Mistake to Avoid |
| :--- | :--- | :--- |
| **Profitability** | `Profit = (Price x Volume) - (Fixed Costs + Variable Costs)` | Mixing "Sales Team", "Pricing", "Inflation", and "Marketing" |
| **SaaS Revenue Growth** | `Net ARR Change = New Logos + Expansion - Contraction - Churn` | Mixing "Enterprise", "Self-Serve", "Upsell", and "APAC" |
| **Customer Funnel** | `Awareness -> Acquisition -> Activation -> Retention -> Referral` | Grouping "SEO", "Pricing Page", and "Onboarding Bugs" together |
| **Cost Reduction** | `Unit Rate (Price Paid) x Consumption Volume x Mix / Architecture` | Grouping "Cloud", "Hiring Freeze", and "Automation" randomly |
| **Strategic Options** | `Build (Organic) vs. Buy (M&A) vs. Partner (Alliance)` | Listing 6 overlapping tactical projects as "strategic pillars" |

**Quick MECE Audit Rule**: Ask two questions of every table row or issue tree branch:
1. Could a single dollar or task legitimately fall into two rows? (If yes -> not Mutually Exclusive.)
2. Could a real driver exist outside every listed row? (If yes -> not Collectively Exhaustive.)

---

## 4. Annotated Before / After Consulting Examples

### Example 1: Converting a Generic Status Slide into an Action-Title Executive Summary

#### Before: Generic AI Slop Slide (FAIL)
> **Title:** Q3 Business Review & Strategy Overview
>
> - Revenue has grown steadily across multiple business units this year.
> - We are seeing some margin compression due to rising infrastructure and service delivery expenses.
> - Key Strategic Pillars:
>   - `[Icon: Rocket]` Leverage AI and digital transformation across operations.
>   - `[Icon: Shield]` Strengthen customer success and enterprise retention.
>   - `[Icon: Chart]` Optimize cloud vendor spend and pricing tiers.
> - We recommend forming a cross-functional task force to explore these opportunities next quarter.

**Why This Fails:**
1. **Dead Topic Title**: "Q3 Business Review & Strategy Overview" hides the conclusion.
2. **Unquantified Vagueness**: "grown steadily", "some margin compression", and "explore these opportunities" give the board nothing to approve.
3. **Non-MECE Buzzwords**: "Leverage AI" overlaps with both customer success and infrastructure optimization.
4. **No Ownership or Timeline**: "Forming a cross-functional task force" is a classic stalling tactic, not an actionable recommendation.

#### After: McKinsey-Style SCQA Synthesis (PASS)
> **Action Title:** Three operating levers restore gross margin from 69.2% to 76.0%, unlocking $4.6M in annual profit by Q4 FY26.
>
> - **Situation**: ARR grew 24% YoY to $68.0M in FY25 across 410 enterprise and mid-market accounts.
> - **Complication**: Gross margin fell 540 bps YoY to 69.2% as custom onboarding labor (+$2.1M) and unreserved GPU/cloud compute (+$1.9M) outpaced revenue.
> - **Answer (3 MECE Levers)**:
>   1. **Cloud Rate & Architecture ($2.0M / +295 bps)**: Shift 70% of steady-state workloads to 1-year reserved commitments and right-size idle staging clusters (Owner: VP Infra, Q1-Q2).
>   2. **Tiered Onboarding Standardization ($1.4M / +205 bps)**: Move sub-$50K ACV accounts to guided templates, cutting delivery hours per launch from 42h to 14h (Owner: VP CS, Q1-Q3).
>   3. **Legacy Plan Repricing ($1.2M / +180 bps)**: Retire 2022 grandfathered contracts upon renewal with a 12% list uplift and bundled analytics (Owner: CRO, Q2-Q4).
>
> *Source: FY25 audited P&L, AWS Cost Explorer export (Nov 2025), CS time-tracking ledger (n = 184 implementations).*

**Line-by-Line Annotations:**
- **Action Title**: States the exact recommendation, baseline-to-target metric (`69.2% -> 76.0%`), dollar impact (`$4.6M`), and deadline (`Q4 FY26`) in 18 crisp words.
- **MECE Math**: The three levers (`$2.0M + $1.4M + $1.2M = $4.6M` and `+295 + 205 + 180 = +680 bps`) sum cleanly to the headline without overlap.
- **Accountability Built In**: Every lever specifies an executive owner and target quarters, enabling an immediate board vote.

---

### Example 2: Fixing a Non-MECE Strategic Initiative Table

#### Before: Overlapping Initiative List (FAIL)
> **Title:** Growth Initiatives
>
> | Initiative | Focus Area | Status |
> | :--- | :--- | :--- |
> | Enterprise Sales Push | North America | High Priority |
> | Launch Self-Serve Funnel | Product-Led Growth | In Progress |
> | Improve Onboarding | Customer Experience | Planned |
> | Reduce Enterprise Churn | Account Management | High Priority |

**Why This Fails:**
1. **Mixed Dimensions**: Mixes geography ("North America"), channel ("Self-Serve"), funnel stage ("Onboarding"), and retention outcome ("Reduce Churn") with no common unit of comparison.
2. **Zero Quantified Impact**: "High Priority" is an opinion, not an analytical ranking.

#### After: MECE Revenue Lever Matrix (PASS)
> **Action Title:** Retention and expansion among existing accounts deliver 68% of the $12.5M FY26 ARR target at half the CAC of new logos.
>
> | MECE ARR Driver | Concrete Lever | FY26 ARR Impact ($M) | Share of Target (%) | Payback (Mo) | Accountable Owner |
> | :--- | :--- | :---: | :---: | :---: | :--- |
> | **1. New Logo Acquisition** | Mid-market outbound pods (US & EU) | $4.0M | 32% | 16 mo | VP Sales |
> | **2. Existing Expansion** | Usage-based seat & API tier upsell | $5.2M | 42% | 7 mo | VP Account Mgmt |
> | **3. Gross Churn Reduction** | 90-day health-score save playbooks | $3.3M | 26% | 5 mo | VP Customer Success |
> | **Total Net ARR Plan** | **Full-funnel MECE growth plan** | **$12.5M** | **100%** | **9.4 mo avg** | **CRO** |
>
> *Source: CRM cohort ledger FY24-FY25; unit economics model validated by FP&A (Dec 2025).*

**Line-by-Line Annotations:**
- **True MECE Cut**: Every net ARR dollar comes from New Logos, Expansion, or Churn Reduction (`32% + 42% + 26% = 100%`).
- **Action Title Insight**: Synthesizes rows 2 + 3 (`42% + 26% = 68%`) directly into the governing takeaway so the executive grasps *why* the table matters before reading a single cell.
