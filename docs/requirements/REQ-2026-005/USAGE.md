# REQ-2026-005 使用说明

> 功能：增加健康检查接口  
> 产出子任务：`adapter`（Round 1）

```js
import { req2026005 } from './src/features/req-2026-005.mjs';
import { formatResultSummary } from './src/features/req-2026-005-formatter.mjs';

const res = req2026005('demo payload');
console.log(formatResultSummary(res));
```
