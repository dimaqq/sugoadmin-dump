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
      (e._sentryDebugIds[t] = `bef6fe8d-adb3-4a4d-9f2c-c928b43e8b1b`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-bef6fe8d-adb3-4a4d-9f2c-c928b43e8b1b`));
  } catch {}
})();
import { i as e, r as t } from "./query-YLEMyKxU.js";
import { f as n, t as r } from "./useBaseQuery-CmNYa2rB.js";
var i = class extends n {
  constructor(e, t) {
    super(e, t);
  }
  bindMethods() {
    super.bindMethods(),
      (this.fetchNextPage = this.fetchNextPage.bind(this)),
      (this.fetchPreviousPage = this.fetchPreviousPage.bind(this));
  }
  setOptions(e) {
    (e._type = `infinite`), super.setOptions(e);
  }
  getOptimisticResult(e) {
    return (e._type = `infinite`), super.getOptimisticResult(e);
  }
  fetchNextPage(e) {
    return this.fetch({ ...e, meta: { fetchMore: { direction: `forward` } } });
  }
  fetchPreviousPage(e) {
    return this.fetch({ ...e, meta: { fetchMore: { direction: `backward` } } });
  }
  createResult(n, r) {
    let { state: i } = n,
      a = super.createResult(n, r),
      { isFetching: o, isRefetching: s, isError: c, isRefetchError: l } = a,
      u = i.fetchMeta?.fetchMore?.direction,
      d = c && u === `forward`,
      f = o && u === `forward`,
      p = c && u === `backward`,
      m = o && u === `backward`;
    return {
      ...a,
      fetchNextPage: this.fetchNextPage,
      fetchPreviousPage: this.fetchPreviousPage,
      hasNextPage: t(r, i.data),
      hasPreviousPage: e(r, i.data),
      isFetchNextPageError: d,
      isFetchingNextPage: f,
      isFetchPreviousPageError: p,
      isFetchingPreviousPage: m,
      isRefetchError: l && !d && !p,
      isRefetching: s && !f && !m
    };
  }
};
function a(e) {
  return e;
}
function o(e, t) {
  return r(e, i, t);
}
export { a as n, o as t };
//# sourceMappingURL=useInfiniteQuery-BNYRayDO.js.map
