// Unit V: Error logging (swap console for Sentry/Logtail in production).
export function logError(scope, err, extra = {}) {
  console.error(JSON.stringify({ level: 'error', scope, message: err?.message || String(err), ...extra, at: new Date().toISOString() }));
}
