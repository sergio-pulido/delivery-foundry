export function getHealthStatus() {
  return {
    ok: true,
    service: "api",
    timestamp: new Date().toISOString(),
  };
}
