/**
 * Demo App 核心工具入口
 */
export function formatGreeting(name = 'Team') {
  const cleaned = String(name).trim() || 'Team';
  return `Hello, ${cleaned}!`;
}

export function healthCheck() {
  return {
    status: 'ok',
    service: 'demo-app',
    timestamp: new Date().toISOString(),
  };
}
