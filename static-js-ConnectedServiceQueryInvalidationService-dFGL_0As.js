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
      (e._sentryDebugIds[t] = `db15d7c2-ca0f-49de-a092-cede0089a30b`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-db15d7c2-ca0f-49de-a092-cede0089a30b`));
  } catch {}
})();
import { a as e } from "./chunk-lcI27LjF.js";
import { t } from "./react-CLbAVnEV.js";
import { n, t as r } from "./useSelector-BHGd-NLI.js";
import { n as i, t as a } from "./useInfiniteQuery-BNYRayDO.js";
import { p as o } from "./tryCatch-DoneU56x.js";
import { t as s } from "./openapi-BoP2ijDa.js";
import { t as c } from "./stableObjectAssign-ChKI1y2W.js";
var l = e =>
    i({
      queryKey: [S.serviceListQueryKey, e],
      initialPageParam: null,
      queryFn: async ({ pageParam: t }) => {
        let n = await s[20250527].GET(`/connected-services/`, {
          params: { query: { cursor: t || void 0, ...e } }
        });
        if (!n.data) throw new o(500, `No data returned`, ``);
        return n.data;
      },
      getNextPageParam: e => e?.cursor
    }),
  u = e(t(), 1);
function d() {
  return { query: ``, type: `any`, hidden: `any`, signatureKey: `any` };
}
function f(e) {
  let t = d(),
    n = e.get(`query`);
  n && (t.query = n);
  let r = e.get(`type`);
  (r === `saml` || r === `oidc` || r === `simple` || r === `microsoft`) &&
    (t.type = r);
  let i = e.get(`hidden`);
  (i === `yes` || i === `no`) && (t.hidden = i);
  let a = e.get(`signature-key`);
  return (
    (a === `rsa1024_sha1` ||
      a === `rsa2048_sha256` ||
      a === `oidc_es256_20200421` ||
      a === `oidc_rs256_20210928` ||
      a === `custom`) &&
      (t.signatureKey = a),
    t
  );
}
function p(e) {
  let t = {};
  return (
    e.query && (t.query = e.query),
    e.type !== `any` && (t.type = e.type),
    e.hidden !== `any` && (t.hidden = e.hidden),
    e.signatureKey !== `any` && (t[`signature-key`] = e.signatureKey),
    t
  );
}
var m = n({ selectedIds: new Set(), searchAndFilters: d() });
function h(e) {
  let t = f(e);
  m.setState(e => ({ ...e, searchAndFilters: c(e.searchAndFilters, t) }));
}
function g() {
  return r(m, e => e.selectedIds);
}
function _() {
  let e = r(m, e => e.searchAndFilters.query),
    t = r(m, e => e.searchAndFilters.type),
    n = r(m, e => e.searchAndFilters.hidden),
    i = r(m, e => e.searchAndFilters.signatureKey);
  return (0, u.useMemo)(
    () => ({ query: e, type: t, hidden: n, signatureKey: i }),
    [e, t, n, i]
  );
}
function v() {
  let e = _();
  return (0, u.useMemo)(() => l(p(e)), [e]);
}
function y(e) {
  m.setState(t => ({ ...t, selectedIds: e }));
}
function b() {
  let e = a(v()),
    t = g();
  return (0, u.useMemo)(
    () => e.data?.pages.flatMap(e => e.items).filter(e => t.has(e.id)) ?? [],
    [t, e.data]
  );
}
function x() {
  let e = p(_());
  return (0, u.useMemo)(
    () => Object.entries(e).filter(([, e]) => e !== void 0).length,
    [e]
  );
}
var S = class e {
  queryClient;
  constructor(e) {
    this.queryClient = e;
  }
  static serviceListQueryKey = `connected-services`;
  static serviceCountStatisticsQueryKey = [
    `statistics`,
    `connected-service-count`
  ];
  static microsoftServiceQueryKey = [`connected-services`, `microsoft`];
  static serviceDetailsQueryKey = e => [`connected-service`, e];
  addedNewService() {
    this.queryClient.invalidateQueries({ queryKey: [e.serviceListQueryKey] }),
      this.queryClient.invalidateQueries({
        queryKey: e.serviceCountStatisticsQueryKey
      }),
      this.queryClient.invalidateQueries({
        queryKey: e.microsoftServiceQueryKey
      });
  }
  editedServices(t) {
    for (let n of t)
      this.queryClient.invalidateQueries({
        queryKey: e.serviceDetailsQueryKey(n)
      });
    this.queryClient.invalidateQueries({ queryKey: [e.serviceListQueryKey] });
  }
  async preparedSamlKeyRotation(t) {
    await this.queryClient.invalidateQueries({
      queryKey: e.serviceDetailsQueryKey(t)
    });
  }
  deletedServices(t) {
    for (let n of t)
      this.queryClient.removeQueries({ queryKey: e.serviceDetailsQueryKey(n) });
    this.queryClient.invalidateQueries({ queryKey: [e.serviceListQueryKey] }),
      this.queryClient.invalidateQueries({
        queryKey: e.serviceCountStatisticsQueryKey
      }),
      this.queryClient.invalidateQueries({
        queryKey: e.microsoftServiceQueryKey
      }),
      m.setState(e => {
        let n = new Set(e.selectedIds);
        for (let e of t) n.delete(e);
        return { ...e, selectedIds: n };
      });
  }
  static microsoftDomainsQueryKey = [`connected-services`, `microsoft-domains`];
  static microsoftFederatedDomainsQueryKey = [
    `connected-services`,
    `microsoft-federated-domains`
  ];
  updatedMicrosoftDomains() {
    this.queryClient.invalidateQueries({
      queryKey: e.microsoftDomainsQueryKey
    }),
      this.queryClient.invalidateQueries({
        queryKey: e.microsoftFederatedDomainsQueryKey
      });
  }
};
export {
  y as a,
  x as c,
  l as d,
  h as i,
  g as l,
  p as n,
  v as o,
  d as r,
  _ as s,
  S as t,
  b as u
};
//# sourceMappingURL=ConnectedServiceQueryInvalidationService-dFGL_0As.js.map
