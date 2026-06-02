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
      (e._sentryDebugIds[t] = `354c5d89-f93d-4691-92e9-ac10fa047e35`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-354c5d89-f93d-4691-92e9-ac10fa047e35`));
  } catch {}
})();
import { l as e } from "./const-CEI1nPIs.js";
import {
  T as t,
  _ as n,
  c as r,
  g as i,
  x as a
} from "./useSelector-BHGd-NLI.js";
import {
  O as o,
  S as s,
  T as c,
  _ as l,
  a as u,
  c as d,
  d as f,
  f as p,
  g as m,
  h as ee,
  k as te,
  o as ne,
  p as re,
  s as ie,
  t as h,
  v as ae
} from "./query-YLEMyKxU.js";
var oe = class extends u {
  #e;
  #t;
  #n;
  #r;
  constructor(e) {
    super(),
      (this.#e = e.client),
      (this.mutationId = e.mutationId),
      (this.#n = e.mutationCache),
      (this.#t = []),
      (this.state = e.state || se()),
      this.setOptions(e.options),
      this.scheduleGc();
  }
  setOptions(e) {
    (this.options = e), this.updateGcTime(this.options.gcTime);
  }
  get meta() {
    return this.options.meta;
  }
  addObserver(e) {
    this.#t.includes(e) ||
      (this.#t.push(e),
      this.clearGcTimeout(),
      this.#n.notify({ type: `observerAdded`, mutation: this, observer: e }));
  }
  removeObserver(e) {
    (this.#t = this.#t.filter(t => t !== e)),
      this.scheduleGc(),
      this.#n.notify({ type: `observerRemoved`, mutation: this, observer: e });
  }
  optionalRemove() {
    this.#t.length ||
      (this.state.status === `pending`
        ? this.scheduleGc()
        : this.#n.remove(this));
  }
  continue() {
    return this.#r?.continue() ?? this.execute(this.state.variables);
  }
  async execute(e) {
    let t = () => {
        this.#i({ type: `continue` });
      },
      n = {
        client: this.#e,
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
    this.#r = ne({
      fn: () =>
        this.options.mutationFn
          ? this.options.mutationFn(e, n)
          : Promise.reject(Error(`No mutationFn found`)),
      onFail: (e, t) => {
        this.#i({ type: `failed`, failureCount: e, error: t });
      },
      onPause: () => {
        this.#i({ type: `pause` });
      },
      onContinue: t,
      retry: this.options.retry ?? 0,
      retryDelay: this.options.retryDelay,
      networkMode: this.options.networkMode,
      canRun: () => this.#n.canRun(this)
    });
    let r = this.state.status === `pending`,
      i = !this.#r.canStart();
    try {
      if (r) t();
      else {
        this.#i({ type: `pending`, variables: e, isPaused: i }),
          this.#n.config.onMutate &&
            (await this.#n.config.onMutate(e, this, n));
        let t = await this.options.onMutate?.(e, n);
        t !== this.state.context &&
          this.#i({ type: `pending`, context: t, variables: e, isPaused: i });
      }
      let a = await this.#r.start();
      return (
        await this.#n.config.onSuccess?.(a, e, this.state.context, this, n),
        await this.options.onSuccess?.(a, e, this.state.context, n),
        await this.#n.config.onSettled?.(
          a,
          null,
          this.state.variables,
          this.state.context,
          this,
          n
        ),
        await this.options.onSettled?.(a, null, e, this.state.context, n),
        this.#i({ type: `success`, data: a }),
        a
      );
    } catch (t) {
      try {
        await this.#n.config.onError?.(t, e, this.state.context, this, n);
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await this.options.onError?.(t, e, this.state.context, n);
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await this.#n.config.onSettled?.(
          void 0,
          t,
          this.state.variables,
          this.state.context,
          this,
          n
        );
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await this.options.onSettled?.(void 0, t, e, this.state.context, n);
      } catch (e) {
        Promise.reject(e);
      }
      throw (this.#i({ type: `error`, error: t }), t);
    } finally {
      this.#n.runNext(this);
    }
  }
  #i(e) {
    let t = t => {
      switch (e.type) {
        case `failed`:
          return { ...t, failureCount: e.failureCount, failureReason: e.error };
        case `pause`:
          return { ...t, isPaused: !0 };
        case `continue`:
          return { ...t, isPaused: !1 };
        case `pending`:
          return {
            ...t,
            context: e.context,
            data: void 0,
            failureCount: 0,
            failureReason: null,
            error: null,
            isPaused: e.isPaused,
            status: `pending`,
            variables: e.variables,
            submittedAt: Date.now()
          };
        case `success`:
          return {
            ...t,
            data: e.data,
            failureCount: 0,
            failureReason: null,
            error: null,
            status: `success`,
            isPaused: !1
          };
        case `error`:
          return {
            ...t,
            data: void 0,
            error: e.error,
            failureCount: t.failureCount + 1,
            failureReason: e.error,
            isPaused: !1,
            status: `error`
          };
      }
    };
    (this.state = t(this.state)),
      d.batch(() => {
        this.#t.forEach(t => {
          t.onMutationUpdate(e);
        }),
          this.#n.notify({ mutation: this, type: `updated`, action: e });
      });
  }
};
function se() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: `idle`,
    variables: void 0,
    submittedAt: 0
  };
}
var ce = class extends te {
  constructor(e = {}) {
    super(),
      (this.config = e),
      (this.#e = new Set()),
      (this.#t = new Map()),
      (this.#n = 0);
  }
  #e;
  #t;
  #n;
  build(e, t, n) {
    let r = new oe({
      client: e,
      mutationCache: this,
      mutationId: ++this.#n,
      options: e.defaultMutationOptions(t),
      state: n
    });
    return this.add(r), r;
  }
  add(e) {
    this.#e.add(e);
    let t = g(e);
    if (typeof t == `string`) {
      let n = this.#t.get(t);
      n ? n.push(e) : this.#t.set(t, [e]);
    }
    this.notify({ type: `added`, mutation: e });
  }
  remove(e) {
    if (this.#e.delete(e)) {
      let t = g(e);
      if (typeof t == `string`) {
        let n = this.#t.get(t);
        if (n)
          if (n.length > 1) {
            let t = n.indexOf(e);
            t !== -1 && n.splice(t, 1);
          } else n[0] === e && this.#t.delete(t);
      }
    }
    this.notify({ type: `removed`, mutation: e });
  }
  canRun(e) {
    let t = g(e);
    if (typeof t == `string`) {
      let n = this.#t.get(t)?.find(e => e.state.status === `pending`);
      return !n || n === e;
    } else return !0;
  }
  runNext(e) {
    let t = g(e);
    return typeof t == `string`
      ? this.#t
          .get(t)
          ?.find(t => t !== e && t.state.isPaused)
          ?.continue() ?? Promise.resolve()
      : Promise.resolve();
  }
  clear() {
    d.batch(() => {
      this.#e.forEach(e => {
        this.notify({ type: `removed`, mutation: e });
      }),
        this.#e.clear(),
        this.#t.clear();
    });
  }
  getAll() {
    return Array.from(this.#e);
  }
  find(e) {
    let t = { exact: !0, ...e };
    return this.getAll().find(e => ee(t, e));
  }
  findAll(e = {}) {
    return this.getAll().filter(t => ee(e, t));
  }
  notify(e) {
    d.batch(() => {
      this.listeners.forEach(t => {
        t(e);
      });
    });
  }
  resumePausedMutations() {
    let e = this.getAll().filter(e => e.state.isPaused);
    return d.batch(() => Promise.all(e.map(e => e.continue().catch(l))));
  }
};
function g(e) {
  return e.options.scope?.id;
}
var le = class extends te {
    constructor(e = {}) {
      super(), (this.config = e), (this.#e = new Map());
    }
    #e;
    build(e, t, n) {
      let r = t.queryKey,
        i = t.queryHash ?? re(r, t),
        a = this.get(i);
      return (
        a ||
          ((a = new h({
            client: e,
            queryKey: r,
            queryHash: i,
            options: e.defaultQueryOptions(t),
            state: n,
            defaultOptions: e.getQueryDefaults(r)
          })),
          this.add(a)),
        a
      );
    }
    add(e) {
      this.#e.has(e.queryHash) ||
        (this.#e.set(e.queryHash, e), this.notify({ type: `added`, query: e }));
    }
    remove(e) {
      let t = this.#e.get(e.queryHash);
      t &&
        (e.destroy(),
        t === e && this.#e.delete(e.queryHash),
        this.notify({ type: `removed`, query: e }));
    }
    clear() {
      d.batch(() => {
        this.getAll().forEach(e => {
          this.remove(e);
        });
      });
    }
    get(e) {
      return this.#e.get(e);
    }
    getAll() {
      return [...this.#e.values()];
    }
    find(e) {
      let t = { exact: !0, ...e };
      return this.getAll().find(e => m(t, e));
    }
    findAll(e = {}) {
      let t = this.getAll();
      return Object.keys(e).length > 0 ? t.filter(t => m(e, t)) : t;
    }
    notify(e) {
      d.batch(() => {
        this.listeners.forEach(t => {
          t(e);
        });
      });
    }
    onFocus() {
      d.batch(() => {
        this.getAll().forEach(e => {
          e.onFocus();
        });
      });
    }
    onOnline() {
      d.batch(() => {
        this.getAll().forEach(e => {
          e.onOnline();
        });
      });
    }
  },
  ue = class {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    #o;
    #s;
    constructor(e = {}) {
      (this.#e = e.queryCache || new le()),
        (this.#t = e.mutationCache || new ce()),
        (this.#n = e.defaultOptions || {}),
        (this.#r = new Map()),
        (this.#i = new Map()),
        (this.#a = 0);
    }
    mount() {
      this.#a++,
        this.#a === 1 &&
          ((this.#o = o.subscribe(async e => {
            e && (await this.resumePausedMutations(), this.#e.onFocus());
          })),
          (this.#s = ie.subscribe(async e => {
            e && (await this.resumePausedMutations(), this.#e.onOnline());
          })));
    }
    unmount() {
      this.#a--,
        this.#a === 0 &&
          (this.#o?.(), (this.#o = void 0), this.#s?.(), (this.#s = void 0));
    }
    isFetching(e) {
      return this.#e.findAll({ ...e, fetchStatus: `fetching` }).length;
    }
    isMutating(e) {
      return this.#t.findAll({ ...e, status: `pending` }).length;
    }
    getQueryData(e) {
      let t = this.defaultQueryOptions({ queryKey: e });
      return this.#e.get(t.queryHash)?.state.data;
    }
    ensureQueryData(e) {
      let t = this.defaultQueryOptions(e),
        n = this.#e.build(this, t),
        r = n.state.data;
      return r === void 0
        ? this.fetchQuery(e)
        : (e.revalidateIfStale &&
            n.isStaleByTime(s(t.staleTime, n)) &&
            this.prefetchQuery(t),
          Promise.resolve(r));
    }
    getQueriesData(e) {
      return this.#e.findAll(e).map(({ queryKey: e, state: t }) => [e, t.data]);
    }
    setQueryData(e, t, n) {
      let r = this.defaultQueryOptions({ queryKey: e }),
        i = this.#e.get(r.queryHash)?.state.data,
        a = f(t, i);
      if (a !== void 0)
        return this.#e.build(this, r).setData(a, { ...n, manual: !0 });
    }
    setQueriesData(e, t, n) {
      return d.batch(() =>
        this.#e
          .findAll(e)
          .map(({ queryKey: e }) => [e, this.setQueryData(e, t, n)])
      );
    }
    getQueryState(e) {
      let t = this.defaultQueryOptions({ queryKey: e });
      return this.#e.get(t.queryHash)?.state;
    }
    removeQueries(e) {
      let t = this.#e;
      d.batch(() => {
        t.findAll(e).forEach(e => {
          t.remove(e);
        });
      });
    }
    resetQueries(e, t) {
      let n = this.#e;
      return d.batch(
        () => (
          n.findAll(e).forEach(e => {
            e.reset();
          }),
          this.refetchQueries({ type: `active`, ...e }, t)
        )
      );
    }
    cancelQueries(e, t = {}) {
      let n = { revert: !0, ...t },
        r = d.batch(() => this.#e.findAll(e).map(e => e.cancel(n)));
      return Promise.all(r)
        .then(l)
        .catch(l);
    }
    invalidateQueries(e, t = {}) {
      return d.batch(
        () => (
          this.#e.findAll(e).forEach(e => {
            e.invalidate();
          }),
          e?.refetchType === `none`
            ? Promise.resolve()
            : this.refetchQueries(
                { ...e, type: e?.refetchType ?? e?.type ?? `active` },
                t
              )
        )
      );
    }
    refetchQueries(e, t = {}) {
      let n = { ...t, cancelRefetch: t.cancelRefetch ?? !0 },
        r = d.batch(() =>
          this.#e
            .findAll(e)
            .filter(e => !e.isDisabled() && !e.isStatic())
            .map(e => {
              let t = e.fetch(void 0, n);
              return (
                n.throwOnError || (t = t.catch(l)),
                e.state.fetchStatus === `paused` ? Promise.resolve() : t
              );
            })
        );
      return Promise.all(r).then(l);
    }
    fetchQuery(e) {
      let t = this.defaultQueryOptions(e);
      t.retry === void 0 && (t.retry = !1);
      let n = this.#e.build(this, t);
      return n.isStaleByTime(s(t.staleTime, n))
        ? n.fetch(t)
        : Promise.resolve(n.state.data);
    }
    prefetchQuery(e) {
      return this.fetchQuery(e)
        .then(l)
        .catch(l);
    }
    fetchInfiniteQuery(e) {
      return (e._type = `infinite`), this.fetchQuery(e);
    }
    prefetchInfiniteQuery(e) {
      return this.fetchInfiniteQuery(e)
        .then(l)
        .catch(l);
    }
    ensureInfiniteQueryData(e) {
      return (e._type = `infinite`), this.ensureQueryData(e);
    }
    resumePausedMutations() {
      return ie.isOnline()
        ? this.#t.resumePausedMutations()
        : Promise.resolve();
    }
    getQueryCache() {
      return this.#e;
    }
    getMutationCache() {
      return this.#t;
    }
    getDefaultOptions() {
      return this.#n;
    }
    setDefaultOptions(e) {
      this.#n = e;
    }
    setQueryDefaults(e, t) {
      this.#r.set(p(e), { queryKey: e, defaultOptions: t });
    }
    getQueryDefaults(e) {
      let t = [...this.#r.values()],
        n = {};
      return (
        t.forEach(t => {
          ae(e, t.queryKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    setMutationDefaults(e, t) {
      this.#i.set(p(e), { mutationKey: e, defaultOptions: t });
    }
    getMutationDefaults(e) {
      let t = [...this.#i.values()],
        n = {};
      return (
        t.forEach(t => {
          ae(e, t.mutationKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    defaultQueryOptions(e) {
      if (e._defaulted) return e;
      let t = {
        ...this.#n.queries,
        ...this.getQueryDefaults(e.queryKey),
        ...e,
        _defaulted: !0
      };
      return (
        (t.queryHash ||= re(t.queryKey, t)),
        t.refetchOnReconnect === void 0 &&
          (t.refetchOnReconnect = t.networkMode !== `always`),
        t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
        !t.networkMode && t.persister && (t.networkMode = `offlineFirst`),
        t.queryFn === c && (t.enabled = !1),
        t
      );
    }
    defaultMutationOptions(e) {
      return e?._defaulted
        ? e
        : {
            ...this.#n.mutations,
            ...(e?.mutationKey && this.getMutationDefaults(e.mutationKey)),
            ...e,
            _defaulted: !0
          };
    }
    clear() {
      this.#e.clear(), this.#t.clear();
    }
  };
function de(e) {
  return e;
}
var fe = n({
    detail: r(
      n({
        loc: a()
          .or(i())
          .array(),
        msg: a(),
        type: a(),
        ctx: t().optional()
      })
    )
  }),
  pe = class extends Error {
    constructor(e, t, n) {
      super(`Request failed with status code ${e} ${t}: ${JSON.stringify(n)}`),
        (this.status = e),
        (this.statusText = t),
        (this.body = n);
    }
    status;
    statusText;
    body;
  };
function me(e) {
  return e instanceof pe;
}
function he(e) {
  return fe.safeParse(e.body).success;
}
var ge = new ue({
    defaultOptions: {
      queries: {
        staleTime: 30 * 1e3,
        retry(e, t) {
          return me(t) &&
            [400, 404, 405, 406, 410, 411, 413, 414, 415, 416, 422].includes(
              t.status
            )
            ? !1
            : e < 3;
        }
      }
    }
  }),
  _e;
(typeof navigator > `u` ||
  !navigator.userAgent?.startsWith?.(`Mozilla/5.0 `)) &&
  (_e = `oauth4webapi/v3.8.5`);
function _(e, t) {
  if (e == null) return !1;
  try {
    return (
      e instanceof t ||
      Object.getPrototypeOf(e)[Symbol.toStringTag] ===
        t.prototype[Symbol.toStringTag]
    );
  } catch {
    return !1;
  }
}
var v = `ERR_INVALID_ARG_VALUE`,
  y = `ERR_INVALID_ARG_TYPE`;
function b(e, t, n) {
  let r = TypeError(e, { cause: n });
  return Object.assign(r, { code: t }), r;
}
var x = Symbol(),
  ve = Symbol(),
  ye = Symbol(),
  S = Symbol(),
  C = Symbol(),
  be = new TextEncoder(),
  xe = new TextDecoder();
function Se(e) {
  return typeof e == `string` ? be.encode(e) : xe.decode(e);
}
var Ce;
if (Uint8Array.prototype.toBase64)
  Ce = e => (
    e instanceof ArrayBuffer && (e = new Uint8Array(e)),
    e.toBase64({ alphabet: `base64url`, omitPadding: !0 })
  );
else {
  let e = 32768;
  Ce = t => {
    t instanceof ArrayBuffer && (t = new Uint8Array(t));
    let n = [];
    for (let r = 0; r < t.byteLength; r += e)
      n.push(String.fromCharCode.apply(null, t.subarray(r, r + e)));
    return btoa(n.join(``))
      .replace(/=/g, ``)
      .replace(/\+/g, `-`)
      .replace(/\//g, `_`);
  };
}
var we = Uint8Array.fromBase64
  ? e => {
      try {
        return Uint8Array.fromBase64(e, { alphabet: `base64url` });
      } catch (e) {
        throw b(`The input to be decoded is not correctly encoded.`, v, e);
      }
    }
  : e => {
      try {
        let t = atob(
            e
              .replace(/-/g, `+`)
              .replace(/_/g, `/`)
              .replace(/\s/g, ``)
          ),
          n = new Uint8Array(t.length);
        for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
        return n;
      } catch (e) {
        throw b(`The input to be decoded is not correctly encoded.`, v, e);
      }
    };
function w(e) {
  return typeof e == `string` ? we(e) : Ce(e);
}
var T = class extends Error {
    code;
    constructor(e, t) {
      super(e, t),
        (this.name = this.constructor.name),
        (this.code = Lt),
        Error.captureStackTrace?.(this, this.constructor);
    }
  },
  Te = class extends Error {
    code;
    constructor(e, t) {
      super(e, t),
        (this.name = this.constructor.name),
        t?.code && (this.code = t?.code),
        Error.captureStackTrace?.(this, this.constructor);
    }
  };
function E(e, t, n) {
  return new Te(e, { code: t, cause: n });
}
function D(e) {
  return !(typeof e != `object` || !e || Array.isArray(e));
}
function O(e) {
  _(e, Headers) && (e = Object.fromEntries(e.entries()));
  let t = new Headers(e ?? {});
  if (
    (_e && !t.has(`user-agent`) && t.set(`user-agent`, _e),
    t.has(`authorization`))
  )
    throw b(
      `"options.headers" must not include the "authorization" header name`,
      v
    );
  return t;
}
function Ee(e, t) {
  if (t !== void 0) {
    if (
      (typeof t == `function` && (t = t(e.href)), !(t instanceof AbortSignal))
    )
      throw b(
        `"options.signal" must return or be an instance of AbortSignal`,
        y
      );
    return t;
  }
}
function De(e) {
  return e.includes(`//`) ? e.replace(`//`, `/`) : e;
}
function Oe(e, t, n = !1) {
  return (
    e.pathname === `/`
      ? (e.pathname = t)
      : (e.pathname = De(
          `${t}/${n ? e.pathname : e.pathname.replace(/(\/)$/, ``)}`
        )),
    e
  );
}
function ke(e, t) {
  return (e.pathname = De(`${e.pathname}/${t}`)), e;
}
async function Ae(e, t, n, r) {
  if (!(e instanceof URL)) throw b(`"${t}" must be an instance of URL`, y);
  F(e, r?.[x] !== !0);
  let i = n(new URL(e.href)),
    a = O(r?.headers);
  return (
    a.set(`accept`, `application/json`),
    (r?.[S] || fetch)(i.href, {
      body: void 0,
      headers: Object.fromEntries(a.entries()),
      method: `GET`,
      redirect: `manual`,
      signal: Ee(i, r?.signal)
    })
  );
}
async function je(e, t) {
  return Ae(
    e,
    `issuerIdentifier`,
    e => {
      switch (t?.algorithm) {
        case void 0:
        case `oidc`:
          ke(e, `.well-known/openid-configuration`);
          break;
        case `oauth2`:
          Oe(e, `.well-known/oauth-authorization-server`);
          break;
        default:
          throw b(
            `"options.algorithm" must be "oidc" (default), or "oauth2"`,
            v
          );
      }
      return e;
    },
    t
  );
}
function k(e, t, n, r, i) {
  try {
    if (typeof e != `number` || !Number.isFinite(e))
      throw b(`${n} must be a number`, y, i);
    if (e > 0) return;
    if (t) {
      if (e !== 0) throw b(`${n} must be a non-negative number`, v, i);
      return;
    }
    throw b(`${n} must be a positive number`, v, i);
  } catch (e) {
    throw r ? E(e.message, r, i) : e;
  }
}
function A(e, t, n, r) {
  try {
    if (typeof e != `string`) throw b(`${t} must be a string`, y, r);
    if (e.length === 0) throw b(`${t} must not be empty`, v, r);
  } catch (e) {
    throw n ? E(e.message, n, r) : e;
  }
}
async function Me(e, t) {
  let n = e;
  if (!(n instanceof URL) && n !== rn)
    throw b(`"expectedIssuerIdentifier" must be an instance of URL`, y);
  if (!_(t, Response)) throw b(`"response" must be an instance of Response`, y);
  if (t.status !== 200)
    throw E(
      `"response" is not a conform Authorization Server Metadata response (unexpected HTTP status code)`,
      Ht,
      t
    );
  Jt(t);
  let r = await nn(t);
  if (
    (A(r.issuer, `"response" body "issuer" property`, R, { body: r }),
    n !== rn && new URL(r.issuer).href !== n.href)
  )
    throw E(
      `"response" body "issuer" property does not match the expected value`,
      Gt,
      { expected: n.href, body: r, attribute: `issuer` }
    );
  return r;
}
function Ne(e) {
  Fe(e, `application/json`);
}
function Pe(e, ...t) {
  let n = `"response" content-type must be `;
  if (t.length > 2) {
    let e = t.pop();
    n += `${t.join(`, `)}, or ${e}`;
  } else t.length === 2 ? (n += `${t[0]} or ${t[1]}`) : (n += t[0]);
  return E(n, Vt, e);
}
function Fe(e, t) {
  if (L(e) !== t) throw Pe(e, t);
}
function Ie() {
  return w(crypto.getRandomValues(new Uint8Array(32)));
}
function Le() {
  return Ie();
}
function Re() {
  return Ie();
}
async function ze(e) {
  return A(e, `codeVerifier`), w(await crypto.subtle.digest(`SHA-256`, Se(e)));
}
function j(e) {
  let t = e?.[ve];
  return typeof t == `number` && Number.isFinite(t) ? t : 0;
}
function M(e) {
  let t = e?.[ye];
  return typeof t == `number` && Number.isFinite(t) && Math.sign(t) !== -1
    ? t
    : 30;
}
function Be() {
  return Math.floor(Date.now() / 1e3);
}
function N(e) {
  if (typeof e != `object` || !e) throw b(`"as" must be an object`, y);
  A(e.issuer, `"as.issuer"`);
}
function P(e) {
  if (typeof e != `object` || !e) throw b(`"client" must be an object`, y);
  A(e.client_id, `"client.client_id"`);
}
function Ve(e) {
  return (
    A(e, `"clientSecret"`),
    (t, n, r, i) => {
      r.set(`client_id`, n.client_id), r.set(`client_secret`, e);
    }
  );
}
function He() {
  return (e, t, n, r) => {
    n.set(`client_id`, t.client_id);
  };
}
var Ue = URL.parse
  ? (e, t) => URL.parse(e, t)
  : (e, t) => {
      try {
        return new URL(e, t);
      } catch {
        return null;
      }
    };
