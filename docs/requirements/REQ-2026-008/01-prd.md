# REQ-2026-008 需求文档 (PRD)

> **需求标题**：api-rate-limiter 接口限流器  
> **来源**：Telegram 机器人  
> **负责人**：产品经理 Agent（只读分析）

## 1. 背景与目标

实现基于滑动窗口的接口限流校验模块，支持按 key 配置窗口时间与上限阈值，对非法参数抛 TypeError、超长输入抛 RangeError，补齐单元测试

结合当前目标仓库（已识别 40 个文件，如 `.opencodereview/rule.json`, `AGENTS.md`, `README.md`, `docs/adr/.gitkeep`），本次需求旨在以最小侵入方式交付稳定、可测试、可追溯的功能模块，并沉淀完整的研发与验收文档。

## 2. 非目标 (Out of Scope)

- 不修改无关历史模块与核心对外兼容签名。
- 不引入额外的重型运行时外部依赖。

## 3. 核心用户故事

- **作为** 小团队成员，**我希望** 能够直接调用并复用「api-rate-limiter 接口限流器」能力，**以便** 稳定处理正常与异常输入场景。
- **作为** 维护者，**我希望** 改动具备自动化单元测试与结构化文档，**以便** 后续迭代可追溯且不回归。

## 4. 验收标准 (Acceptance Criteria)

- **AC-1（主流程）**：提供独立功能模块并导出清晰的入口函数，对合法输入返回包含 `ok: true` 与结构化结果的对象。
- **AC-2（边界与空值处理）**：对缺失、空白或非法类型输入进行安全拦截或兜底处理，不产生未捕获异常。
- **AC-3（可验证测试）**：新增覆盖正常路径与边界异常的 `node:test` 单元测试，且 `npm test` 全部通过。

<!-- OPENSPEC_PROPOSAL_START -->
# Proposal

## Why

实现基于滑动窗口的接口限流校验模块，支持按 key 配置窗口时间与上限阈值，对非法参数抛 TypeError、超长输入抛 RangeError，补齐单元测试

## What Changes

- 新增「api-rate-limiter 接口限流器」独立业务模块与适配层
- 补充显式参数校验、边界异常处理与 `node:test` 单元测试
- 随变更归档至 `openspec/specs/req-2026-008-api-rate-limiter/spec.md`

## Capabilities

### New Capabilities
- `req-2026-008-api-rate-limiter`: api-rate-limiter 接口限流器

### Modified Capabilities
<!-- 无既有规格行为变更 -->

## Impact

- 关联需求：`docs/requirements/REQ-2026-008/01-prd.md`
- 变更隔离：仅影响 `src/features/req-2026-008-api-rate-limiter*.mjs` 与对应测试文件
<!-- OPENSPEC_PROPOSAL_END -->

<!-- OPENSPEC_SPEC_START -->
# Spec Delta

## Purpose

Provide deterministic, well-tested behavior for api-rate-limiter 接口限流器 (req-2026-008-api-rate-limiter) under requirement REQ-2026-008, enforcing strict validation on invalid or oversized inputs.

## ADDED Requirements

### Requirement: api-rate-limiter 接口限流器
The system SHALL expose the "api-rate-limiter 接口限流器" capability (REQ-2026-008) with structured responses, explicit parameter validation, and full automated test coverage.

#### Scenario: AC-1 正常主流程
- **WHEN** 传入合法输入调用 `req-2026-008-api-rate-limiter` 模块入口函数
- **THEN** 返回包含 `ok: true` 与结构化结果的响应对象

#### Scenario: AC-2 边界与异常输入防护
- **WHEN** 传入 `null`、空白字符串或超长载荷
- **THEN** 显式抛出 `TypeError` 或 `RangeError` 并避免未捕获异常

#### Scenario: AC-3 自动化回归验证
- **WHEN** 在目标仓库执行 `npm test`
- **THEN** 新增单元测试与既有全部用例通过且退出码为 0
<!-- OPENSPEC_SPEC_END -->
