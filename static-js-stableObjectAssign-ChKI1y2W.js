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
      (e._sentryDebugIds[t] = `abf0bcf2-f1a6-4533-a000-eedaa70b1e73`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-abf0bcf2-f1a6-4533-a000-eedaa70b1e73`));
  } catch {}
})();
import { _i as e, gi as t, hi as n, vi as r } from "./dist-B5LuDwkC.js";
function i(e, t) {
  for (let n in e) e[n] = a(e[n], t[n]);
  return e;
}
function a(e, t) {
  return o(e, t) ? e : t;
}
function o(e, t) {
  if (Array.isArray(e) && Array.isArray(t)) return c(e, t);
  if (e instanceof Set && t instanceof Set) {
    for (let n of e) if (!t.has(n)) return !1;
    return !0;
  }
  return e instanceof Map && t instanceof Map ? l(e, t) : s(e, t);
}
function s(i, a) {
  return i instanceof Date && a instanceof Date
    ? i.getTime() === a.getTime()
    : (i instanceof t && a instanceof t) ||
      (i instanceof e && a instanceof e) ||
      (i instanceof r && a instanceof r) ||
      (i instanceof n && a instanceof n)
    ? i.compare(a) === 0
    : i === a;
}
function c(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (!s(e[n], t[n])) return !1;
  return !0;
}
function l(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e) if (!s(r, t.get(n))) return !1;
  return !0;
}
export { i as t };
//# sourceMappingURL=stableObjectAssign-ChKI1y2W.js.map
