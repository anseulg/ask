#!/usr/bin/env node
/**
 * Edward Tufte SVG Chartjunk Verifier
 * Zero-dependency Node.js (>=18) CLI script auditing HTML or SVG files for chartjunk violations.
 * Usage: node scripts/check-svg-chartjunk.mjs <path-to-html-or-svg>
 */

import fs from 'node:fs';
import path from 'node:path';

const targetArg = process.argv[2];

if (!targetArg) {
  console.error('Usage: node scripts/check-svg-chartjunk.mjs <path-to-html-or-svg>');
  process.exit(1);
}

const targetPath = path.resolve(targetArg);
if (!fs.existsSync(targetPath)) {
  console.error(`ERROR: File not found: ${targetPath}`);
  process.exit(1);
}

const raw = fs.readFileSync(targetPath, 'utf8');
const isHtml = /\.html?$/i.test(targetPath) || /<html[\s>]/i.test(raw) || /<body[\s>]/i.test(raw);

// Named non-neutral saturated colors commonly used in rainbow chart palettes
const SATURATED_NAMED_COLORS = new Set([
  'red', 'blue', 'green', 'yellow', 'orange', 'purple', 'pink', 'cyan', 'magenta',
  'lime', 'teal', 'indigo', 'violet', 'gold', 'coral', 'crimson', 'tomato', 'aqua',
  'fuchsia', 'chartreuse', 'turquoise', 'deeppink', 'dodgerblue', 'orangered',
  'springgreen', 'mediumseagreen', 'royalblue', 'blueviolet', 'darkorange',
]);

function parseHexToRgb(hex) {
  const clean = hex.replace('#', '').trim().toLowerCase();
  if (clean.length === 3) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16),
    ];
  }
  if (clean.length === 6) {
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  }
  return null;
}

function isSaturatedRgb(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  if (delta <= 24) return false; // neutral gray / paper / charcoal
  const saturation = max === 0 ? 0 : delta / max;
  return saturation >= 0.28;
}

