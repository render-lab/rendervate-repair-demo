import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseLabels } from '../src/labels.js';

test('accepts arbitrary string labels', () => {
  assert.deepEqual(parseLabels({ team: 'devrel', platform: 'render' }), { team: 'devrel', platform: 'render' });
});
test('accepts empty labels', () => {
  assert.deepEqual(parseLabels({}), {});
});
test('reports invalid label names to the caller', () => {
  assert.throws(() => parseLabels({ retries: 3 }), /Invalid labels: retries/);
});
