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
      (e._sentryDebugIds[t] = `ff97d089-6e6d-4ade-a4ea-d944432768c8`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-ff97d089-6e6d-4ade-a4ea-d944432768c8`));
  } catch {}
})();
import { f as e, t } from "./useBaseQuery-CmNYa2rB.js";
function n(n, r) {
  return t(n, e, r);
}
export { n as t };
//# sourceMappingURL=useQuery-BlJrHIOR.js.map
