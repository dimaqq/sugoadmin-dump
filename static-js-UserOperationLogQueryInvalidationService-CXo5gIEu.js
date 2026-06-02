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
      (e._sentryDebugIds[t] = `ae9df2d2-8b70-44e4-a5eb-ecdf657fb5c3`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-ae9df2d2-8b70-44e4-a5eb-ecdf657fb5c3`));
  } catch {}
})();
var e = class e {
  queryClient;
  constructor(e) {
    this.queryClient = e;
  }
  static userOperationLogListQueryKey = `user-operation-logs`;
  refreshedUserOperationLogs() {
    this.queryClient.invalidateQueries({
      queryKey: [e.userOperationLogListQueryKey]
    });
  }
};
export { e as t };
//# sourceMappingURL=UserOperationLogQueryInvalidationService-CXo5gIEu.js.map
