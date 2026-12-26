import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { req2026008ApiRateLimiter, featureMeta } from '../src/features/req-2026-008-api-rate-limiter.mjs';

describe('REQ-2026-008 req-2026-008-api-rate-limiter', () => {
  it('processes valid payload (AC-1)', () => {
    const res = req2026008ApiRateLimiter('  demo payload  ', { maxPreview: 20 });
    assert.equal(res.ok, true);
    assert.equal(res.requirementCode, 'REQ-2026-008');
    assert.equal(res.inputPreview, 'demo payload');
    assert.equal(featureMeta.code, 'REQ-2026-008');
  });

  it('handles object input cleanly (AC-2)', () => {
    const res = req2026008ApiRateLimiter({ action: 'sync', count: 2 });
    assert.equal(res.ok, true);
    assert.ok(res.inputLength > 0);
  });

  it('handles blank input gracefully', () => {
    const res = req2026008ApiRateLimiter('   ');
    assert.equal(res.ok, false);
    assert.ok(res.error);
  });
});
