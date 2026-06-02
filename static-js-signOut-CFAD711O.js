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
      (e._sentryDebugIds[t] = `1cfb0a1d-5cc6-48ba-9a9f-68072ccfe4fa`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-1cfb0a1d-5cc6-48ba-9a9f-68072ccfe4fa`));
  } catch {}
})();
import { r as e } from "./analytics-DiEneH1j.js";
import { l as t } from "./const-CEI1nPIs.js";
import { i as n } from "./db-Bl_PB0VU.js";
import { t as r } from "./parseClientId-DIiUx8Ww.js";
async function i(i) {
  if ((await n(), e(), !i)) {
    window.location.href = `/`;
    return;
  }
  let { domain: a } = r(i);
  window.location.href = `${t}/portal/${a}/logout`;
}
export { i as t };
//# sourceMappingURL=signOut-CFAD711O.js.map
