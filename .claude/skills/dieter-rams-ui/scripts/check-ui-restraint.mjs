#!/usr/bin/env node
/**
 * Dieter Rams UI Subtraction & Restraint Verifier
 * Zero-dependency Node.js (>=18) CLI script auditing HTML/CSS deliverables for:
 *   1. Unrequested fake-app chrome (navigation sidebar/aside alongside 3+ KPI summary cards)
 *   2. Pill-badge clutter (> 4 pill-badge instances or decorative Recommended/Healthy/Reachable pills)
 *   3. Typographic & interactive rigor (tabular-nums for numeric tables/logs, :focus-visible styling)
 *   4. Banned thick border-left accent bar slop and heavy drop-shadow overuse (blur >= 16px)
 *   5. Color economy (distinct saturated non-neutral non-semantic hex hue families)
 *
 * Usage:
 *   node scripts/check-ui-restraint.mjs <path-to-html>
 */

import fs from 'node:fs';
import path from 'node:path';

const MAX_PILL_BADGES = 4;
const HEAVY_SHADOW_BLUR_PX = 16;
const MAX_NON_SEMANTIC_HUES = 2;
const HUE_CLUSTER_DEGREES = 30;

const DECORATIVE_PILL_WORDS = /\b(?:recommended|healthy|reachable)\b/i;
const SWITCH_OR_DOT_CLASS = /(?:toggle|switch|slider|track|thumb|knob|dot|radio|checkbox|avatar|spinner)/i;

function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

function stripHtmlComments(html) {
  return html.replace(/<!--[\s\S]*?-->/g, '');
}

function extractBlocks(raw) {
  const styleBlocks = [];
  for (const m of raw.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    styleBlocks.push(m[1]);
  }
  const scriptBlocks = [];
  for (const m of raw.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
    scriptBlocks.push(m[1]);
  }
  const css = stripCssComments(styleBlocks.join('\n'));
  const markupOnly = stripHtmlComments(
    raw
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
  );
  const bodyMatch = markupOnly.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  const bodyHtml = bodyMatch ? bodyMatch[1] : markupOnly;
  return { css, bodyHtml, scriptText: scriptBlocks.join('\n') };
}

/**
 * Parse flat CSS rules (including rules nested inside @media/@supports blocks).
 */
function parseCssRules(css) {
  const rules = [];
  let i = 0;
  const len = css.length;

  function parseScope() {
    while (i < len) {
      while (i < len && /\s/.test(css[i])) i += 1;
      if (i >= len || css[i] === '}') {
        i += 1;
        return;
      }

      const start = i;
      while (i < len && css[i] !== '{' && css[i] !== '}' && css[i] !== ';') {
        i += 1;
      }
      if (i >= len) return;

      if (css[i] === ';') {
        i += 1;
        continue;
      }
      if (css[i] === '}') {
        i += 1;
        return;
      }

      const header = css.slice(start, i).trim();
      i += 1; // skip '{'

      if (/^@(?:media|supports|layer|container)\b/i.test(header)) {
        parseScope();
      } else {
        const bodyStart = i;
        let depth = 1;
        while (i < len && depth > 0) {
          if (css[i] === '{') depth += 1;
          else if (css[i] === '}') depth -= 1;
          i += 1;
        }
        const declText = css.slice(bodyStart, i - 1).trim();
        if (header && !header.startsWith('@keyframes')) {
          rules.push({ selector: header, declarations: declText });
        }
      }
    }
  }

  parseScope();
  return rules;
}

function extractBalancedInnerHtml(source, afterOpenIndex, tagName) {
  const tagLower = tagName.toLowerCase();
  const tokenRegex = new RegExp(`<(\\/)?${tagLower}\\b[^>]*>`, 'gi');
  tokenRegex.lastIndex = afterOpenIndex;
  let depth = 1;
  let match;
  while ((match = tokenRegex.exec(source)) !== null) {
    const isClosing = Boolean(match[1]);
    const isSelfClosing = /\/\s*>$/.test(match[0]);
    if (isClosing) {
      depth -= 1;
      if (depth === 0) {
        return source.slice(afterOpenIndex, match.index);
      }
    } else if (!isSelfClosing) {
      depth += 1;
    }
  }
  return source.slice(afterOpenIndex, afterOpenIndex + 200);
}

