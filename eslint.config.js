/*
 * ESLint for Rudi Runs. The game's scripts are classic scripts in one global scope (README,
 * Conventions), so ESLint cannot see what another file declares. The names each one declares at
 * top level are read here from the files index.html loads; the checks then catch a name used but
 * declared nowhere, a top-level name declared twice, and a local name that hides a global one
 * (a forgotten `const` would otherwise overwrite game state). Places from before these checks are
 * listed in eslint-suppressions.json; only new ones fail.
 */
'use strict';
const fs = require('fs');
const espree = require('espree');
const globals = require('globals');

const scripts = [...fs.readFileSync('index.html', 'utf8').matchAll(/<script src="([^"]+)"/g)].map(
  (m) => m[1],
);
const own = {},
  twice = [];
for (const f of scripts) {
  const ast = espree.parse(fs.readFileSync(f, 'utf8'), { ecmaVersion: 'latest' });
  const add = (p) => {
    if (!p) return;
    if (p.type === 'Identifier') {
      if (p.name in own) twice.push(`${p.name} (${own[p.name]}, ${f})`);
      own[p.name] = f;
    } else if (p.type === 'ObjectPattern') p.properties.forEach((q) => add(q.value || q.argument));
    else if (p.type === 'ArrayPattern') p.elements.forEach(add);
    else if (p.type === 'AssignmentPattern') add(p.left);
    else if (p.type === 'RestElement') add(p.argument);
  };
  for (const n of ast.body) {
    if (n.type === 'FunctionDeclaration' || n.type === 'ClassDeclaration') add(n.id);
    if (n.type === 'VariableDeclaration') n.declarations.forEach((d) => add(d.id));
  }
}
if (twice.length) throw new Error('top-level names declared twice: ' + twice.join(', '));
const shared = Object.fromEntries(Object.keys(own).map((k) => [k, 'writable']));

const base = {
  'no-undef': 'error',
  'no-unused-vars': ['error', { vars: 'local', caughtErrors: 'none' }],
  'no-unused-expressions': ['error', { allowShortCircuit: true, allowTernary: true }],
};
module.exports = [
  { ignores: ['node_modules/', 'test-results/', 'dist/'] },
  {
    files: ['js/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'script',
      globals: { ...globals.browser, ...shared },
    },
    rules: {
      ...base,
      strict: ['error', 'global'],
      // only the game's own globals: hiding a browser one (top, name, …) does no harm here
      'no-shadow': [
        'error',
        { builtinGlobals: true, allow: Object.keys(globals.browser).filter((k) => !(k in own)) },
      ],
    },
  },
  {
    // the zone worker loads js/raster.js and uses its names
    files: ['js/zone-worker.js'],
    languageOptions: { globals: globals.worker },
  },
  {
    files: ['sw.js'],
    languageOptions: { sourceType: 'script', globals: globals.serviceworker },
    rules: { ...base, strict: ['error', 'global'] },
  },
  {
    // the smoke test also runs code in the page, which sees the game's globals
    files: ['tests/**/*.js', 'tools/**/*.js', 'eslint.config.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: { ...globals.node, ...globals.browser, ...shared },
    },
    rules: base,
  },
];
