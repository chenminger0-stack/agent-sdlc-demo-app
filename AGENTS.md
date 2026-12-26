# AGENTS.md — Demo App 工程规范

本文件由团队与 **Agent-SDLC** 归档 Agent 共同维护，为所有接入本仓库的 Coding Agent 提供统一上下文。

## 基础规范

1. 使用 Node.js ES Modules（`.mjs`），保持零外部运行时依赖。
2. 所有新功能模块应放置在 `src/features/`，并配套 `test/<slug>.test.mjs` 单元测试。
3. 公共导出函数必须进行输入参数校验与空值兜底，避免未捕获异常。
4. 提交前务必执行 `npm test` 并确保全部通过。

## 沉淀规范 (Agent-SDLC)

- [REQ-2026-001] 新模块 `src/features/req-2026-001.mjs` 统一采用显式参数校验（非法类型抛 `TypeError`，超长输入抛 `RangeError`），修改相关接口时需同步更新 `test/req-2026-001.test.mjs`。
- [REQ-2026-005] 新模块 `src/features/req-2026-005.mjs` 统一采用显式参数校验（非法类型抛 `TypeError`，超长输入抛 `RangeError`），修改相关接口时需同步更新 `test/req-2026-005.test.mjs`。
- [REQ-2026-006] 新模块 `src/features/req-2026-006.mjs` 统一采用显式参数校验（非法类型抛 `TypeError`，超长输入抛 `RangeError`），修改相关接口时需同步更新 `test/req-2026-006.test.mjs`。
- [REQ-2026-008] 新模块 `src/features/req-2026-008-api-rate-limiter.mjs` 统一采用显式参数校验（非法类型抛 `TypeError`，超长输入抛 `RangeError`），修改相关接口时需同步更新 `test/req-2026-008-api-rate-limiter.test.mjs`。