function F(e, t) {
  if (t && e.protocol !== `https:`)
    throw E(`only requests to HTTPS are allowed`, Ut, e);
  if (e.protocol !== `https:` && e.protocol !== `http:`)
    throw E(`only HTTP and HTTPS requests are allowed`, Wt, e);
}
function We(e, t, n, r) {
  let i;
  if (typeof e != `string` || !(i = Ue(e)))
    throw E(
      `authorization server metadata does not contain a valid ${
        n ? `"as.mtls_endpoint_aliases.${t}"` : `"as.${t}"`
      }`,
      e === void 0 ? Kt : qt,
      { attribute: n ? `mtls_endpoint_aliases.${t}` : t }
    );
  return F(i, r), i;
}
function Ge(e, t, n, r) {
  return n && e.mtls_endpoint_aliases && t in e.mtls_endpoint_aliases
    ? We(e.mtls_endpoint_aliases[t], t, n, r)
    : We(e[t], t, n, r);
}
function Ke(e) {
  if (e instanceof Je) {
    let { 0: t, length: n } = e.cause;
    return (
      n === 1 && t.scheme === `dpop` && t.parameters.error === `use_dpop_nonce`
    );
  }
  return e instanceof I ? e.error === `use_dpop_nonce` : !1;
}
var I = class extends Error {
    cause;
    code;
    error;
    status;
    error_description;
    response;
    constructor(e, t) {
      super(e, t),
        (this.name = this.constructor.name),
        (this.code = It),
        (this.cause = t.cause),
        (this.error = t.cause.error),
        (this.status = t.response.status),
        (this.error_description = t.cause.error_description),
        Object.defineProperty(this, `response`, {
          enumerable: !1,
          value: t.response
        }),
        Error.captureStackTrace?.(this, this.constructor);
    }
  },
  qe = class extends Error {
    cause;
    code;
    error;
    error_description;
    constructor(e, t) {
      super(e, t),
        (this.name = this.constructor.name),
        (this.code = Rt),
        (this.cause = t.cause),
        (this.error = t.cause.get(`error`)),
        (this.error_description = t.cause.get(`error_description`) ?? void 0),
        Error.captureStackTrace?.(this, this.constructor);
    }
  },
  Je = class extends Error {
    cause;
    code;
    response;
    status;
    constructor(e, t) {
      super(e, t),
        (this.name = this.constructor.name),
        (this.code = Ft),
        (this.cause = t.cause),
        (this.status = t.response.status),
        (this.response = t.response),
        Object.defineProperty(this, `response`, { enumerable: !1 }),
        Error.captureStackTrace?.(this, this.constructor);
    }
  },
  Ye = "[a-zA-Z0-9!#$%&\\'\\*\\+\\-\\.\\^_`\\|~]+",
  Xe = `[a-zA-Z0-9\\-\\._\\~\\+\\/]+={0,2}`,
  Ze = `(` + Ye + `)\\s*=\\s*"((?:[^"\\\\]|\\\\[\\s\\S])*)"`,
  Qe = `(` + Ye + ")\\s*=\\s*([a-zA-Z0-9!#$%&\\'\\*\\+\\-\\.\\^_`\\|~]+)",
  $e = RegExp(`^[,\\s]*(` + Ye + `)`),
  et = RegExp(`^[,\\s]*` + Ze + `[,\\s]*(.*)`),
  tt = RegExp(`^[,\\s]*` + Qe + `[,\\s]*(.*)`),
  nt = RegExp(`^(` + Xe + `)(?:$|[,\\s])(.*)`);
