import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseLabels } from '../src/labels.js';

test('accepts arbitrary string labels', () => {
  assert.deepEqual(parseLabels({ team: 'devrel', platform: 'render' }), { team: 'devrel', platform: 'render' });
});
test('accepts empty labels', () => {
  assert.deepEqual(parseLabels({}), {});
});
test('rejects non-string label values', () => {
  assert.throws(() => parseLabels({ retries: 3 }));
});
