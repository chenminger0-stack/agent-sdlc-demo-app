# REQ-2026-001 使用说明

> 功能：增加请求限流配置解析  
> 产出子任务：`adapter`（Round 1）

```js
import { req2026001 } from './src/features/req-2026-001.mjs';
import { formatResultSummary } from './src/features/req-2026-001-formatter.mjs';

const res = req2026001('demo payload');
console.log(formatResultSummary(res));
```
