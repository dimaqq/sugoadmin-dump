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
      (e._sentryDebugIds[t] = `7e1029c9-c1e8-42f6-9b88-e7e7dc1cc35d`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-7e1029c9-c1e8-42f6-9b88-e7e7dc1cc35d`));
  } catch {}
})();
import { Si as e, bi as t, hi as n } from "./dist-B5LuDwkC.js";
function r(r, i) {
  return t(e(r, new n(23, 59, 59, 999)), i).toAbsoluteString();
}
export { r as t };
//# sourceMappingURL=convertCalendarDateToISOStringBeforeMidnight-hVf3QSJ_.js.map