function rt(e) {
  if (!_(e, Response)) throw b(`"response" must be an instance of Response`, y);
  let t = e.headers.get(`www-authenticate`);
  if (t === null) return;
  let n = [],
    r = t;
  for (; r; ) {
    let e = r.match($e),
      t = e?.[`1`].toLowerCase();
    if (!t) return;
    let i = r.substring(e[0].length);
    if (i && !i.match(/^[\s,]/)) return;
    let a = i.match(/^\s+(.*)$/),
      o = !!a;
    r = a ? a[1] : void 0;
    let s = {},
      c;
    if (o)
      for (; r; ) {
        let t, n;
        if ((e = r.match(et))) {
          if ((([, t, n, r] = e), n.includes(`\\`)))
            try {
              n = JSON.parse(`"${n}"`);
            } catch {}
          s[t.toLowerCase()] = n;
          continue;
        }
        if ((e = r.match(tt))) {
          ([, t, n, r] = e), (s[t.toLowerCase()] = n);
          continue;
        }
        if ((e = r.match(nt))) {
          if (Object.keys(s).length) break;
          [, c, r] = e;
          break;
        }
        return;
      }
    else r = i || void 0;
    let l = { scheme: t, parameters: s };
    c && (l.token68 = c), n.push(l);
  }
  if (n.length) return n;
}
async function it(e) {
  if (e.status > 399 && e.status < 500) {
    Jt(e), Ne(e);
    try {
      let t = await e.clone().json();
      if (D(t) && typeof t.error == `string` && t.error.length) return t;
    } catch {}
  }
}
async function at(e, t, n) {
  if (e.status !== t) {
    vt(e);
    let t;
    throw (t = await it(e))
      ? (await e.body?.cancel(),
        new I(`server responded with an error in the response body`, {
          cause: t,
          response: e
        }))
      : E(
          `"response" is not a conform ${n} response (unexpected HTTP status code)`,
          Ht,
          e
        );
  }
}
function ot(e) {
  if (!wt.has(e)) throw b(`"options.DPoP" is not a valid DPoPHandle`, v);
}
async function st(e, t, n, r, i, a) {
  if ((A(e, `"accessToken"`), !(n instanceof URL)))
    throw b(`"url" must be an instance of URL`, y);
  F(n, a?.[x] !== !0),
    (r = O(r)),
    a?.DPoP && (ot(a.DPoP), await a.DPoP.addProof(n, r, t.toUpperCase(), e)),
    r.set(`authorization`, `${r.has(`dpop`) ? `DPoP` : `Bearer`} ${e}`);
  let o = await (a?.[S] || fetch)(n.href, {
    duplex: _(i, ReadableStream) ? `half` : void 0,
    body: i,
    headers: Object.fromEntries(r.entries()),
    method: t,
    redirect: `manual`,
    signal: Ee(n, a?.signal)
  });
  return a?.DPoP?.cacheNonce(o, n), o;
}
async function ct(e, t, n, r) {
  N(e), P(t);
  let i = Ge(
      e,
      `userinfo_endpoint`,
      t.use_mtls_endpoint_aliases,
      r?.[x] !== !0
    ),
    a = O(r?.headers);
  return (
    t.userinfo_signed_response_alg
      ? a.set(`accept`, `application/jwt`)
      : (a.set(`accept`, `application/json`),
        a.append(`accept`, `application/jwt`)),
    st(n, `GET`, i, a, null, { ...r, [ve]: j(t) })
  );
}
var lt = Symbol();
function L(e) {
  return e.headers.get(`content-type`)?.split(`;`)[0];
}
async function ut(e, t, n, r, i) {
  if ((N(e), P(t), !_(r, Response)))
    throw b(`"response" must be an instance of Response`, y);
  if ((vt(r), r.status !== 200))
    throw E(
      `"response" is not a conform UserInfo Endpoint response (unexpected HTTP status code)`,
      Ht,
      r
    );
  Jt(r);
  let a;
  if (L(r) === `application/jwt`) {
    let { claims: n, jwt: o } = await Yt(
      await r.text(),
      Qt.bind(
        void 0,
        t.userinfo_signed_response_alg,
        e.userinfo_signing_alg_values_supported,
        void 0
      ),
      j(t),
      M(t),
      i?.[C]
    )
      .then(bt.bind(void 0, t.client_id))
      .then(St.bind(void 0, e));
    ht.set(r, o), (a = n);
  } else {
    if (t.userinfo_signed_response_alg)
      throw E(`JWT UserInfo Response expected`, zt, r);
    a = await nn(r);
  }
  switch ((A(a.sub, `"response" body "sub" property`, R, { body: a }), n)) {
    case lt:
      break;
    default:
      if ((A(n, `"expectedSubject"`), a.sub !== n))
        throw E(`unexpected "response" body "sub" property value`, Gt, {
          expected: n,
          body: a,
          attribute: `sub`
        });
  }
  return a;
}
async function dt(e, t, n, r, i, a, o) {
  return (
    await n(e, t, i, a),
    a.set(`content-type`, `application/x-www-form-urlencoded;charset=UTF-8`),
    (o?.[S] || fetch)(r.href, {
      body: i,
      headers: Object.fromEntries(a.entries()),
      method: `POST`,
      redirect: `manual`,
      signal: Ee(r, o?.signal)
    })
  );
}
async function ft(e, t, n, r, i, a) {
  let o = Ge(e, `token_endpoint`, t.use_mtls_endpoint_aliases, a?.[x] !== !0);
  i.set(`grant_type`, r);
  let s = O(a?.headers);
  s.set(`accept`, `application/json`),
    a?.DPoP !== void 0 && (ot(a.DPoP), await a.DPoP.addProof(o, s, `POST`));
  let c = await dt(e, t, n, o, i, s, a);
  return a?.DPoP?.cacheNonce(c, o), c;
}
async function pt(e, t, n, r, i) {
  N(e), P(t), A(r, `"refreshToken"`);
  let a = new URLSearchParams(i?.additionalParameters);
  return a.set(`refresh_token`, r), ft(e, t, n, `refresh_token`, a, i);
}
var mt = new WeakMap(),
  ht = new WeakMap();