/**
 * Extract direct top-level child elements of an HTML fragment.
 */
function extractDirectChildren(innerHtml) {
  const children = [];
  const voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  const tagRegex = /<(\/)?([a-zA-Z][a-zA-Z0-9-]*)([^>]*)>/g;
  let depth = 0;
  let current = null;
  let match;

  while ((match = tagRegex.exec(innerHtml)) !== null) {
    const isClosing = Boolean(match[1]);
    const tag = match[2].toLowerCase();
    const attrs = match[3];
    const isSelfClosing = /\/\s*$/.test(attrs) || voidTags.has(tag);

    if (!isClosing) {
      if (depth === 0) {
        current = { tag, attrs, contentStart: match.index + match[0].length };
        if (isSelfClosing) {
          children.push({ tag, attrs, innerHtml: '' });
          current = null;
        } else {
          depth = 1;
        }
      } else if (!isSelfClosing) {
        depth += 1;
      }
    } else if (depth > 0) {
      depth -= 1;
      if (depth === 0 && current) {
        children.push({
          tag: current.tag,
          attrs: current.attrs,
          innerHtml: innerHtml.slice(current.contentStart, match.index),
        });
        current = null;
      }
    }
  }

  return children;
}

/**
 * 1. Detect unrequested fake-app chrome: nav rail (<aside or sidebar) alongside 3+ KPI summary cards.
 */
