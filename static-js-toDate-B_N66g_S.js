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
      (e._sentryDebugIds[t] = `6c4126c4-5b9b-4ce3-9082-620268fa789e`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-6c4126c4-5b9b-4ce3-9082-620268fa789e`));
  } catch {}
})();
var e = 365.2425,
  t = 6048e5,
  n = 864e5,
  r = 6e4,
  i = 36e5,
  a = 525600,
  o = 43200,
  s = 1440,
  c = 3600 * 24;
c * 7, ((c * e) / 12) * 3;
var l = Symbol.for(`constructDateFrom`);
function u(e, t) {
  return typeof e == `function`
    ? e(t)
    : e && typeof e == `object` && l in e
    ? e[l](t)
    : e instanceof Date
    ? new e.constructor(t)
    : new Date(t);
}
function d(e, t) {
  return u(t || e, e);
}
export { r as a, o as c, i, a as l, u as n, t as o, n as r, s, d as t };
//# sourceMappingURL=toDate-B_N66g_S.js.map
