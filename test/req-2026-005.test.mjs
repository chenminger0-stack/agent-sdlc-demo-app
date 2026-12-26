import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { req2026005, featureMeta } from '../src/features/req-2026-005.mjs';

describe('REQ-2026-005 req-2026-005', () => {
  it('processes valid payload (AC-1)', () => {
    const res = req2026005('  demo payload  ', { maxPreview: 20 });
    assert.equal(res.ok, true);
    assert.equal(res.requirementCode, 'REQ-2026-005');
    assert.equal(res.inputPreview, 'demo payload');
    assert.equal(featureMeta.code, 'REQ-2026-005');
  });

  it('handles object input cleanly (AC-2)', () => {
    const res = req2026005({ action: 'sync', count: 2 });
    assert.equal(res.ok, true);
    assert.ok(res.inputLength > 0);
  });

  it('handles blank input gracefully', () => {
    const res = req2026005('   ');
    assert.equal(res.ok, false);
    assert.ok(res.error);
  });
});
