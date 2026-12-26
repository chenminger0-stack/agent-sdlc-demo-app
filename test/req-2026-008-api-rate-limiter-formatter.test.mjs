import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { formatResultSummary } from '../src/features/req-2026-008-api-rate-limiter-formatter.mjs';

describe('REQ-2026-008 adapter formatter', () => {
  it('formats success summary', () => {
    const out = formatResultSummary({ ok: true, requirementCode: 'REQ-2026-008', inputPreview: 'ok-data' });
    assert.equal(out, '[PASS] REQ-2026-008 · ok-data');
  });

  it('throws TypeError on invalid result object', () => {
    assert.throws(() => formatResultSummary(null), TypeError);
  });
});
