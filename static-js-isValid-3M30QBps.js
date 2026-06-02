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
      (e._sentryDebugIds[t] = `ff4675f4-11e8-4ff6-8e47-7da03ef64c40`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-ff4675f4-11e8-4ff6-8e47-7da03ef64c40`));
  } catch {}
})();
import { r as e, t } from "./toDate-B_N66g_S.js";
import { i as n, r } from "./useDateFnsLocale-CnjJv2WD.js";
import { t as i } from "./startOfDay-CK3-YZ6W.js";
function a(t, a, o) {
  let [s, c] = r(o?.in, t, a),
    l = i(s),
    u = i(c),
    d = +l - n(l),
    f = +u - n(u);
  return Math.round((d - f) / e);
}
function o(e) {
  return (
    e instanceof Date ||
    (typeof e == `object` &&
      Object.prototype.toString.call(e) === `[object Date]`)
  );
}
function s(e) {
  return !((!o(e) && typeof e != `number`) || isNaN(+t(e)));
}
export { a as n, s as t };
//# sourceMappingURL=isValid-3M30QBps.js.map
