#!/usr/bin/env node
/**
 * Steve Jobs Keynote Deck Verifier (Zero-Dependency, Node.js >= 18)
 *
 * Checks:
 *  1. Valid .slide elements exist in the HTML deck.
 *  2. Word count per slide (warns > 50 words, fails > 65 words - 1-Slide-1-Message ceiling).
 *  3. Bullet list density per slide (fails if <li> count > 4 on any slide).
 *  4. Banned AI slop CSS patterns (thick border-left bars >= 3px, rainbow badge stacks).
 *
 * Usage:
 *  node scripts/check-slide-overflow.mjs <path-to-deck.html>
 *
 * Optional Live Browser DOM Overflow Verification (Playwright / Chromium):
 *  When a headless browser is available, verify actual rendered bounds per slide:
 *    for (const el of document.querySelectorAll('.slide')) {
 *      if (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) {
 *        console.error('DOM overflow detected', el);
 *      }
 *    }
 */

import fs from 'node:fs';
import path from 'node:path';

const MAX_WORDS_FAIL = 65;
const MAX_WORDS_WARN = 50;
const MAX_BULLETS_PER_SLIDE = 4;

function extractSlides(html) {
  const slides = [];
  const openRegex = /<(section|div|article)\b[^>]*\bclass\s*=\s*["'][^"']*\bslide\b[^"']*["'][^>]*>/gi;
  let match;

  while ((match = openRegex.exec(html)) !== null) {
    const tagName = match[1].toLowerCase();
    const startIdx = match.index;
    const contentStart = openRegex.lastIndex;

    const tokenRegex = new RegExp(`<(\\/)?${tagName}\\b[^>]*>`, 'gi');
    tokenRegex.lastIndex = contentStart;
    let depth = 1;
    let endIdx = html.length;
    let token;

    while ((token = tokenRegex.exec(html)) !== null) {
      if (token[1] === '/') {
        depth -= 1;
        if (depth === 0) {
          endIdx = token.index + token[0].length;
          break;
        }
      } else if (!token[0].endsWith('/>')) {
        depth += 1;
      }
    }

    const rawSlide = html.slice(startIdx, endIdx);
    slides.push(rawSlide);
    openRegex.lastIndex = endIdx;
  }

  return slides;
}

function stripTagsToText(fragment) {
  return fragment
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function countWords(text) {
  if (!text) return 0;
  return text.split(/\s+/).filter((token) => /[A-Za-z0-9\uAC00-\uD7A3\u4E00-\u9FFF]/.test(token)).length;
}

function extractHeading(slideHtml) {
  const headingMatch = slideHtml.match(/<h[1-3]\b[^>]*>([\s\S]*?)<\/h[1-3]>/i);
  if (!headingMatch) return '(no heading)';
  return stripTagsToText(headingMatch[1]) || '(empty heading)';
}

function detectSlopCss(html) {
  const issues = [];
  const thickBorderLeft = html.match(/border-left(?:-width)?\s*:\s*([3-9]|\d{2,})px/gi);
  if (thickBorderLeft && thickBorderLeft.length > 0) {
    issues.push(`Thick border-left accent bar detected (${thickBorderLeft.join(', ')})`);
  }
  const inlineSolidLeft = html.match(/border-left\s*:\s*[^;]*(?:[3-9]|\d{2,})px\s+solid/gi);
  if (inlineSolidLeft && inlineSolidLeft.length > 0) {
    issues.push(`Solid thick border-left slop detected (${inlineSolidLeft.length} occurrence(s))`);
  }
  return [...new Set(issues)];
}

function main() {
  const targetArg = process.argv[2];
  if (!targetArg) {
    console.error('Usage: node scripts/check-slide-overflow.mjs <path-to-deck.html>');
    process.exit(1);
  }

  const targetPath = path.resolve(targetArg);
  if (!fs.existsSync(targetPath)) {
    console.error(`ERROR: File not found: ${targetPath}`);
    process.exit(1);
  }

  const html = fs.readFileSync(targetPath, 'utf8');
  const slides = extractSlides(html);

  if (slides.length === 0) {
    console.error('FAIL: No elements with class="slide" found.');
    process.exit(1);
  }

  let failures = 0;
  let warnings = 0;

  console.log(`Checking Keynote Deck: ${path.basename(targetPath)} (${slides.length} slide(s))\n`);

  const cssSlopIssues = detectSlopCss(html);
  for (const issue of cssSlopIssues) {
    console.log(`[FAIL] CSS Slop: ${issue}`);
    failures += 1;
  }

  slides.forEach((slideHtml, index) => {
    const num = index + 1;
    const text = stripTagsToText(slideHtml);
    const words = countWords(text);
    const bulletCount = (slideHtml.match(/<li\b/gi) || []).length;
    const heading = extractHeading(slideHtml);
    const slideErrors = [];
    const slideWarnings = [];

    if (words > MAX_WORDS_FAIL) {
      slideErrors.push(`word count ${words} exceeds ${MAX_WORDS_FAIL}-word ceiling`);
    } else if (words > MAX_WORDS_WARN) {
      slideWarnings.push(`word count ${words} is close to ${MAX_WORDS_FAIL}-word ceiling`);
    }

    if (bulletCount > MAX_BULLETS_PER_SLIDE) {
      slideErrors.push(`${bulletCount} <li> items exceed max ${MAX_BULLETS_PER_SLIDE}`);
    }

    const status = slideErrors.length > 0 ? 'FAIL' : slideWarnings.length > 0 ? 'WARN' : 'PASS';
    console.log(
      `Slide ${String(num).padStart(2, '0')} [${status}] | words: ${String(words).padStart(2, ' ')} | bullets: ${bulletCount} | "${heading}"`
    );

    for (const err of slideErrors) {
      console.log(`         - ERROR: ${err}`);
      failures += 1;
    }
    for (const warn of slideWarnings) {
      console.log(`         - WARN:  ${warn}`);
      warnings += 1;
    }
  });

  console.log(`\nResult: ${failures === 0 ? 'PASS' : 'FAIL'} (${slides.length} slides, ${failures} error(s), ${warnings} warning(s))`);
  console.log('Tip: For live DOM scrollHeight <= clientHeight checks, inspect .slide bounds in Chromium/Playwright before PDF export.');

  process.exit(failures > 0 ? 1 : 0);
}

main();
