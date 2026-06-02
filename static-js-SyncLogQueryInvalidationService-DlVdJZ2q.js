(function() {
  try {
    var e =
      typeof window < `u`
        ? window
        : typeof global < `u`
        ? global
        : typeof globalThis < `u`
        ? globalThis
        : typeof self < `u`
        ? self
        : {};
    e.SENTRY_RELEASE = { id: `27ab2e8f5f4a566e06a08082954fe0f65910d812` };
    var t = new e.Error().stack;
    t &&
      ((e._sentryDebugIds = e._sentryDebugIds || {}),
      (e._sentryDebugIds[t] = `7cf52655-3744-4a93-a20d-10953f85cf94`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-7cf52655-3744-4a93-a20d-10953f85cf94`));
  } catch {}
})();
var e = class e {
  queryClient;
  constructor(e) {
    this.queryClient = e;
  }
  static syncLogListQueryKey = `sync-logs`;
  refreshedSyncLogs() {
    this.queryClient.invalidateQueries({ queryKey: [e.syncLogListQueryKey] });
  }
};
export { e as t };
//# sourceMappingURL=SyncLogQueryInvalidationService-DlVdJZ2q.js.map
