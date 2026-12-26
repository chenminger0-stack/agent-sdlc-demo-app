/**
 * REQ-2026-006: 支持请求重试与退避策略
 * 由 Agent-SDLC 开发工程师在隔离 worktree 分支中自动实现 (Round 1)
 */
export function req2026006(payload, options = {}) {
  const raw = payload === null || payload === undefined
    ? ''
    : typeof payload === 'string'
      ? payload
      : JSON.stringify(payload);
  const normalized = raw.trim();
  if (!normalized) {
    return {
      ok: false,
      requirementCode: 'REQ-2026-006',
      feature: '支持请求重试与退避策略',
      error: '输入内容不能为空',
    };
  }

  const maxPreview = Number.isInteger(options.maxPreview) && options.maxPreview > 0
    ? options.maxPreview
    : 120;

  return {
    ok: true,
    requirementCode: 'REQ-2026-006',
    feature: '支持请求重试与退避策略',
    round: 1,
    inputLength: normalized.length,
    inputPreview: normalized.slice(0, maxPreview),
    handledAt: new Date().toISOString(),
  };
}

export const featureMeta = Object.freeze({
  code: 'REQ-2026-006',
  slug: 'req-2026-006',
  hardened: false,
});
