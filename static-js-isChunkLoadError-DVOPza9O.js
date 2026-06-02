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
      (e._sentryDebugIds[t] = `6a837a57-8c43-46ad-aa9a-a5a2910552bf`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-6a837a57-8c43-46ad-aa9a-a5a2910552bf`));
  } catch {}
})();
var e = [
  /hydrat/i,
  /bug in React/i,
  /server.?rendered HTML didn't match/i,
  /text content does not match/i,
  /did not expect server HTML/i,
  /is not a child of this node/i,
  /react\.dev\/errors\/345/,
  /react\.dev\/errors\/418/,
  /react\.dev\/errors\/421/,
  /react\.dev\/errors\/423/,
  /react\.dev\/errors\/425/,
  /invariant=345/,
  /invariant=418/,
  /invariant=421/,
  /invariant=423/,
  /invariant=425/,
  /Minified React error #345/,
  /Minified React error #418/,
  /Minified React error #421/,
  /Minified React error #423/,
  /Minified React error #425/
];
function t(t) {
  if (!t) return !1;
  let n;
  return (
    (n =
      typeof t == `string`
        ? t
        : t instanceof Error
        ? `${t.name}: ${t.message}`
        : JSON.stringify(t)),
    e.some(e => e.test(n))
  );
}
function n(e) {
  if (!e || !(e instanceof Error)) return !1;
  let { name: t, message: n } = e;
  return t === `ChunkLoadError`
    ? !0
    : t === `TypeError`
    ? n.match(/failed to fetch dynamically imported module/i) ||
      n.match(/error loading dynamically imported module/i) ||
      n.match(/importing a module script failed/i)
    : t === `Error`
    ? n.match(/cannot find module/i) ||
      n.match(/unknown variable dynamic import/i) ||
      n.match(/unable to preload css/i)
    : !1;
}
export { t as n, n as t };
//# sourceMappingURL=isChunkLoadError-DVOPza9O.js.map
