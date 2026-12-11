const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const workflow = fs.readFileSync(new URL('../.github/workflows/update-zenodo-stats.yml', `file://${__filename}`), 'utf8');

test('Zenodo statistics workflow runs on manual dispatch only', () => {
  assert.match(workflow, /^on:\r?\n  workflow_dispatch:\r?\n\r?\npermissions:/m);
});

test('manual updates collect and commit statistics without overlapping', () => {
  assert.match(workflow, /run: python scripts\/collect_zenodo_stats\.py/);
  assert.match(workflow, /uses: stefanzweifel\/git-auto-commit-action@v5/);
  assert.match(workflow, /group: update-zenodo-statistics/);
  assert.match(workflow, /cancel-in-progress: false/);
});
