# Demo App

用于验证 **Agent-SDLC** 多 Agent 研发闭环的示例目标仓库（纯 Node.js ESM，零外部依赖）。

## 命令

```bash
npm test
```

## 目录约定

- `src/` — 核心业务模块（新需求模块建议放在 `src/features/`）
- `test/` — 基于 `node:test` 的单元测试
- `docs/requirements/` — 按需求单归档的 PRD / RFC / 评审 / CR / 验收文档
- `docs/adr/` — 长期架构决策记录
