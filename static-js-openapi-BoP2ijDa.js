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
      (e._sentryDebugIds[t] = `217396f9-6821-47fc-aab6-77340c4ad8f6`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-217396f9-6821-47fc-aab6-77340c4ad8f6`));
  } catch {}
})();
import { r as e } from "./const-CEI1nPIs.js";
import { n as t } from "./db-Bl_PB0VU.js";
import { p as n } from "./tryCatch-DoneU56x.js";
import { t as r } from "./getAccessToken-CqVAh2-2.js";
function i(e) {
  return `init` in e;
}
function a(e) {
  return typeof e.write == `function`;
}
function o(e) {
  return !!e.onMount;
}
function s(e) {
  return `v` in e || `e` in e;
}
function c(e) {
  if (`e` in e) throw e.e;
  return e.v;
}
function l(e) {
  return typeof e?.then == `function`;
}
function u(e, t, n) {
  if (!n.p.has(e)) {
    n.p.add(e);
    let r = () => n.p.delete(e);
    t.then(r, r);
  }
}
function d(e, t, n) {
  let r = n.get(e)?.t,
    i = t.p;
  if (!r?.size) return i;
  if (!i.size) return r;
  let a = new Set(r);
  for (let e of i) a.add(e);
  return a;
}
function f(e) {
  return !!e.INTERNAL_onInit;
}
var p = (e, t, n, ...r) => n.read(...r),
  m = (e, t, n, ...r) => n.write(...r),
  h = (e, t, n) => n.INTERNAL_onInit(t),
  g = (e, t, n, r) => n.onMount?.call(n, r),
  _ = (e, t, n) => {
    var r;
    let i = e[0],
      a = i.get(n);
    if (!a) {
      let o = e[6],
        s = e[9];
      (a = { d: new Map(), p: new Set(), n: 0 }),
        i.set(n, a),
        (r = o.i) == null || r.call(o, n),
        f(n) && s(e, t, n);
    }
    return a;
  },
  v = (e, t) => {
    let n = e[1],
      r = e[3],
      i = e[4],
      a = e[5],
      o = e[6],
      s = e[13];
    if (!o.f && !r.size && !i.size && !a.size) return;
    let c = [],
      l = e => {
        try {
          e();
        } catch (e) {
          c.push(e);
        }
      };
    do {
      o.f && l(o.f);
      let c = new Set();
      for (let e of r) {
        let t = n.get(e)?.l;
        if (t) for (let e of t) c.add(e);
      }
      r.clear();
      for (let e of a) c.add(e);
      a.clear();
      for (let e of i) c.add(e);
      i.clear();
      for (let e of c) l(e);
      r.size && s(e, t);
    } while (r.size || a.size || i.size);
    if (c.length) throw AggregateError(c);
  },
  y = (e, t) => {
    let n = e[1],
      r = e[2],
      i = e[3],
      a = e[11],
      o = e[14],
      s = e[17];
    if (!i.size) return;
    let c = [],
      l = [],
      u = new WeakSet(),
      f = new WeakSet(),
      p = [],
      m = [];
    for (let n of i) p.push(n), m.push(a(e, t, n));
    for (; p.length; ) {
      let i = p.length - 1,
        o = p[i],
        s = m[i];
      if (f.has(o)) {
        p.pop(), m.pop();
        continue;
      }
      if (u.has(o)) {
        r.get(o) === s.n && (c.push(o), l.push(s)), f.add(o), p.pop(), m.pop();
        continue;
      }
      u.add(o);
      for (let r of d(o, s, n)) u.has(r) || (p.push(r), m.push(a(e, t, r)));
    }
    for (let n = c.length - 1; n >= 0; --n) {
      let a = c[n],
        u = l[n],
        d = !1;
      for (let e of u.d.keys())
        if (e !== a && i.has(e)) {
          d = !0;
          break;
        }
      d && (r.set(a, u.n), o(e, t, a), s(e, t, a)), r.delete(a);
    }
  },
  b = (e, t, n) => {
    var r, o;
    let d = e[1],
      f = e[2],
      p = e[3],
      m = e[6],
      h = e[7],
      g = e[11],
      _ = e[12],
      v = e[13],
      y = e[14],
      b = e[16],
      x = e[17],
      S = e[20],
      C = e[26],
      w = e[28],
      T = g(e, t, n),
      E = w[0];
    if (s(T)) {
      if ((d.has(n) && f.get(n) !== T.n) || T.m === E) return (T.m = E), T;
      let r = !1;
      for (let [n, i] of T.d)
        if (y(e, t, n).n !== i) {
          r = !0;
          break;
        }
      if (!r) return (T.m = E), T;
    }
    let D = !0,
      O = new Set(T.d.keys()),
      k = () => {
        for (let e of O) T.d.delete(e);
      },
      A = () => {
        if (d.has(n)) {
          let r = !p.size;
          x(e, t, n), r && (v(e, t), _(e, t));
        }
      },
      j = r => {
        var a;
        if (r === n) {
          let n = g(e, t, r);
          if (!s(n))
            if (i(r)) S(e, t, r, r.init);
            else throw Error(`no atom init`);
          return c(n);
        }
        let o = y(e, t, r);
        try {
          return c(o);
        } finally {
          O.delete(r),
            T.d.set(r, o.n),
            l(T.v) && u(n, T.v, o),
            d.has(n) && ((a = d.get(r)) == null || a.t.add(n)),
            D || A();
        }
      },
      M,
      N,
      P = {
        get signal() {
          return (M ||= new AbortController()), M.signal;
        },
        get setSelf() {
          return (
            !N &&
              a(n) &&
              (N = (...r) => {
                if (!D)
                  try {
                    return b(e, t, n, r);
                  } finally {
                    v(e, t), _(e, t);
                  }
              }),
            N
          );
        }
      },
      F = T.n,
      I = f.get(n) === F;
    try {
      let i = h(e, t, n, j, P);
      if ((S(e, t, n, i), l(i))) {
        C(e, t, i, () => M?.abort());
        let n = () => {
          k(), A();
        };
        i.then(n, n);
      } else k();
      return (r = m.r) == null || r.call(m, n), (T.m = E), T;
    } catch (e) {
      return delete T.v, (T.e = e), ++T.n, (T.m = E), T;
    } finally {
      (D = !1),
        T.n !== F &&
          I &&
          (f.set(n, T.n), p.add(n), (o = m.c) == null || o.call(m, n));
    }
  },
  x = (e, t, n) => {
    let r = e[1],
      i = e[2],
      a = e[11],
      o = [n];
    for (; o.length; ) {
      let n = o.pop(),
        s = a(e, t, n);
      for (let c of d(n, s, r)) {
        let n = a(e, t, c);
        i.get(c) !== n.n && (i.set(c, n.n), o.push(c));
      }
    }
  },
  S = (e, t, n, r) => {
    let a = e[3],
      o = e[6],
      s = e[8],
      l = e[11],
      u = e[12],
      d = e[13],
      f = e[14],
      p = e[15],
      m = e[16],
      h = e[17],
      g = e[20],
      _ = e[28],
      v = !0,
      y = n => c(f(e, t, n)),
      b = (r, ...s) => {
        var c;
        let f = l(e, t, r);
        try {
          if (r === n) {
            if (!i(r)) throw Error(`atom not writable`);
            let n = f.n,
              l = s[0];
            g(e, t, r, l),
              h(e, t, r),
              n !== f.n &&
                (++_[0],
                a.add(r),
                p(e, t, r),
                (c = o.c) == null || c.call(o, r));
            return;
          } else return m(e, t, r, s);
        } finally {
          v || (d(e, t), u(e, t));
        }
      };
    try {
      return s(e, t, n, y, b, ...r);
    } finally {
      v = !1;
    }
  },
  C = (e, t, n) => {
    var r;
    let i = e[1],
      a = e[3],
      o = e[6],
      s = e[11],
      c = e[15],
      l = e[18],
      u = e[19],
      d = s(e, t, n),
      f = i.get(n);
    if (f && d.d.size > 0) {
      for (let [i, u] of d.d)
        if (!f.d.has(i)) {
          let d = s(e, t, i);
          l(e, t, i).t.add(n),
            f.d.add(i),
            u !== d.n &&
              (a.add(i), c(e, t, i), (r = o.c) == null || r.call(o, i));
        }
      for (let r of f.d) d.d.has(r) || (f.d.delete(r), u(e, t, r)?.t.delete(n));
    }
  },
  w = (e, t, n) => {
    var r;
    let i = e[1],
      s = e[4],
      c = e[6],
      l = e[10],
      u = e[11],
      d = e[12],
      f = e[13],
      p = e[14],
      m = e[16],
      h = e[18],
      g = u(e, t, n),
      _ = i.get(n);
    if (!_) {
      p(e, t, n);
      for (let r of g.d.keys()) h(e, t, r).t.add(n);
      (_ = { l: new Set(), d: new Set(g.d.keys()), t: new Set() }),
        i.set(n, _),
        a(n) &&
          o(n) &&
          s.add(() => {
            let r = !0,
              i = (...i) => {
                try {
                  return m(e, t, n, i);
                } finally {
                  r || (f(e, t), d(e, t));
                }
              };
            try {
              let a = l(e, t, n, i);
              a &&
                (_.u = () => {
                  r = !0;
                  try {
                    a();
                  } finally {
                    r = !1;
                  }
                });
            } finally {
              r = !1;
            }
          }),
        (r = c.m) == null || r.call(c, n);
    }
    return _;
  },
  T = (e, t, n) => {
    var r;
    let i = e[1],
      a = e[5],
      o = e[6],
      s = e[11],
      c = e[19],
      l = s(e, t, n),
      u = i.get(n);
    if (!u || u.l.size) return u;
    let d = !1;
    for (let e of u.t)
      if (i.get(e)?.d.has(n)) {
        d = !0;
        break;
      }
    if (!d) {
      u.u && a.add(u.u), (u = void 0), i.delete(n);
      for (let r of l.d.keys()) c(e, t, r)?.t.delete(n);
      (r = o.u) == null || r.call(o, n);
      return;
    }
    return u;
  },
  E = (e, t, n, r) => {
    let i = e[11],
      a = e[27],
      o = i(e, t, n),
      s = `v` in o,
      c = o.v;
    if (l(r)) for (let a of o.d.keys()) u(n, r, i(e, t, a));
    (o.v = r),
      delete o.e,
      (!s || !Object.is(c, o.v)) && (++o.n, l(c) && a(e, t, c));
  },
  D = (e, t, n) => {
    let r = e[14];
    return c(r(e, t, n));
  },
  O = (e, t, n, ...r) => {
    let i = e[3],
      a = e[12],
      o = e[13],
      s = e[16],
      c = i.size;
    try {
      return s(e, t, n, r);
    } finally {
      i.size !== c && (o(e, t), a(e, t));
    }
  },
  k = (e, t, n, r) => {
    let i = e[12],
      a = e[18],
      o = e[19],
      s = a(e, t, n).l;
    return (
      s.add(r),
      i(e, t),
      () => {
        s.delete(r), o(e, t, n), i(e, t);
      }
    );
  },
  A = (e, t, n, r) => {
    let i = e[25],
      a = i.get(n);
    if (!a) {
      (a = new Set()), i.set(n, a);
      let e = () => i.delete(n);
      n.then(e, e);
    }
    a.add(r);
  },
  j = (e, t, n) => {
    e[25].get(n)?.forEach(e => e());
  },
  M = new WeakMap();
function N(e) {
  let t = M.get(e),
    n = t[24];
  return n ? n(t, e) : t;
}
function P(...e) {
  let t = {
      get(e) {
        return r(n, t, e);
      },
      set(e, ...r) {
        return i(n, t, e, ...r);
      },
      sub(e, r) {
        return a(n, t, e, r);
      }
    },
    n = [
      new WeakMap(),
      new WeakMap(),
      new WeakMap(),
      new Set(),
      new Set(),
      new Set(),
      {},
      p,
      m,
      h,
      g,
      _,
      v,
      y,
      b,
      x,
      S,
      C,
      w,
      T,
      E,
      D,
      O,
      k,
      void 0,
      new WeakMap(),
      A,
      j,
      [0]
    ].map((t, n) => e[n] || t);
  M.set(t, Object.freeze(n));
  let r = n[21],
    i = n[22],
    a = n[23];
  return t;
}
var F = 0;
function I(e, t) {
  let n = `atom${++F}`,
    r = {
      toString() {
        return n;
      }
    };
  return (
    typeof e == `function`
      ? (r.read = e)
      : ((r.init = e), (r.read = ee), (r.write = te)),
    t && (r.write = t),
    r
  );
}
function ee(e) {
  return e(this);
}
function te(e, t, n) {
  return t(this, typeof n == `function` ? n(e(this)) : n);
}
var L;
function R() {
  return L ? L() : P();
}
var z;
function B() {
  return (z ||= R()), z;
}
var V = /\{[^{}]+\}/g,
  ne = () =>
    typeof process == `object` &&
    Number.parseInt(process?.versions?.node?.substring(0, 2)) >= 18 &&
    process.versions.undici;
function re() {
  return Math.random()
    .toString(36)
    .slice(2, 11);
}
function ie(e) {
  let {
    baseUrl: t = ``,
    Request: n = globalThis.Request,
    fetch: r = globalThis.fetch,
    querySerializer: i,
    bodySerializer: a,
    pathSerializer: o,
    headers: s,
    requestInitExt: c = void 0,
    ...l
  } = { ...e };
  (c = ne() ? c : void 0), (t = q(t));
  let u = [];
  async function d(e, d) {
    let {
        baseUrl: f,
        fetch: p = r,
        Request: m = n,
        headers: h,
        params: g = {},
        parseAs: _ = `json`,
        querySerializer: v,
        bodySerializer: y = a ?? oe,
        pathSerializer: b,
        body: x,
        middleware: S = [],
        ...C
      } = d || {},
      w = t;
    f && (w = q(f) ?? t);
    let T = typeof i == `function` ? i : G(i);
    v &&
      (T =
        typeof v == `function`
          ? v
          : G({ ...(typeof i == `object` ? i : {}), ...v }));
    let E = b || o || ae,
      D = x === void 0 ? void 0 : y(x, K(s, h, g.header)),
      O = K(
        D === void 0 || D instanceof FormData
          ? {}
          : { "Content-Type": `application/json` },
        s,
        h,
        g.header
      ),
      k = [...u, ...S],
      A = { redirect: `follow`, ...l, ...C, body: D, headers: O },
      j,
      M,
      N = new m(
        se(e, { baseUrl: w, params: g, querySerializer: T, pathSerializer: E }),
        A
      ),
      P;
    for (let e in C) e in N || (N[e] = C[e]);
    if (k.length) {
      (j = re()),
        (M = Object.freeze({
          baseUrl: w,
          fetch: p,
          parseAs: _,
          querySerializer: T,
          bodySerializer: y,
          pathSerializer: E
        }));
      for (let t of k)
        if (t && typeof t == `object` && typeof t.onRequest == `function`) {
          let n = await t.onRequest({
            request: N,
            schemaPath: e,
            params: g,
            options: M,
            id: j
          });
          if (n)
            if (n instanceof m) N = n;
            else if (n instanceof Response) {
              P = n;
              break;
            } else
              throw Error(
                `onRequest: must return new Request() or Response() when modifying the request`
              );
        }
    }
    if (!P) {
      try {
        P = await p(N, c);
      } catch (t) {
        let n = t;
        if (k.length)
          for (let t = k.length - 1; t >= 0; t--) {
            let r = k[t];
            if (r && typeof r == `object` && typeof r.onError == `function`) {
              let t = await r.onError({
                request: N,
                error: n,
                schemaPath: e,
                params: g,
                options: M,
                id: j
              });
              if (t) {
                if (t instanceof Response) {
                  (n = void 0), (P = t);
                  break;
                }
                if (t instanceof Error) {
                  n = t;
                  continue;
                }
                throw Error(
                  `onError: must return new Response() or instance of Error`
                );
              }
            }
          }
        if (n) throw n;
      }
      if (k.length)
        for (let t = k.length - 1; t >= 0; t--) {
          let n = k[t];
          if (n && typeof n == `object` && typeof n.onResponse == `function`) {
            let t = await n.onResponse({
              request: N,
              response: P,
              schemaPath: e,
              params: g,
              options: M,
              id: j
            });
            if (t) {
              if (!(t instanceof Response))
                throw Error(
                  `onResponse: must return new Response() when modifying the response`
                );
              P = t;
            }
          }
        }
    }
    let F = P.headers.get(`Content-Length`);
    if (
      P.status === 204 ||
      N.method === `HEAD` ||
      (F === `0` && !P.headers.get(`Transfer-Encoding`)?.includes(`chunked`))
    )
      return P.ok
        ? { data: void 0, response: P }
        : { error: void 0, response: P };
    if (P.ok)
      return {
        data: await (async () => {
          if (_ === `stream`) return P.body;
          if (_ === `json` && !F) {
            let e = await P.text();
            return e ? JSON.parse(e) : void 0;
          }
          return await P[_]();
        })(),
        response: P
      };
    let I = await P.text();
    try {
      I = JSON.parse(I);
    } catch {}
    return { error: I, response: P };
  }
  return {
    request(e, t, n) {
      return d(t, { ...n, method: e.toUpperCase() });
    },
    GET(e, t) {
      return d(e, { ...t, method: `GET` });
    },
    PUT(e, t) {
      return d(e, { ...t, method: `PUT` });
    },
    POST(e, t) {
      return d(e, { ...t, method: `POST` });
    },
    DELETE(e, t) {
      return d(e, { ...t, method: `DELETE` });
    },
    OPTIONS(e, t) {
      return d(e, { ...t, method: `OPTIONS` });
    },
    HEAD(e, t) {
      return d(e, { ...t, method: `HEAD` });
    },
    PATCH(e, t) {
      return d(e, { ...t, method: `PATCH` });
    },
    TRACE(e, t) {
      return d(e, { ...t, method: `TRACE` });
    },
    use(...e) {
      for (let t of e)
        if (t) {
          if (
            typeof t != `object` ||
            !(`onRequest` in t || `onResponse` in t || `onError` in t)
          )
            throw Error(
              "Middleware must be an object with one of `onRequest()`, `onResponse() or `onError()`"
            );
          u.push(t);
        }
    },
    eject(...e) {
      for (let t of e) {
        let e = u.indexOf(t);
        e !== -1 && u.splice(e, 1);
      }
    }
  };
}
function H(e, t, n) {
  if (t == null) return ``;
  if (typeof t == `object`)
    throw Error(
      "Deeply-nested arrays/objects aren’t supported. Provide your own `querySerializer()` to handle these."
    );
  return `${e}=${n?.allowReserved === !0 ? t : encodeURIComponent(t)}`;
}
function U(e, t, n) {
  if (!t || typeof t != `object`) return ``;
  let r = [],
    i = { simple: `,`, label: `.`, matrix: `;` }[n.style] || `&`;
  if (n.style !== `deepObject` && n.explode === !1) {
    for (let e in t)
      r.push(e, n.allowReserved === !0 ? t[e] : encodeURIComponent(t[e]));
    let i = r.join(`,`);
    switch (n.style) {
      case `form`:
        return `${e}=${i}`;
      case `label`:
        return `.${i}`;
      case `matrix`:
        return `;${e}=${i}`;
      default:
        return i;
    }
  }
  for (let i in t) {
    let a = n.style === `deepObject` ? `${e}[${i}]` : i;
    r.push(H(a, t[i], n));
  }
  let a = r.join(i);
  return n.style === `label` || n.style === `matrix` ? `${i}${a}` : a;
}
function W(e, t, n) {
  if (!Array.isArray(t)) return ``;
  if (n.explode === !1) {
    let r =
        { form: `,`, spaceDelimited: `%20`, pipeDelimited: `|` }[n.style] ||
        `,`,
      i = (n.allowReserved === !0 ? t : t.map(e => encodeURIComponent(e))).join(
        r
      );
    switch (n.style) {
      case `simple`:
        return i;
      case `label`:
        return `.${i}`;
      case `matrix`:
        return `;${e}=${i}`;
      default:
        return `${e}=${i}`;
    }
  }
  let r = { simple: `,`, label: `.`, matrix: `;` }[n.style] || `&`,
    i = [];
  for (let r of t)
    n.style === `simple` || n.style === `label`
      ? i.push(n.allowReserved === !0 ? r : encodeURIComponent(r))
      : i.push(H(e, r, n));
  return n.style === `label` || n.style === `matrix`
    ? `${r}${i.join(r)}`
    : i.join(r);
}
function G(e) {
  return function(t) {
    let n = [];
    if (t && typeof t == `object`)
      for (let r in t) {
        let i = t[r];
        if (i != null) {
          if (Array.isArray(i)) {
            if (i.length === 0) continue;
            n.push(
              W(r, i, {
                style: `form`,
                explode: !0,
                ...e?.array,
                allowReserved: e?.allowReserved || !1
              })
            );
            continue;
          }
          if (typeof i == `object`) {
            n.push(
              U(r, i, {
                style: `deepObject`,
                explode: !0,
                ...e?.object,
                allowReserved: e?.allowReserved || !1
              })
            );
            continue;
          }
          n.push(H(r, i, e));
        }
      }
    return n.join(`&`);
  };
}
function ae(e, t) {
  let n = e;
  for (let r of e.match(V) ?? []) {
    let e = r.substring(1, r.length - 1),
      i = !1,
      a = `simple`;
    if (
      (e.endsWith(`*`) && ((i = !0), (e = e.substring(0, e.length - 1))),
      e.startsWith(`.`)
        ? ((a = `label`), (e = e.substring(1)))
        : e.startsWith(`;`) && ((a = `matrix`), (e = e.substring(1))),
      !t || t[e] === void 0 || t[e] === null)
    )
      continue;
    let o = t[e];
    if (Array.isArray(o)) {
      n = n.replace(r, W(e, o, { style: a, explode: i }));
      continue;
    }
    if (typeof o == `object`) {
      n = n.replace(r, U(e, o, { style: a, explode: i }));
      continue;
    }
    if (a === `matrix`) {
      n = n.replace(r, `;${H(e, o)}`);
      continue;
    }
    n = n.replace(
      r,
      a === `label` ? `.${encodeURIComponent(o)}` : encodeURIComponent(o)
    );
  }
  return n;
}
function oe(e, t) {
  return e instanceof FormData
    ? e
    : t &&
      (t.get instanceof Function
        ? t.get(`Content-Type`) ?? t.get(`content-type`)
        : t[`Content-Type`] ?? t[`content-type`]) ===
        `application/x-www-form-urlencoded`
    ? new URLSearchParams(e).toString()
    : JSON.stringify(e);
}
function se(e, t) {
  let n = `${t.baseUrl}${e}`;
  t.params?.path && (n = t.pathSerializer(n, t.params.path));
  let r = t.querySerializer(t.params.query ?? {});
  return r.startsWith(`?`) && (r = r.substring(1)), r && (n += `?${r}`), n;
}
function K(...e) {
  let t = new Headers();
  for (let n of e) {
    if (!n || typeof n != `object`) continue;
    let e = n instanceof Headers ? n.entries() : Object.entries(n);
    for (let [n, r] of e)
      if (r === null) t.delete(n);
      else if (Array.isArray(r)) for (let e of r) t.append(n, e);
      else r !== void 0 && t.set(n, r);
  }
  return t;
}
function q(e) {
  return e.endsWith(`/`) ? e.substring(0, e.length - 1) : e;
}
var J = B(),
  Y = I(!1),
  ce = Symbol(``),
  X = e => typeof e?.then == `function`;