function gt(e) {
  if (!e.id_token) return;
  let t = mt.get(e);
  if (!t)
    throw b(
      `"ref" was already garbage collected or did not resolve from the proper sources`,
      v
    );
  return t;
}
async function _t(e, t, n, r, i, a) {
  if ((N(e), P(t), !_(n, Response)))
    throw b(`"response" must be an instance of Response`, y);
  await at(n, 200, `Token Endpoint`), Jt(n);
  let o = await nn(n);
  if (
    (A(o.access_token, `"response" body "access_token" property`, R, {
      body: o
    }),
    A(o.token_type, `"response" body "token_type" property`, R, { body: o }),
    (o.token_type = o.token_type.toLowerCase()),
    o.expires_in !== void 0)
  ) {
    let e =
      typeof o.expires_in == `number` ? o.expires_in : parseFloat(o.expires_in);
    k(e, !0, `"response" body "expires_in" property`, R, { body: o }),
      (o.expires_in = e);
  }
  if (
    (o.refresh_token !== void 0 &&
      A(o.refresh_token, `"response" body "refresh_token" property`, R, {
        body: o
      }),
    o.scope !== void 0 && typeof o.scope != `string`)
  )
    throw E(`"response" body "scope" property must be a string`, R, {
      body: o
    });
  if (o.id_token !== void 0) {
    A(o.id_token, `"response" body "id_token" property`, R, { body: o });
    let a = [`aud`, `exp`, `iat`, `iss`, `sub`];
    t.require_auth_time === !0 && a.push(`auth_time`),
      t.default_max_age !== void 0 &&
        (k(t.default_max_age, !0, `"client.default_max_age"`),
        a.push(`auth_time`)),
      r?.length && a.push(...r);
    let { claims: s, jwt: c } = await Yt(
      o.id_token,
      Qt.bind(
        void 0,
        t.id_token_signed_response_alg,
        e.id_token_signing_alg_values_supported,
        `RS256`
      ),
      j(t),
      M(t),
      i
    )
      .then(kt.bind(void 0, a))
      .then(Ct.bind(void 0, e))
      .then(xt.bind(void 0, t.client_id));
    if (Array.isArray(s.aud) && s.aud.length !== 1) {
      if (s.azp === void 0)
        throw E(
          `ID Token "aud" (audience) claim includes additional untrusted audiences`,
          B,
          { claims: s, claim: `aud` }
        );
      if (s.azp !== t.client_id)
        throw E(`unexpected ID Token "azp" (authorized party) claim value`, B, {
          expected: t.client_id,
          claims: s,
          claim: `azp`
        });
    }
    s.auth_time !== void 0 &&
      k(s.auth_time, !0, `ID Token "auth_time" (authentication time)`, R, {
        claims: s
      }),
      ht.set(n, c),
      mt.set(o, s);
  }
  if (a?.[o.token_type] !== void 0) a[o.token_type](n, o);
  else if (o.token_type !== `dpop` && o.token_type !== `bearer`)
    throw new T("unsupported `token_type` value", { cause: { body: o } });
  return o;
}
function vt(e) {
  let t;
  if ((t = rt(e)))
    throw new Je(
      `server responded with a challenge in the WWW-Authenticate HTTP Header`,
      { cause: t, response: e }
    );
}
async function yt(e, t, n, r) {
  return _t(e, t, n, void 0, r?.[C], r?.recognizedTokenTypes);
}
function bt(e, t) {
  return t.claims.aud === void 0 ? t : xt(e, t);
}
function xt(e, t) {
  if (Array.isArray(t.claims.aud)) {
    if (!t.claims.aud.includes(e))
      throw E(`unexpected JWT "aud" (audience) claim value`, B, {
        expected: e,
        claims: t.claims,
        claim: `aud`
      });
  } else if (t.claims.aud !== e)
    throw E(`unexpected JWT "aud" (audience) claim value`, B, {
      expected: e,
      claims: t.claims,
      claim: `aud`
    });
  return t;
}
function St(e, t) {
  return t.claims.iss === void 0 ? t : Ct(e, t);
}
function Ct(e, t) {
  let n = e[an]?.(t) ?? e.issuer;
  if (t.claims.iss !== n)
    throw E(`unexpected JWT "iss" (issuer) claim value`, B, {
      expected: n,
      claims: t.claims,
      claim: `iss`
    });
  return t;
}
var wt = new WeakSet();
function Tt(e) {
  return wt.add(e), e;
}
var Et = Symbol();
async function Dt(e, t, n, r, i, a, o) {
  if ((N(e), P(t), !wt.has(r)))
    throw b(
      `"callbackParameters" must be an instance of URLSearchParams obtained from "validateAuthResponse()", or "validateJwtAuthResponse()`,
      v
    );
  A(i, `"redirectUri"`);
  let s = V(r, `code`);
  if (!s) throw E(`no authorization code in "callbackParameters"`, R);
  let c = new URLSearchParams(o?.additionalParameters);
  return (
    c.set(`redirect_uri`, i),
    c.set(`code`, s),
    a !== Et && (A(a, `"codeVerifier"`), c.set(`code_verifier`, a)),
    ft(e, t, n, `authorization_code`, c, o)
  );
}
var Ot = {
  aud: `audience`,
  c_hash: `code hash`,
  client_id: `client id`,
  exp: `expiration time`,
  iat: `issued at`,
  iss: `issuer`,
  jti: `jwt id`,
  nonce: `nonce`,
  s_hash: `state hash`,
  sub: `subject`,
  ath: `access token hash`,
  htm: `http method`,
  htu: `http uri`,
  cnf: `confirmation`,
  auth_time: `authentication time`
};
function kt(e, t) {
  for (let n of e)
    if (t.claims[n] === void 0)
      throw E(`JWT "${n}" (${Ot[n]}) claim missing`, R, { claims: t.claims });
  return t;
}
var At = Symbol(),
  jt = Symbol();
