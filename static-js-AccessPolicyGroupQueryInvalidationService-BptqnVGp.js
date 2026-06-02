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
      (e._sentryDebugIds[t] = `06ce97c4-264f-439c-86ac-9ba12ec0cc5f`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-06ce97c4-264f-439c-86ac-9ba12ec0cc5f`));
  } catch {}
})();
import { a as e } from "./chunk-lcI27LjF.js";
import { t } from "./react-CLbAVnEV.js";
import { n, t as r } from "./useSelector-BHGd-NLI.js";
import { n as i, t as a } from "./useInfiniteQuery-BNYRayDO.js";
import { p as o } from "./tryCatch-DoneU56x.js";
import { t as s } from "./openapi-BoP2ijDa.js";
import { t as c } from "./UserQueryInvalidationService-C2W9yvPp.js";
var l = e =>
    i({
      queryKey: [y.accessPolicyGroupListQueryKey, e],
      initialPageParam: void 0,
      queryFn: async ({ pageParam: t }) => {
        let n = await s[20250527].GET(`/access-policy-groups/`, {
          params: {
            query: {
              cursor: t,
              query: e?.query,
              "connected-service": e?.connectedService
                ? [e.connectedService]
                : void 0
            }
          }
        });
        if (!n.data) throw new o(500, `No data returned`, ``);
        return n.data;
      },
      getNextPageParam: e => e?.cursor
    }),
  u = e(t(), 1),
  d = n({ query: ``, connectedService: ``, selectedItemIds: new Set() });
function f() {
  let e = r(d, e => e.query),
    t = r(d, e => e.connectedService);
  return (0, u.useMemo)(() => ({ query: e, connectedService: t }), [e, t]);
}
function p() {
  return r(d, e => e.selectedItemIds);
}
function m(e) {
  d.setState(t => ({ ...t, query: e }));
}
function h(e) {
  d.setState(t => ({ ...t, connectedService: e }));
}
function g(e) {
  d.setState(t => ({ ...t, selectedItemIds: e }));
}
var _ = () => {
  let e = f();
  return l({
    query: e.query || void 0,
    connectedService: e.connectedService || void 0
  });
};
function v() {
  let e = a(_()),
    t = p();
  return (e.data?.pages.flatMap(e => e.items) ?? []).filter(e => t.has(e.id));
}
var y = class e {
  queryClient;
  constructor(e) {
    this.queryClient = e;
  }
  static accessPolicyGroupListQueryKey = `access-policy-groups`;
  static accessPolicyGroupCountStatisticsQueryKey = [
    `statistics`,
    `access-policy-groups-count`
  ];
  static accessPolicyGroupDetailsQueryKey = e => [`access-policy-group`, e];
  addedNewAccessPolicyGroup() {
    this.queryClient.invalidateQueries({
      queryKey: [e.accessPolicyGroupListQueryKey]
    }),
      this.queryClient.invalidateQueries({
        queryKey: e.accessPolicyGroupCountStatisticsQueryKey
      });
  }
  editedAccessPolicyGroups(t) {
    for (let n of t)
      this.queryClient.invalidateQueries({
        queryKey: e.accessPolicyGroupDetailsQueryKey(n)
      });
    this.queryClient.invalidateQueries({
      queryKey: [e.accessPolicyGroupListQueryKey]
    });
  }
  deletedAccessPolicyGroups(t) {
    for (let n of t)
      this.queryClient.removeQueries({
        queryKey: e.accessPolicyGroupDetailsQueryKey(n)
      });
    this.queryClient.invalidateQueries({
      queryKey: [e.accessPolicyGroupListQueryKey]
    }),
      this.queryClient.invalidateQueries({
        queryKey: e.accessPolicyGroupCountStatisticsQueryKey
      }),
      this.queryClient.invalidateQueries({
        queryKey: [c.userDetailsBaseQueryKey]
      }),
      this.queryClient.invalidateQueries({ queryKey: [c.userListQueryKey] }),
      d.setState(e => {
        let n = new Set(e.selectedItemIds);
        for (let e of t) n.delete(e);
        return { ...e, selectedItemIds: n };
      });
  }
};
export { v as a, p as c, g as i, l, h as n, _ as o, m as r, f as s, y as t };
//# sourceMappingURL=AccessPolicyGroupQueryInvalidationService-BptqnVGp.js.map
