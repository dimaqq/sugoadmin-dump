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
      (e._sentryDebugIds[t] = `64359ab7-645e-4bc0-90d1-778b4db7eeef`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-64359ab7-645e-4bc0-90d1-778b4db7eeef`));
  } catch {}
})();
import { a as e } from "./chunk-lcI27LjF.js";
import { t } from "./react-CLbAVnEV.js";
import { n } from "./db-Bl_PB0VU.js";
import { g as r, n as i, r as a, s as o, t as s } from "./tryCatch-DoneU56x.js";
import { t as c } from "./useQuery-BlJrHIOR.js";
import { i as l, t as u } from "./getAccessToken-CqVAh2-2.js";
import { i as d, o as f, s as p } from "./tokenStore-BUpPoURu.js";
import { t as m } from "./parseClientId-DIiUx8Ww.js";
var h = e(t(), 1),
  g = (e, t) =>
    r({
      queryKey: [`user-info`, t],
      queryFn: async () => {
        if (!e) throw new v(`No discovery configuration`);
        if (!t) throw new v(`No subject`);
        let r = await u();
        if (!r) throw new v(`No access token`);
        let { data: i, error: a } = await s(o(e, r, t));
        if (a) throw (_(a) && (await n()), a);
        return i;
      },
      retry(e, t) {
        return t instanceof v || _(t) ? !1 : l(t) ? !0 : !(e >= 3);
      },
      enabled: !!e && !!t
    });
function _(e) {
  return (
    e instanceof a && e.cause instanceof Response && e.cause.status === 401
  );
}
var v = class extends Error {};
function y(e) {
  let t = e.includes(`write:*`);
  return {
    canWriteEverything: t,
    canWriteConfiguration: e.includes(`write:config`) || t,
    canWriteUser: e.includes(`write:user`) || t,
    canWriteAccessPolicyGroup: e.includes(`write:access_policy_group`) || t,
    canWriteDeviceCertificates: e.includes(`write:device_certificates`) || t,
    canWriteBrowserPolicyGroup: e.includes(`write:browser_policy_group`) || t,
    canWriteConnectedServices: e.includes(`write:connected_services`) || t,
    canWriteKeys: e.includes(`write:keys`) || t,
    canWriteSecureBrowser: e.includes(`write:secure_browser`) || t,
    canWriteLogs: e.includes(`write:logs`) || t,
    canWriteTenantCertificates: e.includes(`write:tenant_certificates`) || t,
    canWriteHenngeConnect: e.includes(`write:hennge_connect`) || t
  };
}
var b = {
  username: ``,
  displayName: ``,
  email: ``,
  domain: ``,
  impersonates: ``,
  isAuthenticated: !1,
  scope: {
    canWriteEverything: !1,
    canWriteConfiguration: !1,
    canWriteUser: !1,
    canWriteAccessPolicyGroup: !1,
    canWriteDeviceCertificates: !1,
    canWriteBrowserPolicyGroup: !1,
    canWriteConnectedServices: !1,
    canWriteKeys: !1,
    canWriteSecureBrowser: !1,
    canWriteLogs: !1,
    canWriteTenantCertificates: !1,
    canWriteHenngeConnect: !1
  },
  isLoading: !1,
  failedToLoadOpenIdConnectConfiguration: !1,
  failedToLoadUserInfo: !1
};
function x() {
  let e = p(),
    t = f(),
    n = d(),
    r = c(i(n)),
    a = c(g(r.data, e)),
    o = (0, h.useMemo)(() => (n ? m(n).domain : ``), [n]);
  return (0, h.useMemo)(() => {
    let e = structuredClone(b);
    return o
      ? ((e.domain = o),
        r.isLoading
          ? ((e.isLoading = !0), e)
          : r.isLoadingError || !r.data
          ? ((e.failedToLoadOpenIdConnectConfiguration = !0), e)
          : a.isLoading
          ? ((e.isLoading = !0), e)
          : a.isLoadingError || !a.data
          ? ((e.failedToLoadUserInfo = !0), e)
          : ((e.impersonates =
              a.data?.impersonates && typeof a.data.impersonates == `string`
                ? a.data.impersonates
                : ``),
            (e.isAuthenticated = !0),
            (e.username = a.data.sub),
            (e.displayName = a.data.name ? a.data.name : a.data.sub),
            (e.email = a.data.email ?? ``),
            (e.scope = y(t)),
            e))
      : e;
  }, [
    o,
    t,
    r.isLoading,
    r.isLoadingError,
    a.isLoading,
    a.isLoadingError,
    r.data,
    a.data
  ]);
}
export { g as n, x as t };
//# sourceMappingURL=useAuth-CKrghd1a.js.map