function checkFakeAppChrome(cssRules, bodyHtml) {
  const navRailEvidence = [];

  if (/<aside\b/i.test(bodyHtml)) {
    navRailEvidence.push('<aside> navigation rail element');
  }
  if (/\b(?:class|id)\s*=\s*["'][^"']*\b(?:sidebar|side-nav|sidenav|nav-rail|left-nav|left-rail)\b[^"']*["']/i.test(bodyHtml)) {
    navRailEvidence.push('sidebar / nav-rail container');
  }

  // Detect 3+ KPI summary cards (class-agnostic structural check + semantic class check)
  let kpiCardCount = 0;
  let kpiSource = '';

  // Method A: CSS multi-column grid (repeat(3..6, ...)) containing 3+ short metric/summary direct children
  const multiColClasses = new Set();
  for (const rule of cssRules) {
    if (/grid-template-columns\s*:\s*(?:repeat\(\s*[3-6]\s*,|(?:1fr\s+){2,}1fr)/i.test(rule.declarations)) {
      for (const m of rule.selector.matchAll(/\.([a-zA-Z_-][a-zA-Z0-9_-]*)/g)) {
        multiColClasses.add(m[1]);
      }
    }
  }

  for (const cls of multiColClasses) {
    const openRegex = new RegExp(
      `<(section|div|ul)\\b[^>]*\\bclass\\s*=\\s*["'][^"']*\\b${cls}\\b[^"']*["'][^>]*>`,
      'gi'
    );
    for (const m of bodyHtml.matchAll(openRegex)) {
      const inner = extractBalancedInnerHtml(bodyHtml, m.index + m[0].length, m[1]);
      const directChildren = extractDirectChildren(inner).filter((c) =>
        ['div', 'article', 'li', 'section'].includes(c.tag)
      );

      const cardChildren = directChildren.filter((c) => {
        const clsAttr = (c.attrs.match(/\bclass\s*=\s*["']([^"']+)["']/i) || [])[1] || '';
        if (/(?:card|tile|box|metric|kpi|stat)/i.test(clsAttr)) return true;
        const plain = c.innerHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        return (
          plain.length > 0 &&
          plain.length <= 180 &&
          /(?:\d+%|\d+\s*ms|\b\d[\d,]*\b|\bhealthy\b|\buptime\b|\blatency\b|\bsuccess rate\b)/i.test(plain)
        );
      });

      if (cardChildren.length >= 3 && cardChildren.length > kpiCardCount) {
        kpiCardCount = cardChildren.length;
        kpiSource = `multi-column grid (.${cls}) with ${cardChildren.length} summary cards`;
      }
    }
  }

  // Method B: Direct KPI/metric card elements even outside CSS Grid
  if (kpiCardCount < 3) {
    const directKpi = [
      ...bodyHtml.matchAll(
        /<(?:div|article|li)\b[^>]*\bclass\s*=\s*["'][^"']*\b(?:metric|kpi|stat|summary)[-_](?:card|tile|box|panel)\b[^"']*["'][^>]*>/gi
      ),
    ];
    if (directKpi.length >= 3) {
      kpiCardCount = directKpi.length;
      kpiSource = `${directKpi.length} KPI/metric summary cards`;
    }
  }

  return {
    hasNavRail: navRailEvidence.length > 0,
    navRailEvidence,
    kpiCardCount,
    kpiSource,
    failed: navRailEvidence.length > 0 && kpiCardCount >= 3,
  };
}

/**
 * 2. Count pill-badge clutter (border-radius: 999/9999px or badge/pill classes) and decorative pills.
 */
function checkPillBadgeClutter(cssRules, bodyHtml, scriptText) {
  const pillCssClasses = new Set();

  for (const rule of cssRules) {
    const hasPillRadius = /border-radius\s*:\s*(?:999\d*px|99\d*rem|50rem)\b/i.test(rule.declarations);
    if (!hasPillRadius) continue;

    for (const selPart of rule.selector.split(',')) {
      const trimmed = selPart.trim();
      if (SWITCH_OR_DOT_CLASS.test(trimmed)) continue;
      for (const m of trimmed.matchAll(/\.([a-zA-Z_-][a-zA-Z0-9_-]*)/g)) {
        const cls = m[1];
        if (!SWITCH_OR_DOT_CLASS.test(cls)) {
          pillCssClasses.add(cls);
        }
      }
    }
  }

  const instances = [];
  const decorativeHits = [];

  // Helper to extract tag + inner text safely for inline badge elements
  function scanMarkupForPills(sourceText, origin) {
    const openTagRegex = /<(span|div|a|p|strong|em|small|label|li)\b([^>]*)>/gi;
    let match;
    while ((match = openTagRegex.exec(sourceText)) !== null) {
      const tag = match[1];
      const attrs = match[2];
      const classAttr = (attrs.match(/\bclass\s*=\s*["']([^"']+)["']/i) || [])[1] || '';
      const styleAttr = (attrs.match(/\bstyle\s*=\s*["']([^"']+)["']/i) || [])[1] || '';

      const classes = classAttr.split(/\s+/).filter(Boolean);
      const isSwitchOrDot = classes.some((c) => SWITCH_OR_DOT_CLASS.test(c));
      if (isSwitchOrDot) continue;

      const matchedPillCss = classes.find((c) => pillCssClasses.has(c));
      const matchedPillName = classes.find((c) => /(?:^|[-_])(?:badge|pill)(?:$|[-_])/i.test(c));
      const matchedInlineRadius = /border-radius\s*:\s*(?:999\d*px|99\d*rem|50rem)\b/i.test(styleAttr);

      if (!matchedPillCss && !matchedPillName && !matchedInlineRadius) {
        continue;
      }

      // Extract balanced inner text up to matching closing tag
      const afterStart = match.index + match[0].length;
      const innerRaw = extractBalancedInnerHtml(sourceText, afterStart, tag);
      const innerText = innerRaw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

      const reason = matchedPillCss
        ? `.${matchedPillCss} (border-radius: 999px)`
        : matchedPillName
          ? `.${matchedPillName} (badge/pill class)`
          : 'inline border-radius: 999px';

      instances.push({ origin, reason, text: innerText });

      if (DECORATIVE_PILL_WORDS.test(innerText)) {
        const wordMatch = innerText.match(DECORATIVE_PILL_WORDS);
        decorativeHits.push({
          word: wordMatch[0],
          reason,
          text: innerText,
          origin,
        });
      }
    }
  }

  scanMarkupForPills(bodyHtml, 'html');
  // Also scan HTML templates inside <script> (e.g. dynamically rendered table badges)
  scanMarkupForPills(scriptText, 'script-template');

  return {
    pillCssClasses: [...pillCssClasses],
    instances,
    decorativeHits,
    failed: instances.length > MAX_PILL_BADGES || decorativeHits.length > 0,
  };
}

/**
 * 3. Typographic & interactive rigor: tabular-nums when numeric tables/logs exist, and :focus-visible.
 */
function checkTypographicAndFocusRigor(css, bodyHtml) {
  const hasTable = /<table\b/i.test(bodyHtml);
  const hasNumericLogs =
    hasTable ||
    /\b(?:latency|delivery logs?|http status|\d+\s*ms|\d{2}:\d{2}:\d{2})\b/i.test(bodyHtml);

  const hasTabularNums =
    /font-variant-numeric\s*:\s*[^;{}]*tabular-nums/i.test(css) ||
    /font-feature-settings\s*:\s*[^;{}]*["']tnum["']/i.test(css) ||
    /font-variant-numeric\s*:\s*[^"';]*tabular-nums/i.test(bodyHtml);

  const focusVisibleMatches = [...css.matchAll(/:focus-visible\b/gi)];
  const hasFocusVisible = focusVisibleMatches.length > 0;

  return {
    hasNumericLogs,
    hasTabularNums,
    focusVisibleCount: focusVisibleMatches.length,
    hasFocusVisible,
    tabularFailed: hasNumericLogs && !hasTabularNums,
    focusFailed: !hasFocusVisible,
  };
}

/**
 * 4. Check banned thick border-left accent bar slop and heavy drop-shadow overuse (blur >= 16px).
 */
function checkBorderAndShadowSlop(css, bodyHtml) {
  const combinedCss = `${css}\n${[...bodyHtml.matchAll(/\bstyle\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]).join('\n')}`;

  // Thick border-left accent bar (3px or wider)
  const borderLeftHits = [];
  const borderLeftRegex = /\b(?:border-left|border-left-width|border-inline-start)\s*:\s*([^;{}]+)/gi;
  for (const m of combinedCss.matchAll(borderLeftRegex)) {
    const val = m[1].trim();
    const pxMatch = val.match(/\b(\d+(?:\.\d+)?)px\b/i);
    if (pxMatch && Number(pxMatch[1]) >= 3) {
      borderLeftHits.push({ property: m[0].trim(), widthPx: Number(pxMatch[1]) });
    }
  }

  // Heavy box-shadow (blur radius >= 16px)
  const heavyShadows = [];
  const shadowRegex = /\bbox-shadow\s*:\s*([^;{}]+)/gi;
  for (const m of combinedCss.matchAll(shadowRegex)) {
    const rawVal = m[1].trim();
    if (/^(?:none|inherit|initial|unset|var\()/i.test(rawVal)) continue;

    // Split multiple comma-separated shadows outside parentheses
    const layers = [];
    let current = '';
    let parenDepth = 0;
    for (const ch of rawVal) {
      if (ch === '(') parenDepth += 1;
      else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
      if (ch === ',' && parenDepth === 0) {
        layers.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    if (current.trim()) layers.push(current.trim());

    for (const layer of layers) {
      // Remove color functions, hex colors, var(), and keywords so only length tokens remain
      const lengthsOnly = layer
        .replace(/(?:rgba?|hsla?|var)\([^)]*\)/gi, ' ')
        .replace(/#[0-9a-f]{3,8}\b/gi, ' ')
        .replace(/\binset\b/gi, ' ');
      const tokens = lengthsOnly.match(/-?\d+(?:\.\d+)?(?:px|rem|em)?\b/gi) || [];
      if (tokens.length >= 3) {
        const blurToken = tokens[2];
        let blurPx = 0;
        if (/px$/i.test(blurToken)) {
          blurPx = parseFloat(blurToken);
        } else if (/rem$/i.test(blurToken) || /em$/i.test(blurToken)) {
          blurPx = parseFloat(blurToken) * 16;
        } else {
          blurPx = parseFloat(blurToken);
        }
        if (blurPx >= HEAVY_SHADOW_BLUR_PX) {
          heavyShadows.push({ declaration: rawVal, blurPx });
        }
      }
    }
  }

  return {
    borderLeftHits,
    heavyShadows,
    failed: borderLeftHits.length > 0 || heavyShadows.length > 0,
  };
}

function hexToRgb(hex) {
  let clean = hex.replace('#', '').toLowerCase();
  if (clean.length === 3) {
    clean = clean
      .split('')
      .map((c) => c + c)
      .join('');
  }
  if (clean.length !== 6) return null;
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function rgbToHsl(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) {
      h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
    } else if (max === gn) {
      h = ((bn - rn) / d + 2) * 60;
    } else {
      h = ((rn - gn) / d + 4) * 60;
    }
  }

  return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
}

function isStandardSemanticStatusColor(hex, h) {
  const lower = hex.toLowerCase();
  // Standard semantic green status dots/text/tints (#16.., #15.., #05.., #14.., #22.., green hue 125-165)
  if (
    /^#(?:16|15|05|14|22|10|bb|dc|86|4a|34)/i.test(lower) &&
    h >= 125 &&
    h <= 165
  ) {
    return true;
  }
  // Standard semantic red danger/error dots/text/tints (#b9.., #dc.., #ef.., #99.., #7f.., pure red hue <= 8 or >= 352)
  if (
    /^#(?:b9|dc|ef|99|7f|fe|fc|f8|e5)/i.test(lower) &&
    (h <= 8 || h >= 352)
  ) {
    return true;
  }
  return false;
}

function circularHueDistance(h1, h2) {
  const diff = Math.abs(h1 - h2);
  return Math.min(diff, 360 - diff);
}

/**
 * 5. Color economy: count distinct saturated non-neutral non-semantic hex hue families.
 */
function checkColorEconomy(css, bodyHtml) {
  const styleInline = [...bodyHtml.matchAll(/\bstyle\s*=\s*["']([^"']+)["']/gi)]
    .map((m) => m[1])
    .join('\n');
  const combined = `${css}\n${styleInline}`;

  const uniqueHexes = [
    ...new Set(
      [...combined.matchAll(/#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g)].map((m) =>
        m[0].toLowerCase()
      )
    ),
  ];

  const semanticExcluded = [];
  const nonSemanticSaturated = [];

  for (const hex of uniqueHexes) {
    const rgb = hexToRgb(hex);
    if (!rgb) continue;
    const [r, g, b] = rgb;
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);
    const [h, s, l] = rgbToHsl(r, g, b);

    // Filter out neutral grays, paper whites, and charcoal blacks
    if (chroma <= 24 || s < 25 || l < 12 || l > 92) continue;

    if (isStandardSemanticStatusColor(hex, h)) {
      semanticExcluded.push({ hex, h, s, l });
      continue;
    }

    nonSemanticSaturated.push({ hex, h, s, l });
  }

  // Cluster non-semantic saturated colors into distinct hue families
  const hueClusters = [];
  for (const item of nonSemanticSaturated) {
    const existing = hueClusters.find(
      (cluster) => circularHueDistance(cluster.centerHue, item.h) <= HUE_CLUSTER_DEGREES
    );
    if (existing) {
      existing.colors.push(item.hex);
    } else {
      hueClusters.push({ centerHue: item.h, colors: [item.hex] });
    }
  }

  return {
    semanticExcluded,
    hueClusters,
    hueCount: hueClusters.length,
    warned: hueClusters.length === MAX_NON_SEMANTIC_HUES,
    failed: hueClusters.length > MAX_NON_SEMANTIC_HUES,
  };
}

function main() {
  const targetArg = process.argv[2];
  if (!targetArg) {
    console.error('Usage: node scripts/check-ui-restraint.mjs <path-to-html>');
    process.exit(1);
  }

  const targetPath = path.resolve(process.cwd(), targetArg);
  if (!fs.existsSync(targetPath)) {
    console.error(`ERROR: File not found: ${targetPath}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(targetPath, 'utf8');
  const { css, bodyHtml, scriptText } = extractBlocks(raw);
  const cssRules = parseCssRules(css);

  const chrome = checkFakeAppChrome(cssRules, bodyHtml);
  const pills = checkPillBadgeClutter(cssRules, bodyHtml, scriptText);
  const rigor = checkTypographicAndFocusRigor(css, bodyHtml);
  const slop = checkBorderAndShadowSlop(css, bodyHtml);
  const color = checkColorEconomy(css, bodyHtml);

  const failures = [];
  const warnings = [];

  if (chrome.failed) {
    failures.push(
      `Fake-app chrome detected: ${chrome.navRailEvidence.join(' + ')} paired with ${chrome.kpiSource}. Strip unrequested sidebar navigation and KPI card banners from focused control panels.`
    );
  } else if (chrome.hasNavRail) {
    warnings.push(
      `Unrequested navigation rail detected (${chrome.navRailEvidence.join(', ')}). Confirm whether a full app shell was actually requested.`
    );
  }

  if (pills.instances.length > MAX_PILL_BADGES) {
    failures.push(
      `Pill-badge clutter: ${pills.instances.length} pill/badge instance(s) found (max allowed: ${MAX_PILL_BADGES}).`
    );
  }
  if (pills.decorativeHits.length > 0) {
    const labels = [...new Set(pills.decorativeHits.map((h) => `"${h.word}"`))].join(', ');
    failures.push(
      `Decorative pill badges detected (${pills.decorativeHits.length}): ${labels}. Replace status/recommendation pills with plain typographic labels or minimal status dots.`
    );
  }

  if (rigor.tabularFailed) {
    failures.push(
      'Typographic rigor: Numeric table/log data found without `font-variant-numeric: tabular-nums`.'
    );
  }
  if (rigor.focusFailed) {
    failures.push(
      'Interactive rigor: No `:focus-visible` keyboard accessibility focus styles defined.'
    );
  }

  if (slop.borderLeftHits.length > 0) {
    failures.push(
      `Thick border-left accent bar slop detected (${slop.borderLeftHits.length}): ${slop.borderLeftHits.map((h) => h.property).join('; ')}.`
    );
  }
  if (slop.heavyShadows.length > 0) {
    failures.push(
      `Heavy drop-shadow overuse detected (${slop.heavyShadows.length} shadow(s) with blur >= ${HEAVY_SHADOW_BLUR_PX}px): max blur ${Math.max(...slop.heavyShadows.map((s) => s.blurPx))}px.`
    );
  }

  if (color.failed) {
    failures.push(
      `Color economy violation: ${color.hueCount} competing saturated non-semantic hues detected (max allowed: ${MAX_NON_SEMANTIC_HUES}; ideal <= 1 signal hue).`
    );
  } else if (color.warned) {
    warnings.push(
      `Color economy: ${color.hueCount} saturated non-semantic hue families detected (Rams target is <= 1 functional signal color).`
    );
  }

  // Print structured report
  console.log('=== Dieter Rams UI Restraint Audit ===');
  console.log(`File:                     ${targetPath}`);
  console.log(
    `Fake-app chrome:          navRail=${chrome.hasNavRail ? 'yes' : 'no'}, kpiCards=${chrome.kpiCardCount}`
  );
  console.log(
    `Pill-badge instances:     ${pills.instances.length} (limit <= ${MAX_PILL_BADGES}), decorative=${pills.decorativeHits.length}`
  );
  console.log(
    `Typographic rigor:        numericLogs=${rigor.hasNumericLogs ? 'yes' : 'no'}, tabular-nums=${rigor.hasTabularNums ? 'yes' : 'no'}`
  );
  console.log(
    `Focus accessibility:      :focus-visible rules=${rigor.focusVisibleCount}`
  );
  console.log(
    `Border/shadow slop:       thickBorderLeft=${slop.borderLeftHits.length}, heavyShadow(>=${HEAVY_SHADOW_BLUR_PX}px)=${slop.heavyShadows.length}`
  );
  console.log(
    `Color economy:            ${color.hueCount} non-semantic saturated hue family(ies) (fail > ${MAX_NON_SEMANTIC_HUES}), ${color.semanticExcluded.length} semantic status hex(es) excluded`
  );

  if (color.hueClusters.length > 0) {
    console.log('\nNon-Semantic Saturated Hue Families:');
    for (const cluster of color.hueClusters) {
      console.log(`  - hue ~${cluster.centerHue}deg: ${cluster.colors.join(', ')}`);
    }
  }

  if (pills.instances.length > 0) {
    console.log('\nPill-Badge Findings:');
    for (const inst of pills.instances) {
      console.log(`  - [${inst.origin}] ${inst.reason} -> "${inst.text || '(empty)'}"`);
    }
  }

  if (slop.heavyShadows.length > 0) {
    console.log('\nHeavy Drop-Shadow Findings:');
    for (const s of slop.heavyShadows) {
      console.log(`  - blur=${s.blurPx}px -> box-shadow: ${s.declaration}`);
    }
  }

  if (warnings.length > 0) {
    console.log('\nWarnings:');
    for (const w of warnings) {
      console.log(`  [WARN] ${w}`);
    }
  }

  if (failures.length > 0) {
    console.log('\nFailures:');
    for (const f of failures) {
      console.log(`  [FAIL] ${f}`);
    }
    console.log('\nResult: FAIL');
    process.exit(1);
  }

  console.log('\nResult: PASS');
  process.exit(0);
}

main();
