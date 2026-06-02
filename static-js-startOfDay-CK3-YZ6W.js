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
      (e._sentryDebugIds[t] = `ba670c7a-93b7-4f8e-8f52-201fa2631805`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-ba670c7a-93b7-4f8e-8f52-201fa2631805`));
  } catch {}
})();
import { t as e } from "./toDate-B_N66g_S.js";
function t(t, n) {
  let r = e(t, n?.in);
  return r.setHours(0, 0, 0, 0), r;
}
export { t };
//# sourceMappingURL=startOfDay-CK3-YZ6W.js.map