async function Mt(e, t, n, r) {
  return typeof r?.expectedNonce == `string` ||
    typeof r?.maxAge == `number` ||
    r?.requireIdToken
    ? Nt(e, t, n, r.expectedNonce, r.maxAge, r[C], r.recognizedTokenTypes)
    : Pt(e, t, n, r?.[C], r?.recognizedTokenTypes);
}
async function Nt(e, t, n, r, i, a, o) {
  let s = [];
  switch (r) {
    case void 0:
      r = At;
      break;
    case At:
      break;
    default:
      A(r, `"expectedNonce" argument`), s.push(`nonce`);
  }
  switch (((i ??= t.default_max_age), i)) {
    case void 0:
      i = jt;
      break;
    case jt:
      break;
    default:
      k(i, !0, `"maxAge" argument`), s.push(`auth_time`);
  }
  let c = await _t(e, t, n, s, a, o);
  A(c.id_token, `"response" body "id_token" property`, R, { body: c });
  let l = gt(c);
  if (i !== jt) {
    let e = Be() + j(t),
      n = M(t);
    if (l.auth_time + i < e - n)
      throw E(
        `too much time has elapsed since the last End-User authentication`,
        z,
        { claims: l, now: e, tolerance: n, claim: `auth_time` }
      );
  }
  if (r === At) {
    if (l.nonce !== void 0)
      throw E(`unexpected ID Token "nonce" claim value`, B, {
        expected: void 0,
        claims: l,
        claim: `nonce`
      });
  } else if (l.nonce !== r)
    throw E(`unexpected ID Token "nonce" claim value`, B, {
      expected: r,
      claims: l,
      claim: `nonce`
    });
  return c;
}
async function Pt(e, t, n, r, i) {
  let a = await _t(e, t, n, void 0, r, i),
    o = gt(a);
  if (o) {
    if (t.default_max_age !== void 0) {
      k(t.default_max_age, !0, `"client.default_max_age"`);
      let e = Be() + j(t),
        n = M(t);
      if (o.auth_time + t.default_max_age < e - n)
        throw E(
          `too much time has elapsed since the last End-User authentication`,
          z,
          { claims: o, now: e, tolerance: n, claim: `auth_time` }
        );
    }
    if (o.nonce !== void 0)
      throw E(`unexpected ID Token "nonce" claim value`, B, {
        expected: void 0,
        claims: o,
        claim: `nonce`
      });
  }
  return a;
}
var Ft = `OAUTH_WWW_AUTHENTICATE_CHALLENGE`,
  It = `OAUTH_RESPONSE_BODY_ERROR`,
  Lt = `OAUTH_UNSUPPORTED_OPERATION`,
  Rt = `OAUTH_AUTHORIZATION_RESPONSE_ERROR`,
  zt = `OAUTH_JWT_USERINFO_EXPECTED`,
  Bt = `OAUTH_PARSE_ERROR`,
  R = `OAUTH_INVALID_RESPONSE`,
  Vt = `OAUTH_RESPONSE_IS_NOT_JSON`,
  Ht = `OAUTH_RESPONSE_IS_NOT_CONFORM`,
  Ut = `OAUTH_HTTP_REQUEST_FORBIDDEN`,
  Wt = `OAUTH_REQUEST_PROTOCOL_FORBIDDEN`,
  z = `OAUTH_JWT_TIMESTAMP_CHECK_FAILED`,
  B = `OAUTH_JWT_CLAIM_COMPARISON_FAILED`,
  Gt = `OAUTH_JSON_ATTRIBUTE_COMPARISON_FAILED`,
  Kt = `OAUTH_MISSING_SERVER_METADATA`,
  qt = `OAUTH_INVALID_SERVER_METADATA`;
