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