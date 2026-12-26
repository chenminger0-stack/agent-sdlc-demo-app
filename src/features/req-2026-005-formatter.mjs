/**
 * REQ-2026-005: 增加健康检查接口 — 输出格式化适配层
 * 由并发子任务 [adapter] 在独立 git worktree 中实现 (Round 1)
 */
export function formatResultSummary(result) {
  if (!result || typeof result !== 'object') {
    throw new TypeError('result 必须是对象');
  }
  const status = result.ok ? 'PASS' : 'FAIL';
  const code = result.requirementCode || 'REQ-2026-005';
  const preview = typeof result.inputPreview === 'string' ? result.inputPreview : '';
  return `[${status}] ${code} · ${preview || result.error || 'empty'}`;
}
