import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { formatGreeting, healthCheck } from '../src/index.mjs';

describe('demo-app baseline', () => {
  it('formats greeting cleanly', () => {
    assert.equal(formatGreeting('  Alice  '), 'Hello, Alice!');
    assert.equal(formatGreeting(''), 'Hello, Team!');
  });

  it('returns healthy status', () => {
    const res = healthCheck();
    assert.equal(res.status, 'ok');
    assert.equal(res.service, 'demo-app');
  });
});
