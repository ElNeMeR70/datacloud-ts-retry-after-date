export function retryAfterMs(val, nowMs = Date.now()) {
  if (/^\d+$/.test(String(val).trim())) return Number(val) * 1000;
  const ts = Date.parse(val);
  return Number.isNaN(ts) ? 1000 : Math.max(0, ts - nowMs);
}
