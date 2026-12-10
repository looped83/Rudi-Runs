/*
 * Rudi Runs – the published copy of the game: node tools/build.js [dir] (default dist/).
 *
 * The repository stays plain source without a build step; only GitHub Pages gets this copy, with
 * the scripts and the CSS minified (about a third less over the network on a first visit).
 * Classic scripts in one global scope: esbuild keeps every top-level name, so the files still
 * find each other. index.html stays as it is, the service worker reads its src and href.
 * Everything a player needs is copied, nothing else (no tests, tools or Supabase schema).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.resolve(ROOT, process.argv[2] || 'dist');
// the oldest browsers the game supports (README, Tech): no newer syntax gets in
const target = ['safari16', 'chrome105', 'firefox112'];
const SITE = [
  'index.html',
  'sw.js',
  'LICENSE',
  'og-image.jpg',
  'css',
  'js',
  'fonts',
  ...fs.readdirSync(ROOT).filter((f) => /\.(png|webmanifest)$/.test(f)),
];

fs.rmSync(OUT, { recursive: true, force: true });
let before = 0,
  after = 0;
function copy(rel) {
  const src = path.join(ROOT, rel),
    dst = path.join(OUT, rel);
  if (fs.statSync(src).isDirectory()) {
    for (const f of fs.readdirSync(src)) copy(path.join(rel, f));
    return;
  }
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  const loader = { '.js': 'js', '.css': 'css' }[path.extname(rel)];
  if (!loader) return fs.copyFileSync(src, dst);
  const code = fs.readFileSync(src, 'utf8'),
    min = esbuild.transformSync(code, { loader, minify: true, target, legalComments: 'none' }).code;
  before += code.length;
  after += min.length;
  fs.writeFileSync(dst, min);
}
SITE.forEach(copy);
console.log(
  `${path.relative(ROOT, OUT) || '.'}: scripts and CSS ${Math.round(before / 1024)} KB → ${Math.round(after / 1024)} KB`,
);
