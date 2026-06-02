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
      (e._sentryDebugIds[t] = `7eb8fad3-592b-42b3-a7a5-b72f1a971d88`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-7eb8fad3-592b-42b3-a7a5-b72f1a971d88`));
  } catch {}
})();
var e = e => new Promise(t => setTimeout(t, e)),
  t = e => !!e;
function n(e, t = !1) {
  if (t)
    throw Error(`Unhandled discriminated union member: ${JSON.stringify(e)}`);
  return e;
}
var r = e => {
  let t = new TextEncoder().encode(e);
  return btoa(Array.from(t, e => String.fromCodePoint(e)).join(``));
};
export { t as i, r as n, e as r, n as t };
//# sourceMappingURL=utilityHelper-TiqLMFjA.js.map
