# Annotated Examples: Amazon 6-Pager & Working Backwards PR/FAQ

Study how raw, bullet-heavy corporate drafts and buzzword-filled press releases transform into crisp, falsifiable Working Backwards prose.

---

## Example 1: 6-Pager Narrative Decision Memo (Context, Goals & Plan)

### Before (Generic AI Slop: Bullet-Point Slide-Dump Memo)

> **Q3 Checkout Optimization Proposal**
>
> **Overview**
> - Checkout is a critical part of our customer funnel and has numerous pain points.
> - Many users drop off before completing payment, especially on mobile.
> - Competitors have best-in-class checkout flows that are seamless and fast.
> - We should leverage modern payment SDKs to significantly improve conversion soon.
>
> **Goals**
> - Substantially increase checkout conversion rate
> - Deliver a robust, cutting-edge mobile experience
> - Reduce support tickets related to payment failures
> - Launch quickly in Q3 to drive strong revenue growth
>
> **Plan**
> - Phase 1: Research various payment providers and finalize vendor selection
> - Phase 2: Build the new checkout UI with improved UX and synergies across web and mobile
> - Phase 3: Roll out to all customers and monitor performance

**Why this fails:**
1. **Bullet soup**: 11 bullet fragments and zero full paragraphs. No causal link connects mobile drop-off to payment SDKs.
2. **Weasel-word overload**: "numerous", "many", "best-in-class", "seamless", "leverage", "significantly", "soon", "substantially", "robust", "cutting-edge", "quickly", "various", "synergies". Not a single baseline, denominator, dollar figure, or calendar date exists anywhere.
3. **Zero trade-offs or risks**: No mention of what gets cut, why building in-house was rejected, or what happens if an existing payment rail breaks during migration.

---

### After (Master Applied: Continuous Narrative 6-Pager Excerpt)

> **1. Introduction and The Ask**
>
> We request approval to re-architect mobile checkout onto a single-page tokenized payment flow and allocate four engineers (two frontend, two payments backend) from July 6 to September 18, 2026. Over the past two quarters, mobile checkout completion fell from 61.4% to 54.8% across 410,000 monthly checkout starts, representing $1.92M in lost annualized gross merchandise volume at our $68 average order value. Diagnostic session logs from May 2026 show that 63% of mobile drop-offs occur on step 2 (manual billing address re-entry) and step 3 (3DS redirect timeouts on iOS Safari), not on shipping price discovery.
>
> **2. Goals and Success Metrics**
>
> This project succeeds if mobile checkout completion recovers to 64.0% (+9.2 percentage points over the May 2026 baseline of 54.8%) by October 30, 2026, measured over a 28-day post-launch holdout test on 100% of iOS and Android web traffic (Owner: H. Park, Checkout Lead). Because conversion is a lagging output metric, we will manage three weekly controllable input metrics: median mobile checkout duration from cart click to receipt (from 118 seconds down to 38 seconds), 3DS redirect failure rate on iOS Safari (from 11.2% down to under 1.5%), and payment-related support contacts per 10,000 orders (from 84 down to under 25).
>
> **3. Strategic Plan and Trade-Offs**
>
> Rather than rebuilding our internal card vault, we will adopt Stripe Payment Element with Apple Pay and Google Pay express rails while keeping our existing Adyen processor as the fallback rail for European SEPA transactions. Moving card entry and 3DS challenge handling into an embedded modal eliminates the full-page Safari redirect responsible for 41% of failed payment attempts. We explicitly rejected two alternatives: upgrading our legacy 3-step form incrementally (which leaves the Safari redirect intact) and migrating 100% of European SEPA volume in the same quarter (which adds 6 weeks of banking compliance review and jeopardizes peak Q4 readiness). To hit the September 18 launch date without expanding headcount, we are deferring custom gift-card splitting and loyalty-point partial redemption until Q1 2027; combined, those two workflows account for 2.1% of mobile checkout volume.

**Line-by-Line Craft Annotations:**
- **Ask on line 1**: Reviewers immediately know the exact decision (4 engineers, exact calendar window July 6 to September 18, 2026) before reading further.
- **Root cause proven with denominator**: Instead of "many users drop off", it states `61.4% -> 54.8%` across `410,000 monthly starts`, translates the drop into `$1.92M annualized GMV`, and isolates the exact two steps causing `63%` of abandonment.
- **Input vs output metrics**: Separates conversion (output) from checkout duration, iOS Safari 3DS failure rate, and tickets per 10,000 orders (controllable inputs), with a named single-threaded owner.
- **Explicit rejections and scope cuts**: Names two rejected alternatives with reasons and quantifies the exact cost (`2.1%` of volume) of deferring gift-card and loyalty edge cases.

---

## Example 2: Working Backwards PR/FAQ Excerpt

### Before (Generic AI Slop: Internal-Jargon PR & Softball FAQ)

