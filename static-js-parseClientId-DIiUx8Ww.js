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
      (e._sentryDebugIds[t] = `dcb81a4d-5edd-49ed-8a1f-0aa868e2c47c`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-dcb81a4d-5edd-49ed-8a1f-0aa868e2c47c`));
  } catch {}
})();
import { r as e } from "./exports-CoxejEB1.js";
function t(t) {
  let [n, ...r] = t.split(`.`),
    i = r.join(`.`);
  if (!n || !i) {
    let n = Error(`Invalid Client ID`);
    throw (e(n, { tags: { clientId: t } }), n);
  }
  return { serviceId: n, domain: i };
}
export { t };
//# sourceMappingURL=parseClientId-DIiUx8Ww.js.map
