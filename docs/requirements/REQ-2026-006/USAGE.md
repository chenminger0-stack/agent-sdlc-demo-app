# REQ-2026-006 使用说明

> 功能：支持请求重试与退避策略  
> 产出子任务：`adapter`（Round 1）

```js
import { req2026006 } from './src/features/req-2026-006.mjs';
import { formatResultSummary } from './src/features/req-2026-006-formatter.mjs';

const res = req2026006('demo payload');
console.log(formatResultSummary(res));
```
