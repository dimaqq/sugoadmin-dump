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
      (e._sentryDebugIds[t] = `84ccda0b-6384-42ff-8537-e893d2ae1fc8`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-84ccda0b-6384-42ff-8537-e893d2ae1fc8`));
  } catch {}
})();
var e = class e {
  queryClient;
  constructor(e) {
    this.queryClient = e;
  }
  static batchRegistrationLogsQueryKey = `batch-registration-logs`;
  batchOperationComplete() {
    this.queryClient.invalidateQueries({
      queryKey: [e.batchRegistrationLogsQueryKey]
    });
  }
};
export { e as t };
//# sourceMappingURL=BatchRegistrationLogsQueryInvalidationService-lo7rEYZq.js.map
