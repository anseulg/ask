# Annotated Before / After Data Visualization Comparisons

Two concrete transformations showing how generic AI dashboard charts lose integrity and clarity through chartjunk, and how Tufte's Data-Ink principles restore precision.

---

## Example 1: Quarterly Revenue Mix & Margin Comparison

### Before (Generic AI Dashboard Chartjunk)

```html
<!-- ANTI-PATTERN: 3D Shadowed Pie + Rainbow Legend + Truncated Bar Chart -->
<div class="dashboard-card" style="background:#f8fafc; border-radius:16px; padding:24px; box-shadow:0 10px 25px rgba(0,0,0,0.08);">
  <h3>Q4 Performance Overview</h3>
  <svg viewBox="0 0 600 320" data-chart-type="pie">
    <defs>
      <filter id="heavyShadow">
        <feDropShadow dx="4" dy="6" stdDeviation="5" flood-opacity="0.35" />
      </filter>
    </defs>
    <!-- Heavy 4-sided box and thick grid -->
    <rect x="20" y="20" width="560" height="280" fill="#ffffff" stroke="#334155" stroke-width="2" />
    <!-- 6-color rainbow pie with drop shadow -->
    <g filter="url(#heavyShadow)">
      <path d="M180,160 L180,60 A100,100 0 0,1 275,190 Z" fill="#ef4444" />
      <path d="M180,160 L275,190 A100,100 0 0,1 140,252 Z" fill="#f59e0b" />
      <path d="M180,160 L140,252 A100,100 0 0,1 85,130 Z" fill="#10b981" />
      <path d="M180,160 L85,130 A100,100 0 0,1 130,72 Z" fill="#3b82f6" />
      <path d="M180,160 L130,72 A100,100 0 0,1 180,60 Z" fill="#a855f7" />
    </g>
  </svg>
  <!-- Detached legend forcing eye tennis -->
  <div class="legend" style="display:flex; gap:12px; margin-top:12px;">
    <span style="color:#ef4444;">■ Core SaaS</span>
    <span style="color:#f59e0b;">■ Services</span>
    <span style="color:#10b981;">■ API Usage</span>
    <span style="color:#3b82f6;">■ Support</span>
    <span style="color:#a855f7;">■ Hardware</span>
  </div>
</div>
```

**Audit Violations:**
1. **Pie Geometry**: Forces readers to visually compare 5 wedge angles with zero numeric precision.
2. **Chartjunk Filter**: `feDropShadow` adds fake depth that visually inflates lower-right slices.
3. **Rainbow Palette**: 5 saturated hues (`#ef4444`, `#f59e0b`, `#10b981`, `#3b82f6`, `#a855f7`) compete equally, hiding the analytical focal point.
4. **Detached Legend**: Readers must scan back and forth 5 times between the pie and the bottom legend.
5. **Missing Provenance**: No unit, no total denominator, no fiscal year, and no `<figcaption>` source.

---

### After (Tufte Sorted Horizontal Bar with White Grid Cuts & Direct Values)

```html
<figure style="margin:0; max-width:680px; font-family:-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; color:#111111;">
  <div style="font-size:16px; font-weight:600; margin-bottom:2px;">
    Core SaaS generates 41% of Q4 2026 revenue ($24.6M total)
  </div>
  <div style="font-size:12px; color:#555552; margin-bottom:14px;">
    Net recognized revenue by product line ($M and share of total)
  </div>

  <svg viewBox="0 0 680 184" width="100%" role="img" aria-label="Q4 2026 net recognized revenue by product line">
    <title>Q4 2026 Net Recognized Revenue by Product Line</title>

    <!-- Zero baseline (range-framed from first bar to last bar) -->
    <line x1="150" y1="12" x2="150" y2="162" stroke="#888884" stroke-width="1" />

    <!-- Sorted bars (0 to $12M scale: 1M = 34px -> 0 at x=150, 10.1M = 343.4px) -->
    <!-- Core SaaS: $10.1M (41.1%) - single focal highlight -->
    <text x="140" y="30" text-anchor="end" font-size="13" font-weight="600" fill="#111111">Core SaaS</text>
    <rect x="150" y="16" width="343.4" height="18" fill="#b91c1c" />
    <text x="502" y="30" font-size="12.5" font-weight="600" fill="#b91c1c" style="font-variant-numeric:tabular-nums;">$10.1M (41.1%)</text>

    <!-- Services: $6.2M (25.2%) -->
    <text x="140" y="62" text-anchor="end" font-size="13" fill="#222222">Services</text>
    <rect x="150" y="48" width="210.8" height="18" fill="#444440" />
    <text x="369" y="62" font-size="12.5" fill="#222222" style="font-variant-numeric:tabular-nums;">$6.2M (25.2%)</text>

    <!-- API Usage: $4.4M (17.9%) -->
    <text x="140" y="94" text-anchor="end" font-size="13" fill="#222222">API Usage</text>
    <rect x="150" y="80" width="149.6" height="18" fill="#666662" />
    <text x="308" y="94" font-size="12.5" fill="#222222" style="font-variant-numeric:tabular-nums;">$4.4M (17.9%)</text>

    <!-- Support: $2.5M (10.2%) -->
    <text x="140" y="126" text-anchor="end" font-size="13" fill="#222222">Support</text>
    <rect x="150" y="112" width="85.0" height="18" fill="#888884" />
    <text x="243" y="126" font-size="12.5" fill="#222222" style="font-variant-numeric:tabular-nums;">$2.5M (10.2%)</text>

    <!-- Hardware: $1.4M (5.7%) -->
    <text x="140" y="158" text-anchor="end" font-size="13" fill="#222222">Hardware</text>
    <rect x="150" y="144" width="47.6" height="18" fill="#a8a8a3" />
    <text x="206" y="158" font-size="12.5" fill="#222222" style="font-variant-numeric:tabular-nums;">$1.4M (5.7%)</text>

    <!-- Tufte White Grid Cuts at $2M, $4M, $6M, $8M, $10M (zero extra ink outside bars) -->
    <line x1="218" y1="14" x2="218" y2="164" stroke="#ffffff" stroke-width="1" />
    <line x1="286" y1="14" x2="286" y2="164" stroke="#ffffff" stroke-width="1" />
    <line x1="354" y1="14" x2="354" y2="164" stroke="#ffffff" stroke-width="1" />
    <line x1="422" y1="14" x2="422" y2="164" stroke="#ffffff" stroke-width="1" />
    <line x1="490" y1="14" x2="490" y2="164" stroke="#ffffff" stroke-width="1" />
  </svg>

  <figcaption style="font-size:11.5px; color:#666662; border-top:1px solid #e4e4e0; padding-top:8px; margin-top:8px;">
    Source: Internal Finance Ledger, Q4 2026 (unaudited). White bar cuts mark $2M increments from a zero baseline.
  </figcaption>
</figure>
```

