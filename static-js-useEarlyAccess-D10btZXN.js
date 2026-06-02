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
      (e._sentryDebugIds[t] = `63a7174a-5745-4edc-9250-ec4b6eb07d63`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-63a7174a-5745-4edc-9250-ec4b6eb07d63`));
  } catch {}
})();
import { t as e } from "./useQuery-BlJrHIOR.js";
import { n as t } from "./openapi-BoP2ijDa.js";
import { t as n } from "./react-C5OGXgu1.js";
import { t as r } from "./configurationQueryOptions-D0r2Tb-t.js";
function i() {
  let { data: t } = e(r);
  return t ? t.features.experiments.includes(`modern-view-early-access`) : !1;
}
function a() {
  return n(t);
}
function o() {
  let [e] = a(),
    t = i();
  return e && t;
}
export { a as n, i as r, o as t };
//# sourceMappingURL=useEarlyAccess-D10btZXN.js.map
