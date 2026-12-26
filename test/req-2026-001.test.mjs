import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { req2026001, featureMeta } from '../src/features/req-2026-001.mjs';

describe('REQ-2026-001 req-2026-001', () => {
  it('processes valid payload (AC-1)', () => {
    const res = req2026001('  demo payload  ', { maxPreview: 20 });
    assert.equal(res.ok, true);
    assert.equal(res.requirementCode, 'REQ-2026-001');
    assert.equal(res.inputPreview, 'demo payload');
    assert.equal(featureMeta.code, 'REQ-2026-001');
  });

  it('handles object input cleanly (AC-2)', () => {
    const res = req2026001({ action: 'sync', count: 2 });
    assert.equal(res.ok, true);
    assert.ok(res.inputLength > 0);
  });

  it('rejects null and oversized input after CR hardening', () => {
    assert.throws(() => req2026001(null), TypeError);
    assert.throws(() => req2026001('   '), TypeError);
    assert.throws(() => req2026001('x'.repeat(5000)), RangeError);
  });
});
