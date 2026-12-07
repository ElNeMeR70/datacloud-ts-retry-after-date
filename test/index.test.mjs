import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('datacloud-ts-retry-after-date', async () => {
  assert.equal(mod.retryAfterMs('12'), 12000);
});
