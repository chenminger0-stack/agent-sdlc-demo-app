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