function Jt(e) {
  if (e.bodyUsed) throw b(`"response" body has been used already`, v);
}
async function Yt(e, t, n, r, i) {
  let { 0: a, 1: o, length: s } = e.split(`.`);
  if (s === 5)
    if (i !== void 0)
      (e = await i(e)), ({ 0: a, 1: o, length: s } = e.split(`.`));
    else throw new T(`JWE decryption is not configured`, { cause: e });
  if (s !== 3) throw E(`Invalid JWT`, R, e);
  let c;
  try {
    c = JSON.parse(Se(w(a)));
  } catch (e) {
    throw E(`failed to parse JWT Header body as base64url encoded JSON`, Bt, e);
  }
  if (!D(c)) throw E(`JWT Header must be a top level object`, R, e);
  if ((t(c), c.crit !== void 0))
    throw new T(`no JWT "crit" header parameter extensions are supported`, {
      cause: { header: c }
    });
  let l;
  try {
    l = JSON.parse(Se(w(o)));
  } catch (e) {
    throw E(
      `failed to parse JWT Payload body as base64url encoded JSON`,
      Bt,
      e
    );
  }
  if (!D(l)) throw E(`JWT Payload must be a top level object`, R, e);
  let u = Be() + n;
  if (l.exp !== void 0) {
    if (typeof l.exp != `number`)
      throw E(`unexpected JWT "exp" (expiration time) claim type`, R, {
        claims: l
      });
    if (l.exp <= u - r)
      throw E(
        `unexpected JWT "exp" (expiration time) claim value, expiration is past current timestamp`,
        z,
        { claims: l, now: u, tolerance: r, claim: `exp` }
      );
  }
  if (l.iat !== void 0 && typeof l.iat != `number`)
    throw E(`unexpected JWT "iat" (issued at) claim type`, R, { claims: l });
  if (l.iss !== void 0 && typeof l.iss != `string`)
    throw E(`unexpected JWT "iss" (issuer) claim type`, R, { claims: l });
  if (l.nbf !== void 0) {
    if (typeof l.nbf != `number`)
      throw E(`unexpected JWT "nbf" (not before) claim type`, R, { claims: l });
    if (l.nbf > u + r)
      throw E(`unexpected JWT "nbf" (not before) claim value`, z, {
        claims: l,
        now: u,
        tolerance: r,
        claim: `nbf`
      });
  }
  if (l.aud !== void 0 && typeof l.aud != `string` && !Array.isArray(l.aud))
    throw E(`unexpected JWT "aud" (audience) claim type`, R, { claims: l });
  return { header: c, claims: l, jwt: e };
}
async function Xt(e) {
  if (e.bodyUsed)
    throw b(`form_post Request instances must contain a readable body`, v, {
      cause: e
    });
  return e.text();
}
async function Zt(e) {
  if (e.method !== `POST`)
    throw b(`form_post responses are expected to use the POST method`, v, {
      cause: e
    });
  if (L(e) !== `application/x-www-form-urlencoded`)
    throw b(
      `form_post responses are expected to use the application/x-www-form-urlencoded content-type`,
      v,
      { cause: e }
    );
  return Xt(e);
}
function Qt(e, t, n, r) {
  if (e !== void 0) {
    if (typeof e == `string` ? r.alg !== e : !e.includes(r.alg))
      throw E(`unexpected JWT "alg" header parameter`, R, {
        header: r,
        expected: e,
        reason: `client configuration`
      });
    return;
  }
  if (Array.isArray(t)) {
    if (!t.includes(r.alg))
      throw E(`unexpected JWT "alg" header parameter`, R, {
        header: r,
        expected: t,
        reason: `authorization server metadata`
      });
    return;
  }
  if (n !== void 0) {
    if (
      typeof n == `string`
        ? r.alg !== n
        : typeof n == `function`
        ? !n(r.alg)
        : !n.includes(r.alg)
    )
      throw E(`unexpected JWT "alg" header parameter`, R, {
        header: r,
        expected: n,
        reason: `default value`
      });
    return;
  }
  throw E(
    `missing client or server configuration to verify used JWT "alg" header parameter`,
    void 0,
    { client: e, issuer: t, fallback: n }
  );
}
function V(e, t) {
  let { 0: n, length: r } = e.getAll(t);
  if (r > 1) throw E(`"${t}" parameter must be provided only once`, R);
  return n;
}
var $t = Symbol(),
  en = Symbol();
