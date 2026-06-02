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
      (e._sentryDebugIds[t] = `76b29827-cec4-4d72-bce7-2536be8ea1ef`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-76b29827-cec4-4d72-bce7-2536be8ea1ef`));
  } catch {}
})();
var e = (e, t) => Object.hasOwn(e, t),
  t = (t, n) => typeof t == `object` && !!t && e(t, n),
  n = (t, n) => (e(t, n) ? t[n] : void 0);
function r(e) {
  try {
    return e instanceof Error && Object.keys(e).length === 0
      ? JSON.stringify(e, Object.getOwnPropertyNames(e))
      : JSON.stringify(e);
  } catch {
    return String(e);
  }
}
export { r as n, t as r, n as t };
//# sourceMappingURL=objectHelper-D0YaWTH9.js.map
