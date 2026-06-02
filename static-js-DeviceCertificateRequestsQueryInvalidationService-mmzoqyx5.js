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
      (e._sentryDebugIds[t] = `f745185f-a2b8-4838-9fa1-1ba2c1b0c188`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-f745185f-a2b8-4838-9fa1-1ba2c1b0c188`));
  } catch {}
})();
var e = class e {
  queryClient;
  constructor(e) {
    this.queryClient = e;
  }
  static deviceCertificateRequestsQueryKey = `device-certificate-requests`;
  static deviceCertificateRequestsCountStatisticsQueryKey = [
    `device-certificates-statistics`,
    `requests-count`
  ];
  registeredCertificate() {
    this.queryClient.invalidateQueries({
      queryKey: [e.deviceCertificateRequestsQueryKey]
    });
  }
  requestExport() {
    this.queryClient.invalidateQueries({
      queryKey: [e.deviceCertificateRequestsQueryKey]
    });
  }
  batchDeviceCertificatesRevoked() {
    this.queryClient.invalidateQueries({
      queryKey: [e.deviceCertificateRequestsQueryKey]
    });
  }
};
export { e as t };
//# sourceMappingURL=DeviceCertificateRequestsQueryInvalidationService-mmzoqyx5.js.map
