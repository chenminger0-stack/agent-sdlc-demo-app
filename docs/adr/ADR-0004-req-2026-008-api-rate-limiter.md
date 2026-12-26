# ADR: REQ-2026-008 api-rate-limiter 接口限流器

- **状态**：Accepted
- **日期**：2026-12-26
- **关联需求**：`docs/requirements/REQ-2026-008/01-prd.md`

## 背景

在执行「api-rate-limiter 接口限流器」需求时，需要在保持零外部依赖与最小侵入的前提下交付稳定、可验证的业务模块。

## 决策

1. 新增独立模块 `src/features/req-2026-008-api-rate-limiter.mjs`，通过显式参数校验拦截非法与超长输入。
2. 配套独立 `test/req-2026-008-api-rate-limiter.test.mjs` 单元测试，并在隔离 `git worktree` 中完成开发 → 独立 CR → QA 验收后合并。
3. 所有研发过程文档随分支一并归档到仓库 `docs/` 目录，保持代码与文档同源。

## 影响

- 正面：功能模块边界清晰，后续 Agent 可直接复用该模式与规范。
- 权衡：对超长输入施加 4096 字符上限保护，后续如遇大数据量场景需显式放宽并补充流式处理。