function extractSaturatedColors(svgMarkup) {
  const found = new Set();

  // Match fill="..." stroke="..." and inline style color declarations
  const attrMatches = svgMarkup.matchAll(/\b(?:stroke|fill)\s*=\s*["']([^"']+)["']/gi);
  const styleMatches = svgMarkup.matchAll(/\b(?:stroke|fill|color)\s*:\s*([^;"']+)/gi);

  const candidates = [];
  for (const m of attrMatches) candidates.push(m[1].trim());
  for (const m of styleMatches) candidates.push(m[1].trim());

  for (const rawVal of candidates) {
    const val = rawVal.toLowerCase();
    if (!val || val === 'none' || val === 'transparent' || val === 'currentcolor' || val.startsWith('url(')) {
      continue;
    }
    if (val.startsWith('#')) {
      const rgb = parseHexToRgb(val);
      if (rgb && isSaturatedRgb(rgb[0], rgb[1], rgb[2])) {
        found.add(`${rgb[0]},${rgb[1]},${rgb[2]}`);
      }
      continue;
    }
    const rgbMatch = val.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
    if (rgbMatch) {
      const r = Number(rgbMatch[1]);
      const g = Number(rgbMatch[2]);
      const b = Number(rgbMatch[3]);
      if (isSaturatedRgb(r, g, b)) {
        found.add(`${r},${g},${b}`);
      }
      continue;
    }
    const hslMatch = val.match(/^hsla?\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%/);
    if (hslMatch) {
      const s = Number(hslMatch[2]);
      const l = Number(hslMatch[3]);
      if (s >= 30 && l > 10 && l < 92) {
        found.add(`hsl:${hslMatch[1]},${s},${l}`);
      }
      continue;
    }
    if (SATURATED_NAMED_COLORS.has(val)) {
      found.add(`named:${val}`);
    }
  }

  return [...found];
}

function getAttr(tagStr, attrName) {
  const re = new RegExp(`\\b${attrName}\\s*=\\s*["']([^"']*)["']`, 'i');
  const m = tagStr.match(re);
  return m ? m[1] : null;
}

function auditSvg(svgBlock, index) {
  const violations = [];
  const openTagMatch = svgBlock.match(/^<svg\b[^>]*>/i);
  const openTag = openTagMatch ? openTagMatch[0] : '';

  const titleMatch = svgBlock.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const titleText = titleMatch ? titleMatch[1].trim() : '';
  const ariaLabel = getAttr(openTag, 'aria-label');
  const ariaLabelledBy = getAttr(openTag, 'aria-labelledby');
  const label = titleText || ariaLabel || `SVG #${index + 1}`;

  // 1. viewBox check
  const viewBox = getAttr(openTag, 'viewBox');
  let vbWidth = null;
  let vbHeight = null;
  if (!viewBox) {
    violations.push('Missing required "viewBox" attribute on <svg>');
  } else {
    const parts = viewBox.trim().split(/[\s,]+/).map(Number);
    if (parts.length !== 4 || parts.some((n) => Number.isNaN(n)) || parts[2] <= 0 || parts[3] <= 0) {
      violations.push(`Invalid "viewBox" value: "${viewBox}"`);
    } else {
      vbWidth = parts[2];
      vbHeight = parts[3];
    }
  }

  // 2. Accessible title or aria-label check
  if (!titleText && !ariaLabel && !ariaLabelledBy) {
    violations.push('Missing accessible <title> child or aria-label / aria-labelledby on <svg>');
  }

  // 3. Banned shadow / 3D chartjunk checks
  if (/<feDropShadow\b/i.test(svgBlock) || /drop-shadow\s*\(/i.test(svgBlock)) {
    violations.push('Banned drop-shadow filter detected (feDropShadow / drop-shadow)');
  }
  if (/box-shadow\s*:/i.test(openTag)) {
    violations.push('Banned CSS box-shadow applied directly to <svg>');
  }

  // 4. Heavy gridline checks
  const lineTags = svgBlock.match(/<line\b[^>]*>/gi) || [];
  let heavyGridCount = 0;
  let fullSpanGridCount = 0;

  for (const line of lineTags) {
    const cls = (getAttr(line, 'class') || '').toLowerCase();
    const strokeWidthRaw = getAttr(line, 'stroke-width');
    const strokeWidth = strokeWidthRaw ? parseFloat(strokeWidthRaw) : 1;
    const x1 = parseFloat(getAttr(line, 'x1') || 'NaN');
    const x2 = parseFloat(getAttr(line, 'x2') || 'NaN');
    const y1 = parseFloat(getAttr(line, 'y1') || 'NaN');
    const y2 = parseFloat(getAttr(line, 'y2') || 'NaN');

    const isHorizontal = !Number.isNaN(y1) && !Number.isNaN(y2) && Math.abs(y1 - y2) < 0.5;
    const isVertical = !Number.isNaN(x1) && !Number.isNaN(x2) && Math.abs(x1 - x2) < 0.5;
    const dx = Math.abs(x2 - x1);
    const dy = Math.abs(y2 - y1);

    const isExplicitGrid = cls.includes('grid');
    const isSpanningRule =
      (vbWidth && isHorizontal && dx >= vbWidth * 0.6) ||
      (vbHeight && isVertical && dy >= vbHeight * 0.6);

    if (isExplicitGrid && strokeWidth >= 2) {
      heavyGridCount += 1;
    } else if (isSpanningRule && strokeWidth >= 2) {
      heavyGridCount += 1;
    }

    if (isExplicitGrid || isSpanningRule) {
      fullSpanGridCount += 1;
    }
  }

  if (heavyGridCount > 0) {
    violations.push(`Heavy gridline(s) detected (${heavyGridCount} line(s) with stroke-width >= 2)`);
  }
  if (fullSpanGridCount > 8) {
    violations.push(`Excessive full-box gridlines detected (${fullSpanGridCount} spanning lines; max 8)`);
  }

  // 5. Rainbow multi-hue palette check (> 4 distinct saturated colors in a single chart)
  const saturatedColors = extractSaturatedColors(svgBlock);
  if (saturatedColors.length > 4) {
    violations.push(
      `Rainbow palette detected (${saturatedColors.length} distinct saturated colors; max 4, Tufte ideal <= 1 focal accent)`
    );
  }

  // 6. Pie / Donut chart heuristics
  const chartType = (getAttr(openTag, 'data-chart-type') || '').toLowerCase();
  const svgClass = (getAttr(openTag, 'class') || '').toLowerCase();
  const pieJustified = getAttr(openTag, 'data-pie-justified') === 'true';

  if (!pieJustified) {
    if (chartType === 'pie' || chartType === 'donut' || /\b(?:pie|donut)-?chart\b/.test(svgClass)) {
      violations.push('Banned pie/donut chart markup detected (prefer sorted bar, dot plot, or slopegraph)');
    } else {
      const pathTags = svgBlock.match(/<path\b[^>]*>/gi) || [];
      let arcWedgeCount = 0;
      for (const p of pathTags) {
        const d = getAttr(p, 'd') || '';
        // Wedge heuristic: Move + Line + Arc + ClosePath forming circular pie sector
        if (/\bM[^A-Za-z]*[\d.,-\s]+L[^A-Za-z]*[\d.,-\s]+A/i.test(d) && /Z\s*$/i.test(d.trim())) {
          arcWedgeCount += 1;
        }
      }
      if (arcWedgeCount >= 3) {
        violations.push(`Pie/wedge arc geometry detected (${arcWedgeCount} circular wedge paths)`);
      }
    }
  }

  return { index: index + 1, label, saturatedCount: saturatedColors.length, violations };
}

// Run audit
const svgMatches = raw.match(/<svg\b[\s\S]*?<\/svg>/gi) || [];
const docViolations = [];

if (svgMatches.length === 0) {
  docViolations.push('No <svg> elements found in target file');
}

const svgResults = svgMatches.map((block, idx) => auditSvg(block, idx));

// Document-level HTML checks
if (isHtml) {
  // Check for detached legend blocks (unless explicitly annotated as direct-label)
  const legendMatches = raw.match(/<[a-z0-9]+\b[^>]*\bclass\s*=\s*["'][^"']*\blegend\b[^"']*["'][^>]*>/gi) || [];
  const dataLegendMatches = raw.match(/<[a-z0-9]+\b[^>]*\bdata-chart-legend\b[^>]*>/gi) || [];
  const detachedLegends = [...legendMatches, ...dataLegendMatches].filter(
    (tag) => !/data-direct-label\s*=\s*["']true["']/i.test(tag)
  );
  if (detachedLegends.length > 0) {
    docViolations.push(
      `Detached legend block(s) detected (${detachedLegends.length}) - use direct labels adjacent to data marks`
    );
  }

  // Check for figcaption or source attribution
  const hasFigcaption = /<figcaption\b[^>]*>[\s\S]*?<\/figcaption>/i.test(raw);
  const hasSourceText = /(?:^|[\s>])(?:source|출처|자료|data\s+source)\s*:/i.test(raw) || /\bdata-source\s*=/i.test(raw);
  if (!hasFigcaption && !hasSourceText) {
    docViolations.push('Missing <figcaption> or explicit source attribution for graphical integrity');
  }
}

// Report
const totalSvgViolations = svgResults.reduce((sum, r) => sum + r.violations.length, 0);
const totalViolations = totalSvgViolations + docViolations.length;

console.log(`Tufte SVG Chartjunk Audit: ${path.relative(process.cwd(), targetPath)}`);
console.log(`SVGs inspected: ${svgMatches.length}\n`);

for (const res of svgResults) {
  if (res.violations.length === 0) {
    console.log(`  PASS  SVG #${res.index}: ${res.label} (saturated hues: ${res.saturatedCount})`);
  } else {
    console.log(`  FAIL  SVG #${res.index}: ${res.label} (saturated hues: ${res.saturatedCount})`);
    for (const v of res.violations) {
      console.log(`        [violation] ${v}`);
    }
  }
}

if (docViolations.length > 0) {
  console.log('\nDocument-level checks:');
  for (const v of docViolations) {
    console.log(`  FAIL  [violation] ${v}`);
  }
} else if (isHtml) {
  console.log('\nDocument-level checks:');
  console.log('  PASS  No detached legends detected; <figcaption> / source attribution present.');
}

console.log(`\nResult: ${totalViolations === 0 ? 'PASS' : 'FAIL'} (${totalViolations} violation(s))`);
process.exit(totalViolations === 0 ? 0 : 1);
