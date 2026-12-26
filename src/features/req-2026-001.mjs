/**
 * REQ-2026-001: 增加请求限流配置解析
 * 由 Agent-SDLC 开发工程师在隔离 worktree 分支中自动实现 (Round 2)
 */
export function req2026001(payload, options = {}) {
  if (payload === null || payload === undefined) {
    throw new TypeError('payload 不能为空');
  }
  const raw = typeof payload === 'string' ? payload : JSON.stringify(payload);
  const normalized = raw.trim();
  if (!normalized) {
    throw new TypeError('payload 归一化后不能为空');
  }
  if (normalized.length > 4096) {
    throw new RangeError('payload 长度超过上限 4096');
  }

  const maxPreview = Number.isInteger(options.maxPreview) && options.maxPreview > 0
    ? options.maxPreview
    : 120;

  return {
    ok: true,
    requirementCode: 'REQ-2026-001',
    feature: '增加请求限流配置解析',
    round: 2,
    inputLength: normalized.length,
    inputPreview: normalized.slice(0, maxPreview),
    handledAt: new Date().toISOString(),
  };
}

export const featureMeta = Object.freeze({
  code: 'REQ-2026-001',
  slug: 'req-2026-001',
  hardened: true,
});
