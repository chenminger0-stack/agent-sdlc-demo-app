# REQ-2026-008 使用说明

> 功能：api-rate-limiter 接口限流器  
> 产出子任务：`adapter`（Round 1）

```js
import { req2026008ApiRateLimiter } from './src/features/req-2026-008-api-rate-limiter.mjs';
import { formatResultSummary } from './src/features/req-2026-008-api-rate-limiter-formatter.mjs';

const res = req2026008ApiRateLimiter('demo payload');
console.log(formatResultSummary(res));
```
