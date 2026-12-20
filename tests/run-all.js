// ============================================================================
// FILE START: 2026-12-19T15:21:26Z
// tests/run-all.js — runs the source app suite on every look, then the tile tests
// Version 1.0.6.0.1
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// Run:  npm test
// VERSION HISTORY
// - 1.0.6.0.1 (2026-12-20T00:58:21Z) Each look runs the source suite of its own source version
//             (1.0.4 looks: e2e.test.js, 1.0.6 looks: e2e-1.0.6.test.js).
// - 1.0.4.0.1 (2026-12-19T15:21:26Z) First version. Looks come from tools/looks.json.
// ============================================================================
'use strict';
const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const CFG = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'tools', 'looks.json'), 'utf8'));
// The source app's own suite for each source version
const SUITE = { '1.0.4': 'e2e.test.js', '1.0.6': 'e2e-1.0.6.test.js' };
const runs = [...CFG.looks.map(L => { if (!SUITE[L.primary]) throw new Error('No test suite for source ' + L.primary); return [SUITE[L.primary], L.folder]; }), ['tiles.test.js']];
let bad = 0;
for (const [file, arg] of runs) {
  console.log(`\n=== ${file}${arg ? ' ' + arg : ''} ===`);
  const r = spawnSync(process.execPath, [path.join(__dirname, file), ...(arg ? [arg] : [])], { stdio: 'inherit' });
  if (r.status !== 0) bad++;
}
console.log(bad ? `\n${bad} of ${runs.length} test runs failed` : `\nAll ${runs.length} test runs passed`);
process.exit(bad ? 1 : 0);
// ============================================================================
// FILE END: 2026-12-20T00:58:21Z
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// ============================================================================
