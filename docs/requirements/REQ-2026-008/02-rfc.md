# REQ-2026-008 技术方案 (RFC)

> **状态**：待评审定稿（Round 1）  
> **负责人**：架构师 Agent（只读设计）

## 1. 现状分析

仓库现有主要文件：`.opencodereview/rule.json`, `AGENTS.md`, `README.md`, `docs/adr/.gitkeep`, `docs/adr/ADR-0001-req-2026-001.md`, `docs/adr/ADR-0002-req-2026-005.md`, `docs/adr/ADR-0003-req-2026-006.md`, `docs/requirements/REQ-2026-001/01-prd.md`。采用 Node.js ES Modules (`.mjs`) 与内置 `node:test`，遵循 `AGENTS.md` 的零外部依赖约定。

## 2. 模块设计与改动清单

| 操作 | 文件路径 | 说明 |
| :--- | :--- | :--- |
| 新增 | `src/features/req-2026-008-api-rate-limiter.mjs` | 实现「api-rate-limiter 接口限流器」核心逻辑，导出主函数与状态元数据 |
| 新增 | `test/req-2026-008-api-rate-limiter.test.mjs` | 使用 `node:test` + `node:assert/strict` 覆盖 AC-1 / AC-2 / AC-3 |
| 归档 | `docs/requirements/REQ-2026-008/*.md` | 自动沉淀全流程研发文档 |

## 3. 接口契约

- 输入：支持业务文本、对象载荷或可选配置参数（带默认值）。
- 输出：返回标准化结果对象 `{ ok, requirementCode, feature, inputSummary, result, handledAt }`；非法参数抛明确 `TypeError` 或返回结构化错误信息。

## 4. 安全、性能与异常处理

- 严禁拼接动态代码或 shell 命令，避免注入风险。
- 使用纯内存确定性计算，时间复杂度 O(n)，无阻塞 I/O。
- 严格校验空值、超长字符串及非法类型，防止异常扩散。

## 5. 测试策略

1. 正常输入断言 `ok === true` 及核心字段完整性。
2. 空白字符串 / null / 非法对象边界断言。
3. 回归执行仓库全量 `npm test`，保证既有功能零回退。

## 6. 并发子任务拆分（隔离 Worktree · 文件互不重叠）

<!-- SUBTASKS_JSON_START -->
[
  {
    "key": "core",
    "title": "核心业务逻辑与校验",
    "description": "实现主模块与核心单元测试，处理输入校验与异常边界。",
    "ownedPaths": ["src/features/req-2026-008-api-rate-limiter.mjs", "test/req-2026-008-api-rate-limiter.test.mjs"],
    "role": "developer"
  },
  {
    "key": "adapter",
    "title": "输出格式化适配层与使用文档",
    "description": "实现独立输出格式化辅助模块、单元测试与 USAGE.md 使用示例。",
    "ownedPaths": ["src/features/req-2026-008-api-rate-limiter-formatter.mjs", "test/req-2026-008-api-rate-limiter-formatter.test.mjs", "docs/requirements/REQ-2026-008/USAGE.md"],
    "role": "developer"
  }
]
<!-- SUBTASKS_JSON_END -->

<!-- OPENSPEC_DESIGN_START -->
# Design

## Context

在既有零依赖 Node.js ESM 仓库中通过隔离 `git worktree` 增量交付 `REQ-2026-008`（api-rate-limiter 接口限流器）。

## Goals / Non-Goals

**Goals:**
- 拆分为互不重叠的 `core` 与 `adapter` 子任务并发开发。
- 所有输入严格校验，单测覆盖主流程与边界异常。

**Non-Goals:**
- 不改动无关模块，不引入运行时第三方依赖。

## Decisions

- 将核心业务计算与输出格式化适配解耦至独立文件，避免多 Agent 并发修改同一路径产生合并冲突。
- 使用内置 `node:test` 与 `node:assert/strict` 进行验证。

## Risks / Trade-offs

- 对超长输入施加 4096 字符上限保护，后续若需流式处理需单独扩展。
<!-- OPENSPEC_DESIGN_END -->

<!-- OPENSPEC_TASKS_START -->
# Tasks

## 1. 方案与规格对齐

- [x] 1.1 产出 PRD 与 OpenSpec proposal/delta spec（`REQ-2026-008`）
- [x] 1.2 产出 RFC / OpenSpec design 并完成独立方案评审

## 2. 并发隔离实现

- [ ] 2.1 [core] 实现核心模块 `src/features/req-2026-008-api-rate-limiter.mjs` 与单测 `test/req-2026-008-api-rate-limiter.test.mjs`
- [ ] 2.2 [adapter] 实现适配层 `src/features/req-2026-008-api-rate-limiter-formatter.mjs`、单测与 `USAGE.md`

## 3. 独立 CR 与 QA 验收

- [ ] 3.1 通过 Alibaba Open Code Review 混合审查（静态安全扫描 + 独立 Agent CR）
- [ ] 3.2 通过独立 QA `npm test` 核验与最终人工验收合并
<!-- OPENSPEC_TASKS_END -->

## 6. Diff-to-Doc 校准记录（合并归档）

- 最终合并真实改动共 600 行，核心模块为 `src/features/req-2026-008-api-rate-limiter.mjs` 与 `test/req-2026-008-api-rate-limiter.test.mjs`。
- 已与本 RFC 的模块清单、接口契约及测试策略核对一致（历经 1 轮方案设计与 1 轮独立 CR）。
