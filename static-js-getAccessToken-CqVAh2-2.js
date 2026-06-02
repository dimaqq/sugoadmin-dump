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
      (e._sentryDebugIds[t] = `e9266aab-7d32-4ee4-a973-b598d5ae2e41`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-e9266aab-7d32-4ee4-a973-b598d5ae2e41`));
  } catch {}
})();
import { l as e, o as t, r as n } from "./db-Bl_PB0VU.js";
import {
  d as r,
  f as i,
  g as a,
  n as o,
  t as s,
  u as c
} from "./tryCatch-DoneU56x.js";
var l = Object.prototype.toString,
  u = e => l.call(e) === `[object Error]`,
  d = new Set([
    `network error`,
    `NetworkError when attempting to fetch resource.`,
    `The Internet connection appears to be offline.`,
    `Network request failed`,
    `fetch failed`,
    `terminated`,
    ` A network error occurred.`,
    `Network connection lost`
  ]);
function f(e) {
  if (!(e && u(e) && e.name === `TypeError` && typeof e.message == `string`))
    return !1;
  let { message: t, stack: n } = e;
  return t === `Load failed` ||
    (t.startsWith(`Load failed (`) && t.endsWith(`)`))
    ? n === void 0 || `__sentry_captured__` in e
    : t.startsWith(`error sending request for url`) ||
      t === `Failed to fetch` ||
      (t.startsWith(`Failed to fetch (`) && t.endsWith(`)`))
    ? !0
    : d.has(t);
}
var p = (e, t) =>
  a({
    queryKey: [`refresh-token-grant`, t],
    queryFn: async () => {
      let { data: r, error: i } = await s(c(e, t));
      if (i) throw (m(i) && (await n()), i);
      return r;
    },
    gcTime: 1e3 * 60 * 60,
    retry(e, t) {
      return m(t) ? !1 : f(t) ? !0 : !(e >= 3);
    }
  });
function m(e) {
  return e instanceof r ? e.error === `invalid_grant` : !1;
}
async function h(t) {
  if (!t.refresh_token) return;
  let n = await i.fetchQuery(o(t.clientId));
  if (!n) return;
  let { data: r } = await s(i.fetchQuery(p(n, t.refresh_token)));
  if (r)
    return (
      await e({
        clientId: t.clientId,
        subject: t.subject,
        accessToken: r.access_token,
        refreshToken: r.refresh_token ?? t.refresh_token ?? ``,
        scope: r.scope ?? t.scope ?? ``,
        expiresIn: r.expires_in ?? 3600
      }),
      r.access_token
    );
}
function g(e) {
  let { access_token: t, expires_at: n } = e;
  return !!t && n > Date.now();
}
async function _() {
  let e = await t();
  if (e) return g(e) ? e.access_token : await h(e);
}
export { f as i, g as n, h as r, _ as t };
//# sourceMappingURL=getAccessToken-CqVAh2-2.js.map
