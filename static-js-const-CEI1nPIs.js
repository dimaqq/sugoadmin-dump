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
      (e._sentryDebugIds[t] = `55f3cc7f-ab73-429c-8b54-e46072243d30`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-55f3cc7f-ab73-429c-8b54-e46072243d30`));
  } catch {}
})();
var e = `e28c9120-4845-4e4e-4745-2041646d696e`,
  t =
    {
      BASE_URL: `/`,
      DEV: !1,
      MODE: `production`,
      PROD: !0,
      SSR: !1,
      VITE_FEEDBACK_URL: ``,
      VITE_OPENAPI_BASE_URL: ``,
      VITE_REVISION: `27ab2e8`,
      VITE_SHOBO_AI_PROXY_URL: ``,
      VITE_SHOBO_URL: ``,
      VITE_SSH_MAGIC_SIGNIN_ORIGIN: ``
    }.VITE_REVISION || `testing`,
  n = `vitest`;
typeof window < `u` && (n = window.location.origin);
var r,
  i = `https://ap.ssso.hdems.com`,
  a = `https://api.auth.hennge.com`,
  o = `https://feedback-api.ssso.hdems.com`,
  s = `https://ai-proxy.stg.ssso.demodesu.com`,
  c = ``,
  l = ``,
  u = `https://ssh.hennge.io`;
switch (n) {
  case `https://admin.auth.hennge.com`:
  case `https://manage.auth.hennge.com`:
  case `https://manage.ssso.hdems.com`:
    (r = `prd`),
      (i = `https://ap.ssso.hdems.com`),
      (a = `https://api.auth.hennge.com`),
      (o = `https://feedback-api.ssso.hdems.com`),
      (s = `https://ai-proxy.stg.ssso.demodesu.com`),
      (c = `phc_nyxZSnASaMon7MJ63U2mXvDitsdKMpSYUghSAAXrng9L`),
      (l = `https://us.i.posthog.com`);
    break;
  case `https://manage.ssso.demodesu.com`:
  case `https://manage.dev.hdetrial.jp`:
    (r = `stg`),
      (i = `https://ap.ssso.demodesu.com`),
      (a = `https://api.ssso.demodesu.com`),
      (o = `https://feedback-api.ssso.demodesu.com`),
      (s = `https://ai-proxy.stg.ssso.demodesu.com`),
      (c = ``),
      (l = ``);
    break;
  case `https://v2015.manage.stg.dev.hdetrial.jp`:
    (r = `v2015`),
      (i = `https://v2015.stg.ssso.demodesu.com`),
      (a = `https://api-v2015.stg.ssso.demodesu.com`),
      (o = `https://feedback-api.stg.ssso.demodesu.com`),
      (s = `https://ai-proxy.stg.ssso.demodesu.com`),
      (c = ``),
      (l = ``);
    break;
  case `https://v2015.manage.dev.hdetrial.jp`:
    (r = `v2015`),
      (i = `https://v2015.ssso.demodesu.com`),
      (a = `https://api-v2015.ssso.demodesu.com`),
      (o = `https://feedback-api.ssso.demodesu.com`),
      (s = `https://ai-proxy.stg.ssso.demodesu.com`),
      (c = ``),
      (l = ``);
    break;
  case `https://kashima.manage.dev.hdetrial.jp`:
    (r = `kashima`),
      (i = `https://kashima.ssso.demodesu.com`),
      (a = `https://api-kashima.ssso.demodesu.com`),
      (o = `https://feedback-api.ssso.demodesu.com`),
      (s = `https://ai-proxy.stg.ssso.demodesu.com`),
      (c = ``),
      (l = ``);
    break;
  case `https://manage.auth.sandbox.dev.hdetrial.jp`:
    (r = `sandbox`),
      (i = `https://ap.auth.sandbox.prd.demodesu.com`),
      (a = `https://api.auth.sandbox.prd.demodesu.com`),
      (o = `https://feedback-api.ssso.demodesu.com`),
      (s = `https://ai-proxy.stg.ssso.demodesu.com`),
      (c = ``),
      (l = ``);
    break;
  case u:
    (r = `preview`),
      (i = `https://v2015.ssso.demodesu.com`),
      (a = `https://api-v2015.ssso.demodesu.com`),
      (o = `https://feedback-api.ssso.demodesu.com`),
      (s = `http://localhost:3001`),
      (c = ``),
      (l = ``);
    break;
  default:
    (r = `local`),
      (i = `http://localhost:7000`),
      (a = `http://localhost:7777`),
      (o = `http://localhost:11794`),
      (s = `http://localhost:3001`),
      (c = ``),
      (l = ``);
}
export {
  l as a,
  s as c,
  r as d,
  n as i,
  i as l,
  o as n,
  c as o,
  a as r,
  t as s,
  e as t,
  u
};
//# sourceMappingURL=const-CEI1nPIs.js.map
