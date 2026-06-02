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
      (e._sentryDebugIds[t] = `cef18be8-1b06-4bb8-9984-92cc17f96242`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-cef18be8-1b06-4bb8-9984-92cc17f96242`));
  } catch {}
})();
import { a as e } from "./chunk-lcI27LjF.js";
import { t } from "./react-CLbAVnEV.js";
import { t as n } from "./jsx-runtime-BZnDYRMH.js";
import {
  C as r,
  D as i,
  E as a,
  O as o,
  S as s,
  _ as c,
  c as l,
  k as u,
  l as d,
  m as f,
  n as p,
  u as m,
  w as h,
  x as g,
  y as _
} from "./query-YLEMyKxU.js";
var v = class extends u {
  constructor(e, t) {
    super(),
      (this.options = t),
      (this.#e = e),
      (this.#s = null),
      (this.#o = d()),
      this.bindMethods(),
      this.setOptions(t);
  }
  #e;
  #t = void 0;
  #n = void 0;
  #r = void 0;
  #i;
  #a;
  #o;
  #s;
  #c;
  #l;
  #u;
  #d;
  #f;
  #p;
  #m = new Set();
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    this.listeners.size === 1 &&
      (this.#t.addObserver(this),
      b(this.#t, this.options) ? this.#h() : this.updateResult(),
      this.#y());
  }
  onUnsubscribe() {
    this.hasListeners() || this.destroy();
  }
  shouldFetchOnReconnect() {
    return x(this.#t, this.options, this.options.refetchOnReconnect);
  }
  shouldFetchOnWindowFocus() {
    return x(this.#t, this.options, this.options.refetchOnWindowFocus);
  }
  destroy() {
    (this.listeners = new Set()),
      this.#b(),
      this.#x(),
      this.#t.removeObserver(this);
  }
  setOptions(e) {
    let t = this.options,
      n = this.#t;
    if (
      ((this.options = this.#e.defaultQueryOptions(e)),
      this.options.enabled !== void 0 &&
        typeof this.options.enabled != `boolean` &&
        typeof this.options.enabled != `function` &&
        typeof g(this.options.enabled, this.#t) != `boolean`)
    )
      throw Error(
        `Expected enabled to be a boolean or a callback that returns a boolean`
      );
    this.#S(),
      this.#t.setOptions(this.options),
      t._defaulted &&
        !r(this.options, t) &&
        this.#e
          .getQueryCache()
          .notify({
            type: `observerOptionsUpdated`,
            query: this.#t,
            observer: this
          });
    let i = this.hasListeners();
    i && S(this.#t, n, this.options, t) && this.#h(),
      this.updateResult(),
      i &&
        (this.#t !== n ||
          g(this.options.enabled, this.#t) !== g(t.enabled, this.#t) ||
          s(this.options.staleTime, this.#t) !== s(t.staleTime, this.#t)) &&
        this.#g();
    let a = this.#_();
    i &&
      (this.#t !== n ||
        g(this.options.enabled, this.#t) !== g(t.enabled, this.#t) ||
        a !== this.#p) &&
      this.#v(a);
  }
  getOptimisticResult(e) {
    let t = this.#e.getQueryCache().build(this.#e, e),
      n = this.createResult(t, e);
    return (
      w(this, n) &&
        ((this.#r = n), (this.#a = this.options), (this.#i = this.#t.state)),
      n
    );
  }
  getCurrentResult() {
    return this.#r;
  }
  trackResult(e, t) {
    return new Proxy(e, {
      get: (e, n) => (
        this.trackProp(n),
        t?.(n),
        n === `promise` &&
          (this.trackProp(`data`),
          !this.options.experimental_prefetchInRender &&
            this.#o.status === `pending` &&
            this.#o.reject(
              Error(`experimental_prefetchInRender feature flag is not enabled`)
            )),
        Reflect.get(e, n)
      )
    });
  }
  trackProp(e) {
    this.#m.add(e);
  }
  getCurrentQuery() {
    return this.#t;
  }
  refetch({ ...e } = {}) {
    return this.fetch({ ...e });
  }
  fetchOptimistic(e) {
    let t = this.#e.defaultQueryOptions(e),
      n = this.#e.getQueryCache().build(this.#e, t);
    return n.fetch().then(() => this.createResult(n, t));
  }
  fetch(e) {
    return this.#h({ ...e, cancelRefetch: e.cancelRefetch ?? !0 }).then(
      () => (this.updateResult(), this.#r)
    );
  }
  #h(e) {
    this.#S();
    let t = this.#t.fetch(this.options, e);
    return e?.throwOnError || (t = t.catch(c)), t;
  }
  #g() {
    this.#b();
    let e = s(this.options.staleTime, this.#t);
    if (m.isServer() || this.#r.isStale || !f(e)) return;
    let t = a(this.#r.dataUpdatedAt, e) + 1;
    this.#d = i.setTimeout(() => {
      this.#r.isStale || this.updateResult();
    }, t);
  }
  #_() {
    return (
      (typeof this.options.refetchInterval == `function`
        ? this.options.refetchInterval(this.#t)
        : this.options.refetchInterval) ?? !1
    );
  }
  #v(e) {
    this.#x(),
      (this.#p = e),
      !(
        m.isServer() ||
        g(this.options.enabled, this.#t) === !1 ||
        !f(this.#p) ||
        this.#p === 0
      ) &&
        (this.#f = i.setInterval(() => {
          (this.options.refetchIntervalInBackground || o.isFocused()) &&
            this.#h();
        }, this.#p));
  }
  #y() {
    this.#g(), this.#v(this.#_());
  }
  #b() {
    this.#d !== void 0 && (i.clearTimeout(this.#d), (this.#d = void 0));
  }
  #x() {
    this.#f !== void 0 && (i.clearInterval(this.#f), (this.#f = void 0));
  }
  createResult(e, t) {
    let n = this.#t,
      r = this.options,
      i = this.#r,
      a = this.#i,
      o = this.#a,
      s = e === n ? this.#n : e.state,
      { state: c } = e,
      l = { ...c },
      u = !1,
      f;
    if (t._optimisticResults) {
      let i = this.hasListeners(),
        a = !i && b(e, t),
        o = i && S(e, n, t, r);
      (a || o) && (l = { ...l, ...p(c.data, e.options) }),
        t._optimisticResults === `isRestoring` && (l.fetchStatus = `idle`);
    }
    let { error: m, errorUpdatedAt: h, status: v } = l;
    f = l.data;
    let y = !1;
    if (t.placeholderData !== void 0 && f === void 0 && v === `pending`) {
      let e;
      i?.isPlaceholderData && t.placeholderData === o?.placeholderData
        ? ((e = i.data), (y = !0))
        : (e =
            typeof t.placeholderData == `function`
              ? t.placeholderData(this.#u?.state.data, this.#u)
              : t.placeholderData),
        e !== void 0 && ((v = `success`), (f = _(i?.data, e, t)), (u = !0));
    }
    if (t.select && f !== void 0 && !y)
      if (i && f === a?.data && t.select === this.#c) f = this.#l;
      else
        try {
          (this.#c = t.select),
            (f = t.select(f)),
            (f = _(i?.data, f, t)),
            (this.#l = f),
            (this.#s = null);
        } catch (e) {
          this.#s = e;
        }
    this.#s && ((m = this.#s), (f = this.#l), (h = Date.now()), (v = `error`));
    let x = l.fetchStatus === `fetching`,
      w = v === `pending`,
      T = v === `error`,
      E = w && x,
      D = f !== void 0,
      O = {
        status: v,
        fetchStatus: l.fetchStatus,
        isPending: w,
        isSuccess: v === `success`,
        isError: T,
        isInitialLoading: E,
        isLoading: E,
        data: f,
        dataUpdatedAt: l.dataUpdatedAt,
        error: m,
        errorUpdatedAt: h,
        failureCount: l.fetchFailureCount,
        failureReason: l.fetchFailureReason,
        errorUpdateCount: l.errorUpdateCount,
        isFetched: e.isFetched(),
        isFetchedAfterMount:
          l.dataUpdateCount > s.dataUpdateCount ||
          l.errorUpdateCount > s.errorUpdateCount,
        isFetching: x,
        isRefetching: x && !w,
        isLoadingError: T && !D,
        isPaused: l.fetchStatus === `paused`,
        isPlaceholderData: u,
        isRefetchError: T && D,
        isStale: C(e, t),
        refetch: this.refetch,
        promise: this.#o,
        isEnabled: g(t.enabled, e) !== !1
      };
    if (this.options.experimental_prefetchInRender) {
      let t = O.data !== void 0,
        r = O.status === `error` && !t,
        i = e => {
          r ? e.reject(O.error) : t && e.resolve(O.data);
        },
        a = () => {
          i((this.#o = O.promise = d()));
        },
        o = this.#o;
      switch (o.status) {
        case `pending`:
          e.queryHash === n.queryHash && i(o);
          break;
        case `fulfilled`:
          (r || O.data !== o.value) && a();
          break;
        case `rejected`:
          (!r || O.error !== o.reason) && a();
          break;
      }
    }
    return O;
  }
  updateResult() {
    let e = this.#r,
      t = this.createResult(this.#t, this.options);
    (this.#i = this.#t.state),
      (this.#a = this.options),
      this.#i.data !== void 0 && (this.#u = this.#t),
      !r(t, e) &&
        ((this.#r = t),
        this.#C({
          listeners: (() => {
            if (!e) return !0;
            let { notifyOnChangeProps: t } = this.options,
              n = typeof t == `function` ? t() : t;
            if (n === `all` || (!n && !this.#m.size)) return !0;
            let r = new Set(n ?? this.#m);
            return (
              this.options.throwOnError && r.add(`error`),
              Object.keys(this.#r).some(t => {
                let n = t;
                return this.#r[n] !== e[n] && r.has(n);
              })
            );
          })()
        }));
  }
  #S() {
    let e = this.#e.getQueryCache().build(this.#e, this.options);
    if (e === this.#t) return;
    let t = this.#t;
    (this.#t = e),
      (this.#n = e.state),
      this.hasListeners() && (t?.removeObserver(this), e.addObserver(this));
  }
  onQueryUpdate() {
    this.updateResult(), this.hasListeners() && this.#y();
  }
  #C(e) {
    l.batch(() => {
      e.listeners &&
        this.listeners.forEach(e => {
          e(this.#r);
        }),
        this.#e
          .getQueryCache()
          .notify({ query: this.#t, type: `observerResultsUpdated` });
    });
  }
};
function y(e, t) {
  return (
    g(t.enabled, e) !== !1 &&
    e.state.data === void 0 &&
    !(e.state.status === `error` && g(t.retryOnMount, e) === !1)
  );
}
function b(e, t) {
  return y(e, t) || (e.state.data !== void 0 && x(e, t, t.refetchOnMount));
}
function x(e, t, n) {
  if (g(t.enabled, e) !== !1 && s(t.staleTime, e) !== `static`) {
    let r = typeof n == `function` ? n(e) : n;
    return r === `always` || (r !== !1 && C(e, t));
  }
  return !1;
}
function S(e, t, n, r) {
  return (
    (e !== t || g(r.enabled, e) === !1) &&
    (!n.suspense || e.state.status !== `error`) &&
    C(e, n)
  );
}
function C(e, t) {
  return g(t.enabled, e) !== !1 && e.isStaleByTime(s(t.staleTime, e));
}
function w(e, t) {
  return !r(e.getCurrentResult(), t);
}
var T = e(t(), 1),
  E = n(),
  D = T.createContext(void 0),
  O = e => {
    let t = T.useContext(D);
    if (e) return e;
    if (!t)
      throw Error(`No QueryClient set, use QueryClientProvider to set one`);
    return t;
  },
  k = ({ client: e, children: t }) => (
    T.useEffect(
      () => (
        e.mount(),
        () => {
          e.unmount();
        }
      ),
      [e]
    ),
    (0, E.jsx)(D.Provider, { value: e, children: t })
  ),
  A = T.createContext(!1),
  j = () => T.useContext(A);
A.Provider;
function M() {
  let e = !1;
  return {
    clearReset: () => {
      e = !1;
    },
    reset: () => {
      e = !0;
    },
    isReset: () => e
  };
}
var N = T.createContext(M()),
  P = () => T.useContext(N),
  F = (e, t, n) => {
    let r =
      n?.state.error && typeof e.throwOnError == `function`
        ? h(e.throwOnError, [n.state.error, n])
        : e.throwOnError;
    (e.suspense || e.experimental_prefetchInRender || r) &&
      (t.isReset() || (e.retryOnMount = !1));
  },
  I = e => {
    T.useEffect(() => {
      e.clearReset();
    }, [e]);
  },
  L = ({
    result: e,
    errorResetBoundary: t,
    throwOnError: n,
    query: r,
    suspense: i
  }) =>
    e.isError &&
    !t.isReset() &&
    !e.isFetching &&
    r &&
    ((i && e.data === void 0) || h(n, [e.error, r])),
  R = e => {
    if (e.suspense) {
      let t = 1e3,
        n = e => (e === `static` ? e : Math.max(e ?? t, t)),
        r = e.staleTime;
      (e.staleTime = typeof r == `function` ? (...e) => n(r(...e)) : n(r)),
        typeof e.gcTime == `number` && (e.gcTime = Math.max(e.gcTime, t));
    }
  },
  z = (e, t) => e.isLoading && e.isFetching && !t,
  B = (e, t) => e?.suspense && t.isPending,
  V = (e, t, n) =>
    t.fetchOptimistic(e).catch(() => {
      n.clearReset();
    });
function H(e, t, n) {
  let r = j(),
    i = P(),
    a = O(n),
    o = a.defaultQueryOptions(e);
  a.getDefaultOptions().queries?._experimental_beforeQuery?.(o);
  let s = a.getQueryCache().get(o.queryHash);
  (o._optimisticResults = r ? `isRestoring` : `optimistic`),
    R(o),
    F(o, i, s),
    I(i);
  let u = !a.getQueryCache().get(o.queryHash),
    [d] = T.useState(() => new t(a, o)),
    f = d.getOptimisticResult(o),
    p = !r && e.subscribed !== !1;
  if (
    (T.useSyncExternalStore(
      T.useCallback(
        e => {
          let t = p ? d.subscribe(l.batchCalls(e)) : c;
          return d.updateResult(), t;
        },
        [d, p]
      ),
      () => d.getCurrentResult(),
      () => d.getCurrentResult()
    ),
    T.useEffect(() => {
      d.setOptions(o);
    }, [o, d]),
    B(o, f))
  )
    throw V(o, d, i);
  if (
    L({
      result: f,
      errorResetBoundary: i,
      throwOnError: o.throwOnError,
      query: s,
      suspense: o.suspense
    })
  )
    throw f.error;
  return (
    a.getDefaultOptions().queries?._experimental_afterQuery?.(o, f),
    o.experimental_prefetchInRender &&
      !m.isServer() &&
      z(f, r) &&
      (u ? V(o, d, i) : s?.promise)?.catch(c).finally(() => {
        d.updateResult();
      }),
    o.notifyOnChangeProps ? f : d.trackResult(f)
  );
}
export {
  F as a,
  P as c,
  O as d,
  v as f,
  B as i,
  j as l,
  R as n,
  L as o,
  V as r,
  I as s,
  H as t,
  k as u
};
//# sourceMappingURL=useBaseQuery-CmNYa2rB.js.map
