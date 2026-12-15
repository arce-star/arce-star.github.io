#!/usr/bin/env node
// Check that local href/src/url() references resolve to files in the repository.
// GitHub Pages is case-sensitive even on a Windows checkout, so this script walks
// each path segment and compares the on-disk spelling exactly.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP_DIRS = new Set(['.git', 'node_modules', '.chatecnu-work', '.dsh']);
const missing = [];
let checked = 0;
let htmlCount = 0;
let cssCount = 0;

function walk(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(path.join(dir, entry.name), out);
    } else if (/\.(html|css)$/i.test(entry.name)) {
      out.push(path.join(dir, entry.name));
    }
  }
}

function segmentsUnderRoot(absPath) {
  const rel = path.relative(ROOT, absPath).split(path.sep).filter(Boolean);
  if (rel.length === 0 || rel[0] === '..' || path.isAbsolute(rel[0])) return null;
  return rel;
}

function existsExact(absPath) {
  const rel = segmentsUnderRoot(absPath);
  if (!rel) return false;
  let cur = ROOT;
  for (const segment of rel) {
    if (!fs.existsSync(cur)) return false;
    const entries = fs.readdirSync(cur);
    if (!entries.includes(segment)) return false;
    cur = path.join(cur, segment);
  }
  return fs.existsSync(cur);
}

function targetPath(fromFile, raw, isCss = false) {
  let value = raw.trim();
  if (!value) return null;
  value = value.replace(/^["']|["']$/g, '');
  if (!value || value === '#') return null;
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(value)) return null;
  if (value.includes('${') || value.includes('{{')) return null;
  try {
    value = decodeURIComponent(value);
  } catch {
    // Keep the raw value for the error message; the lookup below will fail.
  }
  if (value.startsWith('#')) return null;
  value = value.split('#')[0].split('?')[0];
  if (!value) return null;
  if (value.endsWith('/')) value += 'index.html';
  const base = path.dirname(fromFile);
  const abs = value.startsWith('/') ? path.join(ROOT, value) : path.join(base, value);
  const normalized = path.normalize(abs);
  if (normalized.endsWith(path.sep)) return path.join(normalized, 'index.html');
  return normalized;
}

function check(fromFile, raw, kind) {
  const target = targetPath(fromFile, raw, kind === 'css');
  if (!target) return;
  checked++;
  if (!existsExact(target)) {
    const rel = path.relative(ROOT, fromFile).replace(/\\/g, '/');
    const missingTarget = path.relative(ROOT, target).replace(/\\/g, '/');
    missing.push(`${rel}: missing ${kind} target "${raw.trim()}" -> ${missingTarget}`);
  }
}

const files = [];
walk(ROOT, files);

for (const file of files) {
  const ext = path.extname(file).toLowerCase();
  const text = fs.readFileSync(file, 'utf8');
  if (ext === '.html') {
    htmlCount++;
    // Script bodies contain templates and generated URLs, but a <script src=...>
    // attribute is a real local reference. Keep the opening tag, drop the body.
    const markup = text.replace(/<script\b([^>]*)>[\s\S]*?<\/script>/gi, '<script$1></script>');
    for (const m of markup.matchAll(/\b(?:href|src)\s*=\s*["']([^"']+)["']/gi)) {
      check(file, m[1], 'html');
    }
    for (const style of markup.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
      for (const m of style[1].matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi)) {
        check(file, m[2], 'css');
      }
    }
  } else if (ext === '.css') {
    cssCount++;
    for (const m of text.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi)) {
      check(file, m[2], 'css');
    }
    for (const m of text.matchAll(/@import\s+(?:url\(\s*)?['"]([^'"]+)['"]/gi)) {
      check(file, m[1], 'css');
    }
  }
}

console.log(`Checked ${checked} local reference(s) in ${htmlCount} HTML and ${cssCount} CSS file(s).`);
if (missing.length) {
  console.error(`\n${missing.length} missing local reference(s):`);
  for (const line of missing) console.error(`  - ${line}`);
  process.exitCode = 1;
} else {
  console.log('All local references resolve.');
}