function tn(e, t, n, r) {
  if (
    (N(e),
    P(t),
    n instanceof URL && (n = n.searchParams),
    !(n instanceof URLSearchParams))
  )
    throw b(`"parameters" must be an instance of URLSearchParams, or URL`, y);
  if (V(n, `response`))
    throw E(
      `"parameters" contains a JARM response, use validateJwtAuthResponse() instead of validateAuthResponse()`,
      R,
      { parameters: n }
    );
  let i = V(n, `iss`),
    a = V(n, `state`);
  if (!i && e.authorization_response_iss_parameter_supported)
    throw E(`response parameter "iss" (issuer) missing`, R, { parameters: n });
  if (i && i !== e.issuer)
    throw E(`unexpected "iss" (issuer) response parameter value`, R, {
      expected: e.issuer,
      parameters: n
    });
  switch (r) {
    case void 0:
    case en:
      if (a !== void 0)
        throw E(`unexpected "state" response parameter encountered`, R, {
          expected: void 0,
          parameters: n
        });
      break;
    case $t:
      break;
    default:
      if ((A(r, `"expectedState" argument`), a !== r))
        throw E(
          a === void 0
            ? `response parameter "state" missing`
            : `unexpected "state" response parameter value`,
          R,
          { expected: r, parameters: n }
        );
  }
  if (V(n, `error`))
    throw new qe(`authorization response from the server is an error`, {
      cause: n
    });
  let o = V(n, `id_token`),
    s = V(n, `token`);
  if (o !== void 0 || s !== void 0)
    throw new T(`implicit and hybrid flows are not supported`);
  return Tt(new URLSearchParams(n));
}
async function nn(e, t = Ne) {
  let n;
  try {
    n = await e.json();
  } catch (n) {
    throw (t(e), E(`failed to parse "response" body as JSON`, Bt, n));
  }
  if (!D(n))
    throw E(`"response" body must be a top level object`, R, { body: n });
  return n;
}
var rn = Symbol(),
  an = Symbol(),
  H,
  on;
(typeof navigator > `u` ||
  !navigator.userAgent?.startsWith?.(`Mozilla/5.0 `)) &&
  ((on = `openid-client/v6.8.4`), (H = { "user-agent": on }));
var U = e => sn.get(e),
  sn,
  cn;
function ln(e) {
  return e === void 0
    ? ((cn ||= new WeakMap()),
      (e, t, n, r) => {
        let i;
        return (
          (i = cn.get(t)) ||
            (un(t.client_secret, `"metadata.client_secret"`),
            (i = Ve(t.client_secret)),
            cn.set(t, i)),
          i(e, t, n, r)
        );
      })
    : Ve(e);
}
function un(e, t) {
  if (typeof e != `string`) throw q(`${t} must be a string`, K);
  if (e.length === 0) throw q(`${t} must not be empty`, G);
}
function dn() {
  return He();
}
var W = S,
  G = `ERR_INVALID_ARG_VALUE`,
  K = `ERR_INVALID_ARG_TYPE`;
function q(e, t, n) {
  let r = TypeError(e, { cause: n });
  return Object.assign(r, { code: t }), r;
}
function fn(e) {
  return ze(e);
}
function pn() {
  return Le();
}
function mn() {
  return Re();
}
var J = class extends Error {
  code;
  constructor(e, t) {
    super(e, t),
      (this.name = this.constructor.name),
      (this.code = t?.code),
      Error.captureStackTrace?.(this, this.constructor);
  }
};
new TextDecoder();
function Y(e, t, n) {
  return new J(e, { cause: t, code: n });
}
function X(e) {
  if (
    e instanceof TypeError ||
    e instanceof J ||
    e instanceof I ||
    e instanceof qe ||
    e instanceof Je
  )
    throw e;
  if (e instanceof Te)
    switch (e.code) {
      case Ut:
        throw Y(`only requests to HTTPS are allowed`, e, e.code);
      case Wt:
        throw Y(`only requests to HTTP or HTTPS are allowed`, e, e.code);
      case Ht:
        throw Y(`unexpected HTTP response status code`, e.cause, e.code);
      case Vt:
        throw Y(`unexpected response content-type`, e.cause, e.code);
      case Bt:
        throw Y(`parsing error occured`, e, e.code);
      case R:
        throw Y(`invalid response encountered`, e, e.code);
      case B:
        throw Y(`unexpected JWT claim value encountered`, e, e.code);
      case Gt:
        throw Y(`unexpected JSON attribute value encountered`, e, e.code);
      case z:
        throw Y(`JWT timestamp claim value failed validation`, e, e.code);
      default:
        throw Y(e.message, e, e.code);
    }
  if (e instanceof T) throw Y(`unsupported operation`, e, e.code);
  if (e instanceof DOMException)
    switch (e.name) {
      case `OperationError`:
        throw Y(`runtime operation error`, e, Lt);
      case `NotSupportedError`:
        throw Y(`runtime unsupported operation`, e, Lt);
      case `TimeoutError`:
        throw Y(`operation timed out`, e, `OAUTH_TIMEOUT`);
      case `AbortError`:
        throw Y(`operation aborted`, e, `OAUTH_ABORT`);
    }
  throw new J(`something went wrong`, { cause: e });
}
function hn(e, t, n) {
  return e.origin === `https://login.microsoftonline.com` &&
    (!n?.algorithm || n.algorithm === `oidc`)
    ? ((t[xn] = !0), !0)
    : !1;
}
function gn(e, t) {
  return !!(
    e.hostname.endsWith(`.b2clogin.com`) &&
    (!t?.algorithm || t.algorithm === `oidc`)
  );
}
async function _n(e, t, n, r, i) {
  let a = new Z(await vn(e, i), t, n, r),
    o = U(a);
  if (
    (i?.[W] && (o.fetch = i[W]),
    i?.timeout && (o.timeout = i.timeout),
    i?.execute)
  )
    for (let e of i.execute) e(a);
  return a;
}
async function vn(e, t) {
  if (!(e instanceof URL)) throw q(`"server" must be an instance of URL`, K);
  let n = !e.href.includes(`/.well-known/`),
    r = t?.timeout ?? 30,
    i = AbortSignal.timeout(r * 1e3),
    a = await (n
      ? je(e, {
          algorithm: t?.algorithm,
          [S]: t?.[W],
          [x]: t?.execute?.includes(wn),
          signal: i,
          headers: new Headers(H)
        })
      : (t?.[W] || fetch)((F(e, !t?.execute?.includes(wn)), e.href), {
          headers: Object.fromEntries(
            new Headers({ accept: `application/json`, ...H }).entries()
          ),
          body: void 0,
          method: `GET`,
          redirect: `manual`,
          signal: i
        })
    )
      .then(e => Me(rn, e))
      .catch(X);
  return (
    n &&
      new URL(a.issuer).href !== e.href &&
      (hn(e, a, t) ||
        gn(e, t) ||
        (() => {
          throw new J(
            `discovered metadata issuer does not match the expected issuer`,
            {
              code: `OAUTH_JSON_ATTRIBUTE_COMPARISON_FAILED`,
              cause: { expected: e.href, body: a, attribute: `issuer` }
            }
          );
        })()),
    a
  );
}
function yn(e) {
  return {
    supportsPKCE: {
      __proto__: null,
      value(t = `S256`) {
        return e.code_challenge_methods_supported?.includes(t) === !0;
      }
    }
  };
}
function bn(e) {
  Object.defineProperties(e, yn(e));
}
var xn = Symbol(),
  Z = class {
    constructor(e, t, n, r) {
      if (typeof t != `string` || !t.length)
        throw q(`"clientId" must be a non-empty string`, K);
      if (
        (typeof n == `string` && (n = { client_secret: n }),
        n?.client_id !== void 0 && t !== n.client_id)
      )
        throw q(`"clientId" and "metadata.client_id" must be the same`, G);
      let i = { ...structuredClone(n), client_id: t };
      (i[ve] = n?.[ve] ?? 0), (i[ye] = n?.[ye] ?? 30);
      let a;
      a =
        r ||
        (typeof i.client_secret == `string` && i.client_secret.length
          ? ln(i.client_secret)
          : dn());
      let o = Object.freeze(i),
        s = structuredClone(e);
      xn in e &&
        (s[an] = ({ claims: { tid: t } }) => e.issuer.replace(`{tenantid}`, t));
      let c = Object.freeze(s);
      (sn ||= new WeakMap()),
        sn.set(this, {
          __proto__: null,
          as: c,
          c: o,
          auth: a,
          tlsOnly: !0,
          jwksCache: {}
        });
    }
    serverMetadata() {
      let e = structuredClone(U(this).as);
      return bn(e), e;
    }
    clientMetadata() {
      return structuredClone(U(this).c);
    }
    get timeout() {
      return U(this).timeout;
    }
    set timeout(e) {
      U(this).timeout = e;
    }
    get [W]() {
      return U(this).fetch;
    }
    set [W](e) {
      U(this).fetch = e;
    }
  };
