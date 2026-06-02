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
      (e._sentryDebugIds[t] = `a49e6465-cf3a-4953-a507-4e7e43cc89c8`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-a49e6465-cf3a-4953-a507-4e7e43cc89c8`));
  } catch {}
})();
import { a as e } from "./chunk-lcI27LjF.js";
import { t } from "./react-CLbAVnEV.js";
import { n, t as r } from "./useSelector-BHGd-NLI.js";
import { n as i, t as a } from "./useInfiniteQuery-BNYRayDO.js";
import { p as o } from "./tryCatch-DoneU56x.js";
import { t as s } from "./openapi-BoP2ijDa.js";
var c = (e = ``) =>
    i({
      queryKey: [g.browserPolicyGroupsQueryKey, e],
      initialPageParam: void 0,
      queryFn: async ({ pageParam: t }) => {
        let n = await s[20250527].GET(`/browser-policy-groups/`, {
          params: { query: { cursor: t, query: e || void 0 } }
        });
        if (!n.data) throw new o(500, `No data returned`, ``);
        return n.data;
      },
      getNextPageParam: e => e?.cursor
    }),
  l = e(t(), 1),
  u = n({ query: ``, selectedItemIds: new Set() });
function d() {
  return r(u, e => e.query);
}
function f() {
  return r(u, e => e.selectedItemIds);
}
function p() {
  let e = f(),
    t = a(c(d()));
  return (0, l.useMemo)(
    () =>
      (
        t.data?.pages.flatMap(e =>
          (e.items || []).map(e => ({
            id: e.id,
            display_name: e.display_name || ``
          }))
        ) ?? []
      ).filter(t => e.has(t.id)),
    [t.data, e]
  );
}
function m(e) {
  u.setState(t => ({ ...t, query: e }));
}
function h(e) {
  u.setState(t => ({ ...t, selectedItemIds: e }));
}
var g = class e {
  queryClient;
  constructor(e) {
    this.queryClient = e;
  }
  static browserPolicyGroupsQueryKey = `browser-policy-groups`;
  static browserPolicyGroupsCountQueryKey = [`browser-policy-groups`, `count`];
  static browserPolicyGroupDetailsQueryKey = e => [`browser-policy-group`, e];
  addedNewBrowserPolicyGroup() {
    this.queryClient.invalidateQueries({
      queryKey: [e.browserPolicyGroupsQueryKey]
    }),
      this.queryClient.invalidateQueries({
        queryKey: e.browserPolicyGroupsCountQueryKey
      });
  }
  editedBrowserPolicyGroups(t) {
    for (let n of t)
      this.queryClient.invalidateQueries({
        queryKey: e.browserPolicyGroupDetailsQueryKey(n)
      });
    this.queryClient.invalidateQueries({
      queryKey: [e.browserPolicyGroupsQueryKey]
    });
  }
  deletedBrowserPolicyGroups(t) {
    for (let n of t)
      this.queryClient.removeQueries({
        queryKey: e.browserPolicyGroupDetailsQueryKey(n)
      });
    this.queryClient.invalidateQueries({
      queryKey: [e.browserPolicyGroupsQueryKey]
    }),
      this.queryClient.invalidateQueries({
        queryKey: e.browserPolicyGroupsCountQueryKey
      }),
      u.setState(e => {
        let n = new Set(e.selectedItemIds);
        for (let e of t) n.delete(e);
        return { ...e, selectedItemIds: n };
      });
  }
};
export { f as a, d as i, m as n, p as o, h as r, c as s, g as t };
//# sourceMappingURL=BrowserPolicyGroupQueryInvalidationService-CnVo2feB.js.map
