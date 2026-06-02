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
      (e._sentryDebugIds[t] = `887cdd1a-6c89-4047-a11a-b231b28c3235`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-887cdd1a-6c89-4047-a11a-b231b28c3235`));
  } catch {}
})();
import { n as e, t } from "./useSelector-BHGd-NLI.js";
import { n, t as r } from "./useInfiniteQuery-BNYRayDO.js";
import { p as i } from "./tryCatch-DoneU56x.js";
import { t as a } from "./openapi-BoP2ijDa.js";
var o = e =>
    n({
      queryKey: [p.accessPolicyTemplateListQueryKey, e],
      queryFn: async ({ pageParam: t }) => {
        let n = await a[20250527].GET(`/configuration/macros/`, {
          params: { query: { type: [`named`], cursor: t, ...e.query } }
        });
        if (!n.data)
          throw new i(
            n.response.status,
            n.response.statusText,
            n.response.body
          );
        return n.data;
      },
      getNextPageParam: e => e.cursor,
      initialPageParam: void 0
    }),
  s = e({ query: ``, selectedItemIds: new Set() });
function c() {
  return t(s, e => e.query);
}
function l() {
  return t(s, e => e.selectedItemIds);
}
function u(e) {
  s.setState(t => ({ ...t, query: e }));
}
function d() {
  let e = r(o({ query: { query: c() } })),
    t = l();
  return (e.data?.pages.flatMap(e => e.items) ?? []).filter(e => t.has(e.name));
}
function f(e) {
  s.setState(t => ({ ...t, selectedItemIds: e }));
}
var p = class e {
  queryClient;
  constructor(e) {
    this.queryClient = e;
  }
  static accessPolicyTemplateListQueryKey = `access-policy-template-list`;
  static accessPolicyTemplateCountStatisticsQueryKey = [
    `statistics`,
    `access-policy-template-count`
  ];
  static accessPolicyTemplateDetailsQueryKey = e => [`macro`, e];
  async addedNewAccessPolicyTemplate() {
    let t = [];
    t.push(
      this.queryClient.invalidateQueries({
        queryKey: [e.accessPolicyTemplateListQueryKey]
      })
    ),
      t.push(
        this.queryClient.invalidateQueries({
          queryKey: e.accessPolicyTemplateCountStatisticsQueryKey
        })
      ),
      await Promise.all(t);
  }
  async editedAccessPolicyTemplates(t) {
    let n = [];
    for (let r of t)
      n.push(
        this.queryClient.invalidateQueries({
          queryKey: e.accessPolicyTemplateDetailsQueryKey(r)
        })
      );
    n.push(
      this.queryClient.invalidateQueries({
        queryKey: [e.accessPolicyTemplateListQueryKey]
      })
    ),
      await Promise.all(n);
  }
  async deletedAccessPolicyTemplates(t) {
    for (let n of t)
      this.queryClient.removeQueries({
        queryKey: e.accessPolicyTemplateDetailsQueryKey(n)
      });
    let n = [];
    n.push(
      this.queryClient.invalidateQueries({
        queryKey: [e.accessPolicyTemplateListQueryKey]
      })
    ),
      n.push(
        this.queryClient.invalidateQueries({
          queryKey: e.accessPolicyTemplateCountStatisticsQueryKey
        })
      ),
      s.setState(e => {
        let n = new Set(e.selectedItemIds);
        for (let e of t) n.delete(e);
        return { ...e, selectedItemIds: n };
      }),
      await Promise.all(n);
  }
};
export { c as a, d as i, u as n, l as o, f as r, o as s, p as t };
//# sourceMappingURL=AccessPolicyTemplateQueryInvalidationService-nibHDXH0.js.map
