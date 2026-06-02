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
      (e._sentryDebugIds[t] = `db1cf60a-268f-424d-87fe-4ea4573e7ee7`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-db1cf60a-268f-424d-87fe-4ea4573e7ee7`));
  } catch {}
})();
function e(e) {
  let t = e;
  return t.endsWith(`/`) || (t += `/`), t.startsWith(`/`) || (t = `/${t}`), t;
}
export { e as t };
//# sourceMappingURL=ensureAbsolutePath-DoRxT43s.js.map
