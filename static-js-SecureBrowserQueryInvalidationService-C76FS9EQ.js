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
      (e._sentryDebugIds[t] = `ff194ecc-50ed-4c75-aa8f-a3773c561929`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-ff194ecc-50ed-4c75-aa8f-a3773c561929`));
  } catch {}
})();
import { a as e } from "./chunk-lcI27LjF.js";
import { t } from "./react-CLbAVnEV.js";
import { n, t as r } from "./useSelector-BHGd-NLI.js";
import { n as i, t as a } from "./useInfiniteQuery-BNYRayDO.js";
import { p as o } from "./tryCatch-DoneU56x.js";
import { t as s } from "./useQuery-BlJrHIOR.js";
import { xi as c, yi as l } from "./dist-B5LuDwkC.js";
import { t as u } from "./openapi-BoP2ijDa.js";
import { t as d } from "./configurationQueryOptions-D0r2Tb-t.js";
import { t as f } from "./convertCalendarDateToISOStringBeforeMidnight-hVf3QSJ_.js";
import { h as p } from "./UserQueryInvalidationService-C2W9yvPp.js";
import { t as m } from "./stableObjectAssign-ChKI1y2W.js";
import { n as h } from "./DoubleDatePickerPreset-DGkEU2IL.js";
var g = e =>
  i({
    queryKey: [I.secureBrowsersListQueryKey, e],
    initialPageParam: void 0,
    queryFn: async ({ pageParam: t }) => {
      let n = await u[20250527].GET(`/secure-browser/active/`, {
        params: {
          query: {
            cursor: t,
            query: e.query,
            "last-used-before": e[`last-used-before`],
            "last-used-after": e[`last-used-after`],
            "expires-before": e[`expires-before`],
            "expires-after": e[`expires-after`],
            user: e.user,
            "policy-group-id": e[`policy-group-id`],
            "has-been-used": e[`has-been-used`],
            device: e.device
          }
        }
      });
      if (!n.data) throw new o(500, `No data in response body.`, ``);
      return n.data;
    },
    getNextPageParam: e => e.cursor
  });
function _() {
  return {
    query: ``,
    lastUsedPreset: `custom`,
    lastUsedStart: null,
    lastUsedEnd: null,
    validUntilPreset: `custom`,
    validUntilStart: null,
    validUntilEnd: null,
    policyGroupId: -1,
    device: ``,
    hasBeenUsed: `all`
  };
}
function v(e, t) {
  let n = _();
  (n.query = e.get(`query`) ?? ``),
    (n.policyGroupId = p(e.get(`policy-group-id`))),
    (n.device = e.get(`device`) ?? ``);
  let r = e.get(`has-been-used`);
  if (
    ((r === `yes` || r === `no`) && (n.hasBeenUsed = r),
    n.hasBeenUsed === `all`)
  ) {
    let r = e.get(`last-used-preset`);
    r && h(r) && (n.lastUsedPreset = r);
    let i = e.get(`last-used-after`);
    i && (n.lastUsedStart = c(l(i, t)));
    let a = e.get(`last-used-before`);
    a && (n.lastUsedEnd = c(l(a, t)));
  }
  let i = e.get(`valid-until-preset`);
  i && h(i) && (n.validUntilPreset = i);
  let a = e.get(`valid-until-after`);
  a && (n.validUntilStart = c(l(a, t)));
  let o = e.get(`valid-until-before`);
  return o && (n.validUntilEnd = c(l(o, t))), n;
}
function y(e, t) {
  let n = {};
  return (
    e.query && (n.query = e.query),
    e.policyGroupId !== -1 && (n[`policy-group-id`] = [e.policyGroupId]),
    e.device && (n.device = [e.device]),
    e.hasBeenUsed !== `all` && (n[`has-been-used`] = e.hasBeenUsed),
    e.hasBeenUsed === `all` &&
      (e.lastUsedStart &&
        (n[`last-used-after`] = e.lastUsedStart.toDate(t).toISOString()),
      e.lastUsedEnd && (n[`last-used-before`] = f(e.lastUsedEnd, t))),
    e.validUntilStart &&
      (n[`expires-after`] = e.validUntilStart.toDate(t).toISOString()),
    e.validUntilEnd && (n[`expires-before`] = f(e.validUntilEnd, t)),
    n
  );
}
function b(e, t) {
  let n = new URLSearchParams();
  return (
    e.query && n.set(`query`, e.query),
    e.policyGroupId !== -1 &&
      n.set(`policy-group-id`, e.policyGroupId.toString()),
    e.device && n.set(`device`, e.device),
    e.hasBeenUsed !== `all` && n.set(`has-been-used`, e.hasBeenUsed),
    e.lastUsedPreset !== `custom` &&
      n.set(`last-used-preset`, e.lastUsedPreset),
    e.lastUsedStart &&
      n.set(`last-used-after`, e.lastUsedStart.toDate(t).toISOString()),
    e.lastUsedEnd && n.set(`last-used-before`, f(e.lastUsedEnd, t)),
    e.validUntilPreset !== `custom` &&
      n.set(`valid-until-preset`, e.validUntilPreset),
    e.validUntilStart &&
      n.set(`valid-until-after`, e.validUntilStart.toDate(t).toISOString()),
    e.validUntilEnd && n.set(`valid-until-before`, f(e.validUntilEnd, t)),
    n
  );
}
var x = e(t(), 1),
  S = n({ selectedDevices: new Set(), searchAndFilters: _() });
function C() {
  return r(S, e => e.selectedDevices);
}
function w() {
  let e = r(S, e => e.searchAndFilters.query),
    t = r(S, e => e.searchAndFilters.hasBeenUsed),
    n = r(S, e => e.searchAndFilters.lastUsedPreset),
    i = r(S, e => e.searchAndFilters.lastUsedEnd),
    a = r(S, e => e.searchAndFilters.lastUsedStart),
    o = r(S, e => e.searchAndFilters.policyGroupId),
    s = r(S, e => e.searchAndFilters.validUntilPreset),
    c = r(S, e => e.searchAndFilters.validUntilEnd),
    l = r(S, e => e.searchAndFilters.validUntilStart),
    u = r(S, e => e.searchAndFilters.device);
  return (0, x.useMemo)(
    () => ({
      query: e,
      hasBeenUsed: t,
      lastUsedPreset: n,
      lastUsedEnd: i,
      lastUsedStart: a,
      policyGroupId: o,
      validUntilPreset: s,
      validUntilEnd: c,
      validUntilStart: l,
      device: u
    }),
    [e, t, n, i, a, o, s, c, l, u]
  );
}
function T(e) {
  S.setState(t => ({ ...t, selectedDevices: e }));
}
function E(e, t) {
  let n = v(e, t);
  S.setState(e => ({ ...e, searchAndFilters: m(e.searchAndFilters, n) }));
}
function D() {
  let e = w(),
    t = s(d).data?.settings.timezone ?? `UTC`;
  return (0, x.useMemo)(() => y(e, t), [e, t]);
}
function O() {
  let e = D();
  return (0, x.useMemo)(() => g(e), [e]);
}
function k() {
  let e = C(),
    t = a(O());
  return (0, x.useMemo)(
    () => (t.data?.pages.flatMap(e => e.items) ?? []).filter(t => e.has(t.id)),
    [t.data, e]
  );
}
function A() {
  let e = D();
  return (0, x.useMemo)(
    () => Object.entries(e).filter(([, e]) => e !== void 0).length,
    [e]
  );
}
var j = () =>
    i({
      queryKey: [I.secureBrowserPendingRequestListQueryKey],
      queryFn: async ({ pageParam: e }) => {
        let t = await u[20250527].GET(`/secure-browser/requests/`, {
          params: { query: { cursor: e } }
        });
        if (!t.data)
          throw new o(
            500,
            `Internal Server Error`,
            `No data returned from the server`
          );
        return t.data;
      },
      getNextPageParam: e => e.cursor,
      initialPageParam: void 0
    }),
  M = n({ selectedItemIds: new Set() }),
  N = e => {
    M.setState(t => ({ ...t, selectedItemIds: e }));
  },
  P = () => r(M, e => e.selectedItemIds),
  F = () => {
    let e = a(j()),
      t = P();
    return (e.data?.pages.flatMap(e => e.items) ?? [])
      .filter(e => t.has(e.id))
      .map(e => ({
        id: e.id,
        requestedAt: e.requested_at ?? ``,
        user: e.user ?? ``,
        device: e.device ?? ``
      }));
  },
  I = class e {
    queryClient;
    constructor(e) {
      this.queryClient = e;
    }
    static secureBrowsersListQueryKey = `secure-browsers`;
    static secureBrowserCountStatisticsQueryKey = [
      `statistics`,
      `secure-browser-count`
    ];
    static secureBrowserDetailsQueryKey = e => [`secure-browser`, e];
    static secureBrowserRequestLogsQueryKey = `secure-browser-request-logs`;
    static secureBrowserPendingRequestListQueryKey = `secure-browser-pending-requests`;
    static secureBrowserPendingRequestCountStatisticsQueryKey = [
      `statistics`,
      `secure-browser-pending-requests-count`
    ];
    static secureBrowserPendingRequestDetailsQueryKey = e => [
      `secure-browser-pending-request`,
      e
    ];
    approvedOrDeniedSecureBrowserPendingRequests(t) {
      for (let n of t)
        this.queryClient.removeQueries({
          queryKey: e.secureBrowserPendingRequestDetailsQueryKey(n)
        });
      this.queryClient.invalidateQueries({
        queryKey: [e.secureBrowserPendingRequestListQueryKey]
      }),
        this.queryClient.invalidateQueries({
          queryKey: e.secureBrowserPendingRequestCountStatisticsQueryKey
        }),
        this.queryClient.invalidateQueries({
          queryKey: [e.secureBrowserRequestLogsQueryKey]
        }),
        this.queryClient.invalidateQueries({
          queryKey: [e.secureBrowsersListQueryKey]
        }),
        this.queryClient.invalidateQueries({
          queryKey: [e.secureBrowserCountStatisticsQueryKey]
        }),
        M.setState(e => {
          let n = new Set(e.selectedItemIds);
          for (let e of t) n.delete(e);
          return { ...e, selectedItemIds: n };
        });
    }
    editedDevices(t) {
      for (let n of t)
        this.queryClient.invalidateQueries({
          queryKey: e.secureBrowserDetailsQueryKey(n)
        });
      this.queryClient.invalidateQueries({
        queryKey: [e.secureBrowsersListQueryKey]
      });
    }
    deletedDevices(t) {
      for (let n of t)
        this.queryClient.removeQueries({
          queryKey: e.secureBrowserDetailsQueryKey(n)
        });
      this.queryClient.invalidateQueries({
        queryKey: [e.secureBrowsersListQueryKey]
      }),
        this.queryClient.invalidateQueries({
          queryKey: [e.secureBrowserCountStatisticsQueryKey]
        }),
        S.setState(e => {
          let n = new Set(e.selectedDevices);
          for (let e of t) n.delete(e);
          return { ...e, selectedDevices: n };
        });
    }
    addedDevice() {
      this.queryClient.invalidateQueries({
        queryKey: [e.secureBrowsersListQueryKey]
      });
    }
  };
export {
  j as a,
  O as c,
  C as d,
  k as f,
  P as i,
  w as l,
  _ as m,
  N as n,
  E as o,
  b as p,
  F as r,
  T as s,
  I as t,
  A as u
};
//# sourceMappingURL=SecureBrowserQueryInvalidationService-C76FS9EQ.js.map
