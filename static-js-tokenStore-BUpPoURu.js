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
      (e._sentryDebugIds[t] = `07f438ca-8d40-414a-8e55-a20c486334aa`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-07f438ca-8d40-414a-8e55-a20c486334aa`));
  } catch {}
})();
import { n as e, t } from "./useSelector-BHGd-NLI.js";
var n = {
    clientId: ``,
    accessToken: ``,
    refreshToken: ``,
    scope: ``,
    expiresAt: 0,
    subject: ``
  },
  r = e(n);
function i() {
  return t(r, e => e.accessToken);
}
function a() {
  return t(r, e => e.refreshToken);
}
function o() {
  return t(r, e => e.subject);
}
function s() {
  return t(r, e => e.clientId);
}
function c() {
  return t(r, e => e.scope);
}
function l() {
  let e = i(),
    n = t(r, e => e.expiresAt);
  return e ? n < Date.now() : !0;
}
function u() {
  let e = l(),
    t = a();
  return e && !t;
}
export { u as a, s as i, r as n, c as o, i as r, o as s, n as t };
//# sourceMappingURL=tokenStore-BUpPoURu.js.map