function le(
  e = () => {
    try {
      return window.localStorage;
    } catch {
      return;
    }
  },
  t
) {
  let n,
    r,
    i = {
      getItem: (i, a) => {
        let o = e => {
            if (((e ||= ``), n !== e)) {
              try {
                r = JSON.parse(e, t?.reviver);
              } catch {
                return a;
              }
              n = e;
            }
            return r;
          },
          s = e()?.getItem(i) ?? null;
        return X(s) ? s.then(o) : o(s);
      },
      setItem: (n, r) => e()?.setItem(n, JSON.stringify(r, t?.replacer)),
      removeItem: t => e()?.removeItem(t)
    },
    a = e => (t, n, r) =>
      e(t, e => {
        let t;
        try {
          t = JSON.parse(e || ``);
        } catch {
          t = r;
        }
        n(t);
      }),
    o;
  try {
    o = e()?.subscribe;
  } catch {}
  return (
    !o &&
      typeof window < `u` &&
      typeof window.addEventListener == `function` &&
      window.Storage &&
      (o = (t, n) => {
        if (!(e() instanceof window.Storage)) return () => {};
        let r = r => {
          r.storageArea === e() && r.key === t && n(r.newValue);
        };
        return (
          window.addEventListener(`storage`, r),
          () => {
            window.removeEventListener(`storage`, r);
          }
        );
      }),
    o && (i.subscribe = a(o)),
    i
  );
}
var ue = le();
function Z(e, t, n = ue, r) {
  let i = I(r?.getOnInit ? n.getItem(e, t) : t);
  return (
    (i.onMount = r => (r(n.getItem(e, t)), n.subscribe?.call(n, e, r, t))),
    I(
      e => e(i),
      (r, a, o) => {
        let s = typeof o == `function` ? o(r(i)) : o;
        return s === ce
          ? (a(i, t), n.removeItem(e))
          : X(s)
          ? s.then(t => (a(i, t), n.setItem(e, t)))
          : (a(i, s), n.setItem(e, s));
      }
    )
  );
}
var Q = Z(`earlyAccess`, !1),
  de = {
    async onRequest() {
      let e = J.get(Q);
      if (J.get(Y) && e) throw TypeError(`Failed to fetch`);
    }
  },
  fe = {
    async onRequest({ request: e }) {
      let t = await r();
      t && e.headers.set(`Authorization`, `Bearer ${t}`);
    }
  };
async function pe(e) {
  try {
    return e.headers.get(`content-type`)?.includes(`json`)
      ? await e.clone().json()
      : await e.clone().text();
  } catch {
    return `(Failed to parse response body)`;
  }
}
var me = {
  async onResponse({ response: e }) {
    if ((e.status === 401 && (await t()), e.status >= 400)) {
      let t = await pe(e);
      throw new n(e.status, e.statusText, t);
    }
  }
};
function he(e) {
  e.use(de), e.use(fe), e.use(me);
}
function $(t) {
  let n = ie({ baseUrl: `${e}/${t}` });
  return he(n), n;
}
var ge = {
  20241126: $(`20241126`),
  20250527: $(`20250527`),
  preview: $(`20250527`),
  "next-version": $(`next-version`)
};
export { I as a, Y as i, Q as n, B as o, Z as r, N as s, ge as t };
//# sourceMappingURL=openapi-BoP2ijDa.js.map