Object.freeze(Z.prototype);
function Sn(e) {
  let t;
  if (e.expires_in !== void 0) {
    let n = new Date();
    n.setSeconds(n.getSeconds() + e.expires_in), (t = n.getTime());
  }
  return {
    expiresIn: {
      __proto__: null,
      value() {
        if (t) {
          let e = Date.now();
          return t > e ? Math.floor((t - e) / 1e3) : 0;
        }
      }
    },
    claims: {
      __proto__: null,
      value() {
        try {
          return gt(this);
        } catch {
          return;
        }
      }
    }
  };
}
function Cn(e) {
  Object.defineProperties(e, Sn(e));
}
function wn(e) {
  U(e).tlsOnly = !1;
}
function Tn(e) {
  return (e = new URL(e)), (e.search = ``), (e.hash = ``), e.href;
}
function En(e, t) {
  try {
    return Object.getPrototypeOf(e)[Symbol.toStringTag] === t;
  } catch {
    return !1;
  }
}
async function Dn(e, t, n, r, i) {
  if ((Q(e), i?.flag !== $ && !(t instanceof URL) && !En(t, `Request`)))
    throw q(`"currentUrl" must be an instance of URL, or Request`, K);
  let a,
    o,
    {
      as: s,
      c,
      auth: l,
      fetch: u,
      tlsOnly: d,
      jarm: f,
      hybrid: p,
      nonRepudiation: m,
      timeout: ee,
      decrypt: te,
      implicit: ne
    } = U(e);
  if (i?.flag === $) (a = i.authResponse), (o = i.redirectUri);
  else {
    if (!(t instanceof URL)) {
      let e = t;
      switch (((t = new URL(t.url)), e.method)) {
        case `GET`:
          break;
        case `POST`:
          let n = new URLSearchParams(await Zt(e));
          if (p) t.hash = n.toString();
          else for (let [e, r] of n.entries()) t.searchParams.append(e, r);
          break;
        default:
          throw q(`unexpected Request HTTP method`, G);
      }
    }
    switch (((o = Tn(t)), !0)) {
      case !!f:
        a = await f(t, n?.expectedState);
        break;
      case !!p:
        a = await p(t, n?.expectedNonce, n?.expectedState, n?.maxAge);
        break;
      case !!ne:
        throw TypeError(
          `authorizationCodeGrant() cannot be used by response_type=id_token clients`
        );
      default:
        try {
          a = tn(s, c, t.searchParams, n?.expectedState);
        } catch (e) {
          X(e);
        }
    }
  }
  let re = await Dt(s, c, l, a, o, n?.pkceCodeVerifier || Et, {
    additionalParameters: r,
    [S]: u,
    [x]: !d,
    DPoP: i?.DPoP,
    headers: new Headers(H),
    signal: An(ee)
  }).catch(X);
  (typeof n?.expectedNonce == `string` || typeof n?.maxAge == `number`) &&
    (n.idTokenExpected = !0);
  let ie = Mt(s, c, re, {
      expectedNonce: n?.expectedNonce,
      maxAge: n?.maxAge,
      requireIdToken: n?.idTokenExpected,
      [C]: te
    }),
    h;
  try {
    h = await ie;
  } catch (t) {
    if (Mn(t, i))
      return Dn(e, void 0, n, r, {
        ...i,
        flag: $,
        authResponse: a,
        redirectUri: o
      });
    X(t);
  }
  return h.id_token && (await m?.(re)), Cn(h), h;
}
async function On(e, t, n, r) {
  Q(e), (n = new URLSearchParams(n));
  let {
      as: i,
      c: a,
      auth: o,
      fetch: s,
      tlsOnly: c,
      nonRepudiation: l,
      timeout: u,
      decrypt: d
    } = U(e),
    f = await pt(i, a, o, t, {
      [S]: s,
      [x]: !c,
      additionalParameters: n,
      DPoP: r?.DPoP,
      headers: new Headers(H),
      signal: An(u)
    }).catch(X),
    p = yt(i, a, f, { [C]: d }),
    m;
  try {
    m = await p;
  } catch (i) {
    if (Mn(i, r)) return On(e, t, n, { ...r, flag: $ });
    X(i);
  }
  return m.id_token && (await l?.(f)), Cn(m), m;
}
function kn(e, t) {
  Q(e);
  let { as: n, c: r, tlsOnly: i, hybrid: a, jarm: o, implicit: s } = U(e),
    c = Ge(n, `authorization_endpoint`, !1, i);
  if (
    ((t = new URLSearchParams(t)),
    t.has(`client_id`) || t.set(`client_id`, r.client_id),
    !t.has(`request_uri`) && !t.has(`request`))
  ) {
    if (
      (t.has(`response_type`) ||
        t.set(`response_type`, a ? `code id_token` : s ? `id_token` : `code`),
      s && !t.has(`nonce`))
    )
      throw q(
        `response_type=id_token clients must provide a nonce parameter in their authorization request parameters`,
        G
      );
    o && t.set(`response_mode`, `jwt`);
  }
  for (let [e, n] of t.entries()) c.searchParams.append(e, n);
  return c;
}
function Q(e) {
  if (!(e instanceof Z))
    throw q(`"config" must be an instance of Configuration`, K);
  if (Object.getPrototypeOf(e) !== Z.prototype)
    throw q(`subclassing Configuration is not allowed`, G);
}
function An(e) {
  return e ? AbortSignal.timeout(e * 1e3) : void 0;
}
async function jn(e, t, n, r) {
  Q(e);
  let {
      as: i,
      c: a,
      fetch: o,
      tlsOnly: s,
      nonRepudiation: c,
      timeout: l,
      decrypt: u
    } = U(e),
    d = await ct(i, a, t, {
      [S]: o,
      [x]: !s,
      DPoP: r?.DPoP,
      headers: new Headers(H),
      signal: An(l)
    }).catch(X),
    f = ut(i, a, n, d, { [C]: u }),
    p;
  try {
    p = await f;
  } catch (i) {
    if (Mn(i, r)) return jn(e, t, n, { ...r, flag: $ });
    X(i);
  }
  return L(d) === `application/jwt` && (await c?.(d)), p;
}
function Mn(e, t) {
  return t?.DPoP && t.flag !== $ ? Ke(e) : !1;
}
var $ = Symbol();
function Nn() {
  if (
    !(typeof window > `u`) &&
    window.location.origin.startsWith(`http://localhost`)
  )
    return { execute: [wn] };
}
var Pn = t =>
    de({
      queryKey: [`discovery`, t],
      queryFn: () => {
        if (!t) throw Error(`No client ID`);
        return _n(new URL(e), t, void 0, void 0, Nn());
      },
      staleTime: 1 / 0,
      gcTime: 1 / 0,
      enabled: !!t
    }),
  Fn = class extends Error {
    innerException;
    constructor(e, t) {
      super(e), (this.innerException = t);
    }
  };
async function In(e) {
  try {
    return { data: await e, error: void 0 };
  } catch (e) {
    return e instanceof Error
      ? { data: void 0, error: e }
      : {
          data: void 0,
          error: new Fn(
            `tryCatch: caught an unknown error that is not an instance of Error`,
            e
          )
        };
  }
}
export {
  se as _,
  kn as a,
  pn as c,
  I as d,
  ge as f,
  de as g,
  he as h,
  Dn as i,
  mn as l,
  me as m,
  Pn as n,
  fn as o,
  pe as p,
  J as r,
  jn as s,
  In as t,
  On as u
};
//# sourceMappingURL=tryCatch-DoneU56x.js.map