**Why the Revision Works:**
- **Lie Factor = 1.00**: Every bar starts strictly at `$0` (`x = 150`) and scales linearly (`34px` per `$1M`).
- **Zero Detached Legend**: Category names sit directly to the left; exact dollar and share values sit directly to the right.
- **White Grid Cuts**: Subtle `$2M` white cuts inside the bars enable rapid proportion checks without adding gray cage lines over the empty paper.
- **Monochrome + 1 Focal Ink**: `#B91C1C` isolates the dominant driver (`Core SaaS`), while muted charcoal grays order the remaining lines cleanly.

---

## Example 2: Multi-Region Retention Comparison

### Before (Spaghetti Line Chart with Full Box Grid & Rainbow Lines)

```html
<!-- ANTI-PATTERN: Cluttered Multi-Line Spaghetti Chart -->
<svg viewBox="0 0 640 320">
  <!-- Full dark border box + 12 heavy gridlines -->
  <rect x="50" y="20" width="560" height="240" fill="#f1f5f9" stroke="#1e293b" stroke-width="2" />
  <line class="grid" x1="50" y1="60" x2="610" y2="60" stroke="#94a3b8" stroke-width="2" />
  <line class="grid" x1="50" y1="100" x2="610" y2="100" stroke="#94a3b8" stroke-width="2" />
  <line class="grid" x1="50" y1="140" x2="610" y2="140" stroke="#94a3b8" stroke-width="2" />
  <line class="grid" x1="50" y1="180" x2="610" y2="180" stroke="#94a3b8" stroke-width="2" />
  <line class="grid" x1="50" y1="220" x2="610" y2="220" stroke="#94a3b8" stroke-width="2" />
  <!-- 5 overlapping neon lines with thick markers at every point -->
  <polyline fill="none" stroke="#ff006e" stroke-width="3" points="70,110 170,125 270,105 370,130 470,118 570,112" />
  <polyline fill="none" stroke="#3a86ff" stroke-width="3" points="70,120 170,115 270,128 370,122 470,114 570,124" />
  <polyline fill="none" stroke="#8338ec" stroke-width="3" points="70,115 170,130 270,118 370,110 470,126 570,119" />
  <polyline fill="none" stroke="#fb5607" stroke-width="3" points="70,128 170,122 270,135 370,148 470,162 570,174" />
  <polyline fill="none" stroke="#06d6a0" stroke-width="3" points="70,108 170,114 270,112 370,116 470,110 570,106" />
</svg>
```

**Audit Violations:**
1. **Spaghetti Overlap**: Five similar trajectories tangle in the middle of one box, hiding the single diverging region (`#fb5607` sliding downward).
2. **Cage Grid**: Dark `2px` border + gray background fill + `2px` horizontal gridlines consume more ink than the data itself.
3. **No Direct Labels**: Impossible to identify any line without hunting a separate legend.

---

### After (Tufte Small Multiples Approach)

Instead of piling 4+ overlapping series onto one noisy canvas, split them into **Small Multiples** sharing:
1. An **identical Y-scale** (`60%` to `100%` or `0%` to `100%` clearly labeled on each left rail) and **identical X-span** (`Jan` to `Dec`).
2. A **single faint peer-average ghost curve** (`stroke="#D8D8D4"`, `stroke-width="1"`) or target threshold line (`80%`) behind each region's crisp `#111111` trajectory.
3. **Focal ink (`#B91C1C`)** applied *only* to the single underperforming cohort (`Latin America`, slipping below the `80%` threshold) so the reader's eye lands immediately on the exception while preserving full context across all regions.

See the complete, runnable wide-broadsheet SVG implementation (Direct-Labeled Range-Frame Line Chart paired side-by-side with a Zero-Baseline Horizontal Bar Chart with White Grid Cuts, an Integrated Inline Sparkline Table in the same fold, and an Aligned 4-Panel Small Multiples Grid below) in `assets/tufte-charts-template.html`.