> **Acme Corp Announces Revolutionary AI-Powered Supply Chain Orchestration Engine**
>
> Today Acme Corp is thrilled to launch SupplyOS 2.0, a cutting-edge platform that leverages proprietary multi-agent LLMs and real-time event streaming to deliver holistic customs visibility across the global logistics ecosystem. Businesses face various complex regulatory challenges when shipping internationally. SupplyOS 2.0 seamlessly integrates with existing ERP workflows to unlock unprecedented operational efficiency. "We are excited to empower our customers with best-in-class automation," said the VP of Product.
>
> **FAQ 1: Why is SupplyOS 2.0 great for customers?**
> It uses advanced AI to streamline workflows and save teams lots of time.
>
> **FAQ 2: Is it easy to use?**
> Yes, it was designed with an intuitive, user-friendly interface for all stakeholders.

**Why this fails:**
1. **Engineering buzzword soup**: "proprietary multi-agent LLMs", "real-time event streaming", "global logistics ecosystem" tell a merchant nothing about what problem disappears.
2. **Empty executive quote**: "thrilled", "excited", "empower", "best-in-class" contain zero customer truth.
3. **Softball FAQs**: Both FAQs are disguised sales brochures that avoid pricing, failure handling, unit economics, and cannibalization.

---

### After (Master Applied: Customer-First Press Release + Hard Internal FAQ)

> **Acme Launches Instant Customs Pre-Clearance So Small Exporters Stop Losing Two Weeks at the Border**
>
> *Cross-border merchants shipping under 5,000 parcels a month can now generate audited HS tariff codes and commercial invoices in 90 seconds, cutting border holds by 82%.*
>
> **SEATTLE, WA - October 12, 2026** - Today Acme launched Harbor Pre-Clear, a self-serve customs filing tool that validates tariff codes, calculates landed duties, and transmits electronic pre-arrival paperwork to US, EU, and UK customs brokers before a parcel leaves the warehouse. Merchants pay $1.50 per cleared shipment with no monthly platform minimum.
>
> Independent brands expanding abroad lose an average of $14,200 per quarter to customs holds, surprise broker surcharges, and returned parcels. Today, an operations manager who lacks an in-house customs specialist either guesses 10-digit Harmonized System codes from PDF schedules (triggering a 19% inspection rate) or pays freight brokers $22 to $35 per invoice and waits 48 hours for manual review.
>
> Harbor Pre-Clear removes both delays. A merchant connects their Shopify or NetSuite catalog once, and Harbor matches each SKU's material composition and country of origin against live tariff schedules. When an order closes, Harbor generates the compliant commercial invoice, collects exact duties at checkout, and files the pre-arrival manifest electronically. If a SKU falls into a regulated category such as cosmetics or lithium batteries with classification confidence below 98%, Harbor routes that single SKU to a licensed customs specialist for a guaranteed 4-hour human sign-off rather than letting an unverified filing ship.
>
> "Small exporters should not need a four-person compliance department just to ship a $90 jacket to Berlin," said Elena Cho, Director of Cross-Border Commerce at Acme. "Merchants told us they could tolerate paying duty, what killed their repeat purchases was a parcel sitting silent in Frankfurt for eleven days."
>
> **Internal FAQ 4: How do unit economics hold up when low-confidence SKUs require licensed human brokers?**
>
> At $1.50 revenue per shipment, automated clearances cost $0.14 in API, hosting, and EDI transmission fees (90.7% gross margin). A licensed specialist review costs $6.80 per SKU, not per shipment, because once a SKU is certified, its HS code and origin rule cache for all subsequent orders until a tariff table changes. Across our 120-merchant beta cohort (48,000 shipments, 4,100 unique SKUs), 9.4% of SKUs triggered human review, amortizing to $0.055 per shipment and yielding an 87.0% blended gross margin. If a merchant ships mostly one-off vintage or custom goods with high SKU churn (over 40% new SKUs per month), blended margin drops below 45%; to prevent negative margin, our pricing tier caps free human reviews at 15 new SKUs per 100 shipments and charges $5.00 per additional certified SKU.

**Line-by-Line Craft Annotations:**
- **Concrete customer headline**: Names who ("Small Exporters"), what disappears ("Losing Two Weeks at the Border"), and exact speed/price ("90 seconds", "$1.50 per cleared shipment").
- **Quantified customer pain**: Contrasts the exact broken status quo (`19%` inspection rate or `$22-$35` broker fees + `48h` wait) instead of "various complex regulatory challenges".
- **Honest failure handling inside the PR**: Explains what happens when automation is uncertain (regulated items below `98%` confidence go to a 4-hour human specialist) instead of promising magical 100% AI accuracy.
- **Brutal Internal FAQ**: Breaks down per-shipment vs per-SKU amortized human cost (`$0.14` automated, `$6.80` per SKU cached -> `$0.055` per shipment -> `87.0%` blended margin), explicitly models the downside scenario (vintage/one-off goods), and specifies the exact pricing guardrail (`$5.00` over 15 new SKUs per 100 shipments).
