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
      (e._sentryDebugIds[t] = `c0fb0a53-20e5-4e72-8210-eddfc4a69247`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-c0fb0a53-20e5-4e72-8210-eddfc4a69247`));
  } catch {}
})();
import { a as e, t } from "./chunk-lcI27LjF.js";
import {
  $ as n,
  $t as r,
  A as i,
  At as a,
  B as o,
  Bt as s,
  C as c,
  Cn as l,
  Ct as u,
  D as d,
  E as f,
  Et as p,
  F as m,
  Ft as h,
  G as g,
  Gt as _,
  H as v,
  Ht as y,
  I as b,
  It as x,
  J as S,
  Jt as C,
  K as ee,
  Kt as w,
  L as te,
  Lt as ne,
  M as re,
  Mt as ie,
  N as ae,
  Nt as oe,
  O as se,
  Ot as T,
  P as E,
  Pt as D,
  Q as ce,
  Qt as le,
  R as ue,
  Rt as de,
  S as O,
  Sn as fe,
  St as k,
  T as pe,
  Tt as me,
  U as he,
  Ut as ge,
  V as _e,
  Vt as ve,
  W as ye,
  Wt as be,
  X as xe,
  Y as A,
  Yt as Se,
  Z as Ce,
  Zt as we,
  _ as Te,
  _n as Ee,
  _t as j,
  a as De,
  an as Oe,
  at as ke,
  b as Ae,
  bn as je,
  bt as Me,
  c as Ne,
  cn as Pe,
  ct as Fe,
  d as Ie,
  dn as Le,
  dt as Re,
  en as ze,
  et as Be,
  f as Ve,
  fn as He,
  ft as Ue,
  g as We,
  gn as Ge,
  gt as Ke,
  h as qe,
  hn as Je,
  ht as Ye,
  i as Xe,
  in as Ze,
  it as Qe,
  j as $e,
  jt as et,
  k as tt,
  kt as nt,
  ln as rt,
  lt as it,
  m as at,
  mn as ot,
  mt as st,
  n as ct,
  nn as lt,
  nt as ut,
  on as dt,
  ot as ft,
  p as pt,
  pn as mt,
  pt as ht,
  q as gt,
  qt as _t,
  r as vt,
  rn as yt,
  rt as bt,
  s as xt,
  sn as St,
  st as Ct,
  t as wt,
  tn as Tt,
  tt as Et,
  u as Dt,
  un as Ot,
  ut as kt,
  v as At,
  vn as M,
  vt as jt,
  w as Mt,
  wn as N,
  wt as Nt,
  x as Pt,
  xn as Ft,
  xt as It,
  y as Lt,
  yn as Rt,
  z as zt,
  zt as Bt
} from "./exports-CoxejEB1.js";
import {
  a as Vt,
  i as Ht,
  n as P,
  o as Ut,
  r as Wt,
  t as Gt
} from "./debug-build-PgEoS_PE.js";
import { t as Kt } from "./react-CLbAVnEV.js";
import { t as qt } from "./react-dom-Cp1Hc9q2.js";
import {
  A as Jt,
  D as Yt,
  S as Xt,
  T as Zt,
  _ as Qt,
  b as $t,
  g as en,
  h as tn,
  l as nn,
  m as rn,
  n as an,
  o as on,
  p as sn,
  t as cn,
  u as ln,
  v as un,
  w as dn,
  x as fn,
  y as pn
} from "./chunk-4N6VE7H7-By1FhTl1.js";
import { i as mn, n as hn, o as gn } from "./analytics-DiEneH1j.js";
import { d as _n, s as vn } from "./const-CEI1nPIs.js";
import { n as yn, r as bn } from "./i18n-5MIvhYk0.js";
import { f as xn, o as Sn, p as Cn, t as wn } from "./db-Bl_PB0VU.js";
import { t as Tn } from "./jsx-runtime-BZnDYRMH.js";
import { m as En } from "./tryCatch-DoneU56x.js";
import { i as Dn, n as On, r as kn } from "./getAccessToken-CqVAh2-2.js";
import { n as An, t as jn } from "./tokenStore-BUpPoURu.js";
import { n as Mn, t as Nn } from "./isChunkLoadError-DVOPza9O.js";
import { t as Pn } from "./i18n-COL7GdgO.js";
var Fn = {},
  In = {};
function Ln(e, t) {
  return (
    (Fn[e] = Fn[e] || []),
    Fn[e].push(t),
    () => {
      let n = Fn[e];
      if (n) {
        let e = n.indexOf(t);
        e !== -1 && n.splice(e, 1);
      }
    }
  );
}
function Rn(e, t) {
  if (!In[e]) {
    In[e] = !0;
    try {
      t();
    } catch (t) {
      N && M.error(`Error while instrumenting ${e}`, t);
    }
  }
}
function zn(e, t) {
  let n = e && Fn[e];
  if (n)
    for (let r of n)
      try {
        r(t);
      } catch (t) {
        N &&
          M.error(
            `Error while triggering instrumentation handler.\nType: ${e}\nName: ${ot(
              r
            )}\nError:`,
            t
          );
      }
}
var Bn = null;
function Vn(e) {
  let t = `error`;
  Ln(t, e), Rn(t, Hn);
}
function Hn() {
  (Bn = l.onerror),
    (l.onerror = function(e, t, n, r, i) {
      return (
        zn(`error`, { column: r, error: i, line: n, msg: e, url: t }),
        Bn ? Bn.apply(this, arguments) : !1
      );
    }),
    (l.onerror.__SENTRY_INSTRUMENTED__ = !0);
}
var Un = null;
function Wn(e) {
  let t = `unhandledrejection`;
  Ln(t, e), Rn(t, Gn);
}
function Gn() {
  (Un = l.onunhandledrejection),
    (l.onunhandledrejection = function(e) {
      return zn(`unhandledrejection`, e), Un ? Un.apply(this, arguments) : !0;
    }),
    (l.onunhandledrejection.__SENTRY_INSTRUMENTED__ = !0);
}
var Kn = !1;
function qn() {
  if (Kn) return;
  function e() {
    let e = v(),
      t = e && he(e);
    if (t) {
      let e = `internal_error`;
      N && M.log(`[Tracing] Root span: ${e} -> Global error occurred`),
        t.setStatus({ code: 2, message: e });
    }
  }
  (e.tag = `sentry_tracingErrorCallback`), (Kn = !0), Vn(e), Wn(e);
}
var Jn = { idleTimeout: 1e3, finalTimeout: 3e4, childSpanTimeout: 15e3 },
  Yn = `heartbeatFailed`,
  Xn = `idleTimeout`,
  Zn = `finalTimeout`,
  Qn = `externalFinish`;
function $n(e, t = {}) {
  let n = new Map(),
    r = !1,
    i,
    a = Qn,
    s = !t.disableAutoFinish,
    c = [],
    {
      idleTimeout: l = Jn.idleTimeout,
      finalTimeout: d = Jn.finalTimeout,
      childSpanTimeout: f = Jn.childSpanTimeout,
      beforeSpanEnd: p,
      trimIdleSpanEndTimestamp: h = !0
    } = t,
    _ = k();
  if (!_ || !_e()) {
    let e = new E();
    return m(e, { sample_rate: `0`, sampled: `false`, ...te(e) }), e;
  }
  let y = u(),
    b = v(),
    C = er(e);
  C.end = new Proxy(C.end, {
    apply(e, t, n) {
      if ((p && p(C), t instanceof E)) return;
      let [r, ...i] = n,
        a = S(r || x()),
        s = ye(C).filter(e => e !== C),
        c = A(C);
      if (!s.length || !h) return ae(a), Reflect.apply(e, t, [a, ...i]);
      let l = _.getOptions().ignoreSpans,
        u = s?.reduce((e, t) => {
          let n = A(t);
          return !n.timestamp ||
            (l &&
              o(
                { description: n.description, op: n.op, attributes: n.data },
                l
              ))
            ? e
            : e
            ? Math.max(e, n.timestamp)
            : n.timestamp;
        }, void 0),
        f = c.start_timestamp,
        m = Math.min(
          f ? f + d / 1e3 : 1 / 0,
          Math.max(f || -1 / 0, Math.min(a, u || 1 / 0))
        );
      return ae(m), Reflect.apply(e, t, [m, ...i]);
    }
  });
  function ee() {
    i &&= (clearTimeout(i), void 0);
  }
  function w(e) {
    ee(),
      (i = setTimeout(() => {
        !r && n.size === 0 && s && ((a = Xn), C.end(e));
      }, l));
  }
  function ne(e) {
    i = setTimeout(() => {
      !r && s && ((a = Yn), C.end(e));
    }, f);
  }
  function re(e) {
    ee(), n.set(e, !0), ne(x() + f / 1e3);
  }
  function ie(e) {
    n.has(e) && n.delete(e), n.size === 0 && w(x() + l / 1e3);
  }
  function ae(e) {
    (r = !0), n.clear(), c.forEach(e => e()), nt(y, b);
    let t = A(C),
      { start_timestamp: i } = t;
    if (!i) return;
    t.data[`sentry.idle_span_finish_reason`] || C.setAttribute(ht, a);
    let o = t.status;
    (!o || o === `unknown`) && C.setStatus({ code: 1 }),
      M.log(`[Tracing] Idle span "${t.op}" finished`);
    let s = ye(C).filter(e => e !== C),
      u = 0;
    s.forEach(t => {
      t.isRecording() &&
        (t.setStatus({ code: 2, message: `cancelled` }),
        t.end(e),
        N &&
          M.log(
            `[Tracing] Cancelling span since span ended early`,
            JSON.stringify(t, void 0, 2)
          ));
      let { timestamp: n = 0, start_timestamp: r = 0 } = A(t),
        i = r <= e,
        a = (d + l) / 1e3,
        o = n - r <= a;
      if (N) {
        let e = JSON.stringify(t, void 0, 2);
        i
          ? o ||
            M.log(
              `[Tracing] Discarding span since it finished after idle span final timeout`,
              e
            )
          : M.log(
              `[Tracing] Discarding span since it happened after idle span was finished`,
              e
            );
      }
      (!o || !i) && (g(C, t), u++);
    }),
      u > 0 && C.setAttribute(`sentry.idle_span_discarded_spans`, u);
  }
  return (
    c.push(
      _.on(`spanStart`, e => {
        r ||
          e === C ||
          A(e).timestamp ||
          (e instanceof Te && e.isStandaloneSpan()) ||
          (ye(C).includes(e) && re(e.spanContext().spanId));
      })
    ),
    c.push(
      _.on(`spanEnd`, e => {
        r || ie(e.spanContext().spanId);
      })
    ),
    c.push(
      _.on(`idleSpanEnableAutoFinish`, e => {
        e === C && ((s = !0), w(), n.size && ne());
      })
    ),
    t.disableAutoFinish || w(),
    setTimeout(() => {
      r ||
        (C.setStatus({ code: 2, message: `deadline_exceeded` }),
        (a = Zn),
        C.end());
    }, d),
    C
  );
}
function er(e) {
  let t = at(e);
  return nt(u(), t), N && M.log(`[Tracing] Started span is an idle span`), t;
}
var tr = `thismessage:/`;
function nr(e) {
  return `isRelative` in e;
}
function rr(e, t) {
  let n = e.indexOf(`://`) <= 0 && e.indexOf(`//`) !== 0,
    r = t ?? (n ? tr : void 0);
  try {
    if (`canParse` in URL && !URL.canParse(e, r)) return;
    let t = new URL(e, r);
    return n
      ? { isRelative: n, pathname: t.pathname, search: t.search, hash: t.hash }
      : t;
  } catch {}
}
function ir(e) {
  if (nr(e)) return e.pathname;
  let t = new URL(e);
  return (
    (t.search = ``),
    (t.hash = ``),
    [`80`, `443`].includes(t.port) && (t.port = ``),
    (t.password &&= `%filtered%`),
    (t.username &&= `%filtered%`),
    t.toString()
  );
}
function ar(e) {
  if (!e) return {};
  let t = e.match(
    /^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/
  );
  if (!t) return {};
  let n = t[6] || ``,
    r = t[8] || ``;
  return {
    host: t[4],
    path: t[5],
    protocol: t[2],
    search: n,
    hash: r,
    relative: t[5] + n + r
  };
}
function or(e) {
  return e.split(/[?#]/, 1)[0];
}
function sr(e, t = !0) {
  if (e.startsWith(`data:`)) {
    let n = e.match(/^data:([^;,]+)/),
      r = n ? n[1] : `text/plain`,
      i = e.includes(`;base64,`),
      a = e.indexOf(`,`),
      o = ``;
    if (t && a !== -1) {
      let t = e.slice(a + 1);
      o = t.length > 10 ? `${t.slice(0, 10)}... [truncated]` : t;
    }
    return `data:${r}${i ? `,base64` : ``}${o ? `,${o}` : ``}`;
  }
  return e;
}
function cr(e, t) {
  let n = (e.attributes ??= {});
  Object.entries(t).forEach(([e, t]) => {
    t != null && !(e in n) && (n[e] = t);
  });
}
var lr = [];
function ur(e) {
  let t = {};
  return (
    e.forEach(e => {
      let { name: n } = e,
        r = t[n];
      (r && !r.isDefaultInstance && e.isDefaultInstance) || (t[n] = e);
    }),
    Object.values(t)
  );
}
function dr(e) {
  let t = e.defaultIntegrations || [],
    n = e.integrations;
  t.forEach(e => {
    e.isDefaultInstance = !0;
  });
  let r;
  if (Array.isArray(n)) r = [...t, ...n];
  else if (typeof n == `function`) {
    let e = n(t);
    r = Array.isArray(e) ? e : [e];
  } else r = t;
  return ur(r);
}
function fr(e, t) {
  let n = {};
  return (
    t.forEach(t => {
      t?.beforeSetup && t.beforeSetup(e);
    }),
    t.forEach(t => {
      t && mr(e, t, n);
    }),
    n
  );
}
function pr(e, t) {
  for (let n of t) n?.afterAllSetup && n.afterAllSetup(e);
}
function mr(e, t, n) {
  if (n[t.name]) {
    N &&
      M.log(`Integration skipped because it was already installed: ${t.name}`);
    return;
  }
  if (
    ((n[t.name] = t),
    !lr.includes(t.name) &&
      typeof t.setupOnce == `function` &&
      (t.setupOnce(), lr.push(t.name)),
    t.setup && typeof t.setup == `function` && t.setup(e),
    typeof t.preprocessEvent == `function`)
  ) {
    let n = t.preprocessEvent.bind(t);
    e.on(`preprocessEvent`, (t, r) => n(t, r, e));
  }
  if (typeof t.processEvent == `function`) {
    let n = t.processEvent.bind(t),
      r = Object.assign((t, r) => n(t, r, e), { id: t.name });
    e.addEventProcessor(r);
  }
  [`processSpan`, `processSegmentSpan`].forEach(n => {
    let r = t[n];
    typeof r == `function` && e.on(n, n => r.call(t, n, e));
  }),
    N && M.log(`Integration installed: ${t.name}`);
}
function hr(e) {
  return e;
}
function gr() {
  return typeof __SENTRY_BROWSER_BUNDLE__ < `u` && !!__SENTRY_BROWSER_BUNDLE__;
}
function _r() {
  return `npm`;
}
function vr() {
  return (
    !gr() &&
    Object.prototype.toString.call(typeof process < `u` ? process : 0) ===
      `[object process]`
  );
}
function yr() {
  return typeof window < `u` && (!vr() || br());
}
function br() {
  return l.process?.type === `renderer`;
}
function xr(e, t) {
  let n = t ? `auto` : `never`;
  return [
    {
      type: `log`,
      item_count: e.length,
      content_type: `application/vnd.sentry.items.log+json`
    },
    {
      version: 2,
      ...(yr() && { ingest_settings: { infer_ip: n, infer_user_agent: n } }),
      items: e
    }
  ];
}
function Sr(e, t, n, r, i) {
  let a = {};
  return (
    t?.sdk && (a.sdk = { name: t.sdk.name, version: t.sdk.version }),
    n && r && (a.dsn = ke(r)),
    Mt(a, [xr(e, i)])
  );
}
function Cr(e, t) {
  let n = t ?? wr(e) ?? [];
  if (n.length === 0) return;
  let r = e.getOptions(),
    i = Sr(n, r._metadata, r.tunnel, e.getDsn(), r.sendDefaultPii);
  Tr().set(e, []), e.emit(`flushLogs`), e.sendEnvelope(i);
}
function wr(e) {
  return Tr().get(e);
}
function Tr() {
  return je(`clientToLogBufferMap`, () => new WeakMap());
}
function Er(e, t) {
  let n = t ? `auto` : `never`;
  return [
    {
      type: `trace_metric`,
      item_count: e.length,
      content_type: `application/vnd.sentry.items.trace-metric+json`
    },
    {
      version: 2,
      ...(yr() && { ingest_settings: { infer_ip: n, infer_user_agent: n } }),
      items: e
    }
  ];
}
function Dr(e, t, n, r, i) {
  let a = {};
  return (
    t?.sdk && (a.sdk = { name: t.sdk.name, version: t.sdk.version }),
    n && r && (a.dsn = ke(r)),
    Mt(a, [Er(e, i)])
  );
}
function Or(e, t) {
  let n = t ?? kr(e) ?? [];
  if (n.length === 0) return;
  let r = e.getOptions(),
    i = Dr(n, r._metadata, r.tunnel, e.getDsn(), r.sendDefaultPii);
  Ar().set(e, []), e.emit(`flushMetrics`), e.sendEnvelope(i);
}
function kr(e) {
  return Ar().get(e);
}
function Ar() {
  return je(`clientToMetricBufferMap`, () => new WeakMap());
}
function jr(e) {
  return n({
    trace_id: e.trace_id,
    span_id: e.span_id,
    parent_span_id: e.parent_span_id,
    name: e.description || ``,
    start_timestamp: e.start_timestamp,
    end_timestamp: e.timestamp || e.start_timestamp,
    status:
      !e.status || e.status === `ok` || e.status === `cancelled`
        ? `ok`
        : `error`,
    is_segment: !1,
    attributes: { ...e.data },
    links: e.links
  });
}
function Mr(e, t) {
  if (
    e.type !== `transaction` ||
    !e.spans?.length ||
    !e.sdkProcessingMetadata?.hasGenAiSpans ||
    !t.getOptions().streamGenAiSpans ||
    At(t)
  )
    return;
  let n = [],
    r = [];
  for (let t of e.spans)
    t.op?.startsWith(`gen_ai.`) ? n.push(jr(t)) : r.push(t);
  if (n.length === 0) return;
  e.spans = r;
  let i = t.getOptions().sendDefaultPii ? `auto` : `never`;
  return [
    {
      type: `span`,
      item_count: n.length,
      content_type: `application/vnd.sentry.items.span.v2+json`
    },
    {
      version: 2,
      ...(yr() && { ingest_settings: { infer_ip: i, infer_user_agent: i } }),
      items: n
    }
  ];
}
function Nr(e) {
  return typeof e == `object` && typeof e.unref == `function` && e.unref(), e;
}
var Pr = Symbol.for(`SentryBufferFullError`);
function Fr(e = 100) {
  let t = new Set();
  function n() {
    return t.size < e;
  }
  function r(e) {
    t.delete(e);
  }
  function i(e) {
    if (!n()) return Ve(Pr);
    let i = e();
    return (
      t.add(i),
      i.then(
        () => r(i),
        () => r(i)
      ),
      i
    );
  }
  function a(e) {
    if (!t.size) return pt(!0);
    let n = Promise.allSettled(Array.from(t)).then(() => !0);
    if (!e) return n;
    let r = [n, new Promise(t => Nr(setTimeout(() => t(!1), e)))];
    return Promise.race(r);
  }
  return {
    get $() {
      return Array.from(t);
    },
    add: i,
    drain: a
  };
}
var Ir = 60 * 1e3;
function Lr(e, t = be()) {
  let n = parseInt(`${e}`, 10);
  if (!isNaN(n)) return n * 1e3;
  let r = Date.parse(`${e}`);
  return isNaN(r) ? Ir : r - t;
}
function Rr(e, t) {
  return e[t] || e.all || 0;
}
function zr(e, t, n = be()) {
  return Rr(e, t) > n;
}
function Br(e, { statusCode: t, headers: n }, r = be()) {
  let i = { ...e },
    a = n?.[`x-sentry-rate-limits`],
    o = n?.[`retry-after`];
  if (a)
    for (let e of a.trim().split(`,`)) {
      let [t, n, , , a] = e.split(`:`, 5),
        o = parseInt(t, 10),
        s = (isNaN(o) ? 60 : o) * 1e3;
      if (!n) i.all = r + s;
      else
        for (let e of n.split(`;`))
          e === `metric_bucket`
            ? (!a || a.split(`;`).includes(`custom`)) && (i[e] = r + s)
            : (i[e] = r + s);
    }
  else o ? (i.all = r + Lr(o, r)) : t === 429 && (i.all = r + 60 * 1e3);
  return i;
}
function Vr(e, t, n = Fr(e.bufferSize || 64)) {
  let r = {},
    a = e => n.drain(e);
  function o(a) {
    let o = [];
    if (
      (se(a, (t, n) => {
        let i = d(n);
        zr(r, i) ? e.recordDroppedEvent(`ratelimit_backoff`, i) : o.push(t);
      }),
      o.length === 0)
    )
      return Promise.resolve({});
    let s = Mt(a[0], o),
      c = t => {
        if (f(s, [`client_report`])) {
          N &&
            M.warn(
              `Dropping client report. Will not send outcomes (reason: ${t}).`
            );
          return;
        }
        se(s, (n, r) => {
          e.recordDroppedEvent(t, d(r));
        });
      };
    return n
      .add(() =>
        t({ body: i(s) }).then(
          e =>
            e.statusCode === 413
              ? (N &&
                  M.error(
                    `Sentry responded with status code 413. Envelope was discarded due to exceeding size limits.`
                  ),
                c(`send_error`),
                e)
              : (N &&
                  e.statusCode !== void 0 &&
                  (e.statusCode < 200 || e.statusCode >= 300) &&
                  M.warn(
                    `Sentry responded with status code ${e.statusCode} to sent event.`
                  ),
                (r = Br(r, e)),
                e),
          e => {
            throw (c(`network_error`),
            N && M.error(`Encountered error running transport request:`, e),
            e);
          }
        )
      )
      .then(
        e => e,
        e => {
          if (e === Pr)
            return (
              N && M.error(`Skipped sending event because buffer is full.`),
              c(`queue_overflow`),
              Promise.resolve({})
            );
          throw e;
        }
      );
  }
  return { send: o, flush: a };
}
function Hr(e, t, n) {
  let r = [
    { type: `client_report` },
    { timestamp: n || h(), discarded_events: e }
  ];
  return Mt(t ? { dsn: t } : {}, [r]);
}
function Ur(e) {
  let t = [];
  e.message && t.push(e.message);
  try {
    let n = e.exception.values[e.exception.values.length - 1];
    n?.value && (t.push(n.value), n.type && t.push(`${n.type}: ${n.value}`));
  } catch {}
  return t;
}
function Wr(e) {
  let {
    trace_id: t,
    parent_span_id: n,
    span_id: r,
    status: i,
    origin: a,
    data: o,
    op: s
  } = e.contexts?.trace ?? {};
  return {
    data: o ?? {},
    description: e.transaction,
    op: s,
    parent_span_id: n,
    span_id: r ?? ``,
    start_timestamp: e.start_timestamp ?? 0,
    status: i,
    timestamp: e.timestamp,
    trace_id: t ?? ``,
    origin: a,
    profile_id: o?.[Ue],
    exclusive_time: o?.[Re],
    measurements: e.measurements,
    is_segment: !0
  };
}
function Gr(e) {
  return {
    type: `transaction`,
    timestamp: e.timestamp,
    start_timestamp: e.start_timestamp,
    transaction: e.description,
    contexts: {
      trace: {
        trace_id: e.trace_id,
        span_id: e.span_id,
        parent_span_id: e.parent_span_id,
        op: e.op,
        status: e.status,
        origin: e.origin,
        data: {
          ...e.data,
          ...(e.profile_id && { "sentry.profile_id": e.profile_id }),
          ...(e.exclusive_time && { "sentry.exclusive_time": e.exclusive_time })
        }
      }
    },
    measurements: e.measurements
  };
}
var Kr = `Not capturing exception because it's already been captured.`,
  qr = `Discarded session because of missing or non-string release`,
  Jr = Symbol.for(`SentryInternalError`),
  Yr = Symbol.for(`SentryDoNotSendEventError`),
  Xr = 5e3;
function Zr(e) {
  return { message: e, [Jr]: !0 };
}
function Qr(e) {
  return { message: e, [Yr]: !0 };
}
function $r(e) {
  return !!e && typeof e == `object` && Jr in e;
}
function ei(e) {
  return !!e && typeof e == `object` && Yr in e;
}
function ti(e, t, n, r, i) {
  let a = 0,
    o,
    s = !1;
  e.on(n, () => {
    (a = 0), clearTimeout(o), (s = !1);
  }),
    e.on(t, t => {
      (a += r(t)),
        a >= 8e5
          ? i(e)
          : s ||
            ((s = !0),
            (o = Nr(
              setTimeout(() => {
                i(e);
              }, Xr)
            )));
    }),
    e.on(`flush`, () => {
      i(e);
    });
}
var ni = class {
  constructor(e) {
    if (
      ((this._options = e),
      (this._integrations = {}),
      (this._numProcessing = 0),
      (this._outcomes = {}),
      (this._hooks = {}),
      (this._eventProcessors = []),
      (this._promiseBuffer = Fr(e.transportOptions?.bufferSize ?? 64)),
      e.dsn
        ? (this._dsn = ft(e.dsn))
        : N && M.warn(`No DSN provided, client will not send events.`),
      this._dsn)
    ) {
      let t = Ut(this._dsn, e.tunnel, e._metadata ? e._metadata.sdk : void 0);
      this._transport = e.transport({
        tunnel: this._options.tunnel,
        recordDroppedEvent: this.recordDroppedEvent.bind(this),
        ...e.transportOptions,
        url: t
      });
    }
    (this._options.enableLogs =
      this._options.enableLogs ?? this._options._experiments?.enableLogs),
      this._options.enableLogs &&
        ti(this, `afterCaptureLog`, `flushLogs`, li, Cr),
      (this._options.enableMetrics ??
        this._options._experiments?.enableMetrics ??
        !0) &&
        ti(this, `afterCaptureMetric`, `flushMetrics`, ci, Or);
  }
  captureException(e, t, n) {
    let r = ve();
    if (Bt(e)) return N && M.log(Kr), r;
    let i = { event_id: r, ...t };
    return (
      this._process(
        () =>
          this.eventFromException(e, i)
            .then(e => this._captureEvent(e, i, n))
            .then(e => e),
        `error`
      ),
      i.event_id
    );
  }
  captureMessage(e, t, n, r) {
    let i = { event_id: ve(), ...n },
      a = dt(e) ? e : String(e),
      o = Pe(e),
      s = o ? this.eventFromMessage(a, t, i) : this.eventFromException(e, i);
    return (
      this._process(
        () => s.then(e => this._captureEvent(e, i, r)),
        o ? `unknown` : `error`
      ),
      i.event_id
    );
  }
  captureEvent(e, t, n) {
    let r = ve();
    if (t?.originalException && Bt(t.originalException))
      return N && M.log(Kr), r;
    let i = { event_id: r, ...t },
      a = e.sdkProcessingMetadata || {},
      o = a.capturedSpanScope,
      s = a.capturedSpanIsolationScope,
      c = ri(e.type);
    return (
      this._process(() => this._captureEvent(e, i, o || n, s), c), i.event_id
    );
  }
  captureSession(e) {
    this.sendSession(e), oe(e, { init: !1 });
  }
  getDsn() {
    return this._dsn;
  }
  getOptions() {
    return this._options;
  }
  getSdkMetadata() {
    return this._options._metadata;
  }
  getTransport() {
    return this._transport;
  }
  async flush(e) {
    let t = this._transport;
    if ((this.emit(`flush`), !t)) return !0;
    let n = await this._isClientDoneProcessing(e),
      r = await t.flush(e);
    return n && r;
  }
  async close(e) {
    Cr(this);
    let t = await this.flush(e);
    return (this.getOptions().enabled = !1), this.emit(`close`), t;
  }
  getEventProcessors() {
    return this._eventProcessors;
  }
  addEventProcessor(e) {
    this._eventProcessors.push(e);
  }
  init() {
    (this._isEnabled() ||
      this._options.integrations.some(({ name: e }) =>
        e.startsWith(`Spotlight`)
      )) &&
      this._setupIntegrations();
  }
  getIntegrationByName(e) {
    return this._integrations[e];
  }
  addIntegration(e) {
    let t = this._integrations[e.name];
    !t && e.beforeSetup && e.beforeSetup(this),
      mr(this, e, this._integrations),
      t || pr(this, [e]);
  }
  sendEvent(e, t = {}) {
    this.emit(`beforeSendEvent`, e, t);
    let n = Mr(e, this),
      r = Ae(e, this._dsn, this._options._metadata, this._options.tunnel);
    for (let e of t.attachments || []) r = O(r, c(e));
    n && (r = O(r, n)),
      this.sendEnvelope(r).then(t => this.emit(`afterSendEvent`, e, t));
  }
  sendSession(e) {
    let { release: t, environment: n = ue } = this._options;
    if (`aggregates` in e) {
      let r = e.attrs || {};
      if (!r.release && !t) {
        N && M.warn(qr);
        return;
      }
      (r.release = r.release || t),
        (r.environment = r.environment || n),
        (e.attrs = r);
    } else {
      if (!e.release && !t) {
        N && M.warn(qr);
        return;
      }
      (e.release = e.release || t), (e.environment = e.environment || n);
    }
    this.emit(`beforeSendSession`, e);
    let r = Pt(e, this._dsn, this._options._metadata, this._options.tunnel);
    this.sendEnvelope(r);
  }
  recordDroppedEvent(e, t, n = 1) {
    if (this._options.sendClientReports) {
      let r = `${e}:${t}`;
      N && M.log(`Recording outcome: "${r}"${n > 1 ? ` (${n} times)` : ``}`),
        (this._outcomes[r] = (this._outcomes[r] || 0) + n);
    }
  }
  on(e, t) {
    let n = (this._hooks[e] = this._hooks[e] || new Set()),
      r = (...e) => t(...e);
    return (
      n.add(r),
      () => {
        n.delete(r);
      }
    );
  }
  emit(e, ...t) {
    let n = this._hooks[e];
    n && n.forEach(e => e(...t));
  }
  async sendEnvelope(e) {
    if ((this.emit(`beforeEnvelope`, e), this._isEnabled() && this._transport))
      try {
        return await this._transport.send(e);
      } catch (e) {
        return N && M.error(`Error while sending envelope:`, e), {};
      }
    return N && M.error(`Transport disabled`), {};
  }
  registerCleanup(e) {}
  dispose() {}
  _setupIntegrations() {
    let { integrations: e } = this._options;
    (this._integrations = fr(this, e)), pr(this, e);
  }
  _updateSessionFromEvent(e, t) {
    let n = t.level === `fatal`,
      r = !1,
      i = t.exception?.values;
    if (i) {
      (r = !0), (n = !1);
      for (let e of i)
        if (e.mechanism?.handled === !1) {
          n = !0;
          break;
        }
    }
    let a = e.status === `ok`;
    ((a && e.errors === 0) || (a && n)) &&
      (oe(e, {
        ...(n && { status: `crashed` }),
        errors: e.errors || Number(r || n)
      }),
      this.captureSession(e));
  }
  async _isClientDoneProcessing(e) {
    let t = 0;
    for (; !e || t < e; ) {
      if ((await new Promise(e => setTimeout(e, 1)), !this._numProcessing))
        return !0;
      t++;
    }
    return !1;
  }
  _isEnabled() {
    return this.getOptions().enabled !== !1 && this._transport !== void 0;
  }
  _prepareEvent(e, t, n, r) {
    let i = this.getOptions(),
      a = Object.keys(this._integrations);
    return (
      !t.integrations && a?.length && (t.integrations = a),
      this.emit(`preprocessEvent`, e, t),
      e.type || r.setLastEventId(e.event_id || t.event_id),
      Ie(i, e, t, n, this, r).then(e =>
        e === null
          ? e
          : (this.emit(`postprocessEvent`, e, t),
            (e.contexts = {
              trace: { ...e.contexts?.trace, ...me(n) },
              ...e.contexts
            }),
            (e.sdkProcessingMetadata = {
              dynamicSamplingContext: b(this, n),
              ...e.sdkProcessingMetadata
            }),
            e)
      )
    );
  }
  _captureEvent(e, t = {}, n = u(), r = Nt()) {
    return (
      N &&
        oi(e) &&
        M.log(`Captured error event \`${Ur(e)[0] || `<unknown>`}\``),
      this._processEvent(e, t, n, r).then(
        e => e.event_id,
        e => {
          N &&
            (ei(e) ? M.log(e.message) : $r(e) ? M.warn(e.message) : M.warn(e));
        }
      )
    );
  }
  _processEvent(e, t, n, r) {
    let i = this.getOptions(),
      { sampleRate: a } = i,
      o = si(e),
      s = oi(e),
      c = `before send for type \`${e.type || `error`}\``,
      l = a === void 0 ? void 0 : Qe(a);
    if (s && typeof l == `number` && _() > l)
      return (
        this.recordDroppedEvent(`sample_rate`, `error`),
        Ve(
          Qr(
            `Discarding event because it's not included in the random sample (sampling rate = ${a})`
          )
        )
      );
    let u = ri(e.type);
    return this._prepareEvent(e, t, n, r)
      .then(e => {
        if (e === null)
          throw (this.recordDroppedEvent(`event_processor`, u),
          Qr("An event processor returned `null`, will not send event."));
        return t.data?.__sentry__ === !0 ? e : ii(ai(this, i, e, t), c);
      })
      .then(i => {
        if (i === null) {
          if ((this.recordDroppedEvent(`before_send`, u), o)) {
            let t = 1 + (e.spans || []).length;
            this.recordDroppedEvent(`before_send`, `span`, t);
          }
          throw Qr(`${c} returned \`null\`, will not send event.`);
        }
        let a = n.getSession() || r.getSession();
        if ((s && a && this._updateSessionFromEvent(a, i), o)) {
          let e =
            (i.sdkProcessingMetadata?.spanCountBeforeProcessing || 0) -
            (i.spans ? i.spans.length : 0);
          e > 0 && this.recordDroppedEvent(`before_send`, `span`, e);
        }
        let l = i.transaction_info;
        return (
          o &&
            l &&
            i.transaction !== e.transaction &&
            (i.transaction_info = { ...l, source: `custom` }),
          this.sendEvent(i, t),
          i
        );
      })
      .then(null, e => {
        throw ei(e) || $r(e)
          ? e
          : (this.captureException(e, {
              mechanism: { handled: !1, type: `internal` },
              data: { __sentry__: !0 },
              originalException: e
            }),
            Zr(
              `Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.\nReason: ${e}`
            ));
      });
  }
  _process(e, t) {
    this._numProcessing++,
      this._promiseBuffer.add(e).then(
        e => (this._numProcessing--, e),
        e => (
          this._numProcessing--,
          e === Pr && this.recordDroppedEvent(`queue_overflow`, t),
          e
        )
      );
  }
  _clearOutcomes() {
    let e = this._outcomes;
    return (
      (this._outcomes = {}),
      Object.entries(e).map(([e, t]) => {
        let [n, r] = e.split(`:`);
        return { reason: n, category: r, quantity: t };
      })
    );
  }
  _flushOutcomes() {
    N && M.log(`Flushing outcomes...`);
    let e = this._clearOutcomes();
    if (e.length === 0) {
      N && M.log(`No outcomes to send`);
      return;
    }
    if (!this._dsn) {
      N && M.log(`No dsn provided, will not send outcomes`);
      return;
    }
    N && M.log(`Sending outcomes:`, e);
    let t = Hr(e, this._options.tunnel && ke(this._dsn));
    this.sendEnvelope(t);
  }
};
function ri(e) {
  return e === `replay_event` ? `replay` : e || `error`;
}
function ii(e, t) {
  let n = `${t} must return \`null\` or a valid event.`;
  if (Le(e))
    return e.then(
      e => {
        if (!St(e) && e !== null) throw Zr(n);
        return e;
      },
      e => {
        throw Zr(`${t} rejected with ${e}`);
      }
    );
  if (!St(e) && e !== null) throw Zr(n);
  return e;
}
function ai(e, t, n, r) {
  let { beforeSend: i, beforeSendTransaction: a, ignoreSpans: s } = t,
    c = !ae(t.beforeSendSpan) && t.beforeSendSpan,
    l = n;
  if (oi(l) && i) return i(l, r);
  if (si(l)) {
    if (c || s) {
      let t = Wr(l);
      if (
        s?.length &&
        o({ description: t.description, op: t.op, attributes: t.data }, s)
      )
        return null;
      if (c) {
        let e = c(t);
        e ? (l = ie(n, Gr(e))) : ee();
      }
      if (l.spans) {
        let t = [],
          n = l.spans;
        for (let e of n) {
          if (
            s?.length &&
            o({ description: e.description, op: e.op, attributes: e.data }, s)
          ) {
            zt(n, e);
            continue;
          }
          if (c) {
            let n = c(e);
            n ? t.push(n) : (ee(), t.push(e));
          } else t.push(e);
        }
        let r = l.spans.length - t.length;
        r && e.recordDroppedEvent(`before_send`, `span`, r), (l.spans = t);
      }
    }
    if (a) {
      if (l.spans) {
        let e = l.spans.length;
        l.sdkProcessingMetadata = {
          ...n.sdkProcessingMetadata,
          spanCountBeforeProcessing: e
        };
      }
      return a(l, r);
    }
  }
  return l;
}
function oi(e) {
  return e.type === void 0;
}
function si(e) {
  return e.type === `transaction`;
}
function ci(e) {
  let t = 0;
  return e.name && (t += e.name.length * 2), (t += 8), t + ui(e.attributes);
}
function li(e) {
  let t = 0;
  return e.message && (t += e.message.length * 2), t + ui(e.attributes);
}
function ui(e) {
  if (!e) return 0;
  let t = 0;
  return (
    Object.values(e).forEach(e => {
      Array.isArray(e)
        ? (t += e.length * di(e[0]))
        : Pe(e)
        ? (t += di(e))
        : (t += 100);
    }),
    t
  );
}
function di(e) {
  return typeof e == `string`
    ? e.length * 2
    : typeof e == `number`
    ? 8
    : typeof e == `boolean`
    ? 4
    : 0;
}
function fi(e, t) {
  t.debug === !0 &&
    (N
      ? M.enable()
      : Ee(() => {
          console.warn(
            "[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle."
          );
        })),
    u().update(t.initialScope);
  let n = new e(t);
  return pi(n), n.init(), n;
}
function pi(e) {
  u().setClient(e);
}
function mi(e, t) {
  let n = t?.getDsn(),
    r = t?.getOptions().tunnel;
  return gi(e, n) || hi(e, r);
}
function hi(e, t) {
  return t ? vi(e) === vi(t) : !1;
}
function gi(e, t) {
  let n = rr(e);
  return !n || nr(n) || !t
    ? !1
    : _i(n.hostname, t.host) && /(^|&|\?)sentry_key=/.test(n.search);
}
function _i(e, t) {
  return e === t || (t.length > 0 && e.endsWith(`.${t}`));
}
function vi(e) {
  return e[e.length - 1] === `/` ? e.slice(0, -1) : e;
}
function yi(e) {
  `aggregates` in e
    ? e.attrs?.ip_address === void 0 &&
      (e.attrs = { ...e.attrs, ip_address: `{{auto}}` })
    : e.ipAddress === void 0 && (e.ipAddress = `{{auto}}`);
}
function bi(e, t, n = [t], r = `npm`) {
  let i = ((e._metadata = e._metadata || {}).sdk = e._metadata.sdk || {});
  i.name ||
    ((i.name = `sentry.javascript.${t}`),
    (i.packages = n.map(e => ({ name: `${r}:@sentry/${e}`, version: fe }))),
    (i.version = fe));
}
function xi(e = {}) {
  let t = e.client || k();
  if (!De() || !t) return {};
  let n = T(Ft());
  if (n.getTraceData) return n.getTraceData(e);
  let r = e.scope || u(),
    i = e.span || v();
  if (!i && p()) return {};
  let a = i ? Ce(i) : Si(r),
    o = Fe(i ? te(i) : b(t, r));
  if (!Be.test(a))
    return M.warn(`Invalid sentry-trace data. Cannot generate trace data`), {};
  let s = { "sentry-trace": a, baggage: o };
  return e.propagateTraceparent && (s.traceparent = i ? ce(i) : Ci(r)), s;
}
function Si(e) {
  let {
    traceId: t,
    sampled: n,
    propagationSpanId: r
  } = e.getPropagationContext();
  return Et(t, r, n);
}
function Ci(e) {
  let {
    traceId: t,
    sampled: n,
    propagationSpanId: r
  } = e.getPropagationContext();
  return ut(t, r, n);
}
function wi(e, t, n) {
  let r,
    i,
    a,
    o = n?.maxWait ? Math.max(n.maxWait, t) : 0,
    s = n?.setTimeoutImpl || setTimeout;
  function c() {
    return l(), (r = e()), r;
  }
  function l() {
    i !== void 0 && clearTimeout(i),
      a !== void 0 && clearTimeout(a),
      (i = a = void 0);
  }
  function u() {
    return i !== void 0 || a !== void 0 ? c() : r;
  }
  function d() {
    return (
      i && clearTimeout(i), (i = s(c, t)), o && a === void 0 && (a = s(c, o)), r
    );
  }
  return (d.cancel = l), (d.flush = u), d;
}
var Ti = 100;
function Ei(e, t) {
  let n = k(),
    r = Nt();
  if (!n) return;
  let { beforeBreadcrumb: i = null, maxBreadcrumbs: a = Ti } = n.getOptions();
  if (a <= 0) return;
  let o = { timestamp: h(), ...e },
    s = i ? Ee(() => i(o, t)) : o;
  s !== null &&
    (n.emit && n.emit(`beforeAddBreadcrumb`, s, t), r.addBreadcrumb(s, a));
}
var Di,
  Oi = `FunctionToString`,
  ki = new WeakMap(),
  Ai = hr(() => ({
    name: Oi,
    setupOnce() {
      Di = Function.prototype.toString;
      try {
        Function.prototype.toString = function(...e) {
          let t = Se(this),
            n = ki.has(k()) && t !== void 0 ? t : this;
          return Di.apply(n, e);
        };
      } catch {}
    },
    setup(e) {
      ki.set(e, !0);
    }
  })),
  ji = [
    /^Script error\.?$/,
    /^Javascript error: Script error\.? on line 0$/,
    /^ResizeObserver loop completed with undelivered notifications.$/,
    /^Cannot redefine property: googletag$/,
    /^Can't find variable: gmo$/,
    /^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/,
    /can't redefine non-configurable property "solana"/,
    /vv\(\)\.getRestrictions is not a function/,
    /Can't find variable: _AutofillCallbackHandler/,
    /Object Not Found Matching Id:\d+, MethodName:simulateEvent/,
    /^Java exception was raised during method invocation$/
  ],
  Mi = `EventFilters`,
  Ni = hr((e = {}) => {
    let t;
    return {
      name: Mi,
      setup(n) {
        t = Fi(e, n.getOptions());
      },
      processEvent(n, r, i) {
        return (t ||= Fi(e, i.getOptions())), Ii(n, t) ? null : n;
      }
    };
  }),
  Pi = hr((e = {}) => ({ ...Ni(e), name: `InboundFilters` }));
function Fi(e = {}, t = {}) {
  return {
    allowUrls: [...(e.allowUrls || []), ...(t.allowUrls || [])],
    denyUrls: [...(e.denyUrls || []), ...(t.denyUrls || [])],
    ignoreErrors: [
      ...(e.ignoreErrors || []),
      ...(t.ignoreErrors || []),
      ...(e.disableErrorDefaults ? [] : ji)
    ],
    ignoreTransactions: [
      ...(e.ignoreTransactions || []),
      ...(t.ignoreTransactions || [])
    ]
  };
}
function Ii(e, t) {
  if (!e.type) {
    if (Li(e, t.ignoreErrors))
      return (
        N &&
          M.warn(
            `Event dropped due to being matched by \`ignoreErrors\` option.\nEvent: ${s(
              e
            )}`
          ),
        !0
      );
    if (Hi(e))
      return (
        N &&
          M.warn(
            `Event dropped due to not having an error message, error type or stacktrace.\nEvent: ${s(
              e
            )}`
          ),
        !0
      );
    if (Ri(e, t.denyUrls))
      return (
        N &&
          M.warn(
            `Event dropped due to being matched by \`denyUrls\` option.\nEvent: ${s(
              e
            )}.\nUrl: ${Vi(e)}`
          ),
        !0
      );
    if (!zi(e, t.allowUrls))
      return (
        N &&
          M.warn(
            `Event dropped due to not being matched by \`allowUrls\` option.\nEvent: ${s(
              e
            )}.\nUrl: ${Vi(e)}`
          ),
        !0
      );
  } else if (e.type === `transaction` && F(e, t.ignoreTransactions))
    return (
      N &&
        M.warn(
          `Event dropped due to being matched by \`ignoreTransactions\` option.\nEvent: ${s(
            e
          )}`
        ),
      !0
    );
  return !1;
}
function Li(e, t) {
  return t?.length ? Ur(e).some(e => ge(e, t)) : !1;
}
function F(e, t) {
  if (!t?.length) return !1;
  let n = e.transaction;
  return n ? ge(n, t) : !1;
}
function Ri(e, t) {
  if (!t?.length) return !1;
  let n = Vi(e);
  return n ? ge(n, t) : !1;
}
function zi(e, t) {
  if (!t?.length) return !0;
  let n = Vi(e);
  return n ? ge(n, t) : !0;
}
function Bi(e = []) {
  for (let t = e.length - 1; t >= 0; t--) {
    let n = e[t];
    if (n && n.filename !== `<anonymous>` && n.filename !== `[native code]`)
      return n.filename || null;
  }
  return null;
}
function Vi(e) {
  try {
    let t = [...(e.exception?.values ?? [])]
      .reverse()
      .find(
        e => e.mechanism?.parent_id === void 0 && e.stacktrace?.frames?.length
      )?.stacktrace?.frames;
    return t ? Bi(t) : null;
  } catch {
    return N && M.error(`Cannot extract url for event ${s(e)}`), null;
  }
}
function Hi(e) {
  return e.exception?.values?.length
    ? !e.message &&
        !e.exception.values.some(
          e => e.stacktrace || (e.type && e.type !== `Error`) || e.value
        )
    : !1;
}
function Ui(e, t, n, r, i, a) {
  if (!i.exception?.values || !a || !Oe(a.originalException, Error)) return;
  let o =
    i.exception.values.length > 0
      ? i.exception.values[i.exception.values.length - 1]
      : void 0;
  o &&
    (i.exception.values = Wi(
      e,
      t,
      r,
      a.originalException,
      n,
      i.exception.values,
      o,
      0
    ));
}
function Wi(e, t, n, r, i, a, o, s) {
  if (a.length >= n + 1) return a;
  let c = [...a];
  if (Oe(r[i], Error)) {
    Ki(o, s, r);
    let a = e(t, r[i]),
      l = c.length;
    qi(a, i, l, s), (c = Wi(e, t, n, r[i], i, [a, ...c], a, l));
  }
  return (
    Gi(r) &&
      r.errors.forEach((a, l) => {
        if (Oe(a, Error)) {
          Ki(o, s, r);
          let u = e(t, a),
            d = c.length;
          qi(u, `errors[${l}]`, d, s), (c = Wi(e, t, n, a, i, [u, ...c], u, d));
        }
      }),
    c
  );
}
function Gi(e) {
  return Array.isArray(e.errors);
}
function Ki(e, t, n) {
  e.mechanism = {
    handled: !0,
    type: `auto.core.linked_errors`,
    ...(Gi(n) && { is_exception_group: !0 }),
    ...e.mechanism,
    exception_id: t
  };
}
function qi(e, t, n, r) {
  e.mechanism = {
    handled: !0,
    ...e.mechanism,
    type: `chained`,
    source: t,
    exception_id: n,
    parent_id: r
  };
}
function Ji(e) {
  return (
    lt(e) &&
    `__sentry_fetch_url_host__` in e &&
    typeof e.__sentry_fetch_url_host__ == `string`
  );
}
function Yi(e) {
  return Ji(e) ? `${e.message} (${e.__sentry_fetch_url_host__})` : e.message;
}
var Xi = new Set([]);
function Zi(e) {
  let t = `console`,
    n = Ln(t, e);
  return Rn(t, Qi), n;
}
function Qi() {
  `console` in l &&
    Ge.forEach(function(e) {
      e in l.console &&
        C(l.console, e, function(t) {
          return (
            (Rt[e] = t),
            function(...t) {
              let n = t[0],
                r = Rt[e],
                i = Xi.size && typeof n == `string` && ge(n, Xi);
              i || zn(`console`, { args: t, level: e }),
                (!i || (N && M.isEnabled())) && r?.apply(l.console, t);
            }
          );
        });
    });
}
function $i(e) {
  return e === `warn`
    ? `warning`
    : [`fatal`, `error`, `warning`, `log`, `info`, `debug`].includes(e)
    ? e
    : `log`;
}
var ea = `Dedupe`,
  ta = hr(() => {
    let e;
    return {
      name: ea,
      processEvent(t) {
        if (t.type) return t;
        try {
          if (na(t, e))
            return (
              N &&
                M.warn(
                  `Event dropped due to being a duplicate of previously captured event.`
                ),
              null
            );
        } catch {}
        return (e = t);
      }
    };
  });
function na(e, t) {
  return t ? !!(ra(e, t) || ia(e, t)) : !1;
}
function ra(e, t) {
  let n = e.message,
    r = t.message;
  return !(
    (!n && !r) ||
    (n && !r) ||
    (!n && r) ||
    n !== r ||
    !oa(e, t) ||
    !aa(e, t)
  );
}
function ia(e, t) {
  let n = sa(t),
    r = sa(e);
  return !(
    !n ||
    !r ||
    n.type !== r.type ||
    n.value !== r.value ||
    !oa(e, t) ||
    !aa(e, t)
  );
}
function aa(e, t) {
  let n = mt(e),
    r = mt(t);
  if (!n && !r) return !0;
  if ((n && !r) || (!n && r) || ((n = n), (r = r), r.length !== n.length))
    return !1;
  for (let e = 0; e < r.length; e++) {
    let t = r[e],
      i = n[e];
    if (
      t.filename !== i.filename ||
      t.lineno !== i.lineno ||
      t.colno !== i.colno ||
      t.function !== i.function
    )
      return !1;
  }
  return !0;
}
function oa(e, t) {
  let n = e.fingerprint,
    r = t.fingerprint;
  if (!n && !r) return !0;
  if ((n && !r) || (!n && r)) return !1;
  (n = n), (r = r);
  try {
    return n.join(``) === r.join(``);
  } catch {
    return !1;
  }
}
function sa(e) {
  return e.exception?.values?.[0];
}
var ca = `ConversationId`,
  la = hr(() => ({
    name: ca,
    setup(e) {
      e.on(`spanStart`, e => {
        let t = u().getScopeData(),
          n = Nt().getScopeData(),
          r = t.conversationId || n.conversationId;
        if (r) {
          let { op: t, data: n, description: i } = A(e);
          if (
            !t?.startsWith(`gen_ai.`) &&
            !n[`ai.operationId`] &&
            !i?.startsWith(`ai.`)
          )
            return;
          e.setAttribute(kt, r);
        }
      });
    }
  }));
function ua(e, t, n, r, i) {
  if (!e.fetchData) return;
  let { method: a, url: o } = e.fetchData,
    s = _e() && t(o);
  if (e.endTimestamp) {
    let t = e.fetchData.__span;
    if (!t) return;
    let n = r[t];
    n && (s && (pa(n, e), da(n, e, i)), delete r[t]);
    return;
  }
  let { spanOrigin: c = `auto.http.browser`, propagateTraceparent: l = !1 } =
      typeof i == `object` ? i : { spanOrigin: i },
    u = k(),
    d = !!v() || (!!u && At(u)),
    f = s && d ? at(_a(o, a, c)) : new E();
  if (
    (s && !d && u?.recordDroppedEvent(`no_parent_span`, `span`),
    (e.fetchData.__span = f.spanContext().spanId),
    (r[f.spanContext().spanId] = f),
    n(e.fetchData.url))
  ) {
    let t = e.args[0],
      n = { ...(e.args[1] || {}) },
      r = fa(t, n, _e() && d ? f : void 0, l);
    r && ((e.args[1] = n), (n.headers = r));
  }
  if (u) {
    let t = {
      input: e.args,
      response: e.response,
      startTimestamp: e.startTimestamp,
      endTimestamp: e.endTimestamp
    };
    u.emit(`beforeOutgoingRequestSpan`, f, t);
  }
  return f;
}
function da(e, t, n) {
  (typeof n == `object` && n ? n.onRequestSpanEnd : void 0)?.(e, {
    headers: t.response?.headers,
    error: t.error
  });
}
function fa(e, t, n, r) {
  let i = xi({ span: n, propagateTraceparent: r }),
    a = i[`sentry-trace`],
    o = i.baggage,
    s = i.traceparent;
  if (!a) return;
  let c = t.headers || (rt(e) ? e.headers : void 0);
  if (!c) return { ...i };
  if (ha(c)) {
    let e = new Headers(c);
    if (
      (e.get(`sentry-trace`) || e.set(`sentry-trace`, a),
      r && s && !e.get(`traceparent`) && e.set(`traceparent`, s),
      o)
    ) {
      let t = e.get(`baggage`);
      t ? ma(t) || e.set(`baggage`, `${t},${o}`) : e.set(`baggage`, o);
    }
    return e;
  } else if (ga(c)) {
    let e = [...c];
    e.find(e => e[0] === `sentry-trace`) || e.push([`sentry-trace`, a]),
      r &&
        s &&
        !e.find(e => e[0] === `traceparent`) &&
        e.push([`traceparent`, s]);
    let t = c.find(
      e => e[0] === `baggage` && typeof e[1] == `string` && ma(e[1])
    );
    return o && !t && e.push([`baggage`, o]), e;
  } else {
    let e = `sentry-trace` in c ? c[`sentry-trace`] : void 0,
      t = `traceparent` in c ? c.traceparent : void 0,
      n = `baggage` in c ? c.baggage : void 0,
      i = n ? (Array.isArray(n) ? [...n] : [n]) : [],
      l = n && (Array.isArray(n) ? n.find(e => ma(e)) : ma(n));
    o && !l && i.push(o);
    let u = Object.assign({}, c, {
      "sentry-trace": e ?? a,
      baggage: i.length > 0 ? i.join(`,`) : void 0
    });
    return r && s && !t && (u.traceparent = s), u;
  }
}
function pa(e, t) {
  if (t.response) {
    it(e, t.response.status);
    let n = t.response?.headers?.get(`content-length`);
    if (n) {
      let t = parseInt(n);
      t > 0 && e.setAttribute(`http.response_content_length`, t);
    }
  } else t.error && e.setStatus({ code: 2, message: `internal_error` });
  e.end();
}
function ma(e) {
  return typeof e == `string`
    ? e.split(`,`).some(e => e.trim().startsWith(Ct))
    : !1;
}
function ha(e) {
  return typeof Headers < `u` && Oe(e, Headers);
}
function ga(e) {
  return Array.isArray(e)
    ? e.every(
        e => Array.isArray(e) && e.length === 2 && typeof e[0] == `string`
      )
    : !1;
}
function _a(e, t, n) {
  if (e.startsWith(`data:`))
    return { name: `${t} ${sr(e)}`, attributes: va(e, void 0, t, n) };
  let r = rr(e);
  return { name: `${t} ${r ? ir(r) : e}`, attributes: va(e, r, t, n) };
}
function va(e, t, n, r) {
  let i = {
    url: sr(e),
    type: `fetch`,
    "http.method": n,
    [j]: r,
    [Ke]: `http.client`
  };
  return (
    t &&
      (nr(t) || ((i[`http.url`] = sr(t.href)), (i[`server.address`] = t.host)),
      t.search && (i[`http.query`] = t.search),
      t.hash && (i[`http.fragment`] = t.hash)),
    i
  );
}
function ya(e) {
  if (e !== void 0) {
    if (e >= 400 && e < 500) return `warning`;
    if (e >= 500) return `error`;
  }
}
var ba = l;
function xa() {
  return `history` in ba && !!ba.history;
}
function Sa() {
  if (!(`fetch` in ba)) return !1;
  try {
    return new Headers(), new Request(`data:,`), new Response(), !0;
  } catch {
    return !1;
  }
}
function Ca(e) {
  return (
    e && /^function\s+\w+\(\)\s+\{\s+\[native code\]\s+\}$/.test(e.toString())
  );
}
function wa() {
  if (typeof EdgeRuntime == `string`) return !0;
  if (!Sa()) return !1;
  if (Ca(ba.fetch)) return !0;
  let e = !1,
    t = ba.document;
  if (t && typeof t.createElement == `function`)
    try {
      let n = t.createElement(`iframe`);
      (n.hidden = !0),
        t.head.appendChild(n),
        n.contentWindow?.fetch && (e = Ca(n.contentWindow.fetch)),
        t.head.removeChild(n);
    } catch (e) {
      N &&
        M.warn(
          `Could not create sandbox iframe for pure fetch check, bailing to window.fetch: `,
          e
        );
    }
  return e;
}
function Ta(e, t) {
  let n = `fetch`,
    r = Ln(n, e);
  return Rn(n, () => Da(void 0, t)), r;
}
function Ea(e) {
  let t = `fetch-body-resolved`,
    n = Ln(t, e);
  return Rn(t, () => Da(ka)), n;
}
function Da(e, t = !1) {
  (t && !wa()) ||
    C(l, `fetch`, function(t) {
      return function(...n) {
        let r = Error(),
          { method: i, url: a } = Ma(n),
          o = {
            args: n,
            fetchData: { method: i, url: a },
            startTimestamp: x() * 1e3,
            virtualError: r,
            headers: Na(n)
          };
        return (
          e || zn(`fetch`, { ...o }),
          t.apply(l, n).then(
            async t => (
              e
                ? e(t)
                : zn(`fetch`, { ...o, endTimestamp: x() * 1e3, response: t }),
              t
            ),
            e => {
              zn(`fetch`, { ...o, endTimestamp: x() * 1e3, error: e }),
                lt(e) &&
                  e.stack === void 0 &&
                  ((e.stack = r.stack), w(e, `framesToPop`, 1));
              let t = k()?.getOptions().enhanceFetchErrorMessages ?? `always`;
              if (
                t !== !1 &&
                e instanceof TypeError &&
                (e.message === `Failed to fetch` ||
                  e.message === `Load failed` ||
                  e.message ===
                    `NetworkError when attempting to fetch resource.`)
              )
                try {
                  let n = new URL(o.fetchData.url).host;
                  t === `always`
                    ? (e.message = `${e.message} (${n})`)
                    : w(e, `__sentry_fetch_url_host__`, n);
                } catch {}
              throw e;
            }
          )
        );
      };
    });
}
async function Oa(e, t) {
  if (e?.body) {
    let n = e.body,
      r = n.getReader(),
      i = setTimeout(() => {
        n.cancel().then(null, () => {});
      }, 90 * 1e3),
      a = !0;
    for (; a; ) {
      let e;
      try {
        e = setTimeout(() => {
          n.cancel().then(null, () => {});
        }, 5e3);
        let { done: i } = await r.read();
        clearTimeout(e), i && (t(), (a = !1));
      } catch {
        a = !1;
      } finally {
        clearTimeout(e);
      }
    }
    clearTimeout(i), r.releaseLock(), n.cancel().then(null, () => {});
  }
}
function ka(e) {
  let t;
  try {
    t = e.clone();
  } catch {
    return;
  }
  Oa(t, () => {
    zn(`fetch-body-resolved`, { endTimestamp: x() * 1e3, response: e });
  });
}
function Aa(e, t) {
  return !!e && typeof e == `object` && !!e[t];
}
function ja(e) {
  return typeof e == `string`
    ? e
    : e
    ? Aa(e, `url`)
      ? e.url
      : e.toString
      ? e.toString()
      : ``
    : ``;
}
function Ma(e) {
  if (e.length === 0) return { method: `GET`, url: `` };
  if (e.length === 2) {
    let [t, n] = e;
    return {
      url: ja(t),
      method: Aa(n, `method`)
        ? String(n.method).toUpperCase()
        : rt(t) && Aa(t, `method`)
        ? String(t.method).toUpperCase()
        : `GET`
    };
  }
  let t = e[0];
  return {
    url: ja(t),
    method: Aa(t, `method`) ? String(t.method).toUpperCase() : `GET`
  };
}
function Na(e) {
  let [t, n] = e;
  try {
    if (typeof n == `object` && n && `headers` in n && n.headers)
      return new Headers(n.headers);
    if (rt(t)) return new Headers(t.headers);
  } catch {}
}
function Pa(e, t) {
  let n = La(e, t),
    r = { type: Ha(t), value: Ua(t) };
  return (
    n.length && (r.stacktrace = { frames: n }),
    r.type === void 0 &&
      r.value === `` &&
      (r.value = `Unrecoverable error caught`),
    r
  );
}
function Fa(e, t, n, r) {
  let i = k()?.getOptions().normalizeDepth,
    a = Xa(t),
    o = { __serialized__: re(t, i) };
  if (a) return { exception: { values: [Pa(e, a)] }, extra: o };
  let s = {
    exception: {
      values: [
        {
          type: Ze(t) ? t.constructor.name : r ? `UnhandledRejection` : `Error`,
          value: Ja(t, { isUnhandledRejection: r })
        }
      ]
    },
    extra: o
  };
  if (n) {
    let t = La(e, n);
    t.length && (s.exception.values[0].stacktrace = { frames: t });
  }
  return s;
}
function Ia(e, t) {
  return { exception: { values: [Pa(e, t)] } };
}
function La(e, t) {
  let n = t.stacktrace || t.stack || ``,
    r = za(t),
    i = Ba(t);
  try {
    return e(n, r, i);
  } catch {}
  return [];
}
var Ra = /Minified React error #\d+;/i;
function za(e) {
  return e && Ra.test(e.message) ? 1 : 0;
}
function Ba(e) {
  return typeof e.framesToPop == `number` ? e.framesToPop : 0;
}
function Va(e) {
  return typeof WebAssembly < `u` && WebAssembly.Exception !== void 0
    ? e instanceof WebAssembly.Exception
    : !1;
}
function Ha(e) {
  let t = e?.name;
  return !t && Va(e)
    ? e.message && Array.isArray(e.message) && e.message.length == 2
      ? e.message[0]
      : `WebAssembly.Exception`
    : t;
}
function Ua(e) {
  let t = e?.message;
  return Va(e)
    ? Array.isArray(e.message) && e.message.length == 2
      ? e.message[1]
      : `wasm exception`
    : t
    ? t.error && typeof t.error.message == `string`
      ? Yi(t.error)
      : Yi(e)
    : `No error message`;
}
function Wa(e, t, n, r) {
  let i = Ka(e, t, n?.syntheticException || void 0, r);
  return (
    ne(i), (i.level = `error`), n?.event_id && (i.event_id = n.event_id), pt(i)
  );
}
function Ga(e, t, n = `info`, r, i) {
  let a = qa(e, t, r?.syntheticException || void 0, i);
  return (a.level = n), r?.event_id && (a.event_id = r.event_id), pt(a);
}
function Ka(e, t, n, r, i) {
  let a;
  if (yt(t) && t.error) return Ia(e, t.error);
  if (ze(t) || Tt(t)) {
    let i = t;
    if (`stack` in t) a = Ia(e, t);
    else {
      let t = i.name || (ze(i) ? `DOMError` : `DOMException`),
        o = i.message ? `${t}: ${i.message}` : t;
      (a = qa(e, o, n, r)), de(a, o);
    }
    return (
      `code` in i && (a.tags = { ...a.tags, "DOMException.code": `${i.code}` }),
      a
    );
  }
  return lt(t)
    ? Ia(e, t)
    : St(t) || Ze(t)
    ? ((a = Fa(e, t, n, i)), ne(a, { synthetic: !0 }), a)
    : ((a = qa(e, t, n, r)),
      de(a, `${t}`, void 0),
      ne(a, { synthetic: !0 }),
      a);
}
function qa(e, t, n, r) {
  let i = {};
  if (r && n) {
    let r = La(e, n);
    r.length &&
      (i.exception = { values: [{ value: t, stacktrace: { frames: r } }] }),
      ne(i, { synthetic: !0 });
  }
  if (dt(t)) {
    let { __sentry_template_string__: e, __sentry_template_values__: n } = t;
    return (i.logentry = { message: e, params: n }), i;
  }
  return (i.message = t), i;
}
function Ja(e, { isUnhandledRejection: t }) {
  let n = _t(e),
    r = t ? `promise rejection` : `exception`;
  return yt(e)
    ? `Event \`ErrorEvent\` captured as ${r} with message \`${e.message}\``
    : Ze(e)
    ? `Event \`${Ya(e)}\` (type=${e.type}) captured as ${r}`
    : `Object captured as ${r} with keys: ${n}`;
}
function Ya(e) {
  try {
    let t = Object.getPrototypeOf(e);
    return t ? t.constructor.name : void 0;
  } catch {}
}
function Xa(e) {
  return Object.values(e).find(e => e instanceof Error);
}
var Za = class extends ni {
  constructor(e) {
    let t = Qa(e);
    bi(t, `browser`, [`browser`], P.SENTRY_SDK_SOURCE || _r()),
      t._metadata?.sdk &&
        (t._metadata.sdk.settings = {
          infer_ip: t.sendDefaultPii ? `auto` : `never`,
          ...t._metadata.sdk.settings
        }),
      super(t);
    let {
        sendDefaultPii: n,
        sendClientReports: r,
        enableLogs: i,
        _experiments: a,
        enableMetrics: o
      } = this._options,
      s = o ?? a?.enableMetrics ?? !0;
    P.document &&
      (r || i || s) &&
      P.document.addEventListener(`visibilitychange`, () => {
        P.document.visibilityState === `hidden` &&
          (r && this._flushOutcomes(), i && Cr(this), s && Or(this));
      }),
      n && this.on(`beforeSendSession`, yi);
  }
  eventFromException(e, t) {
    return Wa(this._options.stackParser, e, t, this._options.attachStacktrace);
  }
  eventFromMessage(e, t = `info`, n) {
    return Ga(
      this._options.stackParser,
      e,
      t,
      n,
      this._options.attachStacktrace
    );
  }
  _prepareEvent(e, t, n, r) {
    return (
      (e.platform = e.platform || `javascript`), super._prepareEvent(e, t, n, r)
    );
  }
};
function Qa(e) {
  return {
    release:
      typeof __SENTRY_RELEASE__ == `string`
        ? __SENTRY_RELEASE__
        : P.SENTRY_RELEASE?.id,
    sendClientReports: !0,
    parentSpanIsAlwaysRootSpan: !0,
    ...e
  };
}
var $a = typeof __SENTRY_DEBUG__ > `u` || __SENTRY_DEBUG__,
  I = l,
  eo = (e, t) => (e > t[1] ? `poor` : e > t[0] ? `needs-improvement` : `good`),
  to = (e, t, n, r) => {
    let i, a;
    return o => {
      t.value >= 0 &&
        (o || r) &&
        ((a = t.value - (i ?? 0)),
        (a || i === void 0) &&
          ((i = t.value), (t.delta = a), (t.rating = eo(t.value, n)), e(t)));
    };
  },
  no = (e = !0) => {
    let t = I.performance?.getEntriesByType?.(`navigation`)[0];
    if (!e || (t && t.responseStart > 0 && t.responseStart < performance.now()))
      return t;
  },
  ro = () => no()?.activationStart ?? 0;
function io(e, t, n) {
  I.document && I.addEventListener(e, t, n);
}
function ao(e, t, n) {
  I.document && I.removeEventListener(e, t, n);
}
var oo = -1,
  so = new Set(),
  co = () =>
    I.document?.visibilityState === `hidden` && !I.document?.prerendering
      ? 0
      : 1 / 0,
  lo = e => {
    if (fo(e) && oo > -1) {
      if (e.type === `visibilitychange` || e.type === `pagehide`)
        for (let e of so) e();
      isFinite(oo) ||
        ((oo = e.type === `visibilitychange` ? e.timeStamp : 0),
        ao(`prerenderingchange`, lo, !0));
    }
  },
  uo = () => {
    if (I.document && oo < 0) {
      let e = ro();
      (oo =
        (I.document.prerendering
          ? void 0
          : globalThis.performance
              .getEntriesByType(`visibility-state`)
              .filter(t => t.name === `hidden` && t.startTime > e)[0]
              ?.startTime) ?? co()),
        io(`visibilitychange`, lo, !0),
        io(`pagehide`, lo, !0),
        io(`prerenderingchange`, lo, !0);
    }
    return {
      get firstHiddenTime() {
        return oo;
      },
      onHidden(e) {
        so.add(e);
      }
    };
  };
function fo(e) {
  return e.type === `pagehide` || I.document?.visibilityState === `hidden`;
}
var po = () =>
    `v5-${Date.now()}-${Math.floor(Math.random() * 8999999999999) +
      0xe8d4a51000}`,
  mo = (e, t = -1) => {
    let n = no(),
      r = `navigate`;
    return (
      n &&
        (I.document?.prerendering || ro() > 0
          ? (r = `prerender`)
          : I.document?.wasDiscarded
          ? (r = `restore`)
          : n.type && (r = n.type.replace(/_/g, `-`))),
      {
        name: e,
        value: t,
        rating: `good`,
        delta: 0,
        entries: [],
        id: po(),
        navigationType: r
      }
    );
  },
  ho = new WeakMap();
function L(e, t) {
  try {
    return ho.get(e) || ho.set(e, new t()), ho.get(e);
  } catch {
    return new t();
  }
}
var R = class e {
    constructor() {
      e.prototype.__init.call(this), e.prototype.__init2.call(this);
    }
    __init() {
      this._sessionValue = 0;
    }
    __init2() {
      this._sessionEntries = [];
    }
    _processEntry(e) {
      if (e.hadRecentInput) return;
      let t = this._sessionEntries[0],
        n = this._sessionEntries[this._sessionEntries.length - 1];
      this._sessionValue &&
      t &&
      n &&
      e.startTime - n.startTime < 1e3 &&
      e.startTime - t.startTime < 5e3
        ? ((this._sessionValue += e.value), this._sessionEntries.push(e))
        : ((this._sessionValue = e.value), (this._sessionEntries = [e])),
        this._onAfterProcessingUnexpectedShift?.(e);
    }
  },
  go = (e, t, n = {}) => {
    try {
      if (PerformanceObserver.supportedEntryTypes.includes(e)) {
        let r = new PerformanceObserver(e => {
          Promise.resolve().then(() => {
            t(e.getEntries());
          });
        });
        return r.observe({ type: e, buffered: !0, ...n }), r;
      }
    } catch {}
  },
  _o = e => {
    let t = !1;
    return () => {
      t ||= (e(), !0);
    };
  },
  vo = e => {
    I.document?.prerendering
      ? addEventListener(`prerenderingchange`, () => e(), !0)
      : e();
  },
  yo = [1800, 3e3],
  bo = (e, t = {}) => {
    vo(() => {
      let n = uo(),
        r = mo(`FCP`),
        i,
        a = go(`paint`, e => {
          for (let t of e)
            t.name === `first-contentful-paint` &&
              (a.disconnect(),
              t.startTime < n.firstHiddenTime &&
                ((r.value = Math.max(t.startTime - ro(), 0)),
                r.entries.push(t),
                i(!0)));
        });
      a && (i = to(e, r, yo, t.reportAllChanges));
    });
  },
  xo = [0.1, 0.25],
  So = (e, t = {}) => {
    bo(
      _o(() => {
        let n = mo(`CLS`, 0),
          r,
          i = uo(),
          a = L(t, R),
          o = e => {
            for (let t of e) a._processEntry(t);
            a._sessionValue > n.value &&
              ((n.value = a._sessionValue),
              (n.entries = a._sessionEntries),
              r());
          },
          s = go(`layout-shift`, o);
        s &&
          ((r = to(e, n, xo, t.reportAllChanges)),
          i.onHidden(() => {
            o(s.takeRecords()), r(!0);
          }),
          I?.setTimeout?.(r));
      })
    );
  },
  Co = 0,
  wo = 1 / 0,
  To = 0,
  Eo = e => {
    e.forEach(e => {
      e.interactionId &&
        ((wo = Math.min(wo, e.interactionId)),
        (To = Math.max(To, e.interactionId)),
        (Co = To ? (To - wo) / 7 + 1 : 0));
    });
  },
  Do,
  Oo = () => (Do ? Co : performance.interactionCount || 0),
  ko = () => {
    `interactionCount` in performance ||
      Do ||
      (Do = go(`event`, Eo, {
        type: `event`,
        buffered: !0,
        durationThreshold: 0
      }));
  },
  Ao = 10,
  jo = 0,
  Mo = () => Oo() - jo,
  No = class e {
    constructor() {
      e.prototype.__init.call(this), e.prototype.__init2.call(this);
    }
    __init() {
      this._longestInteractionList = [];
    }
    __init2() {
      this._longestInteractionMap = new Map();
    }
    _resetInteractions() {
      (jo = Oo()),
        (this._longestInteractionList.length = 0),
        this._longestInteractionMap.clear();
    }
    _estimateP98LongestInteraction() {
      let e = Math.min(
        this._longestInteractionList.length - 1,
        Math.floor(Mo() / 50)
      );
      return this._longestInteractionList[e];
    }
    _processEntry(e) {
      if (
        (this._onBeforeProcessingEntry?.(e),
        !(e.interactionId || e.entryType === `first-input`))
      )
        return;
      let t = this._longestInteractionList.at(-1),
        n = this._longestInteractionMap.get(e.interactionId);
      if (
        n ||
        this._longestInteractionList.length < Ao ||
        e.duration > t._latency
      ) {
        if (
          (n
            ? e.duration > n._latency
              ? ((n.entries = [e]), (n._latency = e.duration))
              : e.duration === n._latency &&
                e.startTime === n.entries[0].startTime &&
                n.entries.push(e)
            : ((n = {
                id: e.interactionId,
                entries: [e],
                _latency: e.duration
              }),
              this._longestInteractionMap.set(n.id, n),
              this._longestInteractionList.push(n)),
          this._longestInteractionList.sort((e, t) => t._latency - e._latency),
          this._longestInteractionList.length > Ao)
        ) {
          let e = this._longestInteractionList.splice(Ao);
          for (let t of e) this._longestInteractionMap.delete(t.id);
        }
        this._onAfterProcessingINPCandidate?.(n);
      }
    }
  },
  Po = e => {
    let t = I.requestIdleCallback || I.setTimeout;
    I.document?.visibilityState === `hidden`
      ? e()
      : ((e = _o(e)),
        io(`visibilitychange`, e, { once: !0, capture: !0 }),
        io(`pagehide`, e, { once: !0, capture: !0 }),
        t(() => {
          e(),
            ao(`visibilitychange`, e, { capture: !0 }),
            ao(`pagehide`, e, { capture: !0 });
        }));
  },
  Fo = [200, 500],
  Io = 40,
  Lo = (e, t = {}) => {
    if (
      !(
        globalThis.PerformanceEventTiming &&
        `interactionId` in PerformanceEventTiming.prototype
      )
    )
      return;
    let n = uo();
    vo(() => {
      ko();
      let r = mo(`INP`),
        i,
        a = L(t, No),
        o = e => {
          Po(() => {
            for (let t of e) a._processEntry(t);
            let t = a._estimateP98LongestInteraction();
            t &&
              t._latency !== r.value &&
              ((r.value = t._latency), (r.entries = t.entries), i());
          });
        },
        s = go(`event`, o, { durationThreshold: t.durationThreshold ?? Io });
      (i = to(e, r, Fo, t.reportAllChanges)),
        s &&
          (s.observe({ type: `first-input`, buffered: !0 }),
          n.onHidden(() => {
            o(s.takeRecords()), i(!0);
          }));
    });
  },
  Ro = class {
    _processEntry(e) {
      this._onBeforeProcessingEntry?.(e);
    }
  },
  zo = [2500, 4e3],
  Bo = (e, t = {}) => {
    vo(() => {
      let n = uo(),
        r = mo(`LCP`),
        i,
        a = L(t, Ro),
        o = e => {
          t.reportAllChanges || (e = e.slice(-1));
          for (let t of e)
            a._processEntry(t),
              t.startTime < n.firstHiddenTime &&
                ((r.value = Math.max(t.startTime - ro(), 0)),
                (r.entries = [t]),
                i());
        },
        s = go(`largest-contentful-paint`, o);
      if (s) {
        i = to(e, r, zo, t.reportAllChanges);
        let n = _o(() => {
            o(s.takeRecords()), s.disconnect(), i(!0);
          }),
          a = e => {
            e.isTrusted && (Po(n), ao(e.type, a, { capture: !0 }));
          };
        for (let e of [`keydown`, `click`, `visibilitychange`])
          io(e, a, { capture: !0 });
      }
    });
  },
  Vo = [800, 1800],
  Ho = e => {
    I.document?.prerendering
      ? vo(() => Ho(e))
      : I.document?.readyState === `complete`
      ? setTimeout(e)
      : addEventListener(`load`, () => Ho(e), !0);
  },
  Uo = (e, t = {}) => {
    let n = mo(`TTFB`),
      r = to(e, n, Vo, t.reportAllChanges);
    Ho(() => {
      let e = no();
      e &&
        ((n.value = Math.max(e.responseStart - ro(), 0)),
        (n.entries = [e]),
        r(!0));
    });
  },
  Wo = {},
  Go = {},
  Ko,
  qo,
  Jo,
  Yo;
function Xo(e, t = !1) {
  return os(`cls`, e, ns, Ko, t);
}
function Zo(e, t = !1) {
  return os(`lcp`, e, rs, qo, t);
}
function Qo(e) {
  return os(`ttfb`, e, is, Jo);
}
function $o(e) {
  return os(`inp`, e, as, Yo);
}
function es(e, t) {
  return cs(e, t), Go[e] || (ss(e), (Go[e] = !0)), ls(e, t);
}
function ts(e, t) {
  let n = Wo[e];
  if (n?.length)
    for (let r of n)
      try {
        r(t);
      } catch (t) {
        $a &&
          M.error(
            `Error while triggering instrumentation handler.\nType: ${e}\nName: ${ot(
              r
            )}\nError:`,
            t
          );
      }
}
function ns() {
  return So(
    e => {
      ts(`cls`, { metric: e }), (Ko = e);
    },
    { reportAllChanges: !0 }
  );
}
function rs() {
  return Bo(
    e => {
      ts(`lcp`, { metric: e }), (qo = e);
    },
    { reportAllChanges: !0 }
  );
}
function is() {
  return Uo(e => {
    ts(`ttfb`, { metric: e }), (Jo = e);
  });
}
function as() {
  return Lo(e => {
    ts(`inp`, { metric: e }), (Yo = e);
  });
}
function os(e, t, n, r, i = !1) {
  cs(e, t);
  let a;
  return (
    Go[e] || ((a = n()), (Go[e] = !0)),
    r && t({ metric: r }),
    ls(e, t, i ? a : void 0)
  );
}
function ss(e) {
  let t = {};
  e === `event` && (t.durationThreshold = 0),
    go(
      e,
      t => {
        ts(e, { entries: t });
      },
      t
    );
}
function cs(e, t) {
  (Wo[e] = Wo[e] || []), Wo[e].push(t);
}
function ls(e, t, n) {
  return () => {
    n && n();
    let r = Wo[e];
    if (!r) return;
    let i = r.indexOf(t);
    i !== -1 && r.splice(i, 1);
  };
}
function us(e) {
  return `duration` in e;
}
var ds = e => {
  let t = t => {
    (t.type === `pagehide` || I.document?.visibilityState === `hidden`) && e(t);
  };
  io(`visibilitychange`, t, { capture: !0, once: !0 }),
    io(`pagehide`, t, { capture: !0, once: !0 });
};
function fs(e) {
  return typeof e == `number` && isFinite(e);
}
function ps(e, t, n, { ...r }) {
  let i = A(e).start_timestamp;
  return (
    i &&
      i > t &&
      typeof e.updateStartTime == `function` &&
      e.updateStartTime(t),
    We(e, () => {
      let e = at({ startTime: t, ...r });
      return e && e.end(n), e;
    })
  );
}
function ms(e) {
  let t = k();
  if (!t) return;
  let { name: n, transaction: r, attributes: i, startTime: a } = e,
    { release: o, environment: s, sendDefaultPii: c } = t.getOptions(),
    l = t.getIntegrationByName(`Replay`)?.getReplayId(),
    d = u(),
    f = d.getUser(),
    p = f === void 0 ? void 0 : f.email || f.id || f.ip_address,
    m;
  try {
    m = d.getScopeData().contexts.profile.profile_id;
  } catch {}
  return at({
    name: n,
    attributes: {
      release: o,
      environment: s,
      user: p || void 0,
      profile_id: m || void 0,
      replay_id: l || void 0,
      transaction: r,
      "user_agent.original": I.navigator?.userAgent,
      "client.address": c ? `{{auto}}` : void 0,
      ...i
    },
    startTime: a,
    experimental: { standalone: !0 }
  });
}
function hs() {
  return I.addEventListener && I.performance;
}
function gs(e) {
  return e / 1e3;
}
function _s(e) {
  let t = `unknown`,
    n = `unknown`,
    r = ``;
  for (let i of e) {
    if (i === `/`) {
      [t, n] = e.split(`/`);
      break;
    }
    if (!isNaN(Number(i))) {
      (t = r === `h` ? `http` : r), (n = e.split(r)[1]);
      break;
    }
    r += i;
  }
  return r === e && (t = r), { name: t, version: n };
}
function vs(e) {
  try {
    return PerformanceObserver.supportedEntryTypes.includes(e);
  } catch {
    return !1;
  }
}
function ys(e, t) {
  let n,
    r = !1;
  function i(e) {
    !r && n && t(e, n.spanContext().spanId, n), (r = !0);
  }
  ds(() => {
    i(`pagehide`);
  });
  let a = e.on(`beforeStartNavigationSpan`, (e, t) => {
      t?.isRedirect || (i(`navigation`), a(), o());
    }),
    o = e.on(`afterStartPageLoadSpan`, e => {
      (n = e), o();
    });
}
function bs(e) {
  let t = 0,
    n;
  if (!vs(`layout-shift`)) return;
  let r = Xo(({ metric: e }) => {
    let r = e.entries[e.entries.length - 1];
    r && ((t = e.value), (n = r));
  }, !0);
  ys(e, (e, i) => {
    xs(t, n, i, e), r();
  });
}
function xs(e, t, n, i) {
  $a && M.log(`Sending CLS span (${e})`);
  let a = t ? gs((D() || 0) + t.startTime) : x(),
    o = u().getScopeData().transactionName,
    s = t ? r(t.sources[0]?.node) : `Layout shift`,
    c = {
      [j]: `auto.http.browser.cls`,
      [Ke]: `ui.webvital.cls`,
      [Re]: 0,
      "sentry.pageload.span_id": n,
      "sentry.report_event": i
    };
  t?.sources &&
    t.sources.forEach((e, t) => {
      c[`cls.source.${t + 1}`] = r(e.node);
    });
  let l = ms({ name: s, transaction: o, attributes: c, startTime: a });
  l && (l.addEvent(`cls`, { [st]: ``, [Ye]: e }), l.end(a));
}
function Ss(e) {
  return e != null && e > 0 && e <= 6e4;
}
function Cs(e) {
  let t = 0,
    n;
  if (!vs(`largest-contentful-paint`)) return;
  let r = Zo(({ metric: e }) => {
    let r = e.entries[e.entries.length - 1];
    !r || !Ss(e.value) || ((t = e.value), (n = r));
  }, !0);
  ys(e, (e, i) => {
    ws(t, n, i, e), r();
  });
}
function ws(e, t, n, i) {
  if (!Ss(e)) return;
  $a && M.log(`Sending LCP span (${e})`);
  let a = gs((D() || 0) + (t?.startTime || 0)),
    o = u().getScopeData().transactionName,
    s = t ? r(t.element) : `Largest contentful paint`,
    c = {
      [j]: `auto.http.browser.lcp`,
      [Ke]: `ui.webvital.lcp`,
      [Re]: 0,
      "sentry.pageload.span_id": n,
      "sentry.report_event": i
    };
  t &&
    (t.element && (c[`lcp.element`] = r(t.element)),
    t.id && (c[`lcp.id`] = t.id),
    t.url && (c[`lcp.url`] = t.url),
    t.loadTime != null && (c[`lcp.loadTime`] = t.loadTime),
    t.renderTime != null && (c[`lcp.renderTime`] = t.renderTime),
    t.size != null && (c[`lcp.size`] = t.size));
  let l = ms({ name: s, transaction: o, attributes: c, startTime: a });
  l && (l.addEvent(`lcp`, { [st]: `millisecond`, [Ye]: e }), l.end(a));
}
function Ts(e) {
  return e && ((D() || performance.timeOrigin) + e) / 1e3;
}
function Es(e) {
  let t = {};
  if (e.nextHopProtocol != null) {
    let { name: n, version: r } = _s(e.nextHopProtocol);
    (t[`network.protocol.version`] = r), (t[`network.protocol.name`] = n);
  }
  return D() || hs()?.timeOrigin
    ? Ds({
        ...t,
        "http.request.redirect_start": Ts(e.redirectStart),
        "http.request.redirect_end": Ts(e.redirectEnd),
        "http.request.worker_start": Ts(e.workerStart),
        "http.request.fetch_start": Ts(e.fetchStart),
        "http.request.domain_lookup_start": Ts(e.domainLookupStart),
        "http.request.domain_lookup_end": Ts(e.domainLookupEnd),
        "http.request.connect_start": Ts(e.connectStart),
        "http.request.secure_connection_start": Ts(e.secureConnectionStart),
        "http.request.connection_end": Ts(e.connectEnd),
        "http.request.request_start": Ts(e.requestStart),
        "http.request.response_start": Ts(e.responseStart),
        "http.request.response_end": Ts(e.responseEnd),
        "http.request.time_to_first_byte":
          e.responseStart == null ? void 0 : e.responseStart / 1e3
      })
    : t;
}
function Ds(e) {
  return Object.fromEntries(Object.entries(e).filter(([, e]) => e != null));
}
var Os = 2147483647,
  ks = 0,
  As = {},
  js,
  Ms;
function Ns({
  recordClsStandaloneSpans: e,
  recordLcpStandaloneSpans: t,
  client: n
}) {
  let r = hs();
  if (r && D()) {
    r.mark && I.performance.mark(`sentry-tracing-init`);
    let i = t ? Cs(n) : t === !1 ? Rs() : void 0,
      a = e ? bs(n) : e === !1 ? Ls() : void 0,
      o = zs();
    return () => {
      o(), i?.(), a?.();
    };
  }
  return () => void 0;
}
function Ps() {
  es(`longtask`, ({ entries: e }) => {
    let t = v();
    if (!t) return;
    let { op: n, start_timestamp: r } = A(t);
    for (let i of e) {
      let e = gs(D() + i.startTime),
        a = gs(i.duration);
      (n === `navigation` && r && e < r) ||
        ps(t, e, e + a, {
          name: `Main UI thread blocked`,
          op: `ui.long-task`,
          attributes: { [j]: `auto.ui.browser.metrics` }
        });
    }
  });
}
function Fs() {
  new PerformanceObserver(e => {
    let t = v();
    if (t)
      for (let n of e.getEntries()) {
        if (!n.scripts[0]) continue;
        let e = gs(D() + n.startTime),
          { start_timestamp: r, op: i } = A(t);
        if (i === `navigation` && r && e < r) continue;
        let a = gs(n.duration),
          o = { [j]: `auto.ui.browser.metrics` },
          {
            invoker: s,
            invokerType: c,
            sourceURL: l,
            sourceFunctionName: u,
            sourceCharPosition: d
          } = n.scripts[0];
        (o[`browser.script.invoker`] = s),
          (o[`browser.script.invoker_type`] = c),
          l && (o[`code.filepath`] = l),
          u && (o[`code.function`] = u),
          d !== -1 && (o[`browser.script.source_char_position`] = d),
          ps(t, e, e + a, {
            name: `Main UI thread blocked`,
            op: `ui.long-animation-frame`,
            attributes: o
          });
      }
  }).observe({ type: `long-animation-frame`, buffered: !0 });
}
function Is() {
  es(`event`, ({ entries: e }) => {
    let t = v();
    if (t) {
      for (let n of e)
        if (n.name === `click`) {
          let e = gs(D() + n.startTime),
            i = gs(n.duration),
            a = {
              name: r(n.target),
              op: `ui.interaction.${n.name}`,
              startTime: e,
              attributes: { [j]: `auto.ui.browser.metrics` }
            },
            o = we(n.target);
          o && (a.attributes[`ui.component_name`] = o), ps(t, e, e + i, a);
        }
    }
  });
}
function Ls() {
  return Xo(({ metric: e }) => {
    let t = e.entries[e.entries.length - 1];
    t && ((As.cls = { value: e.value, unit: `` }), (Ms = t));
  }, !0);
}
function Rs() {
  return Zo(({ metric: e }) => {
    let t = e.entries[e.entries.length - 1];
    !t ||
      !Ss(e.value) ||
      ((As.lcp = { value: e.value, unit: `millisecond` }), (js = t));
  }, !0);
}
function zs() {
  return Qo(({ metric: e }) => {
    e.entries[e.entries.length - 1] &&
      (As.ttfb = { value: e.value, unit: `millisecond` });
  });
}
function Bs(e, t) {
  let n = hs(),
    r = D();
  if (!n?.getEntries || !r) return;
  let {
      spanStreamingEnabled: i,
      ignorePerformanceApiSpans: a,
      ignoreResourceSpans: o,
      recordClsOnPageloadSpan: s,
      recordLcpOnPageloadSpan: c
    } = t,
    l = gs(r),
    u = n.getEntries(),
    { op: d, start_timestamp: f } = A(e);
  if (
    (u.slice(ks).forEach(t => {
      let n = gs(t.startTime),
        r = gs(Math.max(0, t.duration));
      if (!(d === `navigation` && f && l + n < f))
        switch (t.entryType) {
          case `navigation`:
            Ws(e, t, l);
            break;
          case `mark`:
          case `paint`:
          case `measure`: {
            Hs(e, t, n, r, l, a);
            let i = uo(),
              o = t.startTime < i.firstHiddenTime;
            t.name === `first-paint` &&
              o &&
              (As.fp = { value: t.startTime, unit: `millisecond` }),
              t.name === `first-contentful-paint` &&
                o &&
                (As.fcp = { value: t.startTime, unit: `millisecond` });
            break;
          }
          case `resource`:
            Js(e, t, t.name, n, r, l, o);
            break;
        }
    }),
    (ks = Math.max(u.length - 1, 0)),
    Ys(e, i),
    d === `pageload`)
  ) {
    if ((Qs(As), i)) {
      let t = (t, n, r) => {
        let i = r ?? `browser.web_vital.${t}.value`;
        e.setAttribute(i, n),
          $a &&
            M.log(
              `Setting web vital attribute`,
              { [i]: n },
              `on pageload span`
            );
      };
      [`ttfb`, `fp`, `fcp`].forEach(e => {
        As[e] && t(e, As[e].value);
      }),
        As[`ttfb.requestTime`] &&
          t(
            `ttfb.requestTime`,
            As[`ttfb.requestTime`].value,
            `browser.web_vital.ttfb.request_time`
          );
    } else
      s || delete As.cls,
        c || delete As.lcp,
        Object.entries(As).forEach(([e, t]) => {
          Lt(e, t.value, t.unit);
        }),
        Xs(e, t);
    e.setAttribute(
      i ? `browser.performance.time_origin` : `performance.timeOrigin`,
      l
    ),
      e.setAttribute(
        i
          ? `browser.performance.navigation.activation_start`
          : `performance.activationStart`,
        ro()
      );
  }
  (js = void 0), (Ms = void 0), (As = {});
}
function Vs(e) {
  if (e?.entryType === `measure`)
    try {
      return e.detail.devtools.track === `Components ⚛`;
    } catch {
      return;
    }
}
function Hs(e, t, n, r, i, a) {
  if (Vs(t) || ([`mark`, `measure`].includes(t.entryType) && ge(t.name, a)))
    return;
  let o = no(!1),
    s = gs(o ? o.requestStart : 0),
    c = i + Math.max(n, s),
    l = i + n,
    u = l + r,
    d = { [j]: `auto.resource.browser.metrics` };
  c !== l &&
    ((d[`sentry.browser.measure_happened_before_request`] = !0),
    (d[`sentry.browser.measure_start_time`] = c)),
    Us(d, t),
    c <= u && ps(e, c, u, { name: t.name, op: t.entryType, attributes: d });
}
function Us(e, t) {
  try {
    let n = t.detail;
    if (!n) return;
    if (typeof n == `object`) {
      for (let [t, r] of Object.entries(n))
        if (r && Pe(r)) e[`sentry.browser.measure.detail.${t}`] = r;
        else if (r !== void 0)
          try {
            e[`sentry.browser.measure.detail.${t}`] = JSON.stringify(r);
          } catch {}
      return;
    }
    if (Pe(n)) {
      e[`sentry.browser.measure.detail`] = n;
      return;
    }
    try {
      e[`sentry.browser.measure.detail`] = JSON.stringify(n);
    } catch {}
  } catch {}
}
function Ws(e, t, n) {
  [
    `unloadEvent`,
    `redirect`,
    `domContentLoadedEvent`,
    `loadEvent`,
    `connect`
  ].forEach(r => {
    Gs(e, t, r, n);
  }),
    Gs(e, t, `secureConnection`, n, `TLS/SSL`),
    Gs(e, t, `fetch`, n, `cache`),
    Gs(e, t, `domainLookup`, n, `DNS`),
    qs(e, t, n);
}
function Gs(e, t, n, r, i = n) {
  let a = t[Ks(n)],
    o = t[`${n}Start`];
  !o ||
    !a ||
    ps(e, r + gs(o), r + gs(a), {
      op: `browser.${i}`,
      name: t.name,
      attributes: {
        [j]: `auto.ui.browser.metrics`,
        ...(n === `redirect` && t.redirectCount != null
          ? { "http.redirect_count": t.redirectCount }
          : {})
      }
    });
}
function Ks(e) {
  return e === `secureConnection`
    ? `connectEnd`
    : e === `fetch`
    ? `domainLookupStart`
    : `${e}End`;
}
function qs(e, t, n) {
  let r = n + gs(t.requestStart),
    i = n + gs(t.responseEnd),
    a = n + gs(t.responseStart);
  t.responseEnd &&
    (ps(e, r, i, {
      op: `browser.request`,
      name: t.name,
      attributes: { [j]: `auto.ui.browser.metrics` }
    }),
    ps(e, a, i, {
      op: `browser.response`,
      name: t.name,
      attributes: { [j]: `auto.ui.browser.metrics` }
    }));
}
function Js(e, t, n, r, i, a, o) {
  if (t.initiatorType === `xmlhttprequest` || t.initiatorType === `fetch`)
    return;
  let s = t.initiatorType ? `resource.${t.initiatorType}` : `resource.other`;
  if (o?.includes(s)) return;
  let c = { [j]: `auto.resource.browser.metrics` },
    l = ar(n);
  l.protocol && (c[`url.scheme`] = l.protocol.split(`:`).pop()),
    l.host && (c[`server.address`] = l.host),
    (c[`url.same_origin`] = n.includes(I.location.origin)),
    Zs(t, c, [
      [`responseStatus`, `http.response.status_code`],
      [`transferSize`, `http.response_transfer_size`],
      [`encodedBodySize`, `http.response_content_length`],
      [`decodedBodySize`, `http.decoded_response_content_length`],
      [`renderBlockingStatus`, `resource.render_blocking_status`],
      [`deliveryType`, `http.response_delivery_type`]
    ]);
  let u = { ...c, ...Es(t) },
    d = a + r;
  ps(e, d, d + i, {
    name: n.replace(I.location.origin, ``),
    op: s,
    attributes: u
  });
}
function Ys(e, t) {
  let n = I.navigator;
  if (!n) return;
  let r = n.connection;
  r &&
    (r.effectiveType &&
      e.setAttribute(
        t ? `network.connection.effective_type` : `effectiveConnectionType`,
        r.effectiveType
      ),
    r.type &&
      e.setAttribute(t ? `network.connection.type` : `connectionType`, r.type),
    fs(r.rtt) &&
      ((As[`connection.rtt`] = { value: r.rtt, unit: `millisecond` }),
      t && e.setAttribute(`network.connection.rtt`, r.rtt))),
    fs(n.deviceMemory) &&
      (t
        ? e.setAttribute(`device.memory.estimated_capacity`, n.deviceMemory)
        : e.setAttribute(`deviceMemory`, `${n.deviceMemory} GB`)),
    fs(n.hardwareConcurrency) &&
      (t
        ? e.setAttribute(`device.processor_count`, n.hardwareConcurrency)
        : e.setAttribute(`hardwareConcurrency`, String(n.hardwareConcurrency)));
}
function Xs(e, t) {
  js &&
    t.recordLcpOnPageloadSpan &&
    (js.element && e.setAttribute(`lcp.element`, r(js.element)),
    js.id && e.setAttribute(`lcp.id`, js.id),
    js.url && e.setAttribute(`lcp.url`, js.url.trim().slice(0, 200)),
    js.loadTime != null && e.setAttribute(`lcp.loadTime`, js.loadTime),
    js.renderTime != null && e.setAttribute(`lcp.renderTime`, js.renderTime),
    e.setAttribute(`lcp.size`, js.size)),
    Ms?.sources &&
      t.recordClsOnPageloadSpan &&
      Ms.sources.forEach((t, n) =>
        e.setAttribute(`cls.source.${n + 1}`, r(t.node))
      );
}
function Zs(e, t, n) {
  n.forEach(([n, r]) => {
    let i = e[n];
    i != null &&
      ((typeof i == `number` && i < Os) || typeof i == `string`) &&
      (t[r] = i);
  });
}
function Qs(e) {
  let t = no(!1);
  if (!t) return;
  let { responseStart: n, requestStart: r } = t;
  r <= n && (e[`ttfb.requestTime`] = { value: n - r, unit: `millisecond` });
}
var $s = [],
  ec = new Map(),
  tc = new Map();
function nc() {
  if (hs() && D()) {
    let e = ic();
    return () => {
      e();
    };
  }
  return () => void 0;
}
var rc = {
  click: `click`,
  pointerdown: `click`,
  pointerup: `click`,
  mousedown: `click`,
  mouseup: `click`,
  touchstart: `click`,
  touchend: `click`,
  mouseover: `hover`,
  mouseout: `hover`,
  mouseenter: `hover`,
  mouseleave: `hover`,
  pointerover: `hover`,
  pointerout: `hover`,
  pointerenter: `hover`,
  pointerleave: `hover`,
  dragstart: `drag`,
  dragend: `drag`,
  drag: `drag`,
  dragenter: `drag`,
  dragleave: `drag`,
  dragover: `drag`,
  drop: `drag`,
  keydown: `press`,
  keyup: `press`,
  keypress: `press`,
  input: `press`
};
function ic() {
  return $o(ac);
}
var ac = ({ metric: e }) => {
  if (e.value == null) return;
  let t = gs(e.value);
  if (t > 60) return;
  let n = e.entries.find(t => t.duration === e.value && rc[t.name]);
  if (!n) return;
  let { interactionId: i } = n,
    a = rc[n.name],
    o = gs(D() + n.startTime),
    s = v(),
    c = s ? he(s) : void 0,
    l = i == null ? void 0 : ec.get(i),
    d = l?.span || c,
    f = d ? A(d).description : u().getScopeData().transactionName,
    p = ms({
      name: l?.elementName || r(n.target),
      transaction: f,
      attributes: {
        [j]: `auto.http.browser.inp`,
        [Ke]: `ui.interaction.${a}`,
        [Re]: n.duration
      },
      startTime: o
    });
  p &&
    (p.addEvent(`inp`, { [st]: `millisecond`, [Ye]: e.value }), p.end(o + t));
};
function oc(e) {
  return e == null ? void 0 : ec.get(e);
}
function sc() {
  let e = Object.keys(rc);
  yr() &&
    e.forEach(e => {
      I.addEventListener(e, t, { capture: !0, passive: !0 });
    });
  function t(e) {
    let t = e.target;
    if (!t) return;
    let n = r(t),
      i = Math.round(e.timeStamp);
    if ((tc.set(i, n), tc.size > 50)) {
      let e = tc.keys().next().value;
      e !== void 0 && tc.delete(e);
    }
  }
  function n(e) {
    let t = Math.round(e.startTime),
      n = tc.get(t);
    if (!n)
      for (let e = -5; e <= 5; e++) {
        let r = tc.get(t + e);
        if (r) {
          n = r;
          break;
        }
      }
    return n || `<unknown>`;
  }
  let i = ({ entries: e }) => {
    let t = v(),
      i = t && he(t);
    e.forEach(e => {
      if (!us(e)) return;
      let t = e.interactionId;
      if (t == null || ec.has(t)) return;
      let a = e.target ? r(e.target) : n(e);
      if ($s.length > 10) {
        let e = $s.shift();
        ec.delete(e);
      }
      $s.push(t), ec.set(t, { span: i, elementName: a });
    });
  };
  es(`event`, i), es(`first-input`, i);
}
function cc(e) {
  let {
      name: t,
      op: n,
      origin: r,
      metricName: i,
      value: a,
      attributes: o,
      parentSpan: s,
      reportEvent: c,
      startTime: l,
      endTime: d
    } = e,
    f = u().getScopeData().transactionName,
    p = {
      [j]: r,
      [Ke]: n,
      [Re]: 0,
      [`browser.web_vital.${i}.value`]: a,
      "sentry.transaction": f,
      "user_agent.original": I.navigator?.userAgent,
      ...o
    };
  s &&
    xe(s).attributes?.[`sentry.op`] === `pageload` &&
    (p[`sentry.pageload.span_id`] = s.spanContext().spanId),
    c && (p[`browser.web_vital.${i}.report_event`] = c);
  let m = at({ name: t, attributes: p, startTime: l, parentSpan: s });
  m && m.end(d ?? l);
}
function lc(e) {
  let t = 0,
    n;
  if (!vs(`largest-contentful-paint`)) return;
  let r = Zo(({ metric: e }) => {
    let r = e.entries[e.entries.length - 1];
    !r || !Ss(e.value) || ((t = e.value), (n = r));
  }, !0);
  ys(e, (e, i, a) => {
    uc(t, n, a, e), r();
  });
}
function uc(e, t, n, i) {
  if (!Ss(e)) return;
  $a && M.log(`Sending LCP span (${e})`);
  let a = D() || 0,
    o = gs(a),
    s = gs(a + (t?.startTime || 0)),
    c = t ? r(t.element) : `Largest contentful paint`,
    l = {};
  t?.element && (l[`browser.web_vital.lcp.element`] = r(t.element)),
    t?.id && (l[`browser.web_vital.lcp.id`] = t.id),
    t?.url && (l[`browser.web_vital.lcp.url`] = t.url),
    t?.loadTime != null && (l[`browser.web_vital.lcp.load_time`] = t.loadTime),
    t?.renderTime != null &&
      (l[`browser.web_vital.lcp.render_time`] = t.renderTime),
    t?.size != null && (l[`browser.web_vital.lcp.size`] = t.size),
    cc({
      name: c,
      op: `ui.webvital.lcp`,
      origin: `auto.http.browser.lcp`,
      metricName: `lcp`,
      value: e,
      attributes: l,
      parentSpan: n,
      reportEvent: i,
      startTime: o,
      endTime: s
    });
}
function dc(e) {
  let t = 0,
    n;
  if (!vs(`layout-shift`)) return;
  let r = Xo(({ metric: e }) => {
    let r = e.entries[e.entries.length - 1];
    r && ((t = e.value), (n = r));
  }, !0);
  ys(e, (e, i, a) => {
    fc(t, n, a, e), r();
  });
}
function fc(e, t, n, i) {
  $a && M.log(`Sending CLS span (${e})`);
  let a = t ? gs((D() || 0) + t.startTime) : x(),
    o = t ? r(t.sources[0]?.node) : `Layout shift`,
    s = {};
  t?.sources &&
    t.sources.forEach((e, t) => {
      s[`browser.web_vital.cls.source.${t + 1}`] = r(e.node);
    }),
    cc({
      name: o,
      op: `ui.webvital.cls`,
      origin: `auto.http.browser.cls`,
      metricName: `cls`,
      value: e,
      attributes: s,
      parentSpan: n,
      reportEvent: i,
      startTime: a
    });
}
function pc() {
  !hs() ||
    !D() ||
    $o(({ metric: e }) => {
      if (e.value == null || gs(e.value) > 60) return;
      let t = e.entries.find(t => t.duration === e.value && rc[t.name]);
      t && mc(e.value, t);
    });
}
function mc(e, t) {
  $a && M.log(`Sending INP span (${e})`);
  let n = gs(D() + t.startTime),
    i = gs(e),
    a = rc[t.name],
    o = oc(t.interactionId),
    s = v(),
    c = s ? he(s) : void 0,
    l = o?.span || c,
    d = l ? xe(l).name : u().getScopeData().transactionName;
  cc({
    name: o?.elementName || r(t.target),
    op: `ui.interaction.${a}`,
    origin: `auto.http.browser.inp`,
    metricName: `inp`,
    value: e,
    attributes: { [Re]: t.duration, "sentry.transaction": d },
    startTime: n,
    endTime: n + i,
    parentSpan: l
  });
}
var hc = 1e3,
  gc,
  _c,
  vc;
function yc(e) {
  Ln(`dom`, e), Rn(`dom`, bc);
}
function bc() {
  if (!I.document) return;
  let e = zn.bind(null, `dom`),
    t = Cc(e, !0);
  I.document.addEventListener(`click`, t, !1),
    I.document.addEventListener(`keypress`, t, !1),
    [`EventTarget`, `Node`].forEach(t => {
      let n = I[t]?.prototype;
      n?.hasOwnProperty?.(`addEventListener`) &&
        (C(n, `addEventListener`, function(t) {
          return function(n, r, i) {
            if (n === `click` || n == `keypress`)
              try {
                let r = (this.__sentry_instrumentation_handlers__ =
                    this.__sentry_instrumentation_handlers__ || {}),
                  a = (r[n] = r[n] || { refCount: 0 });
                if (!a.handler) {
                  let r = Cc(e);
                  (a.handler = r), t.call(this, n, r, i);
                }
                a.refCount++;
              } catch {}
            return t.call(this, n, r, i);
          };
        }),
        C(n, `removeEventListener`, function(e) {
          return function(t, n, r) {
            if (t === `click` || t == `keypress`)
              try {
                let n = this.__sentry_instrumentation_handlers__ || {},
                  i = n[t];
                i &&
                  (i.refCount--,
                  i.refCount <= 0 &&
                    (e.call(this, t, i.handler, r),
                    (i.handler = void 0),
                    delete n[t]),
                  Object.keys(n).length === 0 &&
                    delete this.__sentry_instrumentation_handlers__);
              } catch {}
            return e.call(this, t, n, r);
          };
        }));
    });
}
function xc(e) {
  if (e.type !== _c) return !1;
  try {
    if (!e.target || e.target._sentryId !== vc) return !1;
  } catch {}
  return !0;
}
function Sc(e, t) {
  return e === `keypress`
    ? t?.tagName
      ? !(
          t.tagName === `INPUT` ||
          t.tagName === `TEXTAREA` ||
          t.isContentEditable
        )
      : !0
    : !1;
}
function Cc(e, t = !1) {
  return n => {
    if (!n || n._sentryCaptured) return;
    let r = wc(n);
    if (Sc(n.type, r)) return;
    w(n, `_sentryCaptured`, !0), r && !r._sentryId && w(r, `_sentryId`, ve());
    let i = n.type === `keypress` ? `input` : n.type;
    xc(n) ||
      (e({ event: n, name: i, global: t }),
      (_c = n.type),
      (vc = r ? r._sentryId : void 0)),
      clearTimeout(gc),
      (gc = I.setTimeout(() => {
        (vc = void 0), (_c = void 0);
      }, hc));
  };
}
function wc(e) {
  try {
    return e.target;
  } catch {
    return null;
  }
}
var Tc;
function Ec(e) {
  let t = `history`;
  Ln(t, e), Rn(t, Dc);
}
function Dc() {
  if (
    (I.addEventListener(`popstate`, () => {
      let e = I.location.href,
        t = Tc;
      (Tc = e), t !== e && zn(`history`, { from: t, to: e });
    }),
    !xa())
  )
    return;
  function e(e) {
    return function(...t) {
      let n = t.length > 2 ? t[2] : void 0;
      if (n) {
        let r = Tc,
          i = Oc(String(n));
        if (((Tc = i), r === i)) return e.apply(this, t);
        zn(`history`, { from: r, to: i });
      }
      return e.apply(this, t);
    };
  }
  C(I.history, `pushState`, e), C(I.history, `replaceState`, e);
}
function Oc(e) {
  try {
    return new URL(e, I.location.origin).toString();
  } catch {
    return e;
  }
}
var kc = {};
function Ac(e) {
  let t = kc[e];
  if (t) return t;
  let n = I[e];
  if (Ca(n)) return (kc[e] = n.bind(I));
  let r = I.document;
  if (r && typeof r.createElement == `function`)
    try {
      let t = r.createElement(`iframe`);
      (t.hidden = !0), r.head.appendChild(t);
      let i = t.contentWindow;
      i?.[e] && (n = i[e]), r.head.removeChild(t);
    } catch (t) {
      $a &&
        M.warn(
          `Could not create sandbox iframe for ${e} check, bailing to window.${e}: `,
          t
        );
    }
  return n && (kc[e] = n.bind(I));
}
function jc(e) {
  kc[e] = void 0;
}
function Mc(...e) {
  return Ac(`setTimeout`)(...e);
}
var Nc = `__sentry_xhr_v3__`;
function Pc(e) {
  Ln(`xhr`, e), Rn(`xhr`, Fc);
}
function Fc() {
  if (!I.XMLHttpRequest) return;
  let e = XMLHttpRequest.prototype;
  (e.open = new Proxy(e.open, {
    apply(e, t, n) {
      let r = Error(),
        i = x() * 1e3,
        a = Ot(n[0]) ? n[0].toUpperCase() : void 0,
        o = Ic(n[1]);
      if (!a || !o) return e.apply(t, n);
      (t[Nc] = { method: a, url: o, request_headers: {} }),
        a === `POST` &&
          o.match(/sentry_key/) &&
          (t.__sentry_own_request__ = !0);
      let s = () => {
        let e = t[Nc];
        if (e && t.readyState === 4) {
          try {
            e.status_code = t.status;
          } catch {}
          zn(`xhr`, {
            endTimestamp: x() * 1e3,
            startTimestamp: i,
            xhr: t,
            virtualError: r
          });
        }
      };
      return (
        `onreadystatechange` in t && typeof t.onreadystatechange == `function`
          ? (t.onreadystatechange = new Proxy(t.onreadystatechange, {
              apply(e, t, n) {
                return s(), e.apply(t, n);
              }
            }))
          : t.addEventListener(`readystatechange`, s),
        (t.setRequestHeader = new Proxy(t.setRequestHeader, {
          apply(e, t, n) {
            let [r, i] = n,
              a = t[Nc];
            return (
              a && Ot(r) && Ot(i) && (a.request_headers[r.toLowerCase()] = i),
              e.apply(t, n)
            );
          }
        })),
        e.apply(t, n)
      );
    }
  })),
    (e.send = new Proxy(e.send, {
      apply(e, t, n) {
        let r = t[Nc];
        return r
          ? (n[0] !== void 0 && (r.body = n[0]),
            zn(`xhr`, { startTimestamp: x() * 1e3, xhr: t }),
            e.apply(t, n))
          : e.apply(t, n);
      }
    }));
}
function Ic(e) {
  if (Ot(e)) return e;
  try {
    return e.toString();
  } catch {}
}
var Lc = Symbol.for(`sentry__originalRequestBody`);
function Rc(e) {
  return new URLSearchParams(e).toString();
}
function zc(e, t = M) {
  try {
    if (typeof e == `string`) return [e];
    if (e instanceof URLSearchParams) return [e.toString()];
    if (e instanceof FormData) return [Rc(e)];
    if (!e) return [void 0];
  } catch (n) {
    return (
      $a && t.error(n, `Failed to serialize body`, e),
      [void 0, `BODY_PARSE_ERROR`]
    );
  }
  return (
    $a && t.log(`Skipping network body because of body type`, e),
    [void 0, `UNPARSEABLE_BODY_TYPE`]
  );
}
function Bc(e = []) {
  if (e.length >= 2 && e[1] && typeof e[1] == `object` && `body` in e[1])
    return e[1].body;
  if (e.length >= 1 && e[0] instanceof Request) {
    let t = e[0][Lc];
    return t === void 0 ? void 0 : t;
  }
}
function Vc(e) {
  let t;
  try {
    t = e.getAllResponseHeaders();
  } catch (t) {
    return $a && M.error(t, `Failed to get xhr response headers`, e), {};
  }
  return t
    ? t
        .split(
          `\r
`
        )
        .reduce((e, t) => {
          let [n, r] = t.split(`: `);
          return r && (e[n.toLowerCase()] = r), e;
        }, {})
    : {};
}
var Hc = 40;
function Uc(e, t = Ac(`fetch`)) {
  let n = 0,
    r = 0;
  async function i(i) {
    let a = i.body.length;
    (n += a), r++;
    let o = {
      body: i.body,
      method: `POST`,
      referrerPolicy: `strict-origin`,
      headers: e.headers,
      keepalive: n <= 6e4 && r < 15,
      ...e.fetchOptions
    };
    try {
      let n = await t(e.url, o);
      return {
        statusCode: n.status,
        headers: {
          "x-sentry-rate-limits": n.headers.get(`X-Sentry-Rate-Limits`),
          "retry-after": n.headers.get(`Retry-After`)
        }
      };
    } catch (e) {
      throw (jc(`fetch`), e);
    } finally {
      (n -= a), r--;
    }
  }
  return Vr(e, i, Fr(e.bufferSize || Hc));
}
var Wc = 30,
  Gc = 50;
function Kc(e, t, n, r) {
  let i = { filename: e, function: t === `<anonymous>` ? `?` : t, in_app: !0 };
  return n !== void 0 && (i.lineno = n), r !== void 0 && (i.colno = r), i;
}
var qc = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
  Jc = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
  Yc = /\((\S*)(?::(\d+))(?::(\d+))\)/,
  Xc = /at (.+?) ?\(data:(.+?),/,
  Zc = [
    Wc,
    e => {
      let t = e.match(Xc);
      if (t) return { filename: `<data:${t[2]}>`, function: t[1] };
      let n = qc.exec(e);
      if (n) {
        let [, e, t, r] = n;
        return Kc(e, `?`, +t, +r);
      }
      let r = Jc.exec(e);
      if (r) {
        if (r[2]?.indexOf(`eval`) === 0) {
          let e = Yc.exec(r[2]);
          e && ((r[2] = e[1]), (r[3] = e[2]), (r[4] = e[3]));
        }
        let [e, t] = tl(r[1] || `?`, r[2]);
        return Kc(t, e, r[3] ? +r[3] : void 0, r[4] ? +r[4] : void 0);
      }
    }
  ],
  Qc = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
  $c = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
  el = He(Zc, [
    Gc,
    e => {
      let t = Qc.exec(e);
      if (t) {
        if (t[3] && t[3].indexOf(` > eval`) > -1) {
          let e = $c.exec(t[3]);
          e &&
            ((t[1] = t[1] || `eval`),
            (t[3] = e[1]),
            (t[4] = e[2]),
            (t[5] = ``));
        }
        let e = t[3],
          n = t[1] || `?`;
        return (
          ([n, e] = tl(n, e)),
          Kc(e, n, t[4] ? +t[4] : void 0, t[5] ? +t[5] : void 0)
        );
      }
    }
  ]),
  tl = (e, t) => {
    let n = e.indexOf(`safari-extension`) !== -1,
      r = e.indexOf(`safari-web-extension`) !== -1;
    return n || r
      ? [
          e.indexOf(`@`) === -1 ? `?` : e.split(`@`)[0],
          n ? `safari-extension:${t}` : `safari-web-extension:${t}`
        ]
      : [e, t];
  },
  nl = 1024,
  rl = `Breadcrumbs`,
  il = hr((e = {}) => {
    let t = {
      console: !0,
      dom: !0,
      fetch: !0,
      history: !0,
      sentry: !0,
      xhr: !0,
      ...e
    };
    return {
      name: rl,
      setup(e) {
        t.console && Zi(sl(e)),
          t.dom && yc(ol(e, t.dom)),
          t.xhr && Pc(cl(e)),
          t.fetch && Ta(ll(e)),
          t.history && Ec(ul(e)),
          t.sentry && e.on(`beforeSendEvent`, al(e));
      }
    };
  });
function al(e) {
  return function(t) {
    k() === e &&
      Ei(
        {
          category: `sentry.${
            t.type === `transaction` ? `transaction` : `event`
          }`,
          event_id: t.event_id,
          level: t.level,
          message: s(t)
        },
        { event: t }
      );
  };
}
function ol(e, t) {
  return function(n) {
    if (k() !== e) return;
    let i,
      a,
      o = typeof t == `object` ? t.serializeAttribute : void 0,
      s =
        typeof t == `object` && typeof t.maxStringLength == `number`
          ? t.maxStringLength
          : void 0;
    s &&
      s > nl &&
      (Gt &&
        M.warn(
          `\`dom.maxStringLength\` cannot exceed ${nl}, but a value of ${s} was configured. Sentry will use ${nl} instead.`
        ),
      (s = nl)),
      typeof o == `string` && (o = [o]);
    try {
      let e = n.event,
        t = dl(e) ? e.target : e;
      (i = r(t, { keyAttrs: o, maxStringLength: s })), (a = we(t));
    } catch {
      i = `<unknown>`;
    }
    if (i.length === 0) return;
    let c = { category: `ui.${n.name}`, message: i };
    a && (c.data = { "ui.component_name": a }),
      Ei(c, { event: n.event, name: n.name, global: n.global });
  };
}
function sl(e) {
  return function(t) {
    if (k() !== e) return;
    let n = {
      category: `console`,
      data: { arguments: t.args, logger: `console` },
      level: $i(t.level),
      message: y(t.args, ` `)
    };
    if (t.level === `assert`)
      if (t.args[0] === !1)
        (n.message = `Assertion failed: ${y(t.args.slice(1), ` `) ||
          `console.assert`}`),
          (n.data.arguments = t.args.slice(1));
      else return;
    Ei(n, { input: t.args, level: t.level });
  };
}
function cl(e) {
  return function(t) {
    if (k() !== e) return;
    let { startTimestamp: n, endTimestamp: r } = t,
      i = t.xhr[Nc];
    if (!n || !r || !i) return;
    let { method: a, url: o, status_code: s, body: c } = i,
      l = { method: a, url: o, status_code: s },
      u = { xhr: t.xhr, input: c, startTimestamp: n, endTimestamp: r },
      d = { category: `xhr`, data: l, type: `http`, level: ya(s) };
    e.emit(`beforeOutgoingRequestBreadcrumb`, d, u), Ei(d, u);
  };
}
function ll(e) {
  return function(t) {
    if (k() !== e) return;
    let { startTimestamp: n, endTimestamp: r } = t;
    if (
      r &&
      !(t.fetchData.url.match(/sentry_key/) && t.fetchData.method === `POST`)
    )
      if (t.error) {
        let i = {
            data: t.error,
            input: t.args,
            startTimestamp: n,
            endTimestamp: r
          },
          a = {
            category: `fetch`,
            data: t.fetchData,
            level: `error`,
            type: `http`
          };
        e.emit(`beforeOutgoingRequestBreadcrumb`, a, i), Ei(a, i);
      } else {
        let i = t.response,
          a = { ...t.fetchData, status_code: i?.status },
          o = {
            input: t.args,
            response: i,
            startTimestamp: n,
            endTimestamp: r
          },
          s = {
            category: `fetch`,
            data: a,
            type: `http`,
            level: ya(a.status_code)
          };
        e.emit(`beforeOutgoingRequestBreadcrumb`, s, o), Ei(s, o);
      }
  };
}
function ul(e) {
  return function(t) {
    if (k() !== e) return;
    let n = t.from,
      r = t.to,
      i = ar(P.location.href),
      a = n ? ar(n) : void 0,
      o = ar(r);
    a?.path || (a = i),
      i.protocol === o.protocol && i.host === o.host && (r = o.relative),
      i.protocol === a.protocol && i.host === a.host && (n = a.relative),
      Ei({ category: `navigation`, data: { from: n, to: r } });
  };
}
function dl(e) {
  return !!e && !!e.target;
}
var fl = `EventTarget,Window,Node,ApplicationCache,AudioTrackList,BroadcastChannel,ChannelMergerNode,CryptoOperation,EventSource,FileReader,HTMLUnknownElement,IDBDatabase,IDBRequest,IDBTransaction,KeyOperation,MediaController,MessagePort,ModalWindow,Notification,SVGElementInstance,Screen,SharedWorker,TextTrack,TextTrackCue,TextTrackList,WebSocket,WebSocketWorker,Worker,XMLHttpRequest,XMLHttpRequestEventTarget,XMLHttpRequestUpload`.split(
    `,`
  ),
  pl = `BrowserApiErrors`,
  ml = hr((e = {}) => {
    let t = {
      XMLHttpRequest: !0,
      eventTarget: !0,
      requestAnimationFrame: !0,
      setInterval: !0,
      setTimeout: !0,
      unregisterOriginalCallbacks: !1,
      ...e
    };
    return {
      name: pl,
      setupOnce() {
        t.setTimeout && C(P, `setTimeout`, hl),
          t.setInterval && C(P, `setInterval`, hl),
          t.requestAnimationFrame && C(P, `requestAnimationFrame`, gl),
          t.XMLHttpRequest &&
            `XMLHttpRequest` in P &&
            C(XMLHttpRequest.prototype, `send`, _l);
        let e = t.eventTarget;
        e && (Array.isArray(e) ? e : fl).forEach(e => vl(e, t));
      }
    };
  });
function hl(e) {
  return function(...t) {
    let n = t[0];
    return (
      (t[0] = Vt(n, {
        mechanism: {
          handled: !1,
          type: `auto.browser.browserapierrors.${ot(e)}`
        }
      })),
      e.apply(this, t)
    );
  };
}
function gl(e) {
  return function(t) {
    return e.apply(this, [
      Vt(t, {
        mechanism: {
          data: { handler: ot(e) },
          handled: !1,
          type: `auto.browser.browserapierrors.requestAnimationFrame`
        }
      })
    ]);
  };
}
function _l(e) {
  return function(...t) {
    let n = this;
    return (
      [`onload`, `onerror`, `onprogress`, `onreadystatechange`].forEach(e => {
        e in n &&
          typeof n[e] == `function` &&
          C(n, e, function(t) {
            let n = {
                mechanism: {
                  data: { handler: ot(t) },
                  handled: !1,
                  type: `auto.browser.browserapierrors.xhr.${e}`
                }
              },
              r = Se(t);
            return r && (n.mechanism.data.handler = ot(r)), Vt(t, n);
          });
      }),
      e.apply(this, t)
    );
  };
}
function vl(e, t) {
  let n = P[e]?.prototype;
  n?.hasOwnProperty?.(`addEventListener`) &&
    (C(n, `addEventListener`, function(n) {
      return function(r, i, a) {
        try {
          yl(i) &&
            (i.handleEvent = Vt(i.handleEvent, {
              mechanism: {
                data: { handler: ot(i), target: e },
                handled: !1,
                type: `auto.browser.browserapierrors.handleEvent`
              }
            }));
        } catch {}
        return (
          t.unregisterOriginalCallbacks && bl(this, r, i),
          n.apply(this, [
            r,
            Vt(i, {
              mechanism: {
                data: { handler: ot(i), target: e },
                handled: !1,
                type: `auto.browser.browserapierrors.addEventListener`
              }
            }),
            a
          ])
        );
      };
    }),
    C(n, `removeEventListener`, function(e) {
      return function(t, n, r) {
        try {
          let i = n.__sentry_wrapped__;
          i && e.call(this, t, i, r);
        } catch {}
        return e.call(this, t, n, r);
      };
    }));
}
function yl(e) {
  return typeof e.handleEvent == `function`;
}
function bl(e, t, n) {
  e &&
    typeof e == `object` &&
    `removeEventListener` in e &&
    typeof e.removeEventListener == `function` &&
    e.removeEventListener(t, n);
}
var xl = hr((e = {}) => {
    let t = e.lifecycle ?? `route`;
    return {
      name: `BrowserSession`,
      setupOnce() {
        if (P.document === void 0) {
          Gt &&
            M.warn(
              "Using the `browserSessionIntegration` in non-browser environments is not supported."
            );
          return;
        }
        Dt({ ignoreDuration: !0 }), Xe();
        let e = Nt(),
          n = e.getUser();
        e.addScopeListener(e => {
          let t = e.getUser();
          (n?.id !== t?.id || n?.ip_address !== t?.ip_address) &&
            (Xe(), (n = t));
        }),
          t === `route` &&
            Ec(({ from: e, to: t }) => {
              e !== t && (Dt({ ignoreDuration: !0 }), Xe());
            });
      }
    };
  }),
  Sl = `CultureContext`,
  Cl = hr(() => ({
    name: Sl,
    preprocessEvent(e) {
      let t = wl();
      t &&
        (e.contexts = {
          ...e.contexts,
          culture: { ...t, ...e.contexts?.culture }
        });
    },
    processSegmentSpan(e) {
      let t = wl();
      t &&
        cr(e, {
          "culture.locale": t.locale,
          "culture.timezone": t.timezone,
          "culture.calendar": t.calendar
        });
    }
  }));
function wl() {
  try {
    let e = P.Intl;
    if (!e) return;
    let t = e.DateTimeFormat().resolvedOptions();
    return { locale: t.locale, timezone: t.timeZone, calendar: t.calendar };
  } catch {
    return;
  }
}
var Tl = `GlobalHandlers`,
  El = hr((e = {}) => {
    let t = { onerror: !0, onunhandledrejection: !0, ...e };
    return {
      name: Tl,
      setupOnce() {
        Error.stackTraceLimit = 50;
      },
      setup(e) {
        t.onerror && (Dl(e), Ml(`onerror`)),
          t.onunhandledrejection && (Ol(e), Ml(`onunhandledrejection`));
      }
    };
  });
function Dl(e) {
  Vn(t => {
    let { stackParser: n, attachStacktrace: r } = Nl();
    if (k() !== e || Ht()) return;
    let { msg: i, url: a, line: o, column: s, error: c } = t,
      l = jl(Ka(n, c || i, void 0, r, !1), a, o, s);
    (l.level = `error`),
      ct(l, {
        originalException: c,
        mechanism: { handled: !1, type: `auto.browser.global_handlers.onerror` }
      });
  });
}
function Ol(e) {
  Wn(t => {
    let { stackParser: n, attachStacktrace: r } = Nl();
    if (k() !== e || Ht()) return;
    let i = kl(t),
      a = Pe(i) ? Al(i) : Ka(n, i, void 0, r, !0);
    (a.level = `error`),
      ct(a, {
        originalException: i,
        mechanism: {
          handled: !1,
          type: `auto.browser.global_handlers.onunhandledrejection`
        }
      });
  });
}
function kl(e) {
  if (Pe(e)) return e;
  try {
    if (`reason` in e) return e.reason;
    if (`detail` in e && `reason` in e.detail) return e.detail.reason;
  } catch {}
  return e;
}
function Al(e) {
  return {
    exception: {
      values: [
        {
          type: `UnhandledRejection`,
          value: `Non-Error promise rejection captured with value: ${String(e)}`
        }
      ]
    }
  };
}
function jl(e, t, n, r) {
  let i = (e.exception = e.exception || {}),
    a = (i.values = i.values || []),
    o = (a[0] = a[0] || {}),
    s = (o.stacktrace = o.stacktrace || {}),
    c = (s.frames = s.frames || []);
  return (
    c.length === 0 &&
      c.push({
        colno: r,
        lineno: n,
        filename: Pl(t) ?? le(),
        function: `?`,
        in_app: !0
      }),
    e
  );
}
function Ml(e) {
  Gt && M.log(`Global Handler attached: ${e}`);
}
function Nl() {
  return k()?.getOptions() || { stackParser: () => [], attachStacktrace: !1 };
}
function Pl(e) {
  if (!(!Ot(e) || e.length === 0))
    return e.startsWith(`data:`) ? `<${sr(e, !1)}>` : e;
}
var Fl = hr(() => ({
    name: `HttpContext`,
    preprocessEvent(e) {
      if (!P.navigator && !P.location && !P.document) return;
      let t = Wt(),
        n = { ...t.headers, ...e.request?.headers };
      e.request = { ...t, ...e.request, headers: n };
    },
    processSegmentSpan(e) {
      if (!P.navigator && !P.location && !P.document) return;
      let t = Wt();
      cr(e, {
        "url.full": t.url || void 0,
        "http.request.header.user_agent": t.headers[`User-Agent`],
        "http.request.header.referer": t.headers.Referer
      });
    }
  })),
  Il = `cause`,
  Ll = 5,
  Rl = `LinkedErrors`,
  zl = hr((e = {}) => {
    let t = e.limit || Ll,
      n = e.key || Il;
    return {
      name: Rl,
      preprocessEvent(e, r, i) {
        Ui(Pa, i.getOptions().stackParser, n, t, e, r);
      }
    };
  });
function Bl() {
  return Vl()
    ? (Gt &&
        Ee(() => {
          console.error(
            `[Sentry] You cannot use Sentry.init() in a browser extension, see: https://docs.sentry.io/platforms/javascript/best-practices/browser-extensions/`
          );
        }),
      !0)
    : !1;
}
function Vl() {
  if (P.window === void 0) return !1;
  let e = P;
  if (e.nw || !(e.chrome || e.browser)?.runtime?.id) return !1;
  let t = le();
  return !(
    P === P.top &&
    /^(?:chrome-extension|moz-extension|ms-browser-extension|safari-web-extension):\/\//.test(
      t
    )
  );
}
function Hl(e) {
  return [Pi(), Ai(), la(), ml(), il(), El(), zl(), ta(), Fl(), Cl(), xl()];
}
function Ul(e = {}) {
  let t = !e.skipBrowserExtensionCheck && Bl(),
    n = e.defaultIntegrations == null ? Hl() : e.defaultIntegrations;
  return fi(Za, {
    ...e,
    enabled: t ? !1 : e.enabled,
    stackParser: Je(e.stackParser || el),
    integrations: dr({ integrations: e.integrations, defaultIntegrations: n }),
    transport: e.transport || Uc
  });
}
var Wl = l,
  z = `sentryReplaySession`,
  B = `replay_event`,
  V = `Unable to send Replay`,
  H = 3e5,
  U = 9e5,
  Gl = 5e3,
  Kl = 5500,
  ql = 6e4,
  Jl = 5e3,
  Yl = 3,
  Xl = 15e4,
  Zl = 5e3,
  Ql = 3e3,
  $l = 300,
  eu = 2e7,
  tu = 4999,
  nu = 5e4,
  ru = 36e5,
  iu = Object.defineProperty,
  au = (e, t, n) =>
    t in e
      ? iu(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n })
      : (e[t] = n),
  ou = (e, t, n) => au(e, typeof t == `symbol` ? t : t + ``, n),
  su = (e => (
    (e[(e.Document = 0)] = `Document`),
    (e[(e.DocumentType = 1)] = `DocumentType`),
    (e[(e.Element = 2)] = `Element`),
    (e[(e.Text = 3)] = `Text`),
    (e[(e.CDATA = 4)] = `CDATA`),
    (e[(e.Comment = 5)] = `Comment`),
    e
  ))(su || {});
function cu(e) {
  return e.nodeType === e.ELEMENT_NODE;
}
function lu(e) {
  return e?.host?.shadowRoot === e;
}
function uu(e) {
  return Object.prototype.toString.call(e) === `[object ShadowRoot]`;
}
function du(e) {
  return (
    e.includes(` background-clip: text;`) &&
      !e.includes(` -webkit-background-clip: text;`) &&
      (e = e.replace(
        /\sbackground-clip:\s*text;/g,
        ` -webkit-background-clip: text; background-clip: text;`
      )),
    e
  );
}
function fu(e) {
  let { cssText: t } = e;
  if (t.split(`"`).length < 3) return t;
  let n = [`@import`, `url(${JSON.stringify(e.href)})`];
  return (
    e.layerName === ``
      ? n.push(`layer`)
      : e.layerName && n.push(`layer(${e.layerName})`),
    e.supportsText && n.push(`supports(${e.supportsText})`),
    e.media.length && n.push(e.media.mediaText),
    n.join(` `) + `;`
  );
}
function pu(e) {
  try {
    let t = e.rules || e.cssRules;
    return t ? du(Array.from(t, hu).join(``)) : null;
  } catch {
    return null;
  }
}
function mu(e) {
  let t = ``;
  for (let n = 0; n < e.style.length; n++) {
    let r = e.style,
      i = r[n],
      a = r.getPropertyPriority(i);
    t += `${i}:${r.getPropertyValue(i)}${a ? ` !important` : ``};`;
  }
  return `${e.selectorText} { ${t} }`;
}
function hu(e) {
  let t;
  if (_u(e))
    try {
      t = pu(e.styleSheet) || fu(e);
    } catch {}
  else if (vu(e)) {
    let t = e.cssText,
      n = e.selectorText.includes(`:`),
      r = typeof e.style.all == `string` && e.style.all;
    if ((r && (t = mu(e)), n && (t = gu(t)), n || r)) return t;
  }
  return t || e.cssText;
}
function gu(e) {
  return e.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, `$1\\$2`);
}
function _u(e) {
  return `styleSheet` in e;
}
function vu(e) {
  return `selectorText` in e;
}
var yu = class {
  constructor() {
    ou(this, `idNodeMap`, new Map()), ou(this, `nodeMetaMap`, new WeakMap());
  }
  getId(e) {
    return e ? this.getMeta(e)?.id ?? -1 : -1;
  }
  getNode(e) {
    return this.idNodeMap.get(e) || null;
  }
  getIds() {
    return Array.from(this.idNodeMap.keys());
  }
  getMeta(e) {
    return this.nodeMetaMap.get(e) || null;
  }
  removeNodeFromMap(e) {
    let t = this.getId(e);
    this.idNodeMap.delete(t),
      e.childNodes && e.childNodes.forEach(e => this.removeNodeFromMap(e));
  }
  has(e) {
    return this.idNodeMap.has(e);
  }
  hasNode(e) {
    return this.nodeMetaMap.has(e);
  }
  add(e, t) {
    let n = t.id;
    this.idNodeMap.set(n, e), this.nodeMetaMap.set(e, t);
  }
  replace(e, t) {
    let n = this.getNode(e);
    if (n) {
      let e = this.nodeMetaMap.get(n);
      e && this.nodeMetaMap.set(t, e);
    }
    this.idNodeMap.set(e, t);
  }
  reset() {
    (this.idNodeMap = new Map()), (this.nodeMetaMap = new WeakMap());
  }
};
function bu() {
  return new yu();
}
function xu({ maskInputOptions: e, tagName: t, type: n }) {
  return (
    t === `OPTION` && (t = `SELECT`),
    !!(
      e[t.toLowerCase()] ||
      (n && e[n]) ||
      n === `password` ||
      (t === `INPUT` && !n && e.text)
    )
  );
}
function Su({ isMasked: e, element: t, value: n, maskInputFn: r }) {
  let i = n || ``;
  return e ? (r && (i = r(i, t)), `*`.repeat(i.length)) : i;
}
function Cu(e) {
  return e.toLowerCase();
}
function wu(e) {
  return e.toUpperCase();
}
var Tu = `__rrweb_original__`;
function Eu(e) {
  let t = e.getContext(`2d`);
  if (!t) return !0;
  for (let n = 0; n < e.width; n += 50)
    for (let r = 0; r < e.height; r += 50) {
      let i = t.getImageData,
        a = Tu in i ? i[Tu] : i;
      if (
        new Uint32Array(
          a.call(
            t,
            n,
            r,
            Math.min(50, e.width - n),
            Math.min(50, e.height - r)
          ).data.buffer
        ).some(e => e !== 0)
      )
        return !1;
    }
  return !0;
}
function Du(e) {
  let t = e.type;
  return e.hasAttribute(`data-rr-is-password`) ? `password` : t ? Cu(t) : null;
}
function Ou(e, t, n) {
  return t === `INPUT` && (n === `radio` || n === `checkbox`)
    ? e.getAttribute(`value`) || ``
    : e.value;
}
function ku(e, t) {
  let n;
  try {
    n = new URL(e, t ?? window.location.href);
  } catch {
    return null;
  }
  return n.pathname.match(/\.([0-9a-z]+)(?:$)/i)?.[1] ?? null;
}
var Au = {};
function ju(e) {
  let t = Au[e];
  if (t) return t;
  let n = window.document,
    r = window[e];
  if (n && typeof n.createElement == `function`)
    try {
      let t = n.createElement(`iframe`);
      (t.hidden = !0), n.head.appendChild(t);
      let i = t.contentWindow;
      i && i[e] && (r = i[e]), n.head.removeChild(t);
    } catch {}
  return (Au[e] = r.bind(window));
}
function Mu(...e) {
  return ju(`setTimeout`)(...e);
}
function Nu(...e) {
  return ju(`clearTimeout`)(...e);
}
function Pu(e) {
  try {
    return e.contentDocument;
  } catch {}
}
function Fu(e) {
  try {
    return e.contentWindow;
  } catch {}
}
var Iu = 1,
  Lu = RegExp(`[^a-z0-9-_:]`),
  Ru = -2;
function zu() {
  return Iu++;
}
function Bu(e) {
  if (e instanceof HTMLFormElement) return `form`;
  let t = Cu(e.tagName);
  return Lu.test(t) ? `div` : t;
}
function Vu(e) {
  let t = ``;
  return (
    (t =
      e.indexOf(`//`) > -1
        ? e
            .split(`/`)
            .slice(0, 3)
            .join(`/`)
        : e.split(`/`)[0]),
    (t = t.split(`?`)[0]),
    t
  );
}
var Hu,
  Uu,
  Wu = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
  Gu = /^(?:[a-z+]+:)?\/\//i,
  Ku = /^www\..*/i,
  qu = /^(data:)([^,]*),(.*)/i;
function Ju(e, t) {
  if (!e || t.size === 0) return e;
  try {
    let n = e.split(`;`),
      r = [];
    for (let e of n) {
      if (((e = e.trim()), !e)) continue;
      let n = e.indexOf(`:`);
      if (n === -1) {
        r.push(e);
        continue;
      }
      let i = e.slice(0, n).trim();
      t.has(i) || r.push(e);
    }
    return r.join(`; `) + (r.length > 0 && e.endsWith(`;`) ? `;` : ``);
  } catch (t) {
    return console.warn(`Error filtering CSS properties:`, t), e;
  }
}
function Yu(e, t) {
  return (e || ``).replace(Wu, (e, n, r, i, a, o) => {
    let s = r || a || o,
      c = n || i || ``;
    if (!s) return e;
    if (Gu.test(s) || Ku.test(s) || qu.test(s)) return `url(${c}${s}${c})`;
    if (s[0] === `/`) return `url(${c}${Vu(t) + s}${c})`;
    let l = t.split(`/`),
      u = s.split(`/`);
    l.pop();
    for (let e of u)
      if (e === `.`) continue;
      else e === `..` ? l.pop() : l.push(e);
    return `url(${c}${l.join(`/`)}${c})`;
  });
}
var Xu = /^[^ \t\n\r\u000c]+/,
  W = /^[, \t\n\r\u000c]+/;
function Zu(e, t) {
  if (t.trim() === ``) return t;
  let n = 0;
  function r(e) {
    let r,
      i = e.exec(t.substring(n));
    return i ? ((r = i[0]), (n += r.length), r) : ``;
  }
  let i = [];
  for (; r(W), !(n >= t.length); ) {
    let a = r(Xu);
    if (a.slice(-1) === `,`)
      (a = $u(e, a.substring(0, a.length - 1))), i.push(a);
    else {
      let r = ``;
      a = $u(e, a);
      let o = !1;
      for (;;) {
        let e = t.charAt(n);
        if (e === ``) {
          i.push((a + r).trim());
          break;
        } else if (o) e === `)` && (o = !1);
        else if (e === `,`) {
          (n += 1), i.push((a + r).trim());
          break;
        } else e === `(` && (o = !0);
        (r += e), (n += 1);
      }
    }
  }
  return i.join(`, `);
}
var Qu = new WeakMap();
function $u(e, t) {
  return !t || t.trim() === `` ? t : td(e, t);
}
function ed(e) {
  return !!(e.tagName === `svg` || e.ownerSVGElement);
}
function td(e, t) {
  let n = Qu.get(e);
  if ((n || ((n = e.createElement(`a`)), Qu.set(e, n)), !t)) t = ``;
  else if (t.startsWith(`blob:`) || t.startsWith(`data:`)) return t;
  return n.setAttribute(`href`, t), n.href;
}
function nd(e, t, n, r, i, a, o) {
  if (!r) return r;
  if (
    n === `src` ||
    (n === `href` && !(t === `use` && r[0] === `#`)) ||
    (n === `xlink:href` && r[0] !== `#`) ||
    (n === `background` && (t === `table` || t === `td` || t === `th`))
  )
    return $u(e, r);
  if (n === `srcset`) return Zu(e, r);
  if (n === `style`) {
    let t = Yu(r, td(e));
    return o && o.size > 0 && (t = Ju(t, o)), t;
  } else if (t === `object` && n === `data`) return $u(e, r);
  return typeof a == `function` ? a(n, r, i) : r;
}
function rd(e, t, n) {
  return (e === `video` || e === `audio`) && t === `autoplay`;
}
function id(e, t, n, r) {
  try {
    if (r && e.matches(r)) return !1;
    if (typeof t == `string`) {
      if (e.classList.contains(t)) return !0;
    } else
      for (let n = e.classList.length; n--; ) {
        let r = e.classList[n];
        if (t.test(r)) return !0;
      }
    if (n) return e.matches(n);
  } catch {}
  return !1;
}
function ad(e, t) {
  for (let n = e.classList.length; n--; ) {
    let r = e.classList[n];
    if (t.test(r)) return !0;
  }
  return !1;
}
function od(e, t, n = 1 / 0, r = 0) {
  return !e || e.nodeType !== e.ELEMENT_NODE || r > n
    ? -1
    : t(e)
    ? r
    : od(e.parentNode, t, n, r + 1);
}
function sd(e, t) {
  return n => {
    let r = n;
    if (r === null) return !1;
    try {
      if (e) {
        if (typeof e == `string`) {
          if (r.matches(`.${e}`)) return !0;
        } else if (ad(r, e)) return !0;
      }
      return !!(t && r.matches(t));
    } catch {
      return !1;
    }
  };
}
function cd(e, t, n, r, i, a) {
  try {
    let o = e.nodeType === e.ELEMENT_NODE ? e : e.parentElement;
    if (o === null) return !1;
    if (o.tagName === `INPUT`) {
      let e = o.getAttribute(`autocomplete`);
      if (
        [
          `current-password`,
          `new-password`,
          `cc-number`,
          `cc-exp`,
          `cc-exp-month`,
          `cc-exp-year`,
          `cc-csc`
        ].includes(e)
      )
        return !0;
    }
    let s = -1,
      c = -1;
    if (a) {
      if (((c = od(o, sd(r, i))), c < 0)) return !0;
      s = od(o, sd(t, n), c >= 0 ? c : 1 / 0);
    } else {
      if (((s = od(o, sd(t, n))), s < 0)) return !1;
      c = od(o, sd(r, i), s >= 0 ? s : 1 / 0);
    }
    return s >= 0 ? (c >= 0 ? s <= c : !0) : c >= 0 ? !1 : !!a;
  } catch {}
  return !!a;
}
function ld(e, t, n) {
  let r = Fu(e);
  if (!r) return;
  let i = !1,
    a;
  try {
    a = r.document.readyState;
  } catch {
    return;
  }
  if (a !== `complete`) {
    let r = Mu(() => {
      i ||= (t(), !0);
    }, n);
    e.addEventListener(`load`, () => {
      Nu(r), (i = !0), t();
    });
    return;
  }
  let o = `about:blank`;
  if (r.location.href !== o || e.src === o || e.src === ``)
    return Mu(t, 0), e.addEventListener(`load`, t);
  e.addEventListener(`load`, t);
}
function ud(e, t, n) {
  let r = !1,
    i;
  try {
    i = e.sheet;
  } catch {
    i = null;
  }
  if (i) return;
  let a = Mu(() => {
    r ||= (t(), !0);
  }, n);
  e.addEventListener(`load`, () => {
    Nu(a), (r = !0), t();
  });
}
function dd(e, t) {
  let {
      doc: n,
      mirror: r,
      blockClass: i,
      blockSelector: a,
      unblockSelector: o,
      maskAllText: s,
      maskAttributeFn: c,
      maskTextClass: l,
      unmaskTextClass: u,
      maskTextSelector: d,
      unmaskTextSelector: f,
      inlineStylesheet: p,
      maskInputOptions: m = {},
      maskTextFn: h,
      maskInputFn: g,
      dataURLOptions: _ = {},
      inlineImages: v,
      recordCanvas: y,
      keepIframeSrcFn: b,
      newlyAddedElement: x = !1,
      ignoreCSSAttributes: S
    } = t,
    C = fd(n, r);
  switch (e.nodeType) {
    case e.DOCUMENT_NODE:
      return e.compatMode === `CSS1Compat`
        ? { type: su.Document, childNodes: [] }
        : { type: su.Document, childNodes: [], compatMode: e.compatMode };
    case e.DOCUMENT_TYPE_NODE:
      return {
        type: su.DocumentType,
        name: e.name,
        publicId: e.publicId,
        systemId: e.systemId,
        rootId: C
      };
    case e.ELEMENT_NODE:
      return md(e, {
        doc: n,
        blockClass: i,
        blockSelector: a,
        unblockSelector: o,
        inlineStylesheet: p,
        maskAttributeFn: c,
        maskInputOptions: m,
        maskInputFn: g,
        dataURLOptions: _,
        inlineImages: v,
        recordCanvas: y,
        keepIframeSrcFn: b,
        newlyAddedElement: x,
        rootId: C,
        maskTextClass: l,
        unmaskTextClass: u,
        maskTextSelector: d,
        unmaskTextSelector: f,
        ignoreCSSAttributes: S
      });
    case e.TEXT_NODE:
      return pd(e, {
        doc: n,
        maskAllText: s,
        maskTextClass: l,
        unmaskTextClass: u,
        maskTextSelector: d,
        unmaskTextSelector: f,
        maskTextFn: h,
        maskInputOptions: m,
        maskInputFn: g,
        rootId: C
      });
    case e.CDATA_SECTION_NODE:
      return { type: su.CDATA, textContent: ``, rootId: C };
    case e.COMMENT_NODE:
      return { type: su.Comment, textContent: e.textContent || ``, rootId: C };
    default:
      return !1;
  }
}
function fd(e, t) {
  if (!t.hasNode(e)) return;
  let n = t.getId(e);
  return n === 1 ? void 0 : n;
}
function pd(e, t) {
  let {
      maskAllText: n,
      maskTextClass: r,
      unmaskTextClass: i,
      maskTextSelector: a,
      unmaskTextSelector: o,
      maskTextFn: s,
      maskInputOptions: c,
      maskInputFn: l,
      rootId: u
    } = t,
    d = e.parentNode && e.parentNode.tagName,
    f = e.textContent,
    p = d === `STYLE` ? !0 : void 0,
    m = d === `SCRIPT` ? !0 : void 0,
    h = d === `TEXTAREA` ? !0 : void 0;
  if (p && f) {
    try {
      e.nextSibling ||
        e.previousSibling ||
        (e.parentNode.sheet?.cssRules && (f = pu(e.parentNode.sheet)));
    } catch (t) {
      console.warn(
        `Cannot get CSS styles from text's parentNode. Error: ${t}`,
        e
      );
    }
    f = Yu(f, td(t.doc));
  }
  m && (f = `SCRIPT_PLACEHOLDER`);
  let g = cd(e, r, a, i, o, n);
  return (
    !p &&
      !m &&
      !h &&
      f &&
      g &&
      (f = s ? s(f, e.parentElement) : f.replace(/[\S]/g, `*`)),
    h &&
      f &&
      (c.textarea || g) &&
      (f = l ? l(f, e.parentNode) : f.replace(/[\S]/g, `*`)),
    d === `OPTION` &&
      f &&
      (f = Su({
        isMasked: cd(
          e,
          r,
          a,
          i,
          o,
          xu({ type: null, tagName: d, maskInputOptions: c })
        ),
        element: e,
        value: f,
        maskInputFn: l
      })),
    { type: su.Text, textContent: f || ``, isStyle: p, rootId: u }
  );
}
function md(e, t) {
  let {
      doc: n,
      blockClass: r,
      blockSelector: i,
      unblockSelector: a,
      inlineStylesheet: o,
      maskInputOptions: s = {},
      maskAttributeFn: c,
      maskInputFn: l,
      dataURLOptions: u = {},
      inlineImages: d,
      recordCanvas: f,
      keepIframeSrcFn: p,
      newlyAddedElement: m = !1,
      rootId: h,
      maskTextClass: g,
      unmaskTextClass: _,
      maskTextSelector: v,
      unmaskTextSelector: y,
      ignoreCSSAttributes: b
    } = t,
    x = id(e, r, i, a),
    S = Bu(e),
    C = {},
    ee = e.attributes.length;
  for (let t = 0; t < ee; t++) {
    let r = e.attributes[t];
    r.name &&
      !rd(S, r.name, r.value) &&
      (C[r.name] = nd(n, S, Cu(r.name), r.value, e, c, b));
  }
  if (S === `link` && o) {
    let t = Array.from(n.styleSheets).find(t => t.href === e.href),
      r = null;
    t && (r = pu(t)),
      r &&
        ((C.rel = null),
        (C.href = null),
        (C.crossorigin = null),
        (C._cssText = Yu(r, t.href)));
  }
  if (
    S === `style` &&
    e.sheet &&
    !(e.innerText || e.textContent || ``).trim().length
  ) {
    let t = pu(e.sheet);
    t && (C._cssText = Yu(t, td(n)));
  }
  if (S === `input` || S === `textarea` || S === `select` || S === `option`) {
    let t = e,
      n = Du(t),
      r = Ou(t, wu(S), n),
      i = t.checked;
    if (n !== `submit` && n !== `button` && r) {
      let e = cd(
        t,
        g,
        v,
        _,
        y,
        xu({ type: n, tagName: wu(S), maskInputOptions: s })
      );
      C.value = Su({ isMasked: e, element: t, value: r, maskInputFn: l });
    }
    i && (C.checked = i);
  }
  if (
    (S === `option` &&
      (e.selected && !s.select ? (C.selected = !0) : delete C.selected),
    S === `canvas` && f)
  ) {
    if (e.__context === `2d`)
      Eu(e) || (C.rr_dataURL = e.toDataURL(u.type, u.quality));
    else if (!(`__context` in e)) {
      let t = e.toDataURL(u.type, u.quality),
        r = n.createElement(`canvas`);
      (r.width = e.width),
        (r.height = e.height),
        t !== r.toDataURL(u.type, u.quality) && (C.rr_dataURL = t);
    }
  }
  if (S === `img` && d) {
    Hu || ((Hu = n.createElement(`canvas`)), (Uu = Hu.getContext(`2d`)));
    let t = e,
      r = t.currentSrc || t.getAttribute(`src`) || `<unknown-src>`,
      i = t.crossOrigin,
      a = () => {
        t.removeEventListener(`load`, a);
        try {
          (Hu.width = t.naturalWidth),
            (Hu.height = t.naturalHeight),
            Uu.drawImage(t, 0, 0),
            (C.rr_dataURL = Hu.toDataURL(u.type, u.quality));
        } catch (e) {
          if (t.crossOrigin !== `anonymous`) {
            (t.crossOrigin = `anonymous`),
              t.complete && t.naturalWidth !== 0
                ? a()
                : t.addEventListener(`load`, a);
            return;
          } else console.warn(`Cannot inline img src=${r}! Error: ${e}`);
        }
        t.crossOrigin === `anonymous` &&
          (i ? (C.crossOrigin = i) : t.removeAttribute(`crossorigin`));
      };
    t.complete && t.naturalWidth !== 0 ? a() : t.addEventListener(`load`, a);
  }
  if (
    ((S === `audio` || S === `video`) &&
      ((C.rr_mediaState = e.paused ? `paused` : `played`),
      (C.rr_mediaCurrentTime = e.currentTime)),
    m ||
      (e.scrollLeft && (C.rr_scrollLeft = e.scrollLeft),
      e.scrollTop && (C.rr_scrollTop = e.scrollTop)),
    x)
  ) {
    let { width: t, height: n } = e.getBoundingClientRect();
    C = { class: C.class, rr_width: `${t}px`, rr_height: `${n}px` };
  }
  S === `iframe` &&
    !p(C.src) &&
    (!x && !Pu(e) && (C.rr_src = C.src), delete C.src);
  let w;
  try {
    customElements.get(S) && (w = !0);
  } catch {}
  return {
    type: su.Element,
    tagName: S,
    attributes: C,
    childNodes: [],
    isSVG: ed(e) || void 0,
    needBlock: x,
    rootId: h,
    isCustom: w
  };
}
function G(e) {
  return e == null ? `` : e.toLowerCase();
}
function hd(e, t) {
  return !!(
    (t.comment && e.type === su.Comment) ||
    (e.type === su.Element &&
      ((t.script &&
        (e.tagName === `script` ||
          (e.tagName === `link` &&
            (e.attributes.rel === `preload` ||
              e.attributes.rel === `modulepreload`)) ||
          (e.tagName === `link` &&
            e.attributes.rel === `prefetch` &&
            typeof e.attributes.href == `string` &&
            ku(e.attributes.href) === `js`))) ||
        (t.headFavicon &&
          ((e.tagName === `link` && e.attributes.rel === `shortcut icon`) ||
            (e.tagName === `meta` &&
              (G(e.attributes.name).match(
                /^msapplication-tile(image|color)$/
              ) ||
                G(e.attributes.name) === `application-name` ||
                G(e.attributes.rel) === `icon` ||
                G(e.attributes.rel) === `apple-touch-icon` ||
                G(e.attributes.rel) === `shortcut icon`)))) ||
        (e.tagName === `meta` &&
          ((t.headMetaDescKeywords &&
            G(e.attributes.name).match(/^description|keywords$/)) ||
            (t.headMetaSocial &&
              (G(e.attributes.property).match(/^(og|twitter|fb):/) ||
                G(e.attributes.name).match(/^(og|twitter):/) ||
                G(e.attributes.name) === `pinterest`)) ||
            (t.headMetaRobots &&
              (G(e.attributes.name) === `robots` ||
                G(e.attributes.name) === `googlebot` ||
                G(e.attributes.name) === `bingbot`)) ||
            (t.headMetaHttpEquiv && e.attributes[`http-equiv`] !== void 0) ||
            (t.headMetaAuthorship &&
              (G(e.attributes.name) === `author` ||
                G(e.attributes.name) === `generator` ||
                G(e.attributes.name) === `framework` ||
                G(e.attributes.name) === `publisher` ||
                G(e.attributes.name) === `progid` ||
                G(e.attributes.property).match(/^article:/) ||
                G(e.attributes.property).match(/^product:/))) ||
            (t.headMetaVerification &&
              (G(e.attributes.name) === `google-site-verification` ||
                G(e.attributes.name) === `yandex-verification` ||
                G(e.attributes.name) === `csrf-token` ||
                G(e.attributes.name) === `p:domain_verify` ||
                G(e.attributes.name) === `verify-v1` ||
                G(e.attributes.name) === `verification` ||
                G(e.attributes.name) === `shopify-checkout-api-token`))))))
  );
}
function gd(e, t) {
  let {
      doc: n,
      mirror: r,
      blockClass: i,
      blockSelector: a,
      unblockSelector: o,
      maskAllText: s,
      maskTextClass: c,
      unmaskTextClass: l,
      maskTextSelector: u,
      unmaskTextSelector: d,
      skipChild: f = !1,
      inlineStylesheet: p = !0,
      maskInputOptions: m = {},
      maskAttributeFn: h,
      maskTextFn: g,
      maskInputFn: _,
      slimDOMOptions: v,
      dataURLOptions: y = {},
      inlineImages: b = !1,
      recordCanvas: x = !1,
      onSerialize: S,
      onIframeLoad: C,
      iframeLoadTimeout: ee = 5e3,
      onBlockedImageLoad: w,
      onStylesheetLoad: te,
      stylesheetLoadTimeout: ne = 5e3,
      keepIframeSrcFn: re = () => !1,
      newlyAddedElement: ie = !1,
      ignoreCSSAttributes: ae
    } = t,
    { preserveWhiteSpace: oe = !0 } = t,
    se = dd(e, {
      doc: n,
      mirror: r,
      blockClass: i,
      blockSelector: a,
      maskAllText: s,
      unblockSelector: o,
      maskTextClass: c,
      unmaskTextClass: l,
      maskTextSelector: u,
      unmaskTextSelector: d,
      inlineStylesheet: p,
      maskInputOptions: m,
      maskAttributeFn: h,
      maskTextFn: g,
      maskInputFn: _,
      dataURLOptions: y,
      inlineImages: b,
      recordCanvas: x,
      keepIframeSrcFn: re,
      newlyAddedElement: ie,
      ignoreCSSAttributes: ae
    });
  if (!se) return console.warn(e, `not serialized`), null;
  let T;
  T = r.hasNode(e)
    ? r.getId(e)
    : hd(se, v) ||
      (!oe &&
        se.type === su.Text &&
        !se.isStyle &&
        !se.textContent.trim().length)
    ? Ru
    : zu();
  let E = Object.assign(se, { id: T });
  if ((r.add(e, E), T === Ru)) return null;
  S && S(e);
  let D = !f;
  if (E.type === su.Element) {
    D &&= !E.needBlock;
    let t = e.shadowRoot;
    t && uu(t) && (E.isShadowHost = !0);
  }
  if ((E.type === su.Document || E.type === su.Element) && D) {
    v.headWhitespace &&
      E.type === su.Element &&
      E.tagName === `head` &&
      (oe = !1);
    let t = {
        doc: n,
        mirror: r,
        blockClass: i,
        blockSelector: a,
        maskAllText: s,
        unblockSelector: o,
        maskTextClass: c,
        unmaskTextClass: l,
        maskTextSelector: u,
        unmaskTextSelector: d,
        skipChild: f,
        inlineStylesheet: p,
        maskInputOptions: m,
        maskAttributeFn: h,
        maskTextFn: g,
        maskInputFn: _,
        slimDOMOptions: v,
        dataURLOptions: y,
        inlineImages: b,
        recordCanvas: x,
        preserveWhiteSpace: oe,
        onSerialize: S,
        onIframeLoad: C,
        iframeLoadTimeout: ee,
        onBlockedImageLoad: w,
        onStylesheetLoad: te,
        stylesheetLoadTimeout: ne,
        keepIframeSrcFn: re,
        ignoreCSSAttributes: ae
      },
      ie = e.childNodes ? Array.from(e.childNodes) : [];
    for (let e of ie) {
      let n = gd(e, t);
      n && E.childNodes.push(n);
    }
    if (cu(e) && e.shadowRoot)
      for (let n of Array.from(e.shadowRoot.childNodes)) {
        let r = gd(n, t);
        r && (uu(e.shadowRoot) && (r.isShadow = !0), E.childNodes.push(r));
      }
  }
  if (
    (e.parentNode && lu(e.parentNode) && uu(e.parentNode) && (E.isShadow = !0),
    E.type === su.Element &&
      E.tagName === `iframe` &&
      !E.needBlock &&
      ld(
        e,
        () => {
          let t = Pu(e);
          if (t && C) {
            let n = gd(t, {
              doc: t,
              mirror: r,
              blockClass: i,
              blockSelector: a,
              unblockSelector: o,
              maskAllText: s,
              maskTextClass: c,
              unmaskTextClass: l,
              maskTextSelector: u,
              unmaskTextSelector: d,
              skipChild: !1,
              inlineStylesheet: p,
              maskInputOptions: m,
              maskAttributeFn: h,
              maskTextFn: g,
              maskInputFn: _,
              slimDOMOptions: v,
              dataURLOptions: y,
              inlineImages: b,
              recordCanvas: x,
              preserveWhiteSpace: oe,
              onSerialize: S,
              onIframeLoad: C,
              iframeLoadTimeout: ee,
              onStylesheetLoad: te,
              stylesheetLoadTimeout: ne,
              keepIframeSrcFn: re,
              ignoreCSSAttributes: ae
            });
            n && C(e, n);
          }
        },
        ee
      ),
    E.type === su.Element && E.tagName === `img` && !e.complete && E.needBlock)
  ) {
    let t = e,
      n = () => {
        if (t.isConnected && !t.complete && w)
          try {
            let e = t.getBoundingClientRect();
            e.width > 0 && e.height > 0 && w(t, E, e);
          } catch {}
        t.removeEventListener(`load`, n);
      };
    t.isConnected && t.addEventListener(`load`, n);
  }
  return (
    E.type === su.Element &&
      E.tagName === `link` &&
      typeof E.attributes.rel == `string` &&
      (E.attributes.rel === `stylesheet` ||
        (E.attributes.rel === `preload` &&
          typeof E.attributes.href == `string` &&
          ku(E.attributes.href) === `css`)) &&
      ud(
        e,
        () => {
          if (te) {
            let t = gd(e, {
              doc: n,
              mirror: r,
              blockClass: i,
              blockSelector: a,
              unblockSelector: o,
              maskAllText: s,
              maskTextClass: c,
              unmaskTextClass: l,
              maskTextSelector: u,
              unmaskTextSelector: d,
              skipChild: !1,
              inlineStylesheet: p,
              maskInputOptions: m,
              maskAttributeFn: h,
              maskTextFn: g,
              maskInputFn: _,
              slimDOMOptions: v,
              dataURLOptions: y,
              inlineImages: b,
              recordCanvas: x,
              preserveWhiteSpace: oe,
              onSerialize: S,
              onIframeLoad: C,
              iframeLoadTimeout: ee,
              onStylesheetLoad: te,
              stylesheetLoadTimeout: ne,
              keepIframeSrcFn: re,
              ignoreCSSAttributes: ae
            });
            t && te(e, t);
          }
        },
        ne
      ),
    E.type === su.Element && delete E.needBlock,
    E
  );
}
function _d(e, t) {
  let {
    mirror: n = new yu(),
    blockClass: r = `rr-block`,
    blockSelector: i = null,
    unblockSelector: a = null,
    maskAllText: o = !1,
    maskTextClass: s = `rr-mask`,
    unmaskTextClass: c = null,
    maskTextSelector: l = null,
    unmaskTextSelector: u = null,
    inlineStylesheet: d = !0,
    inlineImages: f = !1,
    recordCanvas: p = !1,
    maskAllInputs: m = !1,
    maskAttributeFn: h,
    maskTextFn: g,
    maskInputFn: _,
    slimDOM: v = !1,
    dataURLOptions: y,
    preserveWhiteSpace: b,
    onSerialize: x,
    onIframeLoad: S,
    iframeLoadTimeout: C,
    onBlockedImageLoad: ee,
    onStylesheetLoad: w,
    stylesheetLoadTimeout: te,
    keepIframeSrcFn: ne = () => !1,
    ignoreCSSAttributes: re = new Set([])
  } = t || {};
  return gd(e, {
    doc: e,
    mirror: n,
    blockClass: r,
    blockSelector: i,
    unblockSelector: a,
    maskAllText: o,
    maskTextClass: s,
    unmaskTextClass: c,
    maskTextSelector: l,
    unmaskTextSelector: u,
    skipChild: !1,
    inlineStylesheet: d,
    maskInputOptions:
      m === !0
        ? {
            color: !0,
            date: !0,
            "datetime-local": !0,
            email: !0,
            month: !0,
            number: !0,
            range: !0,
            search: !0,
            tel: !0,
            text: !0,
            time: !0,
            url: !0,
            week: !0,
            textarea: !0,
            select: !0
          }
        : m === !1
        ? {}
        : m,
    maskAttributeFn: h,
    maskTextFn: g,
    maskInputFn: _,
    slimDOMOptions:
      v === !0 || v === `all`
        ? {
            script: !0,
            comment: !0,
            headFavicon: !0,
            headWhitespace: !0,
            headMetaDescKeywords: v === `all`,
            headMetaSocial: !0,
            headMetaRobots: !0,
            headMetaHttpEquiv: !0,
            headMetaAuthorship: !0,
            headMetaVerification: !0
          }
        : v === !1
        ? {}
        : v,
    dataURLOptions: y,
    inlineImages: f,
    recordCanvas: p,
    preserveWhiteSpace: b,
    onSerialize: x,
    onIframeLoad: S,
    iframeLoadTimeout: C,
    onBlockedImageLoad: ee,
    onStylesheetLoad: w,
    stylesheetLoadTimeout: te,
    keepIframeSrcFn: ne,
    newlyAddedElement: !1,
    ignoreCSSAttributes: re
  });
}
function vd(e) {
  try {
    return e.contentDocument;
  } catch {}
}
function yd(e) {
  try {
    return e.contentWindow;
  } catch {}
}
function bd(e, t, n = document) {
  let r = { capture: !0, passive: !0 };
  return n.addEventListener(e, t, r), () => n.removeEventListener(e, t, r);
}
var xd = `Please stop import mirror directly. Instead of that,\r
now you can use replayer.getMirror() to access the mirror instance of a replayer,\r
or you can use record.mirror to access the mirror instance during recording.`,
  Sd = {
    map: {},
    getId() {
      return console.error(xd), -1;
    },
    getNode() {
      return console.error(xd), null;
    },
    removeNodeFromMap() {
      console.error(xd);
    },
    has() {
      return console.error(xd), !1;
    },
    reset() {
      console.error(xd);
    }
  };
typeof window < `u` &&
  window.Proxy &&
  window.Reflect &&
  (Sd = new Proxy(Sd, {
    get(e, t, n) {
      return t === `map` && console.error(xd), Reflect.get(e, t, n);
    }
  }));
function Cd(e, t, n = {}) {
  let r = null,
    i = 0;
  return function(...a) {
    let o = Date.now();
    !i && n.leading === !1 && (i = o);
    let s = t - (o - i),
      c = this;
    s <= 0 || s > t
      ? ((r &&= (qd(r), null)), (i = o), e.apply(c, a))
      : !r &&
        n.trailing !== !1 &&
        (r = Kd(() => {
          (i = n.leading === !1 ? 0 : Date.now()), (r = null), e.apply(c, a);
        }, s));
  };
}
function wd(e, t, n, r, i = window) {
  let a = i.Object.getOwnPropertyDescriptor(e, t);
  return (
    i.Object.defineProperty(
      e,
      t,
      r
        ? n
        : {
            set(e) {
              Kd(() => {
                n.set.call(this, e);
              }, 0),
                a && a.set && a.set.call(this, e);
            }
          }
    ),
    () => wd(e, t, a || {}, !0)
  );
}
function K(e, t, n) {
  try {
    if (!(t in e)) return () => {};
    let r = e[t],
      i = n(r);
    return (
      typeof i == `function` &&
        ((i.prototype = i.prototype || {}),
        Object.defineProperties(i, {
          __rrweb_original__: { enumerable: !1, value: r }
        })),
      (e[t] = i),
      () => {
        e[t] = r;
      }
    );
  } catch {
    return () => {};
  }
}
var Td = Date.now;
/[1-9][0-9]{12}/.test(Date.now().toString()) ||
  (Td = () => new Date().getTime());
function Ed(e) {
  let t = e.document;
  return {
    left: t.scrollingElement
      ? t.scrollingElement.scrollLeft
      : e.pageXOffset === void 0
      ? t?.documentElement.scrollLeft ||
        t?.body?.parentElement?.scrollLeft ||
        t?.body?.scrollLeft ||
        0
      : e.pageXOffset,
    top: t.scrollingElement
      ? t.scrollingElement.scrollTop
      : e.pageYOffset === void 0
      ? t?.documentElement.scrollTop ||
        t?.body?.parentElement?.scrollTop ||
        t?.body?.scrollTop ||
        0
      : e.pageYOffset
  };
}
function Dd() {
  return (
    window.innerHeight ||
    (document.documentElement && document.documentElement.clientHeight) ||
    (document.body && document.body.clientHeight)
  );
}
function Od() {
  return (
    window.innerWidth ||
    (document.documentElement && document.documentElement.clientWidth) ||
    (document.body && document.body.clientWidth)
  );
}
function kd(e) {
  if (!e) return null;
  try {
    return e.nodeType === e.ELEMENT_NODE ? e : e.parentElement;
  } catch {
    return null;
  }
}
function Ad(e, t, n, r, i) {
  if (!e) return !1;
  let a = kd(e);
  if (!a) return !1;
  let o = sd(t, n);
  if (!i) {
    let e = r && a.matches(r);
    return o(a) && !e;
  }
  let s = od(a, o),
    c = -1;
  return s < 0
    ? !1
    : (r && (c = od(a, sd(null, r))), s > -1 && c < 0 ? !0 : s < c);
}
function jd(e, t) {
  return t.getId(e) !== -1;
}
function Md(e, t) {
  return t.getId(e) === Ru;
}
function Nd(e, t) {
  if (lu(e)) return !1;
  let n = t.getId(e);
  return t.has(n)
    ? e.parentNode && e.parentNode.nodeType === e.DOCUMENT_NODE
      ? !1
      : e.parentNode
      ? Nd(e.parentNode, t)
      : !0
    : !0;
}
function Pd(e) {
  return !!e.changedTouches;
}
function Fd(e = window) {
  `NodeList` in e &&
    !e.NodeList.prototype.forEach &&
    (e.NodeList.prototype.forEach = Array.prototype.forEach),
    `DOMTokenList` in e &&
      !e.DOMTokenList.prototype.forEach &&
      (e.DOMTokenList.prototype.forEach = Array.prototype.forEach),
    Node.prototype.contains ||
      (Node.prototype.contains = (...e) => {
        let t = e[0];
        if (!(0 in e)) throw TypeError(`1 argument is required`);
        do if (this === t) return !0;
        while ((t &&= t.parentNode));
        return !1;
      });
}
function Id(e, t) {
  return !!(e.nodeName === `IFRAME` && t.getMeta(e));
}
function Ld(e, t) {
  return !!(
    e.nodeName === `LINK` &&
    e.nodeType === e.ELEMENT_NODE &&
    e.getAttribute &&
    e.getAttribute(`rel`) === `stylesheet` &&
    t.getMeta(e)
  );
}
function q(e) {
  return !!e?.shadowRoot;
}
var Rd = class {
  constructor() {
    (this.id = 1),
      (this.styleIDMap = new WeakMap()),
      (this.idStyleMap = new Map());
  }
  getId(e) {
    return this.styleIDMap.get(e) ?? -1;
  }
  has(e) {
    return this.styleIDMap.has(e);
  }
  add(e, t) {
    if (this.has(e)) return this.getId(e);
    let n;
    return (
      (n = t === void 0 ? this.id++ : t),
      this.styleIDMap.set(e, n),
      this.idStyleMap.set(n, e),
      n
    );
  }
  getStyle(e) {
    return this.idStyleMap.get(e) || null;
  }
  reset() {
    (this.styleIDMap = new WeakMap()),
      (this.idStyleMap = new Map()),
      (this.id = 1);
  }
  generateId() {
    return this.id++;
  }
};
function zd(e) {
  let t = null;
  return (
    e.getRootNode?.()?.nodeType === Node.DOCUMENT_FRAGMENT_NODE &&
      e.getRootNode().host &&
      (t = e.getRootNode().host),
    t
  );
}
function Bd(e) {
  let t = e,
    n;
  for (; (n = zd(t)); ) t = n;
  return t;
}
function Vd(e) {
  let t = e.ownerDocument;
  if (!t) return !1;
  let n = Bd(e);
  return t.contains(n);
}
function Hd(e) {
  let t = e.ownerDocument;
  return t ? t.contains(e) || Vd(e) : !1;
}
var Ud = {};
function Wd(e) {
  let t = Ud[e];
  if (t) return t;
  let n = window.document,
    r = window[e];
  if (n && typeof n.createElement == `function`)
    try {
      let t = n.createElement(`iframe`);
      (t.hidden = !0), n.head.appendChild(t);
      let i = t.contentWindow;
      i && i[e] && (r = i[e]), n.head.removeChild(t);
    } catch {}
  return (Ud[e] = r.bind(window));
}
function Gd(...e) {
  return Wd(`requestAnimationFrame`)(...e);
}
function Kd(...e) {
  return Wd(`setTimeout`)(...e);
}
function qd(...e) {
  return Wd(`clearTimeout`)(...e);
}
var J = (e => (
    (e[(e.DomContentLoaded = 0)] = `DomContentLoaded`),
    (e[(e.Load = 1)] = `Load`),
    (e[(e.FullSnapshot = 2)] = `FullSnapshot`),
    (e[(e.IncrementalSnapshot = 3)] = `IncrementalSnapshot`),
    (e[(e.Meta = 4)] = `Meta`),
    (e[(e.Custom = 5)] = `Custom`),
    (e[(e.Plugin = 6)] = `Plugin`),
    e
  ))(J || {}),
  Y = (e => (
    (e[(e.Mutation = 0)] = `Mutation`),
    (e[(e.MouseMove = 1)] = `MouseMove`),
    (e[(e.MouseInteraction = 2)] = `MouseInteraction`),
    (e[(e.Scroll = 3)] = `Scroll`),
    (e[(e.ViewportResize = 4)] = `ViewportResize`),
    (e[(e.Input = 5)] = `Input`),
    (e[(e.TouchMove = 6)] = `TouchMove`),
    (e[(e.MediaInteraction = 7)] = `MediaInteraction`),
    (e[(e.StyleSheetRule = 8)] = `StyleSheetRule`),
    (e[(e.CanvasMutation = 9)] = `CanvasMutation`),
    (e[(e.Font = 10)] = `Font`),
    (e[(e.Log = 11)] = `Log`),
    (e[(e.Drag = 12)] = `Drag`),
    (e[(e.StyleDeclaration = 13)] = `StyleDeclaration`),
    (e[(e.Selection = 14)] = `Selection`),
    (e[(e.AdoptedStyleSheet = 15)] = `AdoptedStyleSheet`),
    (e[(e.CustomElement = 16)] = `CustomElement`),
    e
  ))(Y || {}),
  Jd = (e => (
    (e[(e.MouseUp = 0)] = `MouseUp`),
    (e[(e.MouseDown = 1)] = `MouseDown`),
    (e[(e.Click = 2)] = `Click`),
    (e[(e.ContextMenu = 3)] = `ContextMenu`),
    (e[(e.DblClick = 4)] = `DblClick`),
    (e[(e.Focus = 5)] = `Focus`),
    (e[(e.Blur = 6)] = `Blur`),
    (e[(e.TouchStart = 7)] = `TouchStart`),
    (e[(e.TouchMove_Departed = 8)] = `TouchMove_Departed`),
    (e[(e.TouchEnd = 9)] = `TouchEnd`),
    (e[(e.TouchCancel = 10)] = `TouchCancel`),
    e
  ))(Jd || {}),
  Yd = (e => (
    (e[(e.Mouse = 0)] = `Mouse`),
    (e[(e.Pen = 1)] = `Pen`),
    (e[(e.Touch = 2)] = `Touch`),
    e
  ))(Yd || {}),
  Xd = (e => (
    (e[(e.Play = 0)] = `Play`),
    (e[(e.Pause = 1)] = `Pause`),
    (e[(e.Seeked = 2)] = `Seeked`),
    (e[(e.VolumeChange = 3)] = `VolumeChange`),
    (e[(e.RateChange = 4)] = `RateChange`),
    e
  ))(Xd || {}),
  Zd = class {
    constructor(e) {
      (this.doc = e), (this.unattachedDoc = null);
    }
    parse(e) {
      return (
        this.parseWithConstructableStylesheet(e) ||
        this.parseWithDetachedElement(e)
      );
    }
    parseWithConstructableStylesheet(e) {
      if (
        typeof CSSStyleSheet > `u` ||
        typeof CSSStyleSheet.prototype.replaceSync != `function`
      )
        return null;
      try {
        let t = new CSSStyleSheet();
        t.replaceSync(`x { ${e} }`);
        let n = t.cssRules[0];
        return !n || n.type !== CSSRule.STYLE_RULE ? null : n.style;
      } catch {
        return null;
      }
    }
    parseWithDetachedElement(e) {
      let t = this.getUnattachedDoc().createElement(`span`);
      return t.setAttribute(`style`, e), t.style;
    }
    getUnattachedDoc() {
      if (!this.unattachedDoc)
        try {
          this.unattachedDoc = document.implementation.createHTMLDocument();
        } catch {
          this.unattachedDoc = this.doc;
        }
      return this.unattachedDoc;
    }
  };
function Qd(e) {
  return `__ln` in e;
}
var $d = class {
    constructor() {
      (this.length = 0), (this.head = null), (this.tail = null);
    }
    get(e) {
      if (e >= this.length) throw Error(`Position outside of list range`);
      let t = this.head;
      for (let n = 0; n < e; n++) t = t?.next || null;
      return t;
    }
    addNode(e) {
      let t = { value: e, previous: null, next: null };
      if (((e.__ln = t), e.previousSibling && Qd(e.previousSibling))) {
        let n = e.previousSibling.__ln.next;
        (t.next = n),
          (t.previous = e.previousSibling.__ln),
          (e.previousSibling.__ln.next = t),
          n && (n.previous = t);
      } else if (
        e.nextSibling &&
        Qd(e.nextSibling) &&
        e.nextSibling.__ln.previous
      ) {
        let n = e.nextSibling.__ln.previous;
        (t.previous = n),
          (t.next = e.nextSibling.__ln),
          (e.nextSibling.__ln.previous = t),
          n && (n.next = t);
      } else
        this.head && (this.head.previous = t),
          (t.next = this.head),
          (this.head = t);
      t.next === null && (this.tail = t), this.length++;
    }
    removeNode(e) {
      let t = e.__ln;
      this.head &&
        (t.previous
          ? ((t.previous.next = t.next),
            t.next ? (t.next.previous = t.previous) : (this.tail = t.previous))
          : ((this.head = t.next),
            this.head ? (this.head.previous = null) : (this.tail = null)),
        e.__ln && delete e.__ln,
        this.length--);
    }
  },
  ef = (e, t) => `${e}@${t}`,
  tf = class {
    constructor() {
      (this.frozen = !1),
        (this.locked = !1),
        (this.texts = []),
        (this.attributes = []),
        (this.attributeMap = new WeakMap()),
        (this.removes = []),
        (this.mapRemoves = []),
        (this.movedMap = {}),
        (this.addedSet = new Set()),
        (this.movedSet = new Set()),
        (this.droppedSet = new Set()),
        (this.processMutations = e => {
          e.forEach(this.processMutation), this.emit();
        }),
        (this.emit = () => {
          if (this.frozen || this.locked) return;
          let e = [],
            t = new Set(),
            n = new $d(),
            r = e => {
              let t = e,
                n = Ru;
              for (; n === Ru; )
                (t &&= t.nextSibling), (n = t && this.mirror.getId(t));
              return n;
            },
            i = i => {
              if (!i.parentNode || !Hd(i)) return;
              let a = lu(i.parentNode)
                  ? this.mirror.getId(zd(i))
                  : this.mirror.getId(i.parentNode),
                o = r(i);
              if (a === -1 || o === -1) return n.addNode(i);
              let s = gd(i, {
                doc: this.doc,
                mirror: this.mirror,
                blockClass: this.blockClass,
                blockSelector: this.blockSelector,
                maskAllText: this.maskAllText,
                unblockSelector: this.unblockSelector,
                maskTextClass: this.maskTextClass,
                unmaskTextClass: this.unmaskTextClass,
                maskTextSelector: this.maskTextSelector,
                unmaskTextSelector: this.unmaskTextSelector,
                skipChild: !0,
                newlyAddedElement: !0,
                inlineStylesheet: this.inlineStylesheet,
                maskInputOptions: this.maskInputOptions,
                maskAttributeFn: this.maskAttributeFn,
                maskTextFn: this.maskTextFn,
                maskInputFn: this.maskInputFn,
                slimDOMOptions: this.slimDOMOptions,
                dataURLOptions: this.dataURLOptions,
                recordCanvas: this.recordCanvas,
                inlineImages: this.inlineImages,
                onSerialize: e => {
                  Id(e, this.mirror) &&
                    !Ad(
                      e,
                      this.blockClass,
                      this.blockSelector,
                      this.unblockSelector,
                      !1
                    ) &&
                    this.iframeManager.addIframe(e),
                    Ld(e, this.mirror) &&
                      this.stylesheetManager.trackLinkElement(e),
                    q(i) &&
                      this.shadowDomManager.addShadowRoot(
                        i.shadowRoot,
                        this.doc
                      );
                },
                onIframeLoad: (e, t) => {
                  if (
                    Ad(
                      e,
                      this.blockClass,
                      this.blockSelector,
                      this.unblockSelector,
                      !1
                    )
                  )
                    return;
                  this.iframeManager.attachIframe(e, t);
                  let n = yd(e);
                  n && this.canvasManager.addWindow(n),
                    this.shadowDomManager.observeAttachShadow(e);
                },
                onStylesheetLoad: (e, t) => {
                  this.stylesheetManager.attachLinkElement(e, t);
                },
                onBlockedImageLoad: (e, t, { width: n, height: r }) => {
                  this.mutationCb({
                    adds: [],
                    removes: [],
                    texts: [],
                    attributes: [
                      {
                        id: t.id,
                        attributes: {
                          style: { width: `${n}px`, height: `${r}px` }
                        }
                      }
                    ]
                  });
                },
                ignoreCSSAttributes: this.ignoreCSSAttributes
              });
              s && (e.push({ parentId: a, nextId: o, node: s }), t.add(s.id));
            };
          for (; this.mapRemoves.length; )
            this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (let e of this.movedSet)
            (rf(this.removes, e, this.mirror) &&
              !this.movedSet.has(e.parentNode)) ||
              i(e);
          for (let e of this.addedSet)
            (!of(this.droppedSet, e) && !rf(this.removes, e, this.mirror)) ||
            of(this.movedSet, e)
              ? i(e)
              : this.droppedSet.add(e);
          let a = null;
          for (; n.length; ) {
            let e = null;
            if (a) {
              let t = this.mirror.getId(a.value.parentNode),
                n = r(a.value);
              t !== -1 && n !== -1 && (e = a);
            }
            if (!e) {
              let t = n.tail;
              for (; t; ) {
                let n = t;
                if (((t = t.previous), n)) {
                  let t = this.mirror.getId(n.value.parentNode);
                  if (r(n.value) === -1) continue;
                  if (t !== -1) {
                    e = n;
                    break;
                  } else {
                    let t = n.value;
                    if (
                      t.parentNode &&
                      t.parentNode.nodeType === Node.DOCUMENT_FRAGMENT_NODE
                    ) {
                      let r = t.parentNode.host;
                      if (this.mirror.getId(r) !== -1) {
                        e = n;
                        break;
                      }
                    }
                  }
                }
              }
            }
            if (!e) {
              for (; n.head; ) n.removeNode(n.head.value);
              break;
            }
            (a = e.previous), n.removeNode(e.value), i(e.value);
          }
          let o = {
            texts: this.texts
              .map(e => ({ id: this.mirror.getId(e.node), value: e.value }))
              .filter(e => !t.has(e.id))
              .filter(e => this.mirror.has(e.id)),
            attributes: this.attributes
              .map(e => {
                let { attributes: t } = e;
                if (typeof t.style == `string`) {
                  let n = JSON.stringify(e.styleDiff),
                    r = JSON.stringify(e._unchangedStyles);
                  n.length < t.style.length &&
                    (n + r).split(`var(`).length ===
                      t.style.split(`var(`).length &&
                    (t.style = e.styleDiff);
                }
                return { id: this.mirror.getId(e.node), attributes: t };
              })
              .filter(e => !t.has(e.id))
              .filter(e => this.mirror.has(e.id)),
            removes: this.removes,
            adds: e
          };
          (!o.texts.length &&
            !o.attributes.length &&
            !o.removes.length &&
            !o.adds.length) ||
            ((this.texts = []),
            (this.attributes = []),
            (this.attributeMap = new WeakMap()),
            (this.removes = []),
            (this.addedSet = new Set()),
            (this.movedSet = new Set()),
            (this.droppedSet = new Set()),
            (this.movedMap = {}),
            this.mutationCb(o));
        }),
        (this.processMutation = e => {
          if (!Md(e.target, this.mirror))
            switch (e.type) {
              case `characterData`: {
                let t = e.target.textContent;
                !Ad(
                  e.target,
                  this.blockClass,
                  this.blockSelector,
                  this.unblockSelector,
                  !1
                ) &&
                  t !== e.oldValue &&
                  this.texts.push({
                    value:
                      cd(
                        e.target,
                        this.maskTextClass,
                        this.maskTextSelector,
                        this.unmaskTextClass,
                        this.unmaskTextSelector,
                        this.maskAllText
                      ) && t
                        ? this.maskTextFn
                          ? this.maskTextFn(t, kd(e.target))
                          : t.replace(/[\S]/g, `*`)
                        : t,
                    node: e.target
                  });
                break;
              }
              case `attributes`: {
                let t = e.target,
                  n = e.attributeName,
                  r = e.target.getAttribute(n);
                if (n === `value`) {
                  let n = Du(t),
                    i = t.tagName;
                  r = Ou(t, i, n);
                  let a = xu({
                    maskInputOptions: this.maskInputOptions,
                    tagName: i,
                    type: n
                  });
                  r = Su({
                    isMasked: cd(
                      e.target,
                      this.maskTextClass,
                      this.maskTextSelector,
                      this.unmaskTextClass,
                      this.unmaskTextSelector,
                      a
                    ),
                    element: t,
                    value: r,
                    maskInputFn: this.maskInputFn
                  });
                }
                if (
                  Ad(
                    e.target,
                    this.blockClass,
                    this.blockSelector,
                    this.unblockSelector,
                    !1
                  ) ||
                  r === e.oldValue
                )
                  return;
                let i = this.attributeMap.get(e.target);
                if (
                  t.tagName === `IFRAME` &&
                  n === `src` &&
                  !this.keepIframeSrcFn(r)
                )
                  if (!vd(t)) n = `rr_src`;
                  else return;
                if (
                  (i ||
                    ((i = {
                      node: e.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }),
                    this.attributes.push(i),
                    this.attributeMap.set(e.target, i)),
                  n === `type` &&
                    t.tagName === `INPUT` &&
                    (e.oldValue || ``).toLowerCase() === `password` &&
                    t.setAttribute(`data-rr-is-password`, `true`),
                  !rd(t.tagName, n) &&
                    ((i.attributes[n] = nd(
                      this.doc,
                      Cu(t.tagName),
                      Cu(n),
                      r,
                      t,
                      this.maskAttributeFn
                    )),
                    n === `style`))
                ) {
                  let n = e.oldValue
                    ? this.styleDeclarationParser.parse(e.oldValue)
                    : null;
                  for (let e of Array.from(t.style)) {
                    let r = t.style.getPropertyValue(e),
                      a = t.style.getPropertyPriority(e);
                    r !== (n?.getPropertyValue(e) || ``) ||
                    a !== (n?.getPropertyPriority(e) || ``)
                      ? a === ``
                        ? (i.styleDiff[e] = r)
                        : (i.styleDiff[e] = [r, a])
                      : (i._unchangedStyles[e] = [r, a]);
                  }
                  if (n)
                    for (let e of Array.from(n))
                      t.style.getPropertyValue(e) === `` &&
                        (i.styleDiff[e] = !1);
                }
                break;
              }
              case `childList`:
                if (
                  Ad(
                    e.target,
                    this.blockClass,
                    this.blockSelector,
                    this.unblockSelector,
                    !0
                  )
                )
                  return;
                e.addedNodes.forEach(t => this.genAdds(t, e.target)),
                  e.removedNodes.forEach(t => {
                    let n = this.mirror.getId(t),
                      r = lu(e.target)
                        ? this.mirror.getId(e.target.host)
                        : this.mirror.getId(e.target);
                    Ad(
                      e.target,
                      this.blockClass,
                      this.blockSelector,
                      this.unblockSelector,
                      !1
                    ) ||
                      Md(t, this.mirror) ||
                      !jd(t, this.mirror) ||
                      (this.addedSet.has(t)
                        ? (nf(this.addedSet, t), this.droppedSet.add(t))
                        : (this.addedSet.has(e.target) && n === -1) ||
                          Nd(e.target, this.mirror) ||
                          (this.movedSet.has(t) && this.movedMap[ef(n, r)]
                            ? nf(this.movedSet, t)
                            : this.removes.push({
                                parentId: r,
                                id: n,
                                isShadow:
                                  lu(e.target) && uu(e.target) ? !0 : void 0
                              })),
                      this.mapRemoves.push(t));
                  });
                break;
            }
        }),
        (this.genAdds = (e, t) => {
          if (
            !this.processedNodeManager.inOtherBuffer(e, this) &&
            !(this.addedSet.has(e) || this.movedSet.has(e))
          ) {
            if (this.mirror.hasNode(e)) {
              if (Md(e, this.mirror)) return;
              this.movedSet.add(e);
              let n = null;
              t && this.mirror.hasNode(t) && (n = this.mirror.getId(t)),
                n &&
                  n !== -1 &&
                  (this.movedMap[ef(this.mirror.getId(e), n)] = !0);
            } else this.addedSet.add(e), this.droppedSet.delete(e);
            Ad(
              e,
              this.blockClass,
              this.blockSelector,
              this.unblockSelector,
              !1
            ) ||
              (e.childNodes && e.childNodes.forEach(e => this.genAdds(e)),
              q(e) &&
                e.shadowRoot.childNodes.forEach(t => {
                  this.processedNodeManager.add(t, this), this.genAdds(t, e);
                }));
          }
        });
    }
    init(e) {
      `mutationCb.blockClass.blockSelector.unblockSelector.maskAllText.maskTextClass.unmaskTextClass.maskTextSelector.unmaskTextSelector.inlineStylesheet.maskInputOptions.maskAttributeFn.maskTextFn.maskInputFn.keepIframeSrcFn.recordCanvas.inlineImages.slimDOMOptions.dataURLOptions.doc.mirror.iframeManager.stylesheetManager.shadowDomManager.canvasManager.processedNodeManager.ignoreCSSAttributes`
        .split(`.`)
        .forEach(t => {
          this[t] = e[t];
        }),
        (this.styleDeclarationParser = new Zd(this.doc));
    }
    freeze() {
      (this.frozen = !0), this.canvasManager.freeze();
    }
    unfreeze() {
      (this.frozen = !1), this.canvasManager.unfreeze(), this.emit();
    }
    isFrozen() {
      return this.frozen;
    }
    lock() {
      (this.locked = !0), this.canvasManager.lock();
    }
    unlock() {
      (this.locked = !1), this.canvasManager.unlock(), this.emit();
    }
    reset() {
      this.shadowDomManager.reset(), this.canvasManager.reset();
    }
  };
function nf(e, t) {
  e.delete(t), t.childNodes?.forEach(t => nf(e, t));
}
function rf(e, t, n) {
  return e.length === 0 ? !1 : af(e, t, n);
}
function af(e, t, n) {
  let r = t.parentNode;
  for (; r; ) {
    let t = n.getId(r);
    if (e.some(e => e.id === t)) return !0;
    r = r.parentNode;
  }
  return !1;
}
function of(e, t) {
  return e.size === 0 ? !1 : sf(e, t);
}
function sf(e, t) {
  let { parentNode: n } = t;
  return n ? (e.has(n) ? !0 : sf(e, n)) : !1;
}
var cf;
function lf(e) {
  cf = e;
}
function uf() {
  cf = void 0;
}
var X = e =>
    cf
      ? (...t) => {
          try {
            return e(...t);
          } catch (e) {
            if (cf && cf(e) === !0) return () => {};
            throw e;
          }
        }
      : e,
  df = [];
function ff(e) {
  try {
    if (`composedPath` in e) {
      let t = e.composedPath();
      if (t.length) return t[0];
    } else if (`path` in e && e.path.length) return e.path[0];
  } catch {}
  return e && e.target;
}
function pf(e, t) {
  let n = new tf();
  df.push(n), n.init(e);
  let r = window.MutationObserver || window.__rrMutationObserver,
    i = window?.Zone?.__symbol__?.(`MutationObserver`);
  i && window[i] && (r = window[i]);
  let a = new r(
    X(t => {
      (e.onMutation && e.onMutation(t) === !1) || n.processMutations.bind(n)(t);
    })
  );
  return (
    a.observe(t, {
      attributes: !0,
      attributeOldValue: !0,
      characterData: !0,
      characterDataOldValue: !0,
      childList: !0,
      subtree: !0
    }),
    a
  );
}
function mf({ mousemoveCb: e, sampling: t, doc: n, mirror: r }) {
  if (t.mousemove === !1) return () => {};
  let i = typeof t.mousemove == `number` ? t.mousemove : 50,
    a = typeof t.mousemoveCallback == `number` ? t.mousemoveCallback : 500,
    o = [],
    s,
    c = Cd(
      X(t => {
        let n = Date.now() - s;
        e(
          o.map(e => ((e.timeOffset -= n), e)),
          t
        ),
          (o = []),
          (s = null);
      }),
      a
    ),
    l = X(
      Cd(
        X(e => {
          let t = ff(e),
            { clientX: n, clientY: i } = Pd(e) ? e.changedTouches[0] : e;
          (s ||= Td()),
            o.push({ x: n, y: i, id: r.getId(t), timeOffset: Td() - s }),
            c(
              typeof DragEvent < `u` && e instanceof DragEvent
                ? Y.Drag
                : e instanceof MouseEvent
                ? Y.MouseMove
                : Y.TouchMove
            );
        }),
        i,
        { trailing: !1 }
      )
    ),
    u = [bd(`mousemove`, l, n), bd(`touchmove`, l, n), bd(`drag`, l, n)];
  return X(() => {
    u.forEach(e => e());
  });
}
function hf({
  mouseInteractionCb: e,
  doc: t,
  mirror: n,
  blockClass: r,
  blockSelector: i,
  unblockSelector: a,
  sampling: o
}) {
  if (o.mouseInteraction === !1) return () => {};
  let s =
      o.mouseInteraction === !0 || o.mouseInteraction === void 0
        ? {}
        : o.mouseInteraction,
    c = [],
    l = null,
    u = t => o => {
      let s = ff(o);
      if (Ad(s, r, i, a, !0)) return;
      let c = null,
        u = t;
      if (`pointerType` in o) {
        switch (o.pointerType) {
          case `mouse`:
            c = Yd.Mouse;
            break;
          case `touch`:
            c = Yd.Touch;
            break;
          case `pen`:
            c = Yd.Pen;
            break;
        }
        c === Yd.Touch
          ? Jd[t] === Jd.MouseDown
            ? (u = `TouchStart`)
            : Jd[t] === Jd.MouseUp && (u = `TouchEnd`)
          : Yd.Pen;
      } else Pd(o) && (c = Yd.Touch);
      c === null
        ? Jd[t] === Jd.Click && ((c = l), (l = null))
        : ((l = c),
          ((u.startsWith(`Touch`) && c === Yd.Touch) ||
            (u.startsWith(`Mouse`) && c === Yd.Mouse)) &&
            (c = null));
      let d = Pd(o) ? o.changedTouches[0] : o;
      if (!d) return;
      let f = n.getId(s),
        { clientX: p, clientY: m } = d;
      X(e)({
        type: Jd[u],
        id: f,
        x: p,
        y: m,
        ...(c !== null && { pointerType: c })
      });
    };
  return (
    Object.keys(Jd)
      .filter(
        e => Number.isNaN(Number(e)) && !e.endsWith(`_Departed`) && s[e] !== !1
      )
      .forEach(e => {
        let n = Cu(e),
          r = u(e);
        if (window.PointerEvent)
          switch (Jd[e]) {
            case Jd.MouseDown:
            case Jd.MouseUp:
              n = n.replace(`mouse`, `pointer`);
              break;
            case Jd.TouchStart:
            case Jd.TouchEnd:
              return;
          }
        c.push(bd(n, r, t));
      }),
    X(() => {
      c.forEach(e => e());
    })
  );
}
function gf({
  scrollCb: e,
  doc: t,
  mirror: n,
  blockClass: r,
  blockSelector: i,
  unblockSelector: a,
  sampling: o
}) {
  return bd(
    `scroll`,
    X(
      Cd(
        X(o => {
          let s = ff(o);
          if (!s || Ad(s, r, i, a, !0)) return;
          let c = n.getId(s);
          if (s === t && t.defaultView) {
            let n = Ed(t.defaultView);
            e({ id: c, x: n.left, y: n.top });
          } else e({ id: c, x: s.scrollLeft, y: s.scrollTop });
        }),
        o.scroll || 100
      )
    ),
    t
  );
}
function _f({ viewportResizeCb: e }, { win: t }) {
  let n = -1,
    r = -1;
  return bd(
    `resize`,
    X(
      Cd(
        X(() => {
          let t = Dd(),
            i = Od();
          (n !== t || r !== i) &&
            (e({ width: Number(i), height: Number(t) }), (n = t), (r = i));
        }),
        200
      )
    ),
    t
  );
}
var vf = [`INPUT`, `TEXTAREA`, `SELECT`],
  yf = new WeakMap();
function bf({
  inputCb: e,
  doc: t,
  mirror: n,
  blockClass: r,
  blockSelector: i,
  unblockSelector: a,
  ignoreClass: o,
  ignoreSelector: s,
  maskInputOptions: c,
  maskInputFn: l,
  sampling: u,
  userTriggeredOnInput: d,
  maskTextClass: f,
  unmaskTextClass: p,
  maskTextSelector: m,
  unmaskTextSelector: h
}) {
  function g(e) {
    let n = ff(e),
      u = e.isTrusted,
      g = n && wu(n.tagName);
    if (
      (g === `OPTION` && (n = n.parentElement),
      !n || !g || vf.indexOf(g) < 0 || Ad(n, r, i, a, !0))
    )
      return;
    let v = n;
    if (v.classList.contains(o) || (s && v.matches(s))) return;
    let y = Du(n),
      b = Ou(v, g, y),
      x = !1,
      S = xu({ maskInputOptions: c, tagName: g, type: y }),
      C = cd(n, f, m, p, h, S);
    (y === `radio` || y === `checkbox`) && (x = n.checked),
      (b = Su({ isMasked: C, element: n, value: b, maskInputFn: l })),
      _(
        n,
        d
          ? { text: b, isChecked: x, userTriggered: u }
          : { text: b, isChecked: x }
      );
    let ee = n.name;
    y === `radio` &&
      ee &&
      x &&
      t.querySelectorAll(`input[type="radio"][name="${ee}"]`).forEach(e => {
        if (e !== n) {
          let t = Su({
            isMasked: C,
            element: e,
            value: Ou(e, g, y),
            maskInputFn: l
          });
          _(
            e,
            d
              ? { text: t, isChecked: !x, userTriggered: !1 }
              : { text: t, isChecked: !x }
          );
        }
      });
  }
  function _(t, r) {
    let i = yf.get(t);
    if (!i || i.text !== r.text || i.isChecked !== r.isChecked) {
      yf.set(t, r);
      let i = n.getId(t);
      X(e)({ ...r, id: i });
    }
  }
  let v = (u.input === `last` ? [`change`] : [`input`, `change`]).map(e =>
      bd(e, X(g), t)
    ),
    y = t.defaultView;
  if (!y)
    return () => {
      v.forEach(e => e());
    };
  let b = y.Object.getOwnPropertyDescriptor(
      y.HTMLInputElement.prototype,
      `value`
    ),
    x = [
      [y.HTMLInputElement.prototype, `value`],
      [y.HTMLInputElement.prototype, `checked`],
      [y.HTMLSelectElement.prototype, `value`],
      [y.HTMLTextAreaElement.prototype, `value`],
      [y.HTMLSelectElement.prototype, `selectedIndex`],
      [y.HTMLOptionElement.prototype, `selected`]
    ];
  return (
    b &&
      b.set &&
      v.push(
        ...x.map(e =>
          wd(
            e[0],
            e[1],
            {
              set() {
                X(g)({ target: this, isTrusted: !1 });
              }
            },
            !1,
            y
          )
        )
      ),
    X(() => {
      v.forEach(e => e());
    })
  );
}
function xf(e) {
  let t = [];
  function n(e, t) {
    if (
      (jf(`CSSGroupingRule`) && e.parentRule instanceof CSSGroupingRule) ||
      (jf(`CSSMediaRule`) && e.parentRule instanceof CSSMediaRule) ||
      (jf(`CSSSupportsRule`) && e.parentRule instanceof CSSSupportsRule) ||
      (jf(`CSSConditionRule`) && e.parentRule instanceof CSSConditionRule)
    ) {
      let n = Array.from(e.parentRule.cssRules).indexOf(e);
      t.unshift(n);
    } else if (e.parentStyleSheet) {
      let n = Array.from(e.parentStyleSheet.cssRules).indexOf(e);
      t.unshift(n);
    }
    return t;
  }
  return n(e, t);
}
function Sf(e, t, n) {
  let r, i;
  return e
    ? (e.ownerNode ? (r = t.getId(e.ownerNode)) : (i = n.getId(e)),
      { styleId: i, id: r })
    : {};
}
function Cf(
  { styleSheetRuleCb: e, mirror: t, stylesheetManager: n },
  { win: r }
) {
  if (!r.CSSStyleSheet || !r.CSSStyleSheet.prototype) return () => {};
  let i = r.CSSStyleSheet.prototype.insertRule;
  r.CSSStyleSheet.prototype.insertRule = new Proxy(i, {
    apply: X((r, i, a) => {
      let [o, s] = a,
        { id: c, styleId: l } = Sf(i, t, n.styleMirror);
      return (
        ((c && c !== -1) || (l && l !== -1)) &&
          e({ id: c, styleId: l, adds: [{ rule: o, index: s }] }),
        r.apply(i, a)
      );
    })
  });
  let a = r.CSSStyleSheet.prototype.deleteRule;
  r.CSSStyleSheet.prototype.deleteRule = new Proxy(a, {
    apply: X((r, i, a) => {
      let [o] = a,
        { id: s, styleId: c } = Sf(i, t, n.styleMirror);
      return (
        ((s && s !== -1) || (c && c !== -1)) &&
          e({ id: s, styleId: c, removes: [{ index: o }] }),
        r.apply(i, a)
      );
    })
  });
  let o;
  r.CSSStyleSheet.prototype.replace &&
    ((o = r.CSSStyleSheet.prototype.replace),
    (r.CSSStyleSheet.prototype.replace = new Proxy(o, {
      apply: X((r, i, a) => {
        let [o] = a,
          { id: s, styleId: c } = Sf(i, t, n.styleMirror);
        return (
          ((s && s !== -1) || (c && c !== -1)) &&
            e({ id: s, styleId: c, replace: o }),
          r.apply(i, a)
        );
      })
    })));
  let s;
  r.CSSStyleSheet.prototype.replaceSync &&
    ((s = r.CSSStyleSheet.prototype.replaceSync),
    (r.CSSStyleSheet.prototype.replaceSync = new Proxy(s, {
      apply: X((r, i, a) => {
        let [o] = a,
          { id: s, styleId: c } = Sf(i, t, n.styleMirror);
        return (
          ((s && s !== -1) || (c && c !== -1)) &&
            e({ id: s, styleId: c, replaceSync: o }),
          r.apply(i, a)
        );
      })
    })));
  let c = {};
  Mf(`CSSGroupingRule`)
    ? (c.CSSGroupingRule = r.CSSGroupingRule)
    : (Mf(`CSSMediaRule`) && (c.CSSMediaRule = r.CSSMediaRule),
      Mf(`CSSConditionRule`) && (c.CSSConditionRule = r.CSSConditionRule),
      Mf(`CSSSupportsRule`) && (c.CSSSupportsRule = r.CSSSupportsRule));
  let l = {};
  return (
    Object.entries(c).forEach(([r, i]) => {
      (l[r] = {
        insertRule: i.prototype.insertRule,
        deleteRule: i.prototype.deleteRule
      }),
        (i.prototype.insertRule = new Proxy(l[r].insertRule, {
          apply: X((r, i, a) => {
            let [o, s] = a,
              { id: c, styleId: l } = Sf(i.parentStyleSheet, t, n.styleMirror);
            return (
              ((c && c !== -1) || (l && l !== -1)) &&
                e({
                  id: c,
                  styleId: l,
                  adds: [{ rule: o, index: [...xf(i), s || 0] }]
                }),
              r.apply(i, a)
            );
          })
        })),
        (i.prototype.deleteRule = new Proxy(l[r].deleteRule, {
          apply: X((r, i, a) => {
            let [o] = a,
              { id: s, styleId: c } = Sf(i.parentStyleSheet, t, n.styleMirror);
            return (
              ((s && s !== -1) || (c && c !== -1)) &&
                e({ id: s, styleId: c, removes: [{ index: [...xf(i), o] }] }),
              r.apply(i, a)
            );
          })
        }));
    }),
    X(() => {
      (r.CSSStyleSheet.prototype.insertRule = i),
        (r.CSSStyleSheet.prototype.deleteRule = a),
        o && (r.CSSStyleSheet.prototype.replace = o),
        s && (r.CSSStyleSheet.prototype.replaceSync = s),
        Object.entries(c).forEach(([e, t]) => {
          (t.prototype.insertRule = l[e].insertRule),
            (t.prototype.deleteRule = l[e].deleteRule);
        });
    })
  );
}
function wf({ mirror: e, stylesheetManager: t }, n) {
  let r = null;
  r = n.nodeName === `#document` ? e.getId(n) : e.getId(n.host);
  let i =
      n.nodeName === `#document`
        ? n.defaultView?.Document
        : n.ownerDocument?.defaultView?.ShadowRoot,
    a = i?.prototype
      ? Object.getOwnPropertyDescriptor(i?.prototype, `adoptedStyleSheets`)
      : void 0;
  return r === null || r === -1 || !i || !a
    ? () => {}
    : (Object.defineProperty(n, `adoptedStyleSheets`, {
        configurable: a.configurable,
        enumerable: a.enumerable,
        get() {
          return a.get?.call(this);
        },
        set(e) {
          let n = a.set?.call(this, e);
          if (r !== null && r !== -1)
            try {
              t.adoptStyleSheets(e, r);
            } catch {}
          return n;
        }
      }),
      X(() => {
        Object.defineProperty(n, `adoptedStyleSheets`, {
          configurable: a.configurable,
          enumerable: a.enumerable,
          get: a.get,
          set: a.set
        });
      }));
}
function Tf(
  {
    styleDeclarationCb: e,
    mirror: t,
    ignoreCSSAttributes: n,
    stylesheetManager: r
  },
  { win: i }
) {
  let a = i.CSSStyleDeclaration.prototype.setProperty;
  i.CSSStyleDeclaration.prototype.setProperty = new Proxy(a, {
    apply: X((i, o, s) => {
      let [c, l, u] = s;
      if (n.has(c)) return a.apply(o, [c, l, u]);
      let { id: d, styleId: f } = Sf(
        o.parentRule?.parentStyleSheet,
        t,
        r.styleMirror
      );
      return (
        ((d && d !== -1) || (f && f !== -1)) &&
          e({
            id: d,
            styleId: f,
            set: { property: c, value: l, priority: u },
            index: xf(o.parentRule)
          }),
        i.apply(o, s)
      );
    })
  });
  let o = i.CSSStyleDeclaration.prototype.removeProperty;
  return (
    (i.CSSStyleDeclaration.prototype.removeProperty = new Proxy(o, {
      apply: X((i, a, s) => {
        let [c] = s;
        if (n.has(c)) return o.apply(a, [c]);
        let { id: l, styleId: u } = Sf(
          a.parentRule?.parentStyleSheet,
          t,
          r.styleMirror
        );
        return (
          ((l && l !== -1) || (u && u !== -1)) &&
            e({
              id: l,
              styleId: u,
              remove: { property: c },
              index: xf(a.parentRule)
            }),
          i.apply(a, s)
        );
      })
    })),
    X(() => {
      (i.CSSStyleDeclaration.prototype.setProperty = a),
        (i.CSSStyleDeclaration.prototype.removeProperty = o);
    })
  );
}
function Ef({
  mediaInteractionCb: e,
  blockClass: t,
  blockSelector: n,
  unblockSelector: r,
  mirror: i,
  sampling: a,
  doc: o
}) {
  let s = X(o =>
      Cd(
        X(a => {
          let s = ff(a);
          if (!s || Ad(s, t, n, r, !0)) return;
          let { currentTime: c, volume: l, muted: u, playbackRate: d } = s;
          e({
            type: o,
            id: i.getId(s),
            currentTime: c,
            volume: l,
            muted: u,
            playbackRate: d
          });
        }),
        a.media || 500
      )
    ),
    c = [
      bd(`play`, s(Xd.Play), o),
      bd(`pause`, s(Xd.Pause), o),
      bd(`seeked`, s(Xd.Seeked), o),
      bd(`volumechange`, s(Xd.VolumeChange), o),
      bd(`ratechange`, s(Xd.RateChange), o)
    ];
  return X(() => {
    c.forEach(e => e());
  });
}
function Df({ fontCb: e, doc: t }) {
  let n = t.defaultView;
  if (!n) return () => {};
  let r = [],
    i = new WeakMap(),
    a = n.FontFace;
  n.FontFace = function(e, t, n) {
    let r = new a(e, t, n);
    return (
      i.set(r, {
        family: e,
        buffer: typeof t != `string`,
        descriptors: n,
        fontSource:
          typeof t == `string`
            ? t
            : JSON.stringify(Array.from(new Uint8Array(t)))
      }),
      r
    );
  };
  let o = K(t.fonts, `add`, function(t) {
    return function(n) {
      return (
        Kd(
          X(() => {
            let t = i.get(n);
            t && (e(t), i.delete(n));
          }),
          0
        ),
        t.apply(this, [n])
      );
    };
  });
  return (
    r.push(() => {
      n.FontFace = a;
    }),
    r.push(o),
    X(() => {
      r.forEach(e => e());
    })
  );
}
function Of(e) {
  let {
      doc: t,
      mirror: n,
      blockClass: r,
      blockSelector: i,
      unblockSelector: a,
      selectionCb: o
    } = e,
    s = !0,
    c = X(() => {
      let e = t.getSelection();
      if (!e || (s && e?.isCollapsed)) return;
      s = e.isCollapsed || !1;
      let c = [],
        l = e.rangeCount || 0;
      for (let t = 0; t < l; t++) {
        let {
          startContainer: o,
          startOffset: s,
          endContainer: l,
          endOffset: u
        } = e.getRangeAt(t);
        Ad(o, r, i, a, !0) ||
          Ad(l, r, i, a, !0) ||
          c.push({
            start: n.getId(o),
            startOffset: s,
            end: n.getId(l),
            endOffset: u
          });
      }
      o({ ranges: c });
    });
  return c(), bd(`selectionchange`, c);
}
function kf({ doc: e, customElementCb: t }) {
  let n = e.defaultView;
  return !n || !n.customElements
    ? () => {}
    : K(n.customElements, `define`, function(e) {
        return function(n, r, i) {
          try {
            t({ define: { name: n } });
          } catch {}
          return e.apply(this, [n, r, i]);
        };
      });
}
function Af(e, t = {}) {
  let n = e.doc.defaultView;
  if (!n) return () => {};
  let r;
  e.recordDOM && (r = pf(e, e.doc));
  let i = mf(e),
    a = hf(e),
    o = gf(e),
    s = _f(e, { win: n }),
    c = bf(e),
    l = Ef(e),
    u = () => {},
    d = () => {},
    f = () => {},
    p = () => {};
  e.recordDOM &&
    ((u = Cf(e, { win: n })),
    (d = wf(e, e.doc)),
    (f = Tf(e, { win: n })),
    e.collectFonts && (p = Df(e)));
  let m = Of(e),
    h = kf(e),
    g = [];
  for (let t of e.plugins) g.push(t.observer(t.callback, n, t.options));
  return X(() => {
    df.forEach(e => e.reset()),
      r?.disconnect(),
      i(),
      a(),
      o(),
      s(),
      c(),
      l(),
      u(),
      d(),
      f(),
      p(),
      m(),
      h(),
      g.forEach(e => e());
  });
}
function jf(e) {
  return window[e] !== void 0;
}
function Mf(e) {
  return !!(
    window[e] !== void 0 &&
    window[e].prototype &&
    `insertRule` in window[e].prototype &&
    `deleteRule` in window[e].prototype
  );
}
for (
  var Nf = class {
      constructor(e) {
        (this.generateIdFn = e),
          (this.iframeIdToRemoteIdMap = new WeakMap()),
          (this.iframeRemoteIdToIdMap = new WeakMap());
      }
      getId(e, t, n, r) {
        let i = n || this.getIdToRemoteIdMap(e),
          a = r || this.getRemoteIdToIdMap(e),
          o = i.get(t);
        return o || ((o = this.generateIdFn()), i.set(t, o), a.set(o, t)), o;
      }
      getIds(e, t) {
        let n = this.getIdToRemoteIdMap(e),
          r = this.getRemoteIdToIdMap(e);
        return t.map(t => this.getId(e, t, n, r));
      }
      getRemoteId(e, t, n) {
        let r = n || this.getRemoteIdToIdMap(e);
        return typeof t == `number` ? r.get(t) || -1 : t;
      }
      getRemoteIds(e, t) {
        let n = this.getRemoteIdToIdMap(e);
        return t.map(t => this.getRemoteId(e, t, n));
      }
      reset(e) {
        if (!e) {
          (this.iframeIdToRemoteIdMap = new WeakMap()),
            (this.iframeRemoteIdToIdMap = new WeakMap());
          return;
        }
        this.iframeIdToRemoteIdMap.delete(e),
          this.iframeRemoteIdToIdMap.delete(e);
      }
      getIdToRemoteIdMap(e) {
        let t = this.iframeIdToRemoteIdMap.get(e);
        return t || ((t = new Map()), this.iframeIdToRemoteIdMap.set(e, t)), t;
      }
      getRemoteIdToIdMap(e) {
        let t = this.iframeRemoteIdToIdMap.get(e);
        return t || ((t = new Map()), this.iframeRemoteIdToIdMap.set(e, t)), t;
      }
    },
    Pf = class {
      constructor() {
        (this.crossOriginIframeMirror = new Nf(zu)),
          (this.crossOriginIframeRootIdMap = new WeakMap());
      }
      addIframe() {}
      addLoadListener() {}
      attachIframe() {}
    },
    Ff = class {
      constructor(e) {
        (this.iframes = new WeakMap()),
          (this.crossOriginIframeMap = new WeakMap()),
          (this.crossOriginIframeMirror = new Nf(zu)),
          (this.crossOriginIframeRootIdMap = new WeakMap()),
          (this.mutationCb = e.mutationCb),
          (this.wrappedEmit = e.wrappedEmit),
          (this.stylesheetManager = e.stylesheetManager),
          (this.recordCrossOriginIframes = e.recordCrossOriginIframes),
          (this.crossOriginIframeStyleMirror = new Nf(
            this.stylesheetManager.styleMirror.generateId.bind(
              this.stylesheetManager.styleMirror
            )
          )),
          (this.mirror = e.mirror),
          this.recordCrossOriginIframes &&
            window.addEventListener(`message`, this.handleMessage.bind(this));
      }
      addIframe(e) {
        this.iframes.set(e, !0);
        let t = yd(e);
        t && this.crossOriginIframeMap.set(t, e);
      }
      addLoadListener(e) {
        this.loadListener = e;
      }
      attachIframe(e, t) {
        this.mutationCb({
          adds: [{ parentId: this.mirror.getId(e), nextId: null, node: t }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }),
          this.recordCrossOriginIframes &&
            yd(e)?.addEventListener(`message`, this.handleMessage.bind(this)),
          this.loadListener?.(e);
        let n = vd(e);
        n &&
          n.adoptedStyleSheets &&
          n.adoptedStyleSheets.length > 0 &&
          this.stylesheetManager.adoptStyleSheets(
            n.adoptedStyleSheets,
            this.mirror.getId(n)
          );
      }
      handleMessage(e) {
        let t = e;
        if (t.data.type !== `rrweb` || t.origin !== t.data.origin || !e.source)
          return;
        let n = this.crossOriginIframeMap.get(e.source);
        if (!n) return;
        let r = this.transformCrossOriginEvent(n, t.data.event);
        r && this.wrappedEmit(r, t.data.isCheckout);
      }
      transformCrossOriginEvent(e, t) {
        switch (t.type) {
          case J.FullSnapshot: {
            this.crossOriginIframeMirror.reset(e),
              this.crossOriginIframeStyleMirror.reset(e),
              this.replaceIdOnNode(t.data.node, e);
            let n = t.data.node.id;
            return (
              this.crossOriginIframeRootIdMap.set(e, n),
              this.patchRootIdOnNode(t.data.node, n),
              {
                timestamp: t.timestamp,
                type: J.IncrementalSnapshot,
                data: {
                  source: Y.Mutation,
                  adds: [
                    {
                      parentId: this.mirror.getId(e),
                      nextId: null,
                      node: t.data.node
                    }
                  ],
                  removes: [],
                  texts: [],
                  attributes: [],
                  isAttachIframe: !0
                }
              }
            );
          }
          case J.Meta:
          case J.Load:
          case J.DomContentLoaded:
            return !1;
          case J.Plugin:
            return t;
          case J.Custom:
            return (
              this.replaceIds(t.data.payload, e, [
                `id`,
                `parentId`,
                `previousId`,
                `nextId`
              ]),
              t
            );
          case J.IncrementalSnapshot:
            switch (t.data.source) {
              case Y.Mutation:
                return (
                  t.data.adds.forEach(t => {
                    this.replaceIds(t, e, [`parentId`, `nextId`, `previousId`]),
                      this.replaceIdOnNode(t.node, e);
                    let n = this.crossOriginIframeRootIdMap.get(e);
                    n && this.patchRootIdOnNode(t.node, n);
                  }),
                  t.data.removes.forEach(t => {
                    this.replaceIds(t, e, [`parentId`, `id`]);
                  }),
                  t.data.attributes.forEach(t => {
                    this.replaceIds(t, e, [`id`]);
                  }),
                  t.data.texts.forEach(t => {
                    this.replaceIds(t, e, [`id`]);
                  }),
                  t
                );
              case Y.Drag:
              case Y.TouchMove:
              case Y.MouseMove:
                return (
                  t.data.positions.forEach(t => {
                    this.replaceIds(t, e, [`id`]);
                  }),
                  t
                );
              case Y.ViewportResize:
                return !1;
              case Y.MediaInteraction:
              case Y.MouseInteraction:
              case Y.Scroll:
              case Y.CanvasMutation:
              case Y.Input:
                return this.replaceIds(t.data, e, [`id`]), t;
              case Y.StyleSheetRule:
              case Y.StyleDeclaration:
                return (
                  this.replaceIds(t.data, e, [`id`]),
                  this.replaceStyleIds(t.data, e, [`styleId`]),
                  t
                );
              case Y.Font:
                return t;
              case Y.Selection:
                return (
                  t.data.ranges.forEach(t => {
                    this.replaceIds(t, e, [`start`, `end`]);
                  }),
                  t
                );
              case Y.AdoptedStyleSheet:
                return (
                  this.replaceIds(t.data, e, [`id`]),
                  this.replaceStyleIds(t.data, e, [`styleIds`]),
                  t.data.styles?.forEach(t => {
                    this.replaceStyleIds(t, e, [`styleId`]);
                  }),
                  t
                );
            }
        }
        return !1;
      }
      replace(e, t, n, r) {
        for (let i of r)
          (!Array.isArray(t[i]) && typeof t[i] != `number`) ||
            (Array.isArray(t[i])
              ? (t[i] = e.getIds(n, t[i]))
              : (t[i] = e.getId(n, t[i])));
        return t;
      }
      replaceIds(e, t, n) {
        return this.replace(this.crossOriginIframeMirror, e, t, n);
      }
      replaceStyleIds(e, t, n) {
        return this.replace(this.crossOriginIframeStyleMirror, e, t, n);
      }
      replaceIdOnNode(e, t) {
        this.replaceIds(e, t, [`id`, `rootId`]),
          (`childNodes` in e) &&
            e.childNodes.forEach(e => {
              this.replaceIdOnNode(e, t);
            });
      }
      patchRootIdOnNode(e, t) {
        e.type !== su.Document && !e.rootId && (e.rootId = t),
          (`childNodes` in e) &&
            e.childNodes.forEach(e => {
              this.patchRootIdOnNode(e, t);
            });
      }
    },
    If = class {
      init() {}
      addShadowRoot() {}
      observeAttachShadow() {}
      reset() {}
    },
    Lf = class {
      constructor(e) {
        (this.shadowDoms = new WeakSet()),
          (this.restoreHandlers = []),
          (this.mutationCb = e.mutationCb),
          (this.scrollCb = e.scrollCb),
          (this.bypassOptions = e.bypassOptions),
          (this.mirror = e.mirror),
          this.init();
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document);
      }
      addShadowRoot(e, t) {
        if (!uu(e) || this.shadowDoms.has(e)) return;
        this.shadowDoms.add(e),
          this.bypassOptions.canvasManager.addShadowRoot(e);
        let n = pf(
          {
            ...this.bypassOptions,
            doc: t,
            mutationCb: this.mutationCb,
            mirror: this.mirror,
            shadowDomManager: this
          },
          e
        );
        this.restoreHandlers.push(() => n.disconnect()),
          this.restoreHandlers.push(
            gf({
              ...this.bypassOptions,
              scrollCb: this.scrollCb,
              doc: e,
              mirror: this.mirror
            })
          ),
          Kd(() => {
            e.adoptedStyleSheets &&
              e.adoptedStyleSheets.length > 0 &&
              this.bypassOptions.stylesheetManager.adoptStyleSheets(
                e.adoptedStyleSheets,
                this.mirror.getId(e.host)
              ),
              this.restoreHandlers.push(
                wf(
                  {
                    mirror: this.mirror,
                    stylesheetManager: this.bypassOptions.stylesheetManager
                  },
                  e
                )
              );
          }, 0);
      }
      observeAttachShadow(e) {
        let t = vd(e),
          n = yd(e);
        !t || !n || this.patchAttachShadow(n.Element, t);
      }
      patchAttachShadow(e, t) {
        let n = this;
        this.restoreHandlers.push(
          K(e.prototype, `attachShadow`, function(e) {
            return function(r) {
              let i = e.call(this, r);
              return (
                this.shadowRoot &&
                  Hd(this) &&
                  n.addShadowRoot(this.shadowRoot, t),
                i
              );
            };
          })
        );
      }
      reset() {
        this.restoreHandlers.forEach(e => {
          try {
            e();
          } catch {}
        }),
          (this.restoreHandlers = []),
          (this.shadowDoms = new WeakSet()),
          this.bypassOptions.canvasManager.resetShadowRoots();
      }
    },
    Rf = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`,
    zf = typeof Uint8Array > `u` ? [] : new Uint8Array(256),
    Bf = 0;
  Bf < Rf.length;
  Bf++
)
  zf[Rf.charCodeAt(Bf)] = Bf;
var Vf = class {
    reset() {}
    freeze() {}
    unfreeze() {}
    lock() {}
    unlock() {}
    snapshot() {}
    addWindow() {}
    addShadowRoot() {}
    resetShadowRoots() {}
  },
  Hf = class {
    constructor(e) {
      (this.trackedLinkElements = new WeakSet()),
        (this.styleMirror = new Rd()),
        (this.mutationCb = e.mutationCb),
        (this.adoptedStyleSheetCb = e.adoptedStyleSheetCb);
    }
    attachLinkElement(e, t) {
      `_cssText` in t.attributes &&
        this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{ id: t.id, attributes: t.attributes }]
        }),
        this.trackLinkElement(e);
    }
    trackLinkElement(e) {
      this.trackedLinkElements.has(e) ||
        (this.trackedLinkElements.add(e), this.trackStylesheetInLinkElement(e));
    }
    adoptStyleSheets(e, t) {
      if (e.length === 0) return;
      let n = { id: t, styleIds: [] },
        r = [];
      for (let t of e) {
        let e;
        this.styleMirror.has(t)
          ? (e = this.styleMirror.getId(t))
          : ((e = this.styleMirror.add(t)),
            r.push({
              styleId: e,
              rules: Array.from(t.rules || CSSRule, (e, t) => ({
                rule: hu(e),
                index: t
              }))
            })),
          n.styleIds.push(e);
      }
      r.length > 0 && (n.styles = r), this.adoptedStyleSheetCb(n);
    }
    reset() {
      this.styleMirror.reset(), (this.trackedLinkElements = new WeakSet());
    }
    trackStylesheetInLinkElement(e) {}
  },
  Uf = class {
    constructor() {
      (this.nodeMap = new WeakMap()), (this.active = !1);
    }
    inOtherBuffer(e, t) {
      let n = this.nodeMap.get(e);
      return n && Array.from(n).some(e => e !== t);
    }
    add(e, t) {
      this.active ||
        ((this.active = !0),
        Gd(() => {
          (this.nodeMap = new WeakMap()), (this.active = !1);
        })),
        this.nodeMap.set(e, (this.nodeMap.get(e) || new Set()).add(t));
    }
    destroy() {}
  },
  Wf,
  Gf;
try {
  if (Array.from([1], e => e * 2)[0] !== 2) {
    let e = document.createElement(`iframe`);
    document.body.appendChild(e),
      (Array.from = e.contentWindow?.Array.from || Array.from),
      document.body.removeChild(e);
  }
} catch (e) {
  console.debug(`Unable to override Array.from`, e);
}
var Kf = bu();
function qf(e = {}) {
  let {
    emit: t,
    checkoutEveryNms: n,
    checkoutEveryNth: r,
    blockClass: i = `rr-block`,
    blockSelector: a = null,
    unblockSelector: o = null,
    ignoreClass: s = `rr-ignore`,
    ignoreSelector: c = null,
    maskAllText: l = !1,
    maskTextClass: u = `rr-mask`,
    unmaskTextClass: d = null,
    maskTextSelector: f = null,
    unmaskTextSelector: p = null,
    inlineStylesheet: m = !0,
    maskAllInputs: h,
    maskInputOptions: g,
    slimDOMOptions: _,
    maskAttributeFn: v,
    maskInputFn: y,
    maskTextFn: b,
    maxCanvasSize: x = null,
    packFn: S,
    sampling: C = {},
    dataURLOptions: ee = {},
    mousemoveWait: w,
    recordDOM: te = !0,
    recordCanvas: ne = !1,
    recordCrossOriginIframes: re = !1,
    recordAfter: ie = e.recordAfter === `DOMContentLoaded`
      ? e.recordAfter
      : `load`,
    userTriggeredOnInput: ae = !1,
    collectFonts: oe = !1,
    inlineImages: se = !1,
    plugins: T,
    keepIframeSrcFn: E = () => !1,
    ignoreCSSAttributes: D = new Set([]),
    errorHandler: ce,
    onMutation: le,
    getCanvasManager: ue
  } = e;
  lf(ce);
  let de = re ? window.parent === window : !0,
    O = !1;
  if (!de)
    try {
      window.parent.document && (O = !1);
    } catch {
      O = !0;
    }
  if (de && !t) throw Error(`emit function is required`);
  if (!de && !O) return () => {};
  w !== void 0 && C.mousemove === void 0 && (C.mousemove = w), Kf.reset();
  let fe =
      h === !0
        ? {
            color: !0,
            date: !0,
            "datetime-local": !0,
            email: !0,
            month: !0,
            number: !0,
            range: !0,
            search: !0,
            tel: !0,
            text: !0,
            time: !0,
            url: !0,
            week: !0,
            textarea: !0,
            select: !0,
            radio: !0,
            checkbox: !0
          }
        : g === void 0
        ? {}
        : g,
    k =
      _ === !0 || _ === `all`
        ? {
            script: !0,
            comment: !0,
            headFavicon: !0,
            headWhitespace: !0,
            headMetaSocial: !0,
            headMetaRobots: !0,
            headMetaHttpEquiv: !0,
            headMetaVerification: !0,
            headMetaAuthorship: _ === `all`,
            headMetaDescKeywords: _ === `all`
          }
        : _ || {};
  Fd();
  let pe,
    me = 0,
    he = e => {
      for (let t of T || []) t.eventProcessor && (e = t.eventProcessor(e));
      return S && !O && (e = S(e)), e;
    };
  Wf = (e, i) => {
    let a = e;
    if (
      ((a.timestamp = Td()),
      df[0]?.isFrozen() &&
        a.type !== J.FullSnapshot &&
        !(a.type === J.IncrementalSnapshot && a.data.source === Y.Mutation) &&
        df.forEach(e => e.unfreeze()),
      de)
    )
      t?.(he(a), i);
    else if (O) {
      let e = {
        type: `rrweb`,
        event: he(a),
        origin: window.location.origin,
        isCheckout: i
      };
      window.parent.postMessage(e, `*`);
    }
    if (a.type === J.FullSnapshot) (pe = a), (me = 0);
    else if (a.type === J.IncrementalSnapshot) {
      if (a.data.source === Y.Mutation && a.data.isAttachIframe) return;
      me++;
      let e = r && me >= r,
        t = n && pe && a.timestamp - pe.timestamp > n;
      (e || t) && Ce(!0);
    }
  };
  let ge = e => {
      Wf({ type: J.IncrementalSnapshot, data: { source: Y.Mutation, ...e } });
    },
    _e = e =>
      Wf({ type: J.IncrementalSnapshot, data: { source: Y.Scroll, ...e } }),
    ve = e =>
      Wf({
        type: J.IncrementalSnapshot,
        data: { source: Y.CanvasMutation, ...e }
      }),
    ye = new Hf({
      mutationCb: ge,
      adoptedStyleSheetCb: e =>
        Wf({
          type: J.IncrementalSnapshot,
          data: { source: Y.AdoptedStyleSheet, ...e }
        })
    }),
    be =
      typeof __RRWEB_EXCLUDE_IFRAME__ == `boolean` && __RRWEB_EXCLUDE_IFRAME__
        ? new Pf()
        : new Ff({
            mirror: Kf,
            mutationCb: ge,
            stylesheetManager: ye,
            recordCrossOriginIframes: re,
            wrappedEmit: Wf
          });
  for (let e of T || [])
    e.getMirror &&
      e.getMirror({
        nodeMirror: Kf,
        crossOriginIframeMirror: be.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: be.crossOriginIframeStyleMirror
      });
  let xe = new Uf(),
    A = Yf(ue, {
      mirror: Kf,
      win: window,
      mutationCb: e =>
        Wf({
          type: J.IncrementalSnapshot,
          data: { source: Y.CanvasMutation, ...e }
        }),
      recordCanvas: ne,
      blockClass: i,
      blockSelector: a,
      unblockSelector: o,
      maxCanvasSize: x,
      sampling: C.canvas,
      dataURLOptions: ee,
      errorHandler: ce
    }),
    Se =
      typeof __RRWEB_EXCLUDE_SHADOW_DOM__ == `boolean` &&
      __RRWEB_EXCLUDE_SHADOW_DOM__
        ? new If()
        : new Lf({
            mutationCb: ge,
            scrollCb: _e,
            bypassOptions: {
              onMutation: le,
              blockClass: i,
              blockSelector: a,
              unblockSelector: o,
              maskAllText: l,
              maskTextClass: u,
              unmaskTextClass: d,
              maskTextSelector: f,
              unmaskTextSelector: p,
              inlineStylesheet: m,
              maskInputOptions: fe,
              dataURLOptions: ee,
              maskAttributeFn: v,
              maskTextFn: b,
              maskInputFn: y,
              recordCanvas: ne,
              inlineImages: se,
              sampling: C,
              slimDOMOptions: k,
              iframeManager: be,
              stylesheetManager: ye,
              canvasManager: A,
              keepIframeSrcFn: E,
              processedNodeManager: xe,
              ignoreCSSAttributes: D
            },
            mirror: Kf
          }),
    Ce = (e = !1) => {
      if (!te) return;
      Wf(
        {
          type: J.Meta,
          data: { href: window.location.href, width: Od(), height: Dd() }
        },
        e
      ),
        ye.reset(),
        Se.init(),
        df.forEach(e => e.lock());
      let t = _d(document, {
        mirror: Kf,
        blockClass: i,
        blockSelector: a,
        unblockSelector: o,
        maskAllText: l,
        maskTextClass: u,
        unmaskTextClass: d,
        maskTextSelector: f,
        unmaskTextSelector: p,
        inlineStylesheet: m,
        maskAllInputs: fe,
        maskAttributeFn: v,
        maskInputFn: y,
        maskTextFn: b,
        slimDOM: k,
        dataURLOptions: ee,
        recordCanvas: ne,
        inlineImages: se,
        onSerialize: e => {
          Id(e, Kf) && be.addIframe(e),
            Ld(e, Kf) && ye.trackLinkElement(e),
            q(e) && Se.addShadowRoot(e.shadowRoot, document);
        },
        onIframeLoad: (e, t) => {
          be.attachIframe(e, t);
          let n = yd(e);
          n && A.addWindow(n), Se.observeAttachShadow(e);
        },
        onStylesheetLoad: (e, t) => {
          ye.attachLinkElement(e, t);
        },
        onBlockedImageLoad: (e, t, { width: n, height: r }) => {
          ge({
            adds: [],
            removes: [],
            texts: [],
            attributes: [
              {
                id: t.id,
                attributes: { style: { width: `${n}px`, height: `${r}px` } }
              }
            ]
          });
        },
        keepIframeSrcFn: E,
        ignoreCSSAttributes: D
      });
      if (!t) return console.warn(`Failed to snapshot the document`);
      Wf({
        type: J.FullSnapshot,
        data: { node: t, initialOffset: Ed(window) }
      }),
        df.forEach(e => e.unlock()),
        document.adoptedStyleSheets &&
          document.adoptedStyleSheets.length > 0 &&
          ye.adoptStyleSheets(document.adoptedStyleSheets, Kf.getId(document));
    };
  Gf = Ce;
  try {
    let e = [],
      t = e =>
        X(Af)(
          {
            onMutation: le,
            mutationCb: ge,
            mousemoveCb: (e, t) =>
              Wf({
                type: J.IncrementalSnapshot,
                data: { source: t, positions: e }
              }),
            mouseInteractionCb: e =>
              Wf({
                type: J.IncrementalSnapshot,
                data: { source: Y.MouseInteraction, ...e }
              }),
            scrollCb: _e,
            viewportResizeCb: e =>
              Wf({
                type: J.IncrementalSnapshot,
                data: { source: Y.ViewportResize, ...e }
              }),
            inputCb: e =>
              Wf({
                type: J.IncrementalSnapshot,
                data: { source: Y.Input, ...e }
              }),
            mediaInteractionCb: e =>
              Wf({
                type: J.IncrementalSnapshot,
                data: { source: Y.MediaInteraction, ...e }
              }),
            styleSheetRuleCb: e =>
              Wf({
                type: J.IncrementalSnapshot,
                data: { source: Y.StyleSheetRule, ...e }
              }),
            styleDeclarationCb: e =>
              Wf({
                type: J.IncrementalSnapshot,
                data: { source: Y.StyleDeclaration, ...e }
              }),
            canvasMutationCb: ve,
            fontCb: e =>
              Wf({
                type: J.IncrementalSnapshot,
                data: { source: Y.Font, ...e }
              }),
            selectionCb: e => {
              Wf({
                type: J.IncrementalSnapshot,
                data: { source: Y.Selection, ...e }
              });
            },
            customElementCb: e => {
              Wf({
                type: J.IncrementalSnapshot,
                data: { source: Y.CustomElement, ...e }
              });
            },
            blockClass: i,
            ignoreClass: s,
            ignoreSelector: c,
            maskAllText: l,
            maskTextClass: u,
            unmaskTextClass: d,
            maskTextSelector: f,
            unmaskTextSelector: p,
            maskInputOptions: fe,
            inlineStylesheet: m,
            sampling: C,
            recordDOM: te,
            recordCanvas: ne,
            inlineImages: se,
            userTriggeredOnInput: ae,
            collectFonts: oe,
            doc: e,
            maskAttributeFn: v,
            maskInputFn: y,
            maskTextFn: b,
            keepIframeSrcFn: E,
            blockSelector: a,
            unblockSelector: o,
            slimDOMOptions: k,
            dataURLOptions: ee,
            mirror: Kf,
            iframeManager: be,
            stylesheetManager: ye,
            shadowDomManager: Se,
            processedNodeManager: xe,
            canvasManager: A,
            ignoreCSSAttributes: D,
            plugins:
              T?.filter(e => e.observer)?.map(e => ({
                observer: e.observer,
                options: e.options,
                callback: t =>
                  Wf({ type: J.Plugin, data: { plugin: e.name, payload: t } })
              })) || []
          },
          {}
        );
    be.addLoadListener(n => {
      try {
        e.push(t(n.contentDocument));
      } catch (e) {
        console.warn(e);
      }
    });
    let n = () => {
      Ce(), e.push(t(document));
    };
    return (
      document.readyState === `interactive` ||
      document.readyState === `complete`
        ? n()
        : (e.push(
            bd(`DOMContentLoaded`, () => {
              Wf({ type: J.DomContentLoaded, data: {} }),
                ie === `DOMContentLoaded` && n();
            })
          ),
          e.push(
            bd(
              `load`,
              () => {
                Wf({ type: J.Load, data: {} }), ie === `load` && n();
              },
              window
            )
          )),
      () => {
        e.forEach(e => e()), xe.destroy(), (Gf = void 0), uf();
      }
    );
  } catch (e) {
    console.warn(e);
  }
}
function Jf(e) {
  if (!Gf) throw Error(`please take full snapshot after start recording`);
  Gf(e);
}
(qf.mirror = Kf), (qf.takeFullSnapshot = Jf);
function Yf(e, t) {
  try {
    return e ? e(t) : new Vf();
  } catch {
    return console.warn(`Unable to initialize CanvasManager`), new Vf();
  }
}
var Xf;
(function(e) {
  (e[(e.NotStarted = 0)] = `NotStarted`),
    (e[(e.Running = 1)] = `Running`),
    (e[(e.Stopped = 2)] = `Stopped`);
})((Xf ||= {}));
var Zf = 3,
  Qf = 5;
function $f(e) {
  return e > 9999999999 ? e : e * 1e3;
}
function ep(e) {
  return e > 9999999999 ? e / 1e3 : e;
}
function tp(e, t) {
  t.category !== `sentry.transaction` &&
    ([`ui.click`, `ui.input`].includes(t.category)
      ? e.triggerUserActivity()
      : e.checkAndHandleExpiredSession(),
    e.addUpdate(
      () => (
        e.throttledAddEvent({
          type: J.Custom,
          timestamp: (t.timestamp || 0) * 1e3,
          data: { tag: `breadcrumb`, payload: $e(t, 10, 1e3) }
        }),
        t.category === `console`
      )
    ));
}
var np = `button,a`;
function rp(e) {
  return e.closest(np) || e;
}
function ip(e) {
  let t = ap(e);
  return !t || !(t instanceof Element) ? t : rp(t);
}
function ap(e) {
  return op(e) ? e.target : e;
}
function op(e) {
  return typeof e == `object` && !!e && `target` in e;
}
var sp;
function cp(e) {
  return (
    sp || ((sp = []), lp()),
    sp.push(e),
    () => {
      let t = sp ? sp.indexOf(e) : -1;
      t > -1 && sp.splice(t, 1);
    }
  );
}
function lp() {
  C(Wl, `open`, function(e) {
    return function(...t) {
      if (sp)
        try {
          sp.forEach(e => e());
        } catch {}
      return e.apply(Wl, t);
    };
  });
}
var up = new Set([
  Y.Mutation,
  Y.StyleSheetRule,
  Y.StyleDeclaration,
  Y.AdoptedStyleSheet,
  Y.CanvasMutation,
  Y.Selection,
  Y.MediaInteraction
]);
function dp(e, t, n) {
  e.handleClick(t, n);
}
var fp = class {
    constructor(e, t, n = tp) {
      (this._lastMutation = 0),
        (this._lastScroll = 0),
        (this._clicks = []),
        (this._timeout = t.timeout / 1e3),
        (this._threshold = t.threshold / 1e3),
        (this._scrollTimeout = t.scrollTimeout / 1e3),
        (this._replay = e),
        (this._ignoreSelector = t.ignoreSelector),
        (this._addBreadcrumbEvent = n);
    }
    addListeners() {
      let e = cp(() => {
        this._lastMutation = gp();
      });
      this._teardown = () => {
        e(),
          (this._clicks = []),
          (this._lastMutation = 0),
          (this._lastScroll = 0);
      };
    }
    removeListeners() {
      this._teardown && this._teardown(),
        this._checkClickTimeout && clearTimeout(this._checkClickTimeout);
    }
    handleClick(e, t) {
      if (mp(t, this._ignoreSelector) || !hp(e)) return;
      let n = {
        timestamp: ep(e.timestamp),
        clickBreadcrumb: e,
        clickCount: 0,
        node: t
      };
      this._clicks.some(
        e => e.node === n.node && Math.abs(e.timestamp - n.timestamp) < 1
      ) ||
        (this._clicks.push(n),
        this._clicks.length === 1 && this._scheduleCheckClicks());
    }
    registerMutation(e = Date.now()) {
      this._lastMutation = ep(e);
    }
    registerScroll(e = Date.now()) {
      this._lastScroll = ep(e);
    }
    registerClick(e) {
      let t = rp(e);
      this._handleMultiClick(t);
    }
    _handleMultiClick(e) {
      this._getClicks(e).forEach(e => {
        e.clickCount++;
      });
    }
    _getClicks(e) {
      return this._clicks.filter(t => t.node === e);
    }
    _checkClicks() {
      let e = [],
        t = gp();
      this._clicks.forEach(n => {
        !n.mutationAfter &&
          this._lastMutation &&
          (n.mutationAfter =
            n.timestamp <= this._lastMutation
              ? this._lastMutation - n.timestamp
              : void 0),
          !n.scrollAfter &&
            this._lastScroll &&
            (n.scrollAfter =
              n.timestamp <= this._lastScroll
                ? this._lastScroll - n.timestamp
                : void 0),
          n.timestamp + this._timeout <= t && e.push(n);
      });
      for (let t of e) {
        let e = this._clicks.indexOf(t);
        e > -1 && (this._generateBreadcrumbs(t), this._clicks.splice(e, 1));
      }
      this._clicks.length && this._scheduleCheckClicks();
    }
    _generateBreadcrumbs(e) {
      let t = this._replay,
        n = e.scrollAfter && e.scrollAfter <= this._scrollTimeout,
        r = e.mutationAfter && e.mutationAfter <= this._threshold,
        i = !n && !r,
        { clickCount: a, clickBreadcrumb: o } = e;
      if (i) {
        let n = Math.min(e.mutationAfter || this._timeout, this._timeout) * 1e3,
          r = n < this._timeout * 1e3 ? `mutation` : `timeout`,
          i = {
            type: `default`,
            message: o.message,
            timestamp: o.timestamp,
            category: `ui.slowClickDetected`,
            data: {
              ...o.data,
              url: Wl.location.href,
              route: t.getCurrentRoute(),
              timeAfterClickMs: n,
              endReason: r,
              clickCount: a || 1
            }
          };
        this._addBreadcrumbEvent(t, i);
        return;
      }
      if (a > 1) {
        let e = {
          type: `default`,
          message: o.message,
          timestamp: o.timestamp,
          category: `ui.multiClick`,
          data: {
            ...o.data,
            url: Wl.location.href,
            route: t.getCurrentRoute(),
            clickCount: a,
            metric: !0
          }
        };
        this._addBreadcrumbEvent(t, e);
      }
    }
    _scheduleCheckClicks() {
      this._checkClickTimeout && clearTimeout(this._checkClickTimeout),
        (this._checkClickTimeout = Mc(() => this._checkClicks(), 1e3));
    }
  },
  pp = [`A`, `BUTTON`, `INPUT`];
function mp(e, t) {
  return !!(
    !pp.includes(e.tagName) ||
    (e.tagName === `INPUT` &&
      ![`submit`, `button`].includes(e.getAttribute(`type`) || ``)) ||
    (e.tagName === `A` &&
      (e.hasAttribute(`download`) ||
        (e.hasAttribute(`target`) && e.getAttribute(`target`) !== `_self`))) ||
    (t && e.matches(t))
  );
}
function hp(e) {
  return !!(e.data && typeof e.data.nodeId == `number` && e.timestamp);
}
function gp() {
  return Date.now() / 1e3;
}
function _p(e, t) {
  try {
    if (!vp(t)) return;
    let { source: n } = t.data;
    if (
      (up.has(n) && e.registerMutation(t.timestamp),
      n === Y.Scroll && e.registerScroll(t.timestamp),
      yp(t))
    ) {
      let { type: n, id: r } = t.data,
        i = qf.mirror.getNode(r);
      i instanceof HTMLElement && n === Jd.Click && e.registerClick(i);
    }
  } catch {}
}
function vp(e) {
  return e.type === Zf;
}
function yp(e) {
  return e.data.source === Y.MouseInteraction;
}
function bp(e) {
  return { timestamp: Date.now() / 1e3, type: `default`, ...e };
}
var xp = (e => (
    (e[(e.Document = 0)] = `Document`),
    (e[(e.DocumentType = 1)] = `DocumentType`),
    (e[(e.Element = 2)] = `Element`),
    (e[(e.Text = 3)] = `Text`),
    (e[(e.CDATA = 4)] = `CDATA`),
    (e[(e.Comment = 5)] = `Comment`),
    e
  ))(xp || {}),
  Sp = new Set([
    `id`,
    `class`,
    `aria-label`,
    `role`,
    `name`,
    `alt`,
    `title`,
    `data-test-id`,
    `data-testid`,
    `disabled`,
    `aria-disabled`,
    `data-sentry-component`
  ]);
function Cp(e) {
  let t = {};
  !e[`data-sentry-component`] &&
    e[`data-sentry-element`] &&
    (e[`data-sentry-component`] = e[`data-sentry-element`]);
  for (let n in e)
    if (Sp.has(n)) {
      let r = n;
      (n === `data-testid` || n === `data-test-id`) && (r = `testId`),
        (t[r] = e[n]);
    }
  return t;
}
var wp = e => t => {
  if (!e.isEnabled()) return;
  let n = Ep(t);
  if (!n) return;
  let r = t.name === `click`,
    i = r ? t.event : void 0;
  r &&
    e.clickDetector &&
    i?.target &&
    !i.altKey &&
    !i.metaKey &&
    !i.ctrlKey &&
    !i.shiftKey &&
    dp(e.clickDetector, n, ip(t.event)),
    tp(e, n);
};
function Tp(e, t) {
  let n = qf.mirror.getId(e),
    r = n && qf.mirror.getNode(n),
    i = r && qf.mirror.getMeta(r),
    a = i && Op(i) ? i : null;
  return {
    message: t,
    data: a
      ? {
          nodeId: n,
          node: {
            id: n,
            tagName: a.tagName,
            textContent: Array.from(a.childNodes)
              .map(e => e.type === xp.Text && e.textContent)
              .filter(Boolean)
              .map(e => e.trim())
              .join(``),
            attributes: Cp(a.attributes)
          }
        }
      : {}
  };
}
function Ep(e) {
  let { target: t, message: n } = Dp(e);
  return bp({ category: `ui.${e.name}`, ...Tp(t, n) });
}
function Dp(e) {
  let t = e.name === `click`,
    n,
    i = null;
  try {
    (i = t ? ip(e.event) : ap(e.event)),
      (n = r(i, { maxStringLength: 200 }) || `<unknown>`);
  } catch {
    n = `<unknown>`;
  }
  return { target: i, message: n };
}
function Op(e) {
  return e.type === xp.Element;
}
function kp(e, t) {
  if (!e.isEnabled()) return;
  e.updateUserActivity();
  let n = Ap(t);
  n && tp(e, n);
}
function Ap(e) {
  let { metaKey: t, shiftKey: n, ctrlKey: i, altKey: a, key: o, target: s } = e;
  if (!s || jp(s) || !o) return null;
  let c = t || i || a,
    l = o.length === 1;
  if (!c && l) return null;
  let u = r(s, { maxStringLength: 200 }) || `<unknown>`;
  return bp({
    category: `ui.keyDown`,
    message: u,
    data: {
      ...Tp(s, u).data,
      metaKey: t,
      shiftKey: n,
      ctrlKey: i,
      altKey: a,
      key: o
    }
  });
}
function jp(e) {
  return (
    e.tagName === `INPUT` || e.tagName === `TEXTAREA` || e.isContentEditable
  );
}
var Mp = { resource: zp, paint: Lp, navigation: Rp };
function Np(e, t) {
  return ({ metric: n }) => void t.replayPerformanceEntries.push(e(n));
}
function Pp(e) {
  return e.map(Fp).filter(Boolean);
}
function Fp(e) {
  let t = Mp[e.entryType];
  return t ? t(e) : null;
}
function Ip(e) {
  return ((D() || Wl.performance.timeOrigin) + e) / 1e3;
}
function Lp(e) {
  let { duration: t, entryType: n, name: r, startTime: i } = e,
    a = Ip(i);
  return { type: n, name: r, start: a, end: a + t, data: void 0 };
}
function Rp(e) {
  let {
    entryType: t,
    name: n,
    decodedBodySize: r,
    duration: i,
    domComplete: a,
    encodedBodySize: o,
    domContentLoadedEventStart: s,
    domContentLoadedEventEnd: c,
    domInteractive: l,
    loadEventStart: u,
    loadEventEnd: d,
    redirectCount: f,
    startTime: p,
    transferSize: m,
    type: h
  } = e;
  return i === 0
    ? null
    : {
        type: `${t}.${h}`,
        start: Ip(p),
        end: Ip(a),
        name: n,
        data: {
          size: m,
          decodedBodySize: r,
          encodedBodySize: o,
          duration: i,
          domInteractive: l,
          domContentLoadedEventStart: s,
          domContentLoadedEventEnd: c,
          loadEventStart: u,
          loadEventEnd: d,
          domComplete: a,
          redirectCount: f
        }
      };
}
function zp(e) {
  let {
    entryType: t,
    initiatorType: n,
    name: r,
    responseEnd: i,
    startTime: a,
    decodedBodySize: o,
    encodedBodySize: s,
    responseStatus: c,
    transferSize: l
  } = e;
  return [`fetch`, `xmlhttprequest`].includes(n)
    ? null
    : {
        type: `${t}.${n}`,
        start: Ip(a),
        end: Ip(i),
        name: r,
        data: { size: l, statusCode: c, decodedBodySize: o, encodedBodySize: s }
      };
}
function Bp(e) {
  let t = e.entries[e.entries.length - 1];
  return Wp(e, `largest-contentful-paint`, t?.element ? [t.element] : void 0);
}
function Vp(e) {
  return e.sources !== void 0;
}
function Hp(e) {
  let t = [],
    n = [];
  for (let r of e.entries)
    if (Vp(r)) {
      let e = [];
      for (let t of r.sources)
        if (t.node) {
          n.push(t.node);
          let r = qf.mirror.getId(t.node);
          r && e.push(r);
        }
      t.push({ value: r.value, nodeIds: e.length ? e : void 0 });
    }
  return Wp(e, `cumulative-layout-shift`, n, t);
}
function Up(e) {
  let t = e.entries[e.entries.length - 1];
  return Wp(e, `interaction-to-next-paint`, t?.target ? [t.target] : void 0);
}
function Wp(e, t, n, r) {
  let i = e.value,
    a = e.rating,
    o = Ip(i);
  return {
    type: `web-vital`,
    name: t,
    start: o,
    end: o,
    data: {
      value: i,
      size: i,
      rating: a,
      nodeIds: n ? n.map(e => qf.mirror.getId(e)) : void 0,
      attributions: r
    }
  };
}
function Gp(e) {
  function t(t) {
    e.performanceEntries.includes(t) || e.performanceEntries.push(t);
  }
  function n({ entries: e }) {
    e.forEach(t);
  }
  let r = [];
  return (
    [`navigation`, `paint`, `resource`].forEach(e => {
      r.push(es(e, n));
    }),
    r.push(Zo(Np(Bp, e)), Xo(Np(Hp, e)), $o(Np(Up, e))),
    () => {
      r.forEach(e => e());
    }
  );
}
var Z = typeof __SENTRY_DEBUG__ > `u` || __SENTRY_DEBUG__,
  Kp = `var t=Uint8Array,n=Uint16Array,r=Int32Array,e=new t([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),i=new t([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),s=new t([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),a=function(t,e){for(var i=new n(31),s=0;s<31;++s)i[s]=e+=1<<t[s-1];var a=new r(i[30]);for(s=1;s<30;++s)for(var o=i[s];o<i[s+1];++o)a[o]=o-i[s]<<5|s;return{b:i,r:a}},o=a(e,2),h=o.b,f=o.r;h[28]=258,f[258]=28;for(var l=a(i,0).r,u=new n(32768),c=0;c<32768;++c){var v=(43690&c)>>1|(21845&c)<<1;v=(61680&(v=(52428&v)>>2|(13107&v)<<2))>>4|(3855&v)<<4,u[c]=((65280&v)>>8|(255&v)<<8)>>1}var d=function(t,r,e){for(var i=t.length,s=0,a=new n(r);s<i;++s)t[s]&&++a[t[s]-1];var o,h=new n(r);for(s=1;s<r;++s)h[s]=h[s-1]+a[s-1]<<1;if(e){o=new n(1<<r);var f=15-r;for(s=0;s<i;++s)if(t[s])for(var l=s<<4|t[s],c=r-t[s],v=h[t[s]-1]++<<c,d=v|(1<<c)-1;v<=d;++v)o[u[v]>>f]=l}else for(o=new n(i),s=0;s<i;++s)t[s]&&(o[s]=u[h[t[s]-1]++]>>15-t[s]);return o},p=new t(288);for(c=0;c<144;++c)p[c]=8;for(c=144;c<256;++c)p[c]=9;for(c=256;c<280;++c)p[c]=7;for(c=280;c<288;++c)p[c]=8;var g=new t(32);for(c=0;c<32;++c)g[c]=5;var w=d(p,9,0),y=d(g,5,0),m=function(t){return(t+7)/8|0},b=function(n,r,e){return(null==e||e>n.length)&&(e=n.length),new t(n.subarray(r,e))},M=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],E=function(t,n,r){var e=new Error(n||M[t]);if(e.code=t,Error.captureStackTrace&&Error.captureStackTrace(e,E),!r)throw e;return e},z=function(t,n,r){r<<=7&n;var e=n/8|0;t[e]|=r,t[e+1]|=r>>8},_=function(t,n,r){r<<=7&n;var e=n/8|0;t[e]|=r,t[e+1]|=r>>8,t[e+2]|=r>>16},x=function(r,e){for(var i=[],s=0;s<r.length;++s)r[s]&&i.push({s:s,f:r[s]});var a=i.length,o=i.slice();if(!a)return{t:F,l:0};if(1==a){var h=new t(i[0].s+1);return h[i[0].s]=1,{t:h,l:1}}i.sort(function(t,n){return t.f-n.f}),i.push({s:-1,f:25001});var f=i[0],l=i[1],u=0,c=1,v=2;for(i[0]={s:-1,f:f.f+l.f,l:f,r:l};c!=a-1;)f=i[i[u].f<i[v].f?u++:v++],l=i[u!=c&&i[u].f<i[v].f?u++:v++],i[c++]={s:-1,f:f.f+l.f,l:f,r:l};var d=o[0].s;for(s=1;s<a;++s)o[s].s>d&&(d=o[s].s);var p=new n(d+1),g=A(i[c-1],p,0);if(g>e){s=0;var w=0,y=g-e,m=1<<y;for(o.sort(function(t,n){return p[n.s]-p[t.s]||t.f-n.f});s<a;++s){var b=o[s].s;if(!(p[b]>e))break;w+=m-(1<<g-p[b]),p[b]=e}for(w>>=y;w>0;){var M=o[s].s;p[M]<e?w-=1<<e-p[M]++-1:++s}for(;s>=0&&w;--s){var E=o[s].s;p[E]==e&&(--p[E],++w)}g=e}return{t:new t(p),l:g}},A=function(t,n,r){return-1==t.s?Math.max(A(t.l,n,r+1),A(t.r,n,r+1)):n[t.s]=r},D=function(t){for(var r=t.length;r&&!t[--r];);for(var e=new n(++r),i=0,s=t[0],a=1,o=function(t){e[i++]=t},h=1;h<=r;++h)if(t[h]==s&&h!=r)++a;else{if(!s&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(s),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(s);a=1,s=t[h]}return{c:e.subarray(0,i),n:r}},T=function(t,n){for(var r=0,e=0;e<n.length;++e)r+=t[e]*n[e];return r},k=function(t,n,r){var e=r.length,i=m(n+2);t[i]=255&e,t[i+1]=e>>8,t[i+2]=255^t[i],t[i+3]=255^t[i+1];for(var s=0;s<e;++s)t[i+s+4]=r[s];return 8*(i+4+e)},U=function(t,r,a,o,h,f,l,u,c,v,m){z(r,m++,a),++h[256];for(var b=x(h,15),M=b.t,E=b.l,A=x(f,15),U=A.t,C=A.l,F=D(M),I=F.c,S=F.n,L=D(U),O=L.c,j=L.n,q=new n(19),B=0;B<I.length;++B)++q[31&I[B]];for(B=0;B<O.length;++B)++q[31&O[B]];for(var G=x(q,7),H=G.t,J=G.l,K=19;K>4&&!H[s[K-1]];--K);var N,P,Q,R,V=v+5<<3,W=T(h,p)+T(f,g)+l,X=T(h,M)+T(f,U)+l+14+3*K+T(q,H)+2*q[16]+3*q[17]+7*q[18];if(c>=0&&V<=W&&V<=X)return k(r,m,t.subarray(c,c+v));if(z(r,m,1+(X<W)),m+=2,X<W){N=d(M,E,0),P=M,Q=d(U,C,0),R=U;var Y=d(H,J,0);z(r,m,S-257),z(r,m+5,j-1),z(r,m+10,K-4),m+=14;for(B=0;B<K;++B)z(r,m+3*B,H[s[B]]);m+=3*K;for(var Z=[I,O],$=0;$<2;++$){var tt=Z[$];for(B=0;B<tt.length;++B){var nt=31&tt[B];z(r,m,Y[nt]),m+=H[nt],nt>15&&(z(r,m,tt[B]>>5&127),m+=tt[B]>>12)}}}else N=w,P=p,Q=y,R=g;for(B=0;B<u;++B){var rt=o[B];if(rt>255){_(r,m,N[(nt=rt>>18&31)+257]),m+=P[nt+257],nt>7&&(z(r,m,rt>>23&31),m+=e[nt]);var et=31&rt;_(r,m,Q[et]),m+=R[et],et>3&&(_(r,m,rt>>5&8191),m+=i[et])}else _(r,m,N[rt]),m+=P[rt]}return _(r,m,N[256]),m+P[256]},C=new r([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),F=new t(0),I=function(){for(var t=new Int32Array(256),n=0;n<256;++n){for(var r=n,e=9;--e;)r=(1&r&&-306674912)^r>>>1;t[n]=r}return t}(),S=function(){var t=1,n=0;return{p:function(r){for(var e=t,i=n,s=0|r.length,a=0;a!=s;){for(var o=Math.min(a+2655,s);a<o;++a)i+=e+=r[a];e=(65535&e)+15*(e>>16),i=(65535&i)+15*(i>>16)}t=e,n=i},d:function(){return(255&(t%=65521))<<24|(65280&t)<<8|(255&(n%=65521))<<8|n>>8}}},L=function(s,a,o,h,u){if(!u&&(u={l:1},a.dictionary)){var c=a.dictionary.subarray(-32768),v=new t(c.length+s.length);v.set(c),v.set(s,c.length),s=v,u.w=c.length}return function(s,a,o,h,u,c){var v=c.z||s.length,d=new t(h+v+5*(1+Math.ceil(v/7e3))+u),p=d.subarray(h,d.length-u),g=c.l,w=7&(c.r||0);if(a){w&&(p[0]=c.r>>3);for(var y=C[a-1],M=y>>13,E=8191&y,z=(1<<o)-1,_=c.p||new n(32768),x=c.h||new n(z+1),A=Math.ceil(o/3),D=2*A,T=function(t){return(s[t]^s[t+1]<<A^s[t+2]<<D)&z},F=new r(25e3),I=new n(288),S=new n(32),L=0,O=0,j=c.i||0,q=0,B=c.w||0,G=0;j+2<v;++j){var H=T(j),J=32767&j,K=x[H];if(_[J]=K,x[H]=J,B<=j){var N=v-j;if((L>7e3||q>24576)&&(N>423||!g)){w=U(s,p,0,F,I,S,O,q,G,j-G,w),q=L=O=0,G=j;for(var P=0;P<286;++P)I[P]=0;for(P=0;P<30;++P)S[P]=0}var Q=2,R=0,V=E,W=J-K&32767;if(N>2&&H==T(j-W))for(var X=Math.min(M,N)-1,Y=Math.min(32767,j),Z=Math.min(258,N);W<=Y&&--V&&J!=K;){if(s[j+Q]==s[j+Q-W]){for(var $=0;$<Z&&s[j+$]==s[j+$-W];++$);if($>Q){if(Q=$,R=W,$>X)break;var tt=Math.min(W,$-2),nt=0;for(P=0;P<tt;++P){var rt=j-W+P&32767,et=rt-_[rt]&32767;et>nt&&(nt=et,K=rt)}}}W+=(J=K)-(K=_[J])&32767}if(R){F[q++]=268435456|f[Q]<<18|l[R];var it=31&f[Q],st=31&l[R];O+=e[it]+i[st],++I[257+it],++S[st],B=j+Q,++L}else F[q++]=s[j],++I[s[j]]}}for(j=Math.max(j,B);j<v;++j)F[q++]=s[j],++I[s[j]];w=U(s,p,g,F,I,S,O,q,G,j-G,w),g||(c.r=7&w|p[w/8|0]<<3,w-=7,c.h=x,c.p=_,c.i=j,c.w=B)}else{for(j=c.w||0;j<v+g;j+=65535){var at=j+65535;at>=v&&(p[w/8|0]=g,at=v),w=k(p,w+1,s.subarray(j,at))}c.i=v}return b(d,0,h+m(w)+u)}(s,null==a.level?6:a.level,null==a.mem?u.l?Math.ceil(1.5*Math.max(8,Math.min(13,Math.log(s.length)))):20:12+a.mem,o,h,u)},O=function(t,n,r){for(;r;++n)t[n]=r,r>>>=8},j=function(){function n(n,r){if("function"==typeof n&&(r=n,n={}),this.ondata=r,this.o=n||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new t(98304),this.o.dictionary){var e=this.o.dictionary.subarray(-32768);this.b.set(e,32768-e.length),this.s.i=32768-e.length}}return n.prototype.p=function(t,n){this.ondata(L(t,this.o,0,0,this.s),n)},n.prototype.push=function(n,r){this.ondata||E(5),this.s.l&&E(4);var e=n.length+this.s.z;if(e>this.b.length){if(e>2*this.b.length-32768){var i=new t(-32768&e);i.set(this.b.subarray(0,this.s.z)),this.b=i}var s=this.b.length-this.s.z;this.b.set(n.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(n.subarray(s),32768),this.s.z=n.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(n,this.s.z),this.s.z+=n.length;this.s.l=1&r,(this.s.z>this.s.w+8191||r)&&(this.p(this.b,r||!1),this.s.w=this.s.i,this.s.i-=2)},n.prototype.flush=function(){this.ondata||E(5),this.s.l&&E(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},n}();function q(t,n){n||(n={});var r=function(){var t=-1;return{p:function(n){for(var r=t,e=0;e<n.length;++e)r=I[255&r^n[e]]^r>>>8;t=r},d:function(){return~t}}}(),e=t.length;r.p(t);var i,s=L(t,n,10+((i=n).filename?i.filename.length+1:0),8),a=s.length;return function(t,n){var r=n.filename;if(t[0]=31,t[1]=139,t[2]=8,t[8]=n.level<2?4:9==n.level?2:0,t[9]=3,0!=n.mtime&&O(t,4,Math.floor(new Date(n.mtime||Date.now())/1e3)),r){t[3]=8;for(var e=0;e<=r.length;++e)t[e+10]=r.charCodeAt(e)}}(s,n),O(s,a-8,r.d()),O(s,a-4,e),s}var B=function(){function t(t,n){this.c=S(),this.v=1,j.call(this,t,n)}return t.prototype.push=function(t,n){this.c.p(t),j.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){var r=L(t,this.o,this.v&&(this.o.dictionary?6:2),n&&4,this.s);this.v&&(function(t,n){var r=n.level,e=0==r?0:r<6?1:9==r?3:2;if(t[0]=120,t[1]=e<<6|(n.dictionary&&32),t[1]|=31-(t[0]<<8|t[1])%31,n.dictionary){var i=S();i.p(n.dictionary),O(t,2,i.d())}}(r,this.o),this.v=0),n&&O(r,r.length-4,this.c.d()),this.ondata(r,n)},t.prototype.flush=function(){j.prototype.flush.call(this)},t}(),G="undefined"!=typeof TextEncoder&&new TextEncoder,H="undefined"!=typeof TextDecoder&&new TextDecoder;try{H.decode(F,{stream:!0})}catch(t){}var J=function(){function t(t){this.ondata=t}return t.prototype.push=function(t,n){this.ondata||E(5),this.d&&E(4),this.ondata(K(t),this.d=n||!1)},t}();function K(n,r){if(G)return G.encode(n);for(var e=n.length,i=new t(n.length+(n.length>>1)),s=0,a=function(t){i[s++]=t},o=0;o<e;++o){if(s+5>i.length){var h=new t(s+8+(e-o<<1));h.set(i),i=h}var f=n.charCodeAt(o);f<128||r?a(f):f<2048?(a(192|f>>6),a(128|63&f)):f>55295&&f<57344?(a(240|(f=65536+(1047552&f)|1023&n.charCodeAt(++o))>>18),a(128|f>>12&63),a(128|f>>6&63),a(128|63&f)):(a(224|f>>12),a(128|f>>6&63),a(128|63&f))}return b(i,0,s)}const N=new class{constructor(){this._init()}clear(){this._init()}addEvent(t){if(!t)throw new Error("Adding invalid event");const n=this._hasEvents?",":"";this.stream.push(n+t),this._hasEvents=!0}finish(){this.stream.push("]",!0);const t=function(t){let n=0;for(const r of t)n+=r.length;const r=new Uint8Array(n);for(let n=0,e=0,i=t.length;n<i;n++){const i=t[n];r.set(i,e),e+=i.length}return r}(this._deflatedData);return this._init(),t}_init(){this._hasEvents=!1,this._deflatedData=[],this.deflate=new B,this.deflate.ondata=(t,n)=>{this._deflatedData.push(t)},this.stream=new J((t,n)=>{this.deflate.push(t,n)}),this.stream.push("[")}},P={clear:()=>{N.clear()},addEvent:t=>N.addEvent(t),finish:()=>N.finish(),compress:t=>function(t){return q(K(t))}(t)};addEventListener("message",function(t){const n=t.data.method,r=t.data.id,e=t.data.arg;if(n in P&&"function"==typeof P[n])try{const t=P[n](e);postMessage({id:r,method:n,success:!0,response:t})}catch(t){postMessage({id:r,method:n,success:!1,response:t.message}),console.error(t)}}),postMessage({id:void 0,method:"init",success:!0,response:void 0});`;
function qp() {
  let e = new Blob([Kp]);
  return URL.createObjectURL(e);
}
var Jp = [`log`, `warn`, `error`],
  Yp = `[Replay] `;
function Xp(e, t = `info`) {
  Ei(
    {
      category: `console`,
      data: { logger: `replay` },
      level: t,
      message: `${Yp}${e}`
    },
    { level: t }
  );
}
function Zp() {
  let e = !1,
    t = !1,
    n = {
      exception: () => void 0,
      infoTick: () => void 0,
      setConfig: n => {
        (e = !!n.captureExceptions), (t = !!n.traceInternals);
      }
    };
  return (
    Z
      ? (Jp.forEach(e => {
          n[e] = (...n) => {
            M[e](Yp, ...n), t && Xp(n.join(``), $i(e));
          };
        }),
        (n.exception = (r, ...i) => {
          i.length && n.error && n.error(...i),
            M.error(Yp, r),
            e
              ? vt(r, {
                  mechanism: { handled: !0, type: `auto.function.replay.debug` }
                })
              : t && Xp(r, `error`);
        }),
        (n.infoTick = (...e) => {
          M.log(Yp, ...e), t && setTimeout(() => Xp(e[0]), 0);
        }))
      : Jp.forEach(e => {
          n[e] = () => void 0;
        }),
    n
  );
}
var Q = Zp(),
  Qp = class extends Error {
    constructor() {
      super(`Event buffer exceeded maximum size of ${eu}.`);
    }
  },
  $p = class {
    constructor() {
      (this.events = []),
        (this._totalSize = 0),
        (this.hasCheckout = !1),
        (this.waitForCheckout = !1);
    }
    get hasEvents() {
      return this.events.length > 0;
    }
    get type() {
      return `sync`;
    }
    destroy() {
      this.events = [];
    }
    async addEvent(e) {
      let t = JSON.stringify(e).length;
      if (((this._totalSize += t), this._totalSize > eu)) throw new Qp();
      this.events.push(e);
    }
    finish() {
      return new Promise(e => {
        let t = this.events;
        this.clear(), e(JSON.stringify(t));
      });
    }
    clear() {
      (this.events = []), (this._totalSize = 0), (this.hasCheckout = !1);
    }
    getEarliestTimestamp() {
      let e = null;
      for (let { timestamp: t } of this.events)
        (e === null || t < e) && (e = t);
      return e === null ? e : $f(e);
    }
  },
  em = class e {
    constructor(t) {
      e.prototype.__init.call(this),
        (this._worker = t),
        (this._id = 0),
        (this._pending = new Map()),
        this._worker.addEventListener(`message`, this._onMessage);
    }
    ensureReady() {
      return (
        (this._ensureReadyPromise ||= new Promise((e, t) => {
          this._worker.addEventListener(
            `message`,
            ({ data: n }) => {
              n.success
                ? e()
                : (Z &&
                    Q.warn(
                      `Received worker message with unsuccessful status`,
                      n
                    ),
                  t(Error(`Received worker message with unsuccessful status`)));
            },
            { once: !0 }
          ),
            this._worker.addEventListener(
              `error`,
              e => {
                Z && Q.warn(`Failed to load Replay compression worker`, e),
                  t(
                    Error(
                      `Failed to load Replay compression worker: ${
                        e instanceof ErrorEvent && e.message
                          ? e.message
                          : `Unknown error. This can happen due to CSP policy restrictions, network issues, or the worker script failing to load.`
                      }`
                    )
                  );
              },
              { once: !0 }
            );
        })),
        this._ensureReadyPromise
      );
    }
    destroy() {
      Z && Q.log(`Destroying compression worker`),
        this._worker.removeEventListener(`message`, this._onMessage),
        this._pending.forEach(e => e.reject(Error(`Worker destroyed`))),
        this._pending.clear(),
        this._worker.terminate();
    }
    postMessage(e, t) {
      let n = this._getAndIncrementId();
      return new Promise((r, i) => {
        this._pending.set(n, { method: e, resolve: r, reject: i });
        try {
          this._worker.postMessage({ id: n, method: e, arg: t });
        } catch (e) {
          this._pending.delete(n), i(e);
        }
      });
    }
    __init() {
      this._onMessage = ({ data: e }) => {
        let t = e;
        if (typeof t.id != `number`) return;
        let n = this._pending.get(t.id);
        if (!(!n || n.method !== t.method)) {
          if ((this._pending.delete(t.id), !t.success)) {
            Z && Q.error(`Error in compression worker: `, t.response),
              n.reject(Error(`Error in compression worker`));
            return;
          }
          n.resolve(t.response);
        }
      };
    }
    _getAndIncrementId() {
      return this._id++;
    }
  },
  tm = class {
    constructor(e) {
      (this._worker = new em(e)),
        (this._earliestTimestamp = null),
        (this._totalSize = 0),
        (this.hasCheckout = !1),
        (this.waitForCheckout = !1);
    }
    get hasEvents() {
      return !!this._earliestTimestamp;
    }
    get type() {
      return `worker`;
    }
    ensureReady() {
      return this._worker.ensureReady();
    }
    destroy() {
      this._worker.destroy();
    }
    addEvent(e) {
      let t = $f(e.timestamp);
      (!this._earliestTimestamp || t < this._earliestTimestamp) &&
        (this._earliestTimestamp = t);
      let n = JSON.stringify(e);
      return (
        (this._totalSize += n.length),
        this._totalSize > eu
          ? Promise.reject(new Qp())
          : this._sendEventToWorker(n)
      );
    }
    finish() {
      return this._finishRequest();
    }
    clear() {
      (this._earliestTimestamp = null),
        (this._totalSize = 0),
        (this.hasCheckout = !1),
        this._worker.postMessage(`clear`).then(null, e => {
          Z && Q.exception(e, `Sending "clear" message to worker failed`, e);
        });
    }
    getEarliestTimestamp() {
      return this._earliestTimestamp;
    }
    _sendEventToWorker(e) {
      return this._worker.postMessage(`addEvent`, e);
    }
    async _finishRequest() {
      let e = await this._worker.postMessage(`finish`);
      return (this._earliestTimestamp = null), (this._totalSize = 0), e;
    }
  },
  nm = class {
    constructor(e) {
      (this._fallback = new $p()),
        (this._compression = new tm(e)),
        (this._used = this._fallback),
        (this._ensureWorkerIsLoadedPromise = this._ensureWorkerIsLoaded());
    }
    get waitForCheckout() {
      return this._used.waitForCheckout;
    }
    get type() {
      return this._used.type;
    }
    get hasEvents() {
      return this._used.hasEvents;
    }
    get hasCheckout() {
      return this._used.hasCheckout;
    }
    set hasCheckout(e) {
      this._used.hasCheckout = e;
    }
    set waitForCheckout(e) {
      this._used.waitForCheckout = e;
    }
    destroy() {
      this._fallback.destroy(), this._compression.destroy();
    }
    clear() {
      return this._used.clear();
    }
    getEarliestTimestamp() {
      return this._used.getEarliestTimestamp();
    }
    addEvent(e) {
      return this._used.addEvent(e);
    }
    async finish() {
      return await this.ensureWorkerIsLoaded(), this._used.finish();
    }
    ensureWorkerIsLoaded() {
      return this._ensureWorkerIsLoadedPromise;
    }
    async _ensureWorkerIsLoaded() {
      try {
        await this._compression.ensureReady();
      } catch (e) {
        Z &&
          Q.exception(
            e,
            `Failed to load the compression worker, falling back to simple buffer`
          );
        return;
      }
      await this._switchToCompressionWorker();
    }
    async _switchToCompressionWorker() {
      let { events: e, hasCheckout: t, waitForCheckout: n } = this._fallback,
        r = [];
      for (let t of e) r.push(this._compression.addEvent(t));
      (this._compression.hasCheckout = t),
        (this._compression.waitForCheckout = n),
        (this._used = this._compression);
      try {
        await Promise.all(r), this._fallback.clear();
      } catch (e) {
        Z && Q.exception(e, `Failed to add events when switching buffers.`);
      }
    }
  };
function rm({ useCompression: e, workerUrl: t }) {
  if (e && window.Worker) {
    let e = im(t);
    if (e) return e;
  }
  return Z && Q.log(`Using simple buffer`), new $p();
}
function im(e) {
  try {
    let t = e || am();
    return t
      ? (Z && Q.log(`Using compression worker${e ? ` from ${e}` : ``}`),
        new nm(new Worker(t)))
      : void 0;
  } catch (e) {
    Z && Q.exception(e, `Failed to create compression worker`);
  }
}
function am() {
  return typeof __SENTRY_EXCLUDE_REPLAY_WORKER__ > `u` ||
    !__SENTRY_EXCLUDE_REPLAY_WORKER__
    ? qp()
    : ``;
}
function om() {
  try {
    return `sessionStorage` in Wl && !!Wl.sessionStorage;
  } catch {
    return !1;
  }
}
function sm(e) {
  cm(), (e.session = void 0);
}
function cm() {
  if (om())
    try {
      Wl.sessionStorage.removeItem(z);
    } catch {}
}
function lm(e) {
  return e === void 0 ? !1 : Math.random() < e;
}
function um(e) {
  if (om())
    try {
      Wl.sessionStorage.setItem(z, JSON.stringify(e));
    } catch {}
}
function dm(e) {
  let t = Date.now();
  return {
    id: e.id || ve(),
    started: e.started || t,
    lastActivity: e.lastActivity || t,
    segmentId: e.segmentId || 0,
    sampled: e.sampled,
    previousSessionId: e.previousSessionId,
    dirty: e.dirty || !1
  };
}
function fm(e, t) {
  return lm(e) ? `session` : t ? `buffer` : !1;
}
function pm(
  { sessionSampleRate: e, allowBuffering: t, stickySession: n = !1 },
  { previousSessionId: r } = {}
) {
  let i = dm({ sampled: fm(e, t), previousSessionId: r });
  return n && um(i), i;
}
function mm() {
  if (!om()) return null;
  try {
    let e = Wl.sessionStorage.getItem(z);
    if (!e) return null;
    let t = JSON.parse(e);
    return Z && Q.infoTick(`Loading existing session`), dm(t);
  } catch {
    return null;
  }
}
function hm(e, t, n = +new Date()) {
  return e === null || t === void 0 || t < 0 ? !0 : t === 0 ? !1 : e + t <= n;
}
function gm(
  e,
  { maxReplayDuration: t, sessionIdleExpire: n, targetTime: r = Date.now() }
) {
  return hm(e.started, t, r) || hm(e.lastActivity, n, r);
}
function _m(e, { sessionIdleExpire: t, maxReplayDuration: n }) {
  return !(
    !gm(e, { sessionIdleExpire: t, maxReplayDuration: n }) ||
    (e.sampled === `buffer` && e.segmentId === 0)
  );
}
function vm(
  { sessionIdleExpire: e, maxReplayDuration: t, previousSessionId: n },
  r
) {
  let i = r.stickySession && mm();
  return i
    ? _m(i, { sessionIdleExpire: e, maxReplayDuration: t })
      ? (Z &&
          Q.infoTick(
            `Session in sessionStorage is expired, creating new one...`
          ),
        pm(r, { previousSessionId: i.id }))
      : i
    : (Z && Q.infoTick(`Creating new session`),
      pm(r, { previousSessionId: n }));
}
function ym(e) {
  return e.type === J.Custom;
}
function bm(e, t, n) {
  return Cm(e, t) ? (Sm(e, t, n), !0) : !1;
}
function xm(e, t, n) {
  return Cm(e, t) ? Sm(e, t, n) : Promise.resolve(null);
}
async function Sm(e, t, n) {
  let { eventBuffer: r } = e;
  if (!r || (r.waitForCheckout && !n)) return null;
  let i = e.recordingMode === `buffer`;
  try {
    n && i && r.clear(), n && ((r.hasCheckout = !0), (r.waitForCheckout = !1));
    let a = wm(t, e.getOptions().beforeAddRecordingEvent);
    return a ? await r.addEvent(a) : void 0;
  } catch (t) {
    let n = t && t instanceof Qp,
      a = n ? `eventBufferOverflow` : `eventBufferError`,
      o = k();
    if (o) {
      let e = n ? `buffer_overflow` : `internal_sdk_error`;
      o.recordDroppedEvent(e, `replay`);
    }
    if (n && i) return r.clear(), (r.waitForCheckout = !0), null;
    e.handleException(t), await e.stop({ reason: a });
  }
}
function Cm(e, t) {
  if (!e.eventBuffer || e.isPaused() || !e.isEnabled()) return !1;
  let n = $f(t.timestamp);
  return n + e.timeouts.sessionIdlePause < Date.now()
    ? !1
    : n > e.getContext().initialTimestamp + e.getOptions().maxReplayDuration
    ? (Z &&
        Q.infoTick(
          `Skipping event with timestamp ${n} because it is after maxReplayDuration`
        ),
      !1)
    : !0;
}
function wm(e, t) {
  try {
    if (typeof t == `function` && ym(e)) return t(e);
  } catch (e) {
    return (
      Z &&
        Q.exception(
          e,
          "An error occurred in the `beforeAddRecordingEvent` callback, skipping the event..."
        ),
      null
    );
  }
  return e;
}
function Tm(e) {
  return !e.type;
}
function Em(e) {
  return e.type === `transaction`;
}
function Dm(e) {
  return e.type === `replay_event`;
}
function Om(e) {
  return e.type === `feedback`;
}
function km(e) {
  return (t, n) => {
    if (!e.isEnabled() || (!Tm(t) && !Em(t))) return;
    let r = n.statusCode;
    if (!(!r || r < 200 || r >= 300)) {
      if (Em(t)) {
        Am(e, t);
        return;
      }
      jm(e, t);
    }
  };
}
function Am(e, t) {
  let n = e.getContext();
  t.contexts?.trace?.trace_id &&
    n.traceIds.size < 100 &&
    n.traceIds.add(t.contexts.trace.trace_id);
}
function jm(e, t) {
  let n = e.getContext();
  if (
    (t.event_id && n.errorIds.size < 100 && n.errorIds.add(t.event_id),
    e.recordingMode !== `buffer` || !t.tags?.replayId)
  )
    return;
  let { beforeErrorSampling: r } = e.getOptions();
  (typeof r == `function` && !r(t)) ||
    Mc(async () => {
      try {
        await e.sendBufferedReplayOrFlush();
      } catch (t) {
        e.handleException(t);
      }
    });
}
function Mm(e) {
  return t => {
    !e.isEnabled() || !Tm(t) || Nm(e, t);
  };
}
function Nm(e, t) {
  let n = t.exception?.values?.[0]?.value;
  typeof n == `string` &&
    (n.match(
      /(reactjs\.org\/docs\/error-decoder\.html\?invariant=|react\.dev\/errors\/)(418|419|422|423|425)/
    ) ||
      n.match(
        /(does not match server-rendered HTML|Hydration failed because)/i
      )) &&
    tp(e, bp({ category: `replay.hydrate-error`, data: { url: le() } }));
}
function Pm(e) {
  let t = k();
  t && t.on(`beforeAddBreadcrumb`, t => Fm(e, t));
}
function Fm(e, t) {
  if (!e.isEnabled() || !Rm(t)) return;
  let n = Im(t);
  n && tp(e, n);
}
function Im(e) {
  return !Rm(e) ||
    [`fetch`, `xhr`, `sentry.event`, `sentry.transaction`].includes(
      e.category
    ) ||
    e.category.startsWith(`ui.`)
    ? null
    : e.category === `console`
    ? Lm(e)
    : bp(e);
}
function Lm(e) {
  let t = e.data?.arguments;
  if (!Array.isArray(t) || t.length === 0) return bp(e);
  let n = !1,
    r = t.map(e => {
      if (!e) return e;
      if (typeof e == `string`)
        return e.length > Zl ? ((n = !0), `${e.slice(0, Zl)}…`) : e;
      if (typeof e == `object`)
        try {
          let t = $e(e, 7);
          return JSON.stringify(t).length > Zl
            ? ((n = !0), `${JSON.stringify(t, null, 2).slice(0, Zl)}…`)
            : t;
        } catch {}
      return e;
    });
  return bp({
    ...e,
    data: {
      ...e.data,
      arguments: r,
      ...(n ? { _meta: { warnings: [`CONSOLE_ARG_TRUNCATED`] } } : {})
    }
  });
}
function Rm(e) {
  return !!e.category;
}
function zm(e, t) {
  return e.type || !e.exception?.values?.length
    ? !1
    : !!t.originalException?.__rrweb__;
}
function Bm() {
  let e = u().getPropagationContext().dsc;
  e && delete e.replay_id;
  let t = v();
  if (t) {
    let e = te(t);
    delete e.replay_id;
  }
}
function Vm(e) {
  let t = u().getPropagationContext().dsc;
  t && (t.replay_id = e);
  let n = v();
  if (n) {
    let t = te(n);
    t.replay_id = e;
  }
}
function Hm(e, t) {
  e.triggerUserActivity(),
    e.addUpdate(() =>
      t.timestamp
        ? (e.throttledAddEvent({
            type: J.Custom,
            timestamp: t.timestamp * 1e3,
            data: {
              tag: `breadcrumb`,
              payload: {
                timestamp: t.timestamp,
                type: `default`,
                category: `sentry.feedback`,
                data: { feedbackId: t.event_id }
              }
            }
          }),
          !1)
        : !0
    );
}
function Um(e, t) {
  return e.recordingMode !== `buffer` ||
    t.message === V ||
    !t.exception ||
    t.type
    ? !1
    : lm(e.getOptions().errorSampleRate);
}
function Wm(e) {
  return Object.assign(
    (t, n) => {
      if (
        (e.session &&
          _m(e.session, {
            maxReplayDuration: e.getOptions().maxReplayDuration,
            sessionIdleExpire: e.timeouts.sessionIdleExpire
          }) &&
          Bm(),
        !e.isEnabled() || e.isPaused())
      )
        return t;
      if (Dm(t)) return delete t.breadcrumbs, t;
      if (!Tm(t) && !Em(t) && !Om(t)) return t;
      if (!e.checkAndHandleExpiredSession()) return Bm(), t;
      if (Om(t))
        return (
          e.flush(),
          (t.contexts.feedback.replay_id = e.getSessionId()),
          Hm(e, t),
          t
        );
      if (zm(t, n) && !e.getOptions()._experiments.captureExceptions)
        return Z && Q.log(`Ignoring error from rrweb internals`, t), null;
      let r = Um(e, t);
      if (
        ((r || e.recordingMode === `session`) &&
          (t.tags = { ...t.tags, replayId: e.getSessionId() }),
        r && e.recordingMode === `buffer` && e.session?.sampled === `buffer`)
      ) {
        let t = e.session;
        (t.dirty = !0), e.getOptions().stickySession && um(t);
      }
      return t;
    },
    { id: `Replay` }
  );
}
function Gm(e, t) {
  return t.map(({ type: t, start: n, end: r, name: i, data: a }) => {
    let o = e.throttledAddEvent({
      type: J.Custom,
      timestamp: n,
      data: {
        tag: `performanceSpan`,
        payload: {
          op: t,
          description: i,
          startTimestamp: n,
          endTimestamp: r,
          data: a
        }
      }
    });
    return typeof o == `string` ? Promise.resolve(null) : o;
  });
}
function Km(e) {
  let { from: t, to: n } = e,
    r = Date.now() / 1e3;
  return {
    type: `navigation.push`,
    start: r,
    end: r,
    name: n,
    data: { previous: t }
  };
}
function qm(e) {
  return t => {
    if (!e.isEnabled()) return;
    let n = Km(t);
    n !== null &&
      (e.getContext().urls.push(n.name),
      e.triggerUserActivity(),
      e.addUpdate(() => (Gm(e, [n]), !1)));
  };
}
function Jm(e, t) {
  return Z && e.getOptions()._experiments.traceInternals ? !1 : mi(t, k());
}
function Ym(e, t) {
  e.isEnabled() &&
    t !== null &&
    (Jm(e, t.name) || e.addUpdate(() => (Gm(e, [t]), !0)));
}
function Xm(e) {
  if (!e) return;
  let t = new TextEncoder();
  try {
    if (typeof e == `string`) return t.encode(e).length;
    if (e instanceof URLSearchParams) return t.encode(e.toString()).length;
    if (e instanceof FormData) {
      let n = Rc(e);
      return t.encode(n).length;
    }
    if (e instanceof Blob) return e.size;
    if (e instanceof ArrayBuffer) return e.byteLength;
  } catch {}
}
function Zm(e) {
  if (!e) return;
  let t = parseInt(e, 10);
  return isNaN(t) ? void 0 : t;
}
function Qm(e, t) {
  if (!e) return { headers: {}, size: void 0, _meta: { warnings: [t] } };
  let n = { ...e._meta };
  return (n.warnings = [...(n.warnings || []), t]), (e._meta = n), e;
}
function $m(e, t) {
  if (!t) return null;
  let {
    startTimestamp: n,
    endTimestamp: r,
    url: i,
    method: a,
    statusCode: o,
    request: s,
    response: c
  } = t;
  return {
    type: e,
    start: n / 1e3,
    end: r / 1e3,
    name: i,
    data: { method: a, statusCode: o, request: s, response: c }
  };
}
function eh(e) {
  return { headers: {}, size: e, _meta: { warnings: [`URL_SKIPPED`] } };
}
function th(e, t, n) {
  if (!t && Object.keys(e).length === 0) return;
  if (!t) return { headers: e };
  if (!n) return { headers: e, size: t };
  let r = { headers: e, size: t },
    { body: i, warnings: a } = rh(n);
  return (r.body = i), a?.length && (r._meta = { warnings: a }), r;
}
function nh(e, t) {
  return Object.entries(e).reduce((n, [r, i]) => {
    let a = r.toLowerCase();
    return t.includes(a) && e[r] && (n[a] = i), n;
  }, {});
}
function rh(e) {
  if (!e || typeof e != `string`) return { body: e };
  let t = e.length > Xl,
    n = ih(e);
  if (t) {
    let t = e.slice(0, Xl);
    return n
      ? { body: t, warnings: [`MAYBE_JSON_TRUNCATED`] }
      : { body: `${t}…`, warnings: [`TEXT_TRUNCATED`] };
  }
  if (n)
    try {
      return { body: JSON.parse(e) };
    } catch {}
  return { body: e };
}
function ih(e) {
  let t = e[0],
    n = e[e.length - 1];
  return (t === `[` && n === `]`) || (t === `{` && n === `}`);
}
function ah(e, t) {
  return ge(oh(e), t);
}
function oh(e, t = Wl.document.baseURI) {
  if (
    e.startsWith(`http://`) ||
    e.startsWith(`https://`) ||
    e.startsWith(Wl.location.origin)
  )
    return e;
  let n = new URL(e, t);
  if (n.origin !== new URL(t).origin) return e;
  let r = n.href;
  return !e.endsWith(`/`) && r.endsWith(`/`) ? r.slice(0, -1) : r;
}
async function sh(e, t, n) {
  try {
    let r = $m(`resource.fetch`, await lh(e, t, n));
    Ym(n.replay, r);
  } catch (e) {
    Z && Q.exception(e, `Failed to capture fetch breadcrumb`);
  }
}
function ch(e, t) {
  let { input: n, response: r } = t,
    i = Xm(n ? Bc(n) : void 0),
    a = r ? Zm(r.headers.get(`content-length`)) : void 0;
  i !== void 0 && (e.data.request_body_size = i),
    a !== void 0 && (e.data.response_body_size = a);
}
async function lh(e, t, n) {
  let r = Date.now(),
    { startTimestamp: i = r, endTimestamp: a = r } = t,
    {
      url: o,
      method: s,
      status_code: c = 0,
      request_body_size: l,
      response_body_size: u
    } = e.data,
    d = ah(o, n.networkDetailAllowUrls) && !ah(o, n.networkDetailDenyUrls);
  return {
    startTimestamp: i,
    endTimestamp: a,
    url: o,
    method: s,
    statusCode: c,
    request: d ? uh(n, t.input, l) : eh(l),
    response: await dh(d, n, t.response, u)
  };
}
function uh({ networkCaptureBodies: e, networkRequestHeaders: t }, n, r) {
  let i = n ? hh(n, t) : {};
  if (!e) return th(i, r, void 0);
  let [a, o] = zc(Bc(n), Q),
    s = th(i, r, a);
  return o ? Qm(s, o) : s;
}
async function dh(
  e,
  { networkCaptureBodies: t, networkResponseHeaders: n },
  r,
  i
) {
  if (!e && i !== void 0) return eh(i);
  let a = r ? mh(r.headers, n) : {};
  if (!r || (!t && i !== void 0)) return th(a, i, void 0);
  let [o, s] = await ph(r),
    c = fh(o, {
      networkCaptureBodies: t,
      responseBodySize: i,
      captureDetails: e,
      headers: a
    });
  return s ? Qm(c, s) : c;
}
function fh(
  e,
  {
    networkCaptureBodies: t,
    responseBodySize: n,
    captureDetails: r,
    headers: i
  }
) {
  try {
    let a = e?.length && n === void 0 ? Xm(e) : n;
    return r ? (t ? th(i, a, e) : th(i, a, void 0)) : eh(a);
  } catch (e) {
    return (
      Z && Q.exception(e, `Failed to serialize response body`), th(i, n, void 0)
    );
  }
}
async function ph(e) {
  let t = _h(e);
  if (!t) return [void 0, `BODY_PARSE_ERROR`];
  try {
    return [await vh(t)];
  } catch (e) {
    return e instanceof Error && e.message.indexOf(`Timeout`) > -1
      ? (Z && Q.warn(`Parsing text body from response timed out`),
        [void 0, `BODY_PARSE_TIMEOUT`])
      : (Z && Q.exception(e, `Failed to get text body from response`),
        [void 0, `BODY_PARSE_ERROR`]);
  }
}
function mh(e, t) {
  let n = {};
  return (
    t.forEach(t => {
      e.get(t) && (n[t] = e.get(t));
    }),
    n
  );
}
function hh(e, t) {
  return e.length === 1 && typeof e[0] != `string`
    ? gh(e[0], t)
    : e.length === 2
    ? gh(e[1], t)
    : {};
}
function gh(e, t) {
  if (!e) return {};
  let n = e.headers;
  return n
    ? n instanceof Headers
      ? mh(n, t)
      : Array.isArray(n)
      ? {}
      : nh(n, t)
    : {};
}
function _h(e) {
  try {
    return e.clone();
  } catch (e) {
    Z && Q.exception(e, `Failed to clone response body`);
  }
}
function vh(e) {
  return new Promise((t, n) => {
    let r = Mc(
      () => n(Error(`Timeout while trying to read response body`)),
      500
    );
    yh(e)
      .then(
        e => t(e),
        e => n(e)
      )
      .finally(() => clearTimeout(r));
  });
}
async function yh(e) {
  return await e.text();
}
async function bh(e, t, n) {
  try {
    let r = $m(`resource.xhr`, Sh(e, t, n));
    Ym(n.replay, r);
  } catch (e) {
    Z && Q.exception(e, `Failed to capture xhr breadcrumb`);
  }
}
function xh(e, t) {
  let { xhr: n, input: r } = t;
  if (!n) return;
  let i = Xm(r),
    a = n.getResponseHeader(`content-length`)
      ? Zm(n.getResponseHeader(`content-length`))
      : Th(n.response, n.responseType);
  i !== void 0 && (e.data.request_body_size = i),
    a !== void 0 && (e.data.response_body_size = a);
}
function Sh(e, t, n) {
  let r = Date.now(),
    { startTimestamp: i = r, endTimestamp: a = r, input: o, xhr: s } = t,
    {
      url: c,
      method: l,
      status_code: u = 0,
      request_body_size: d,
      response_body_size: f
    } = e.data;
  if (!c) return null;
  if (!s || !ah(c, n.networkDetailAllowUrls) || ah(c, n.networkDetailDenyUrls))
    return {
      startTimestamp: i,
      endTimestamp: a,
      url: c,
      method: l,
      statusCode: u,
      request: eh(d),
      response: eh(f)
    };
  let p = s[Nc],
    m = p ? nh(p.request_headers, n.networkRequestHeaders) : {},
    h = nh(Vc(s), n.networkResponseHeaders),
    [g, _] = n.networkCaptureBodies ? zc(o, Q) : [void 0],
    [v, y] = n.networkCaptureBodies ? Ch(s) : [void 0],
    b = th(m, d, g),
    x = th(h, f, v);
  return {
    startTimestamp: i,
    endTimestamp: a,
    url: c,
    method: l,
    statusCode: u,
    request: _ ? Qm(b, _) : b,
    response: y ? Qm(x, y) : x
  };
}
function Ch(e) {
  let t = [];
  try {
    return [e.responseText];
  } catch (e) {
    t.push(e);
  }
  try {
    return wh(e.response, e.responseType);
  } catch (e) {
    t.push(e);
  }
  return Z && Q.warn(`Failed to get xhr response body`, ...t), [void 0];
}
function wh(e, t) {
  try {
    if (typeof e == `string`) return [e];
    if (e instanceof Document) return [e.body.outerHTML];
    if (t === `json` && e && typeof e == `object`) return [JSON.stringify(e)];
    if (!e) return [void 0];
  } catch (t) {
    return (
      Z && Q.exception(t, `Failed to serialize body`, e),
      [void 0, `BODY_PARSE_ERROR`]
    );
  }
  return (
    Z && Q.log(`Skipping network body because of body type`, e),
    [void 0, `UNPARSEABLE_BODY_TYPE`]
  );
}
function Th(e, t) {
  try {
    return Xm(
      t === `json` && e && typeof e == `object` ? JSON.stringify(e) : e
    );
  } catch {
    return;
  }
}
function Eh(e) {
  let t = k();
  try {
    let {
        networkDetailAllowUrls: n,
        networkDetailDenyUrls: r,
        networkCaptureBodies: i,
        networkRequestHeaders: a,
        networkResponseHeaders: o
      } = e.getOptions(),
      s = {
        replay: e,
        networkDetailAllowUrls: n,
        networkDetailDenyUrls: r,
        networkCaptureBodies: i,
        networkRequestHeaders: a,
        networkResponseHeaders: o
      };
    t && t.on(`beforeAddBreadcrumb`, (e, t) => Dh(s, e, t));
  } catch {}
}
function Dh(e, t, n) {
  if (t.data)
    try {
      Oh(t) && Ah(n) && (xh(t, n), bh(t, n, e)),
        kh(t) && jh(n) && (ch(t, n), sh(t, n, e));
    } catch (e) {
      Z && Q.exception(e, `Error when enriching network breadcrumb`);
    }
}
function Oh(e) {
  return e.category === `xhr`;
}
function kh(e) {
  return e.category === `fetch`;
}
function Ah(e) {
  return e?.xhr;
}
function jh(e) {
  return e?.input !== void 0;
}
function Mh(e) {
  let t = k();
  yc(wp(e)),
    Ec(qm(e)),
    Pm(e),
    Eh(e),
    wt(Wm(e)),
    t &&
      (t.on(`beforeSendEvent`, Mm(e)),
      t.on(`afterSendEvent`, km(e)),
      t.on(`createDsc`, t => {
        let n = e.getSessionId();
        n &&
          e.isEnabled() &&
          e.recordingMode === `session` &&
          e.checkAndHandleExpiredSession() &&
          (t.replay_id = n);
      }),
      t.on(`spanStart`, t => {
        e.lastActiveSpan = t;
      }),
      t.on(`spanEnd`, t => {
        e.lastActiveSpan = t;
      }),
      t.on(`beforeSendFeedback`, async (t, n) => {
        let r = e.getSessionId();
        n?.includeReplay &&
          e.isEnabled() &&
          r &&
          t.contexts?.feedback &&
          (t.contexts.feedback.source === `api` &&
            (await e.sendBufferedReplayOrFlush()),
          (t.contexts.feedback.replay_id = r));
      }),
      t.on(`openFeedbackWidget`, async () => {
        await e.sendBufferedReplayOrFlush();
      }));
}
async function Nh(e) {
  try {
    return Promise.all(Gm(e, [Ph(Wl.performance.memory)]));
  } catch {
    return [];
  }
}
function Ph(e) {
  let { jsHeapSizeLimit: t, totalJSHeapSize: n, usedJSHeapSize: r } = e,
    i = Date.now() / 1e3;
  return {
    type: `memory`,
    name: `memory`,
    start: i,
    end: i,
    data: {
      memory: { jsHeapSizeLimit: t, totalJSHeapSize: n, usedJSHeapSize: r }
    }
  };
}
function Fh(e, t, n) {
  return wi(e, t, { ...n, setTimeoutImpl: Mc });
}
var Ih = l.navigator;
function Lh() {
  return /iPhone|iPad|iPod/i.test(Ih?.userAgent ?? ``) ||
    (/Macintosh/i.test(Ih?.userAgent ?? ``) &&
      Ih?.maxTouchPoints &&
      Ih?.maxTouchPoints > 1)
    ? { sampling: { mousemove: !1 } }
    : {};
}
function Rh(e) {
  let t = !1;
  return (n, r) => {
    if (!e.checkAndHandleExpiredSession()) {
      Z && Q.warn(`Received replay event after session expired.`);
      return;
    }
    let i = r || !t;
    (t = !0),
      zh(n),
      e.clickDetector && _p(e.clickDetector, n),
      e.addUpdate(() => {
        if (
          (e.recordingMode === `buffer` && i && e.setInitialState(),
          !bm(e, n, i))
        )
          return !0;
        if (!i) return !1;
        let t = e.session;
        if (
          (Vh(e, i),
          e.recordingMode === `buffer` && t && e.eventBuffer && !t.dirty)
        ) {
          let n = e.eventBuffer.getEarliestTimestamp();
          n &&
            (Z &&
              Q.log(
                `Updating session start time to earliest event in buffer to ${new Date(
                  n
                )}`
              ),
            (t.started = n),
            e.getOptions().stickySession && um(t));
        }
        return (
          t?.previousSessionId || (e.recordingMode === `session` && e.flush()),
          !0
        );
      });
  };
}
function zh(e) {
  let t = e.data;
  if (
    !(
      e.type !== J.IncrementalSnapshot ||
      !t ||
      typeof t != `object` ||
      !(`source` in t) ||
      t.source !== Y.Mutation ||
      !(`attributes` in t) ||
      !Array.isArray(t.attributes)
    )
  )
    for (let e of t.attributes) {
      let t = qf.mirror.getNode(e.id),
        n = t && qf.mirror.getMeta(t);
      if (n?.type === xp.Element)
        for (let [t, r] of Object.entries(e.attributes))
          r === null ? delete n.attributes[t] : (n.attributes[t] = r);
    }
}
function Bh(e) {
  let t = e.getOptions();
  return {
    type: J.Custom,
    timestamp: Date.now(),
    data: {
      tag: `options`,
      payload: {
        shouldRecordCanvas: e.isRecordingCanvas(),
        sessionSampleRate: t.sessionSampleRate,
        errorSampleRate: t.errorSampleRate,
        useCompressionOption: t.useCompression,
        blockAllMedia: t.blockAllMedia,
        maskAllText: t.maskAllText,
        maskAllInputs: t.maskAllInputs,
        useCompression: e.eventBuffer ? e.eventBuffer.type === `worker` : !1,
        networkDetailHasUrls: t.networkDetailAllowUrls.length > 0,
        networkCaptureBodies: t.networkCaptureBodies,
        networkRequestHasHeaders: t.networkRequestHeaders.length > 0,
        networkResponseHasHeaders: t.networkResponseHeaders.length > 0
      }
    }
  };
}
function Vh(e, t) {
  !t || e.session?.segmentId !== 0 || bm(e, Bh(e), !1);
}
function Hh(e) {
  if (!e) return null;
  try {
    return e.nodeType === e.ELEMENT_NODE ? e : e.parentElement;
  } catch {
    return null;
  }
}
function Uh(e, t, n, r) {
  return Mt(pe(e, tt(e), r, n), [
    [{ type: `replay_event` }, e],
    [
      {
        type: `replay_recording`,
        length:
          typeof t == `string` ? new TextEncoder().encode(t).length : t.length
      },
      t
    ]
  ]);
}
function Wh({ recordingData: e, headers: t }) {
  let n,
    r = `${JSON.stringify(t)}
`;
  if (typeof e == `string`) n = `${r}${e}`;
  else {
    let t = new TextEncoder().encode(r);
    (n = new Uint8Array(t.length + e.length)), n.set(t), n.set(e, t.length);
  }
  return n;
}
async function Gh({ client: e, scope: t, replayId: n, event: r }) {
  let i = {
    event_id: n,
    integrations:
      typeof e._integrations == `object` &&
      e._integrations !== null &&
      !Array.isArray(e._integrations)
        ? Object.keys(e._integrations)
        : void 0
  };
  e.emit(`preprocessEvent`, r, i);
  let a = await Ie(e.getOptions(), r, i, t, e, Nt());
  if (!a) return null;
  e.emit(`postprocessEvent`, a, i), (a.platform = a.platform || `javascript`);
  let { name: o, version: s, settings: c } = e.getSdkMetadata()?.sdk || {};
  return (
    (a.sdk = {
      ...a.sdk,
      name: o || `sentry.javascript.unknown`,
      version: s || `0.0.0`,
      settings: c
    }),
    a
  );
}
async function Kh({
  recordingData: e,
  replayId: t,
  segmentId: n,
  eventContext: r,
  timestamp: i,
  session: a
}) {
  let o = Wh({ recordingData: e, headers: { segment_id: n } }),
    { urls: s, errorIds: c, traceIds: l, initialTimestamp: d } = r,
    f = k(),
    p = u(),
    m = f?.getTransport(),
    h = f?.getDsn();
  if (!f || !m || !h || !a.sampled) return Promise.resolve({});
  let g = await Gh({
    scope: p,
    client: f,
    replayId: t,
    event: {
      type: B,
      replay_start_timestamp: d / 1e3,
      timestamp: i / 1e3,
      error_ids: c,
      trace_ids: l,
      urls: s,
      replay_id: t,
      segment_id: n,
      replay_type: a.sampled
    }
  });
  if (!g)
    return (
      f.recordDroppedEvent(`event_processor`, `replay`),
      Z && Q.log("An event processor returned `null`, will not send event."),
      Promise.resolve({})
    );
  delete g.sdkProcessingMetadata;
  let _ = Uh(g, o, h, f.getOptions().tunnel),
    v;
  try {
    v = await m.send(_);
  } catch (e) {
    let t = Error(V);
    try {
      t.cause = e;
    } catch {}
    throw t;
  }
  let y = Br({}, v);
  if (zr(y, `replay`)) throw new Jh(y);
  if (
    typeof v.statusCode == `number` &&
    (v.statusCode < 200 || v.statusCode >= 300)
  )
    throw new qh(v.statusCode);
  return v;
}
var qh = class extends Error {
    constructor(e) {
      super(`Transport returned status code ${e}`);
    }
  },
  Jh = class extends Error {
    constructor(e) {
      super(`Rate limit hit`), (this.rateLimits = e);
    }
  },
  Yh = class extends Error {
    constructor() {
      super(`Session is too long, not sending replay`);
    }
  };
async function Xh(e, t = { count: 0, interval: Jl }) {
  let { recordingData: n, onError: r } = e;
  if (n.length)
    try {
      return await Kh(e), !0;
    } catch (n) {
      if (n instanceof qh || n instanceof Jh) throw n;
      if ((xt(`Replays`, { _retryCount: t.count }), r && r(n), t.count >= Yl)) {
        let e = Error(`${V} - max retries exceeded`);
        try {
          e.cause = n;
        } catch {}
        throw e;
      }
      return (
        (t.interval *= ++t.count),
        new Promise((n, r) => {
          Mc(async () => {
            try {
              await Xh(e, t), n(!0);
            } catch (e) {
              r(e);
            }
          }, t.interval);
        })
      );
    }
}
var Zh = `__THROTTLED`,
  Qh = `__SKIPPED`;
function $h(e, t, n) {
  let r = new Map(),
    i = e => {
      let t = e - n;
      r.forEach((e, n) => {
        n < t && r.delete(n);
      });
    },
    a = () => [...r.values()].reduce((e, t) => e + t, 0),
    o = !1;
  return (...n) => {
    let s = Math.floor(Date.now() / 1e3);
    if ((i(s), a() >= t)) {
      let e = o;
      return (o = !0), e ? Qh : Zh;
    }
    o = !1;
    let c = r.get(s) || 0;
    return r.set(s, c + 1), e(...n);
  };
}
var eg = class {
  constructor({ options: e, recordingOptions: t }) {
    (this.eventBuffer = null),
      (this.performanceEntries = []),
      (this.replayPerformanceEntries = []),
      (this.recordingMode = `session`),
      (this.timeouts = { sessionIdlePause: H, sessionIdleExpire: U }),
      (this._lastActivity = Date.now()),
      (this._isEnabled = !1),
      (this._isPaused = !1),
      (this._requiresManualStart = !1),
      (this._hasInitializedCoreListeners = !1),
      (this._context = {
        errorIds: new Set(),
        traceIds: new Set(),
        urls: [],
        initialTimestamp: Date.now(),
        initialUrl: ``
      }),
      (this._recordingOptions = t),
      (this._options = e),
      (this._debouncedFlush = Fh(
        () => this._flush(),
        this._options.flushMinDelay,
        { maxWait: this._options.flushMaxDelay }
      )),
      (this._throttledAddEvent = $h((e, t) => xm(this, e, t), 300, 5));
    let {
        slowClickTimeout: n,
        slowClickIgnoreSelectors: r
      } = this.getOptions(),
      i = n
        ? {
            threshold: Math.min(Ql, n),
            timeout: n,
            scrollTimeout: $l,
            ignoreSelector: r ? r.join(`,`) : ``
          }
        : void 0;
    if ((i && (this.clickDetector = new fp(this, i)), Z)) {
      let t = e._experiments;
      Q.setConfig({
        captureExceptions: !!t.captureExceptions,
        traceInternals: !!t.traceInternals
      });
    }
    (this._handleVisibilityChange = () => {
      Wl.document.visibilityState === `visible`
        ? this._doChangeToForegroundTasks()
        : this._doChangeToBackgroundTasks();
    }),
      (this._handleWindowBlur = () => {
        let e = bp({ category: `ui.blur` });
        this._doChangeToBackgroundTasks(e);
      }),
      (this._handleWindowFocus = () => {
        let e = bp({ category: `ui.focus` });
        this._doChangeToForegroundTasks(e);
      }),
      (this._handleKeyboardEvent = e => {
        kp(this, e);
      });
  }
  getContext() {
    return this._context;
  }
  isEnabled() {
    return this._isEnabled;
  }
  isPaused() {
    return this._isPaused;
  }
  isRecordingCanvas() {
    return !!this._canvas;
  }
  getOptions() {
    return this._options;
  }
  handleException(e) {
    Z && Q.exception(e), this._options.onError && this._options.onError(e);
  }
  initializeSampling(e) {
    let { errorSampleRate: t, sessionSampleRate: n } = this._options,
      r = t <= 0 && n <= 0;
    if (((this._requiresManualStart = r), !r)) {
      if ((this._initializeSessionForSampling(e), !this.session)) {
        Z && Q.exception(Error(`Unable to initialize and create session`));
        return;
      }
      this.session.sampled !== !1 &&
        ((this.recordingMode =
          this.session.sampled === `buffer` && this.session.segmentId === 0
            ? `buffer`
            : `session`),
        Z && Q.infoTick(`Starting replay in ${this.recordingMode} mode`),
        this._initializeRecording());
    }
  }
  start() {
    if (this._isEnabled && this.recordingMode === `session`) {
      Z && Q.log(`Recording is already in progress`);
      return;
    }
    if (this._isEnabled && this.recordingMode === `buffer`) {
      Z && Q.log("Buffering is in progress, call `flush()` to save the replay");
      return;
    }
    Z && Q.infoTick(`Starting replay in session mode`),
      this._updateUserActivity();
    let e = vm(
      {
        maxReplayDuration: this._options.maxReplayDuration,
        sessionIdleExpire: this.timeouts.sessionIdleExpire
      },
      {
        stickySession: this._options.stickySession,
        sessionSampleRate: 1,
        allowBuffering: !1
      }
    );
    (this.session = e),
      (this.recordingMode = `session`),
      this._initializeRecording();
  }
  startBuffering() {
    if (this._isEnabled) {
      Z && Q.log("Buffering is in progress, call `flush()` to save the replay");
      return;
    }
    Z && Q.infoTick(`Starting replay in buffer mode`);
    let e = vm(
      {
        sessionIdleExpire: this.timeouts.sessionIdleExpire,
        maxReplayDuration: this._options.maxReplayDuration
      },
      {
        stickySession: this._options.stickySession,
        sessionSampleRate: 0,
        allowBuffering: !0
      }
    );
    (this.session = e),
      (this.recordingMode = `buffer`),
      this._initializeRecording();
  }
  startRecording() {
    try {
      let e = this._canvas;
      this._stopRecording = qf({
        ...this._recordingOptions,
        ...(this.recordingMode === `buffer`
          ? { checkoutEveryNms: ql }
          : this._options._experiments.continuousCheckout && {
              checkoutEveryNms: Math.max(
                36e4,
                this._options._experiments.continuousCheckout
              )
            }),
        emit: Rh(this),
        ...Lh(),
        onMutation: this._onMutationHandler.bind(this),
        ...(e
          ? {
              recordCanvas: e.recordCanvas,
              getCanvasManager: e.getCanvasManager,
              sampling: e.sampling,
              dataURLOptions: e.dataURLOptions
            }
          : {})
      });
    } catch (e) {
      this.handleException(e);
    }
  }
  stopRecording() {
    try {
      return (this._stopRecording &&= (this._stopRecording(), void 0)), !0;
    } catch (e) {
      return this.handleException(e), !1;
    }
  }
  async stop({ forceFlush: e = !1, reason: t } = {}) {
    if (!this._isEnabled) return;
    (this._isEnabled = !1), (this.recordingMode = `buffer`);
    let n = t ?? `manual`;
    k()?.emit(`replayEnd`, { sessionId: this.session?.id, reason: n });
    try {
      Z && Q.log(`Stopping Replay triggered by ${n}`),
        Bm(),
        this._removeListeners(),
        this.stopRecording(),
        this._debouncedFlush.cancel(),
        e && (await this._flush({ force: !0 })),
        this.eventBuffer?.destroy(),
        (this.eventBuffer = null),
        sm(this);
    } catch (e) {
      this.handleException(e);
    }
  }
  pause() {
    this._isPaused ||
      ((this._isPaused = !0),
      this.stopRecording(),
      Z && Q.log(`Pausing replay`));
  }
  resume() {
    !this._isPaused ||
      !this._checkSession() ||
      ((this._isPaused = !1),
      this.startRecording(),
      Z && Q.log(`Resuming replay`));
  }
  async sendBufferedReplayOrFlush({ continueRecording: e = !0 } = {}) {
    if (this.recordingMode === `session`) return this.flushImmediate();
    let t = Date.now();
    Z && Q.log(`Converting buffer to session`), await this.flushImmediate();
    let n = this.stopRecording();
    !e ||
      !n ||
      (this.recordingMode !== `session` &&
        ((this.recordingMode = `session`),
        this.session &&
          ((this.session.dirty = !1),
          this._updateUserActivity(t),
          this._updateSessionActivity(t),
          this._maybeSaveSession()),
        this.startRecording()));
  }
  addUpdate(e) {
    let t = e();
    this.recordingMode === `buffer` ||
      !this._isEnabled ||
      (t !== !0 && this._debouncedFlush());
  }
  triggerUserActivity() {
    if ((this._updateUserActivity(), !this._stopRecording)) {
      if (!this._checkSession()) return;
      this.resume();
      return;
    }
    this.checkAndHandleExpiredSession(), this._updateSessionActivity();
  }
  updateUserActivity() {
    this._updateUserActivity(), this._updateSessionActivity();
  }
  conditionalFlush() {
    return this.recordingMode === `buffer`
      ? Promise.resolve()
      : this.flushImmediate();
  }
  flush() {
    return this._debouncedFlush();
  }
  flushImmediate() {
    return this._debouncedFlush(), this._debouncedFlush.flush();
  }
  cancelFlush() {
    this._debouncedFlush.cancel();
  }
  getSessionId(e) {
    if (!(e && this.session?.sampled === !1)) return this.session?.id;
  }
  checkAndHandleExpiredSession() {
    if (
      this._lastActivity &&
      hm(this._lastActivity, this.timeouts.sessionIdlePause) &&
      this.session?.sampled === `session`
    ) {
      this.pause();
      return;
    }
    return !!this._checkSession();
  }
  setInitialState() {
    let e = `${Wl.location.pathname}${Wl.location.hash}${Wl.location.search}`,
      t = `${Wl.location.origin}${e}`;
    (this.performanceEntries = []),
      (this.replayPerformanceEntries = []),
      this._clearContext(),
      (this._context.initialUrl = t),
      (this._context.initialTimestamp = Date.now()),
      this._context.urls.push(t);
  }
  throttledAddEvent(e, t) {
    let n = this._throttledAddEvent(e, t);
    if (n === Zh) {
      let e = bp({ category: `replay.throttled` });
      this.addUpdate(
        () =>
          !bm(this, {
            type: Qf,
            timestamp: e.timestamp || 0,
            data: { tag: `breadcrumb`, payload: e, metric: !0 }
          })
      );
    }
    return n;
  }
  getCurrentRoute() {
    let e = this.lastActiveSpan || v(),
      t = e && he(e),
      n = ((t && A(t).data) || {})[Me];
    if (!(!t || !n || ![`route`, `custom`].includes(n)))
      return A(t).description;
  }
  _initializeRecording() {
    this.setInitialState(),
      this._updateSessionActivity(),
      (this.eventBuffer = rm({
        useCompression: this._options.useCompression,
        workerUrl: this._options.workerUrl
      })),
      this._removeListeners(),
      this._addListeners(),
      (this._isEnabled = !0),
      (this._isPaused = !1),
      this.session &&
        k()?.emit(`replayStart`, {
          sessionId: this.session.id,
          recordingMode: this.recordingMode
        }),
      this.startRecording(),
      this.recordingMode === `session` && this.session && Vm(this.session.id);
  }
  _initializeSessionForSampling(e) {
    let t = this._options.errorSampleRate > 0,
      n = vm(
        {
          sessionIdleExpire: this.timeouts.sessionIdleExpire,
          maxReplayDuration: this._options.maxReplayDuration,
          previousSessionId: e
        },
        {
          stickySession: this._options.stickySession,
          sessionSampleRate: this._options.sessionSampleRate,
          allowBuffering: t
        }
      );
    this.session = n;
  }
  _checkSession() {
    if (!this.session) return !1;
    let e = this.session;
    return _m(e, {
      sessionIdleExpire: this.timeouts.sessionIdleExpire,
      maxReplayDuration: this._options.maxReplayDuration
    })
      ? (this._refreshSession(e), !1)
      : !0;
  }
  async _refreshSession(e) {
    this._isEnabled &&
      (await this.stop({ reason: `sessionExpired` }),
      this.initializeSampling(e.id));
  }
  _addListeners() {
    try {
      Wl.document.addEventListener(
        `visibilitychange`,
        this._handleVisibilityChange
      ),
        Wl.addEventListener(`blur`, this._handleWindowBlur),
        Wl.addEventListener(`focus`, this._handleWindowFocus),
        Wl.addEventListener(`keydown`, this._handleKeyboardEvent),
        this.clickDetector && this.clickDetector.addListeners(),
        (this._hasInitializedCoreListeners ||= (Mh(this), !0));
    } catch (e) {
      this.handleException(e);
    }
    this._performanceCleanupCallback = Gp(this);
  }
  _removeListeners() {
    try {
      Wl.document.removeEventListener(
        `visibilitychange`,
        this._handleVisibilityChange
      ),
        Wl.removeEventListener(`blur`, this._handleWindowBlur),
        Wl.removeEventListener(`focus`, this._handleWindowFocus),
        Wl.removeEventListener(`keydown`, this._handleKeyboardEvent),
        this.clickDetector && this.clickDetector.removeListeners(),
        this._performanceCleanupCallback && this._performanceCleanupCallback();
    } catch (e) {
      this.handleException(e);
    }
  }
  _doChangeToBackgroundTasks(e) {
    if (this.session) {
      if (
        _m(this.session, {
          maxReplayDuration: this._options.maxReplayDuration,
          sessionIdleExpire: this.timeouts.sessionIdleExpire
        })
      ) {
        Bm();
        return;
      }
      e && this._createCustomBreadcrumb(e), this.conditionalFlush();
    }
  }
  _doChangeToForegroundTasks(e) {
    if (this.session) {
      if (!this.checkAndHandleExpiredSession()) {
        Z && Q.log(`Document has become active, but session has expired`);
        return;
      }
      e && this._createCustomBreadcrumb(e);
    }
  }
  _updateUserActivity(e = Date.now()) {
    this._lastActivity = e;
  }
  _updateSessionActivity(e = Date.now()) {
    this.session && ((this.session.lastActivity = e), this._maybeSaveSession());
  }
  _createCustomBreadcrumb(e) {
    this.addUpdate(() => {
      this.throttledAddEvent({
        type: J.Custom,
        timestamp: e.timestamp || 0,
        data: { tag: `breadcrumb`, payload: e }
      });
    });
  }
  _addPerformanceEntries() {
    let e = Pp(this.performanceEntries).concat(this.replayPerformanceEntries);
    if (
      ((this.performanceEntries = []),
      (this.replayPerformanceEntries = []),
      this._requiresManualStart)
    ) {
      let t = this._context.initialTimestamp / 1e3;
      e = e.filter(e => e.start >= t);
    }
    return Promise.all(Gm(this, e));
  }
  _clearContext() {
    this._context.errorIds.clear(),
      this._context.traceIds.clear(),
      (this._context.urls = []);
  }
  _updateInitialTimestampFromEventBuffer() {
    let { session: e, eventBuffer: t } = this;
    if (!e || !t || this._requiresManualStart || e.segmentId) return;
    let n = t.getEarliestTimestamp();
    n &&
      n < this._context.initialTimestamp &&
      (this._context.initialTimestamp = n);
  }
  _popEventContext() {
    let e = {
      initialTimestamp: this._context.initialTimestamp,
      initialUrl: this._context.initialUrl,
      errorIds: Array.from(this._context.errorIds),
      traceIds: Array.from(this._context.traceIds),
      urls: this._context.urls
    };
    return this._clearContext(), e;
  }
  async _runFlush() {
    let e = this.getSessionId();
    if (!this.session || !this.eventBuffer || !e) {
      Z && Q.error(`No session or eventBuffer found to flush.`);
      return;
    }
    if (
      (await this._addPerformanceEntries(),
      this.eventBuffer?.hasEvents &&
        (await Nh(this), this.eventBuffer && e === this.getSessionId()))
    )
      try {
        this._updateInitialTimestampFromEventBuffer();
        let t = Date.now();
        if (
          t - this._context.initialTimestamp >
          this._options.maxReplayDuration + 3e4
        )
          throw new Yh();
        let n = this._popEventContext(),
          r = this.session.segmentId++;
        this._maybeSaveSession(),
          await Xh({
            replayId: e,
            recordingData: await this.eventBuffer.finish(),
            segmentId: r,
            eventContext: n,
            session: this.session,
            timestamp: t,
            onError: e => this.handleException(e)
          });
      } catch (e) {
        this.handleException(e), this.stop({ reason: `sendError` });
        let t = k();
        if (t) {
          let n;
          (n =
            e instanceof Jh
              ? `ratelimit_backoff`
              : e instanceof Yh
              ? `invalid`
              : `send_error`),
            t.recordDroppedEvent(n, `replay`);
        }
      }
  }
  async _flush({ force: e = !1 } = {}) {
    if (!this._isEnabled && !e) return;
    if (!this.checkAndHandleExpiredSession()) {
      Z && Q.error(`Attempting to finish replay event after session expired.`);
      return;
    }
    if (!this.session) return;
    let t = this.session.started,
      n = Date.now() - t;
    this._debouncedFlush.cancel();
    let r = n < this._options.minReplayDuration,
      i = n > this._options.maxReplayDuration + 5e3;
    if (r || i) {
      Z &&
        Q.log(
          `Session duration (${Math.floor(n / 1e3)}s) is too ${
            r ? `short` : `long`
          }, not sending replay.`
        ),
        r && this._debouncedFlush();
      return;
    }
    let a = this.eventBuffer;
    a &&
      this.session.segmentId === 0 &&
      !a.hasCheckout &&
      Z &&
      Q.log(`Flushing initial segment without checkout.`);
    let o = !!this._flushLock;
    this._flushLock ||= this._runFlush();
    try {
      await this._flushLock;
    } catch (e) {
      this.handleException(e);
    } finally {
      (this._flushLock = void 0), o && this._debouncedFlush();
    }
  }
  _maybeSaveSession() {
    this.session && this._options.stickySession && um(this.session);
  }
  _onMutationHandler(e) {
    let { ignoreMutations: t } = this._options._experiments;
    if (
      t?.length &&
      e.some(e => {
        let n = Hh(e.target),
          r = t.join(`,`);
        return n?.matches(r);
      })
    )
      return !1;
    let n = e.length,
      r = this._options.mutationLimit,
      i = this._options.mutationBreadcrumbLimit,
      a = r && n > r;
    if (n > i || a) {
      let e = bp({
        category: `replay.mutations`,
        data: { count: n, limit: a }
      });
      this._createCustomBreadcrumb(e);
    }
    return a
      ? (this.stop({
          reason: `mutationLimit`,
          forceFlush: this.recordingMode === `session`
        }),
        !1)
      : !0;
  }
};
function tg(e, t) {
  return [...e, ...t].join(`,`);
}
function ng({ mask: e, unmask: t, block: n, unblock: r, ignore: i }) {
  return {
    maskTextSelector: tg(e, [`.sentry-mask`, `[data-sentry-mask]`]),
    unmaskTextSelector: tg(t, []),
    blockSelector: tg(n, [
      `.sentry-block`,
      `[data-sentry-block]`,
      `base`,
      `iframe[srcdoc]:not([src])`
    ]),
    unblockSelector: tg(r, []),
    ignoreSelector: tg(i, [
      `.sentry-ignore`,
      `[data-sentry-ignore]`,
      `input[type="file"]`
    ])
  };
}
function rg({
  el: e,
  key: t,
  maskAttributes: n,
  maskAllText: r,
  privacyOptions: i,
  value: a
}) {
  if (i.unmaskTextSelector && e.matches(i.unmaskTextSelector)) return a;
  let o = n.includes(t),
    s =
      r &&
      t === `value` &&
      e.tagName === `INPUT` &&
      [`submit`, `button`].includes(e.getAttribute(`type`) || ``);
  return o || s ? a.replace(/[\S]/g, `*`) : a;
}
var ig = `img,image,svg,video,object,picture,embed,map,audio,link[rel="icon"],link[rel="apple-touch-icon"]`,
  ag = [`content-length`, `content-type`, `accept`],
  og = Symbol.for(`sentry__originalRequestBody`),
  sg = !1,
  cg = !1;
function lg() {
  if (typeof Request > `u` || cg) return;
  let e = Request;
  try {
    let t = function(t, n) {
      let r = new e(t, n);
      return n?.body != null && (r[og] = n.body), r;
    };
    (t.prototype = e.prototype), (l.Request = t), (cg = !0);
  } catch {}
}
var ug = e => new dg(e),
  dg = class {
    constructor({
      flushMinDelay: e = Gl,
      flushMaxDelay: t = Kl,
      minReplayDuration: n = tu,
      maxReplayDuration: r = ru,
      stickySession: i = !0,
      useCompression: a = !0,
      workerUrl: o,
      _experiments: s = {},
      maskAllText: c = !0,
      maskAllInputs: l = !0,
      blockAllMedia: u = !0,
      mutationBreadcrumbLimit: d = 750,
      mutationLimit: f = 1e4,
      slowClickTimeout: p = 7e3,
      slowClickIgnoreSelectors: m = [],
      networkDetailAllowUrls: h = [],
      networkDetailDenyUrls: g = [],
      networkCaptureBodies: _ = !0,
      networkRequestHeaders: v = [],
      networkResponseHeaders: y = [],
      mask: b = [],
      maskAttributes: x = [`title`, `placeholder`, `aria-label`],
      unmask: S = [],
      block: C = [],
      unblock: ee = [],
      ignore: w = [],
      maskFn: te,
      beforeAddRecordingEvent: ne,
      beforeErrorSampling: re,
      onError: ie,
      attachRawBodyFromRequest: ae = !1
    } = {}) {
      this.name = `Replay`;
      let oe = ng({ mask: b, unmask: S, block: C, unblock: ee, ignore: w });
      if (
        ((this._recordingOptions = {
          maskAllInputs: l,
          maskAllText: c,
          maskInputOptions: { password: !0 },
          maskTextFn: te,
          maskInputFn: te,
          maskAttributeFn: (e, t, n) =>
            rg({
              maskAttributes: x,
              maskAllText: c,
              privacyOptions: oe,
              key: e,
              value: t,
              el: n
            }),
          ...oe,
          slimDOMOptions: `all`,
          inlineStylesheet: !0,
          inlineImages: !1,
          collectFonts: !0,
          errorHandler: e => {
            try {
              e.__rrweb__ = !0;
            } catch {}
          },
          recordCrossOriginIframes: !!s.recordCrossOriginIframes
        }),
        (this._initialOptions = {
          flushMinDelay: e,
          flushMaxDelay: t,
          minReplayDuration: Math.min(n, nu),
          maxReplayDuration: Math.min(r, ru),
          stickySession: i,
          useCompression: a,
          workerUrl: o,
          blockAllMedia: u,
          maskAllInputs: l,
          maskAllText: c,
          mutationBreadcrumbLimit: d,
          mutationLimit: f,
          slowClickTimeout: p,
          slowClickIgnoreSelectors: m,
          networkDetailAllowUrls: h,
          networkDetailDenyUrls: g,
          networkCaptureBodies: _,
          networkRequestHeaders: pg(v),
          networkResponseHeaders: pg(y),
          beforeAddRecordingEvent: ne,
          beforeErrorSampling: re,
          onError: ie,
          attachRawBodyFromRequest: ae,
          _experiments: s
        }),
        this._initialOptions.blockAllMedia &&
          ((this._recordingOptions.blockSelector = this._recordingOptions
            .blockSelector
            ? `${this._recordingOptions.blockSelector},${ig}`
            : ig),
          (this._recordingOptions.ignoreCSSAttributes = new Set([
            `background-image`
          ]))),
        this._isInitialized && yr())
      )
        throw Error(
          `Multiple Sentry Session Replay instances are not supported`
        );
      this._isInitialized = !0;
    }
    get _isInitialized() {
      return sg;
    }
    set _isInitialized(e) {
      sg = e;
    }
    afterAllSetup(e) {
      !yr() ||
        this._replay ||
        (this._initialOptions.attachRawBodyFromRequest && lg(),
        this._setup(e),
        this._initialize(e));
    }
    start() {
      this._replay && this._replay.start();
    }
    startBuffering() {
      this._replay && this._replay.startBuffering();
    }
    stop() {
      return this._replay
        ? this._replay.stop({
            forceFlush: this._replay.recordingMode === `session`,
            reason: `manual`
          })
        : Promise.resolve();
    }
    flush(e) {
      return this._replay
        ? this._replay.isEnabled()
          ? this._replay.sendBufferedReplayOrFlush(e)
          : (this._replay.start(), Promise.resolve())
        : Promise.resolve();
    }
    getReplayId(e) {
      if (this._replay?.isEnabled()) return this._replay.getSessionId(e);
    }
    getRecordingMode() {
      if (this._replay?.isEnabled()) return this._replay.recordingMode;
    }
    _initialize(e) {
      this._replay &&
        (this._maybeLoadFromReplayCanvasIntegration(e),
        this._replay.initializeSampling());
    }
    _setup(e) {
      let t = fg(this._initialOptions, e);
      this._replay = new eg({
        options: t,
        recordingOptions: this._recordingOptions
      });
    }
    _maybeLoadFromReplayCanvasIntegration(e) {
      try {
        let t = e.getIntegrationByName(`ReplayCanvas`);
        if (!t) return;
        this._replay._canvas = t.getOptions();
      } catch {}
    }
  };
function fg(e, t) {
  let n = t.getOptions(),
    r = { sessionSampleRate: 0, errorSampleRate: 0, ...e },
    i = Qe(n.replaysSessionSampleRate),
    a = Qe(n.replaysOnErrorSampleRate);
  return (
    i == null &&
      a == null &&
      Ee(() => {
        console.warn(
          "Replay is disabled because neither `replaysSessionSampleRate` nor `replaysOnErrorSampleRate` are set."
        );
      }),
    i != null && (r.sessionSampleRate = i),
    a != null && (r.errorSampleRate = a),
    r
  );
}
function pg(e) {
  return [...ag, ...e.map(e => e.toLowerCase())];
}
function mg(e) {
  return e.split(`,`).some(e => e.trim().startsWith(`sentry-`));
}
function hg(e) {
  try {
    return new URL(e, P.location.origin).href;
  } catch {
    return;
  }
}
function gg(e) {
  return (
    e.entryType === `resource` &&
    `initiatorType` in e &&
    typeof e.nextHopProtocol == `string` &&
    (e.initiatorType === `fetch` || e.initiatorType === `xmlhttprequest`)
  );
}
function _g(e) {
  try {
    return new Headers(e);
  } catch {
    return;
  }
}
var vg = new WeakMap(),
  yg = new Map(),
  bg = {
    traceFetch: !0,
    traceXHR: !0,
    enableHTTPTimings: !0,
    trackFetchStreamPerformance: !1
  };
function xg(e, t) {
  let {
      traceFetch: n,
      traceXHR: r,
      trackFetchStreamPerformance: i,
      shouldCreateSpanForRequest: a,
      enableHTTPTimings: o,
      tracePropagationTargets: s,
      onRequestSpanStart: c,
      onRequestSpanEnd: l
    } = { ...bg, ...t },
    u = typeof a == `function` ? a : e => !0,
    d = e => wg(e, s),
    f = {},
    p = e.getOptions().propagateTraceparent;
  n &&
    (e.addEventProcessor(
      e => (
        e.type === `transaction` &&
          e.spans &&
          e.spans.forEach(e => {
            if (e.op === `http.client`) {
              let t = yg.get(e.span_id);
              t && ((e.timestamp = t / 1e3), yg.delete(e.span_id));
            }
          }),
        e
      )
    ),
    i &&
      Ea(e => {
        if (e.response) {
          let t = vg.get(e.response);
          t && e.endTimestamp && yg.set(t, e.endTimestamp);
        }
      }),
    Ta(t => {
      let n = ua(t, u, d, f, { propagateTraceparent: p, onRequestSpanEnd: l });
      if (
        (t.response &&
          t.fetchData.__span &&
          vg.set(t.response, t.fetchData.__span),
        n)
      ) {
        let r = hg(t.fetchData.url),
          i = r ? ar(r).host : void 0;
        n.setAttributes({
          "http.url": r ? sr(r) : void 0,
          "server.address": i
        }),
          o && Cg(n, e),
          c?.(n, { headers: t.headers });
      }
    })),
    r &&
      Pc(t => {
        let n = Tg(t, u, d, f, p, l);
        n &&
          (o && Cg(n, e),
          c?.(n, { headers: _g(t.xhr.__sentry_xhr_v3__?.request_headers) }));
      });
}
var Sg = 300;
function Cg(e, t) {
  let { url: n } = A(e).data;
  if (!n || typeof n != `string`) return;
  let r = () => void setTimeout(i);
  if (At(t)) {
    let t = e.end.bind(e);
    e.end = e => {
      let n = e ?? x(),
        a = !1,
        o = () => {
          a || ((a = !0), setTimeout(i), t(n), clearTimeout(s));
        };
      r = o;
      let s = setTimeout(o, Sg);
    };
  }
  let i = es(`resource`, ({ entries: t }) => {
    t.forEach(t => {
      gg(t) && t.name.endsWith(n) && (e.setAttributes(Es(t)), r());
    });
  });
}
function wg(e, t) {
  let n = le();
  if (n) {
    let r, i;
    try {
      (r = new URL(e, n)), (i = new URL(n).origin);
    } catch {
      return !1;
    }
    let a = r.origin === i;
    return t ? ge(r.toString(), t) || (a && ge(r.pathname, t)) : a;
  } else {
    let n = !!e.match(/^\/(?!\/)/);
    return t ? ge(e, t) : n;
  }
}
function Tg(e, t, n, r, i, a) {
  let o = e.xhr,
    s = o?.[Nc];
  if (!o || o.__sentry_own_request__ || !s) return;
  let { url: c, method: l } = s,
    u = _e() && t(c);
  if (e.endTimestamp) {
    let t = o.__sentry_xhr_span_id__;
    if (!t) return;
    let n = r[t];
    n &&
      (u &&
        s.status_code !== void 0 &&
        (it(n, s.status_code),
        n.end(),
        a?.(n, { headers: _g(Vc(o)), error: e.error })),
      delete r[t]);
    return;
  }
  let d = hg(c),
    f = ar(d || c),
    p = sr(or(c)),
    m = k(),
    h = !!v() || (!!m && At(m)),
    g =
      u && h
        ? at({
            name: `${l} ${p}`,
            attributes: {
              url: sr(c),
              type: `xhr`,
              "http.method": l,
              "http.url": d ? sr(d) : void 0,
              "server.address": f?.host,
              [j]: `auto.http.browser`,
              [Ke]: `http.client`,
              ...(f?.search && { "http.query": f?.search }),
              ...(f?.hash && { "http.fragment": f?.hash })
            }
          })
        : new E();
  return (
    u && !h && m?.recordDroppedEvent(`no_parent_span`, `span`),
    (o.__sentry_xhr_span_id__ = g.spanContext().spanId),
    (r[o.__sentry_xhr_span_id__] = g),
    n(c) && Eg(o, _e() && h ? g : void 0, i),
    m && m.emit(`beforeOutgoingRequestSpan`, g, e),
    g
  );
}
function Eg(e, t, n) {
  let { "sentry-trace": r, baggage: i, traceparent: a } = xi({
    span: t,
    propagateTraceparent: n
  });
  r && Dg(e, r, i, a);
}
function Dg(e, t, n, r) {
  let i = e.__sentry_xhr_v3__?.request_headers;
  if (!(i?.[`sentry-trace`] || !e.setRequestHeader))
    try {
      if (
        (e.setRequestHeader(`sentry-trace`, t),
        r && !i?.traceparent && e.setRequestHeader(`traceparent`, r),
        n)
      ) {
        let t = i?.baggage;
        (!t || !mg(t)) && e.setRequestHeader(`baggage`, n);
      }
    } catch {}
}
function Og() {
  P.document
    ? P.document.addEventListener(`visibilitychange`, () => {
        let e = v();
        if (!e) return;
        let t = he(e);
        if (P.document.hidden && t) {
          let e = `cancelled`,
            { op: n, status: r } = A(t);
          Gt &&
            M.log(
              `[Tracing] Transaction: ${e} -> since tab moved to the background, op: ${n}`
            ),
            r || t.setStatus({ code: 2, message: e }),
            t.setAttribute(`sentry.cancellation_reason`, `document.hidden`),
            t.end();
        }
      })
    : Gt &&
      M.warn(
        `[Tracing] Could not set up background tab detection due to lack of global document`
      );
}
var kg = `sentry_previous_trace`,
  Ag = `sentry.previous_trace`;
function jg(e, { linkPreviousTrace: t, consistentTraceSampling: n }) {
  let r = t === `session-storage`,
    i = r ? Pg() : void 0;
  e.on(`spanStart`, e => {
    if (he(e) !== e) return;
    let t = u().getPropagationContext();
    (i = Mg(i, e, t)), r && Ng(i);
  });
  let a = !0;
  n &&
    e.on(`beforeSampling`, e => {
      if (!i) return;
      let t = u(),
        n = t.getPropagationContext();
      if (a && n.parentSpanId) {
        a = !1;
        return;
      }
      t.setPropagationContext({
        ...n,
        dsc: {
          ...n.dsc,
          sample_rate: String(i.sampleRate),
          sampled: String(Fg(i.spanContext))
        },
        sampleRand: i.sampleRand
      }),
        (e.parentSampled = Fg(i.spanContext)),
        (e.parentSampleRate = i.sampleRate),
        (e.spanAttributes = { ...e.spanAttributes, [jt]: i.sampleRate });
    });
}
function Mg(e, t, n) {
  let r = A(t);
  function i() {
    try {
      return (
        Number(n.dsc?.sample_rate) ?? Number(r.data?.[`sentry.sample_rate`])
      );
    } catch {
      return 0;
    }
  }
  let a = {
    spanContext: t.spanContext(),
    startTimestamp: r.start_timestamp,
    sampleRate: i(),
    sampleRand: n.sampleRand
  };
  if (!e) return a;
  let o = e.spanContext;
  return o.traceId === r.trace_id
    ? e
    : (Date.now() / 1e3 - e.startTimestamp <= 3600 &&
        (Gt &&
          M.log(
            `Adding previous_trace \`${JSON.stringify(
              o
            )}\` link to span \`${JSON.stringify({
              op: r.op,
              ...t.spanContext()
            })}\``
          ),
        t.addLink({ context: o, attributes: { [It]: `previous_trace` } }),
        t.setAttribute(Ag, `${o.traceId}-${o.spanId}-${+!!Fg(o)}`)),
      a);
}
function Ng(e) {
  try {
    P.sessionStorage.setItem(kg, JSON.stringify(e));
  } catch (e) {
    Gt && M.warn(`Could not store previous trace in sessionStorage`, e);
  }
}
function Pg() {
  try {
    let e = P.sessionStorage?.getItem(kg);
    return JSON.parse(e);
  } catch {
    return;
  }
}
function Fg(e) {
  return e.traceFlags === 1;
}
var Ig = `BrowserTracing`,
  Lg = /Googlebot|Google-InspectionTool|Storebot-Google|Bingbot|Slurp|DuckDuckBot|Baiduspider|YandexBot|Facebot|facebookexternalhit|LinkedInBot|Twitterbot|Applebot/i;
function Rg() {
  let e = P.navigator;
  return e?.userAgent ? Lg.test(e.userAgent) : !1;
}
var zg = {
    ...Jn,
    instrumentNavigation: !0,
    instrumentPageLoad: !0,
    markBackgroundSpan: !0,
    enableLongTask: !0,
    enableLongAnimationFrame: !0,
    enableInp: !0,
    ignoreResourceSpans: [],
    ignorePerformanceApiSpans: [],
    detectRedirects: !0,
    linkPreviousTrace: `in-memory`,
    consistentTraceSampling: !1,
    enableReportPageLoaded: !1,
    _experiments: {},
    ...bg
  },
  Bg = (e = {}) => {
    `enableElementTiming` in e &&
      Ee(() => {
        console.warn(
          "[Sentry] `enableElementTiming` is deprecated and no longer has any effect. Use the standalone `elementTimingIntegration` instead."
        );
      });
    let t = { name: void 0, source: void 0 },
      n = P.document,
      {
        enableInp: r,
        enableLongTask: i,
        enableLongAnimationFrame: o,
        _experiments: {
          enableInteractions: s,
          enableStandaloneClsSpans: c,
          enableStandaloneLcpSpans: d
        },
        beforeStartSpan: f,
        idleTimeout: p,
        finalTimeout: m,
        childSpanTimeout: g,
        markBackgroundSpan: _,
        traceFetch: v,
        traceXHR: y,
        trackFetchStreamPerformance: b,
        shouldCreateSpanForRequest: S,
        enableHTTPTimings: C,
        ignoreResourceSpans: ee,
        ignorePerformanceApiSpans: w,
        instrumentPageLoad: ne,
        instrumentNavigation: re,
        detectRedirects: ie,
        linkPreviousTrace: ae,
        consistentTraceSampling: oe,
        enableReportPageLoaded: se,
        onRequestSpanStart: T,
        onRequestSpanEnd: E
      } = { ...zg, ...e },
      ce = Rg(),
      ue,
      de,
      O;
    function fe(e, r, i = !0) {
      let a = r.op === `pageload`,
        o = r.name,
        s = f ? f(r) : r,
        l = s.attributes || {};
      if ((o !== s.name && ((l[Me] = `custom`), (s.attributes = l)), !i)) {
        let e = h();
        at({ ...s, startTime: e }).end(e);
        return;
      }
      (t.name = s.name), (t.source = l[Me]);
      let _ = $n(s, {
        idleTimeout: p,
        finalTimeout: m,
        childSpanTimeout: g,
        disableAutoFinish: a,
        beforeSpanEnd: t => {
          ue?.();
          let n = At(e);
          Bs(t, {
            recordClsOnPageloadSpan: !n && !c,
            recordLcpOnPageloadSpan: !n && !d,
            ignoreResourceSpans: ee,
            ignorePerformanceApiSpans: w,
            spanStreamingEnabled: n
          }),
            Jg(e, void 0);
          let r = u(),
            i = r.getPropagationContext();
          r.setPropagationContext({
            ...i,
            traceId: _.spanContext().traceId,
            sampled: gt(_),
            dsc: te(t)
          }),
            a && (O = void 0);
        },
        trimIdleSpanEndTimestamp: !se
      });
      a && se && (O = _), Jg(e, _);
      function v() {
        n &&
          [`interactive`, `complete`].includes(n.readyState) &&
          e.emit(`idleSpanEnableAutoFinish`, _);
      }
      a &&
        !se &&
        n &&
        (n.addEventListener(`readystatechange`, () => {
          v();
        }),
        v());
    }
    return {
      name: Ig,
      setup(e) {
        if (ce) {
          Gt &&
            M.log(
              `[Tracing] Skipping browserTracingIntegration setup for bot user agent.`
            );
          return;
        }
        qn();
        let t = At(e);
        if (
          ((ue = Ns({
            recordClsStandaloneSpans: t ? void 0 : c || !1,
            recordLcpStandaloneSpans: t ? void 0 : d || !1,
            client: e
          })),
          t ? (lc(e), dc(e), r && pc()) : r && nc(),
          o &&
          l.PerformanceObserver &&
          PerformanceObserver.supportedEntryTypes?.includes(
            `long-animation-frame`
          )
            ? Fs()
            : i && Ps(),
          s && Is(),
          ie && n)
        ) {
          let e = () => {
            de = x();
          };
          addEventListener(`click`, e, { capture: !0 }),
            addEventListener(`keydown`, e, { capture: !0, passive: !0 });
        }
        function f() {
          let t = qg(e);
          t &&
            !A(t).timestamp &&
            (Gt &&
              M.log(
                `[Tracing] Finishing current active span with op: ${A(t).op}`
              ),
            t.setAttribute(ht, `cancelled`),
            t.end());
        }
        e.on(`startNavigationSpan`, (t, n) => {
          if (k() !== e) return;
          if (n?.isRedirect) {
            Gt &&
              M.warn(
                `[Tracing] Detected redirect, navigation span will not be the root span, but a child span.`
              ),
              fe(e, { op: `navigation.redirect`, ...t }, !1);
            return;
          }
          (de = void 0),
            f(),
            Nt().setPropagationContext({
              traceId: et(),
              sampleRand: Math.random(),
              propagationSpanId: _e() ? void 0 : a()
            });
          let r = u();
          r.setPropagationContext({
            traceId: et(),
            sampleRand: Math.random(),
            propagationSpanId: _e() ? void 0 : a()
          }),
            r.setSDKProcessingMetadata({ normalizedRequest: void 0 }),
            fe(e, {
              op: `navigation`,
              ...t,
              parentSpan: null,
              forceTransaction: !0
            });
        }),
          e.on(`startPageLoadSpan`, (t, n = {}) => {
            if (k() !== e) return;
            f();
            let r = bt(
                n.sentryTrace || Ug(`sentry-trace`) || Wg(`sentry-trace`),
                n.baggage || Ug(`baggage`) || Wg(`baggage`)
              ),
              i = u();
            i.setPropagationContext(r),
              _e() || (i.getPropagationContext().propagationSpanId = a()),
              i.setSDKProcessingMetadata({ normalizedRequest: Wt() }),
              fe(e, { op: `pageload`, ...t });
          }),
          e.on(`endPageloadSpan`, () => {
            se && O && (O.setAttribute(ht, `reportPageLoaded`), O.end());
          });
      },
      afterAllSetup(e) {
        if (ce) return;
        let n = le();
        if (
          (ae !== `off` &&
            jg(e, { linkPreviousTrace: ae, consistentTraceSampling: oe }),
          P.location)
        ) {
          if (ne) {
            let t = D();
            Vg(e, {
              name: P.location.pathname,
              startTime: t ? t / 1e3 : void 0,
              attributes: { [Me]: `url`, [j]: `auto.pageload.browser` }
            });
          }
          re &&
            Ec(({ to: t, from: r }) => {
              if (r === void 0 && n?.indexOf(t) !== -1) {
                n = void 0;
                return;
              }
              n = void 0;
              let i = rr(t),
                a = qg(e),
                o = a && ie && Xg(a, de);
              Hg(
                e,
                {
                  name: i?.pathname || P.location.pathname,
                  attributes: { [Me]: `url`, [j]: `auto.navigation.browser` }
                },
                { url: t, isRedirect: o }
              );
            });
        }
        _ && Og(),
          s && Gg(e, p, m, g, t),
          r && sc(),
          xg(e, {
            traceFetch: v,
            traceXHR: y,
            trackFetchStreamPerformance: b,
            tracePropagationTargets: e.getOptions().tracePropagationTargets,
            shouldCreateSpanForRequest: S,
            enableHTTPTimings: C,
            onRequestSpanStart: T,
            onRequestSpanEnd: E
          });
      }
    };
  };
function Vg(e, t, n) {
  e.emit(`startPageLoadSpan`, t, n), u().setTransactionName(t.name);
  let r = qg(e);
  return r && e.emit(`afterStartPageLoadSpan`, r), r;
}
function Hg(e, t, n) {
  let { url: r, isRedirect: i } = n || {};
  e.emit(`beforeStartNavigationSpan`, t, { isRedirect: i }),
    e.emit(`startNavigationSpan`, t, { isRedirect: i });
  let a = u();
  return (
    a.setTransactionName(t.name),
    r &&
      !i &&
      a.setSDKProcessingMetadata({ normalizedRequest: { ...Wt(), url: r } }),
    qg(e)
  );
}
function Ug(e) {
  return (
    P.document?.querySelector(`meta[name=${e}]`)?.getAttribute(`content`) ||
    void 0
  );
}
function Wg(e) {
  return P.performance
    ?.getEntriesByType?.(`navigation`)[0]
    ?.serverTiming?.find(t => t.name === e)?.description;
}
function Gg(e, t, n, r, i) {
  let a = P.document,
    o;
  a &&
    addEventListener(
      `click`,
      () => {
        let a = `ui.action.click`,
          s = qg(e);
        if (s) {
          let e = A(s).op;
          if ([`navigation`, `pageload`].includes(e)) {
            Gt &&
              M.warn(
                `[Tracing] Did not create ${a} span because a pageload or navigation span is in progress.`
              );
            return;
          }
        }
        if (
          ((o &&=
            (o.setAttribute(ht, `interactionInterrupted`), o.end(), void 0)),
          !i.name)
        ) {
          Gt &&
            M.warn(
              `[Tracing] Did not create ${a} transaction because _latestRouteName is missing.`
            );
          return;
        }
        o = $n(
          { name: i.name, op: a, attributes: { [Me]: i.source || `url` } },
          { idleTimeout: t, finalTimeout: n, childSpanTimeout: r }
        );
      },
      { capture: !0 }
    );
}
var Kg = `_sentry_idleSpan`;
function qg(e) {
  return e[Kg];
}
function Jg(e, t) {
  w(e, Kg, t);
}
var Yg = 1.5;
function Xg(e, t) {
  let n = A(e),
    r = h();
  return !(r - n.start_timestamp > Yg || (t && r - t <= Yg));
}
var Zg = `BrowserTracing`;
function Qg(e) {
  e.integrations &&
    Array.isArray(e.integrations) &&
    e.integrations.some(e => e.name === Zg) &&
    Ee(() => {
      console.warn(
        `browserTracingIntegration is not fully compatible with @sentry/react-router. Please use reactRouterTracingIntegration instead.`
      );
    }),
    bi(e, `react-router`, [`react-router`, `browser`]);
  let t = Ul(e);
  return Ne(`runtime`, `browser`), t;
}
var $g = typeof __SENTRY_DEBUG__ > `u` || __SENTRY_DEBUG__;
function e_(e) {
  try {
    return new URL(e.url).pathname;
  } catch {
    try {
      return new URL(e.url, `http://example.com`).pathname;
    } catch (t) {
      return (
        $g && M.warn(`Failed to parse URL from request:`, e.url, t), `<unknown>`
      );
    }
  }
}
function t_(e) {
  return e.pattern ?? e.unstable_pattern;
}
function n_(e) {
  if (e) return e.startsWith(`/`) ? e : `/${e}`;
}
function r_(e, t, n, r) {
  t && vt(e.error, { mechanism: { type: n, handled: !1, data: r } });
}
function i_(e) {
  if (typeof e != `object` || !e) return String(e);
  let t = e.pathname;
  return typeof t == `string` ? t || `/` : l.location?.pathname || `/`;
}
var a_ = l,
  o_,
  s_ = new WeakMap(),
  c_ = `__sentryReactRouterClientInstrumentationUsed`,
  l_ = `__sentryReactRouterNavigateHookInvoked`,
  u_ = `__sentryReactRouterPopstateListenerAdded`,
  d_ = l;
function f_(e = {}) {
  let { captureErrors: t = !0 } = e;
  return (
    $g && M.log(`React Router client instrumentation API created.`),
    {
      router(e) {
        (d_[c_] = !0),
          $g &&
            M.log(
              `React Router client instrumentation API router hook registered.`
            ),
          !d_[u_] &&
            a_.addEventListener &&
            ((d_[u_] = !0),
            a_.addEventListener(`popstate`, () => {
              let e = k();
              if (!e) {
                o_ = void 0;
                return;
              }
              let t = a_.location?.pathname || `/`;
              if (o_) {
                o_.isRecording() && o_.updateName(t), (o_ = void 0);
                return;
              }
              Hg(e, {
                name: t,
                attributes: {
                  [Me]: `url`,
                  [Ke]: `navigation`,
                  [j]: `auto.navigation.react_router.instrumentation_api`,
                  "navigation.type": `browser.popstate`
                }
              });
            }),
            $g &&
              M.log(
                `React Router popstate listener registered for browser back/forward navigation.`
              )),
          e.instrument({
            async navigate(e, n) {
              if (n.to === 0) {
                let r = await e();
                r.status === `error` &&
                  r.error instanceof Error &&
                  r_(r, t, `react_router.navigate`, {
                    "http.url": n.currentUrl
                  });
                return;
              }
              if (((d_[l_] = !0), typeof n.to == `number`)) {
                let r = k(),
                  i;
                if (r) {
                  let e = n.to < 0 ? `router.back` : `router.forward`;
                  (i = Hg(r, {
                    name: a_.location?.pathname || n.currentUrl,
                    attributes: {
                      [Me]: `url`,
                      [Ke]: `navigation`,
                      [j]: `auto.navigation.react_router.instrumentation_api`,
                      "navigation.type": e
                    }
                  })),
                    (o_ = i);
                }
                try {
                  let r = await e();
                  i && a_.location && i.updateName(a_.location.pathname),
                    r.status === `error` &&
                      r.error instanceof Error &&
                      (i && i.setStatus({ code: 2, message: `internal_error` }),
                      r_(r, t, `react_router.navigate`, {
                        "http.url": a_.location?.pathname || n.currentUrl
                      }));
                } finally {
                  o_ = void 0;
                }
                return;
              }
              let r = k(),
                i = i_(n.to),
                a;
              r &&
                (a = Hg(r, {
                  name: i,
                  attributes: {
                    [Me]: `url`,
                    [Ke]: `navigation`,
                    [j]: `auto.navigation.react_router.instrumentation_api`,
                    "navigation.type": `router.navigate`
                  }
                }));
              let o = await e();
              o.status === `error` &&
                o.error instanceof Error &&
                (a && a.setStatus({ code: 2, message: `internal_error` }),
                r_(o, t, `react_router.navigate`, { "http.url": i }));
            },
            async fetch(e, n) {
              await qe(
                {
                  name: `Fetcher ${n.fetcherKey}`,
                  attributes: {
                    [Ke]: `function.react_router.fetcher`,
                    [j]: `auto.function.react_router.instrumentation_api`
                  }
                },
                async r => {
                  let i = await e();
                  i.status === `error` &&
                    i.error instanceof Error &&
                    (r.setStatus({ code: 2, message: `internal_error` }),
                    r_(i, t, `react_router.fetcher`, { "http.url": n.href }));
                }
              );
            }
          });
      },
      route(e) {
        let n = e.id;
        e.instrument({
          async loader(e, n) {
            let r = e_(n.request);
            await qe(
              {
                name: n_(t_(n)) || r,
                attributes: {
                  [Ke]: `function.react_router.client_loader`,
                  [j]: `auto.function.react_router.instrumentation_api`
                }
              },
              async n => {
                let i = await e();
                i.status === `error` &&
                  i.error instanceof Error &&
                  (n.setStatus({ code: 2, message: `internal_error` }),
                  r_(i, t, `react_router.client_loader`, { "http.url": r }));
              }
            );
          },
          async action(e, n) {
            let r = e_(n.request);
            await qe(
              {
                name: n_(t_(n)) || r,
                attributes: {
                  [Ke]: `function.react_router.client_action`,
                  [j]: `auto.function.react_router.instrumentation_api`
                }
              },
              async n => {
                let i = await e();
                i.status === `error` &&
                  i.error instanceof Error &&
                  (n.setStatus({ code: 2, message: `internal_error` }),
                  r_(i, t, `react_router.client_action`, { "http.url": r }));
              }
            );
          },
          async middleware(e, r) {
            let i = e_(r.request),
              a = n_(t_(r)) || i,
              o = s_.get(r.request);
            o || ((o = {}), s_.set(r.request, o));
            let s = o[n] ?? 0;
            (o[n] = s + 1),
              await qe(
                {
                  name: `middleware ${n}`,
                  attributes: {
                    [Ke]: `function.react_router.client_middleware`,
                    [j]: `auto.function.react_router.instrumentation_api`,
                    "react_router.route.id": n,
                    "http.route": a,
                    "react_router.middleware.index": s
                  }
                },
                async n => {
                  let r = await e();
                  r.status === `error` &&
                    r.error instanceof Error &&
                    (n.setStatus({ code: 2, message: `internal_error` }),
                    r_(r, t, `react_router.client_middleware`, {
                      "http.url": i
                    }));
                }
              );
          },
          async lazy(e) {
            await qe(
              {
                name: `Lazy Route Load`,
                attributes: {
                  [Ke]: `function.react_router.client_lazy`,
                  [j]: `auto.function.react_router.instrumentation_api`
                }
              },
              async n => {
                let r = await e();
                r.status === `error` &&
                  r.error instanceof Error &&
                  (n.setStatus({ code: 2, message: `internal_error` }),
                  r_(r, t, `react_router.client_lazy`, {}));
              }
            );
          }
        });
      }
    }
  );
}
function p_() {
  return !!d_[c_];
}
var m_ = l,
  h_ = 40;
function g_() {
  function e() {
    let e = m_.__reactRouterDataRouter;
    if (e) {
      let t = v_();
      if (t) {
        let n = A(t).description,
          r = y_(e.state);
        n &&
          b_(e.state.location.pathname) === b_(n) &&
          (t.updateName(r),
          t.setAttributes({
            [Me]: `route`,
            [j]: `auto.pageload.react_router`
          }));
      }
      if (typeof e.navigate == `function`) {
        let t = e.navigate.bind(e);
        e.navigate = function(...e) {
          return p_() || __(i_(e[0]) || `<unknown route>`, `url`), t(...e);
        };
      }
      return (
        e.subscribe(e => {
          let t = v_();
          if (!t) return;
          let n = A(t).description,
            r = y_(e);
          n &&
            e.navigation.state === `idle` &&
            b_(e.location.pathname) === b_(n) &&
            (t.updateName(r),
            t.setAttributes({
              [Me]: `route`,
              [j]: `auto.navigation.react_router`
            }));
        }),
        !0
      );
    }
    return !1;
  }
  if (!e()) {
    let t = 0,
      n = setInterval(() => {
        (e() || t >= h_) &&
          (t >= h_ &&
            $g &&
            M.warn(
              `Unable to instrument React Router: router not found after hydration.`
            ),
          clearInterval(n)),
          t++;
      }, 50);
  }
}
function __(e, t) {
  let n = k();
  if (n)
    return Hg(n, {
      name: e,
      attributes: {
        [Me]: t,
        [Ke]: `navigation`,
        [j]: `auto.navigation.react_router`
      }
    });
}
function v_() {
  let e = v();
  if (!e) return;
  let t = he(e),
    n = A(t).op;
  return n === `navigation` || n === `pageload` ? t : void 0;
}
function y_(e) {
  let t = e.matches[e.matches.length - 1];
  return b_(t?.route.path ?? e.location.pathname);
}
function b_(e) {
  let t = e.startsWith(`/`) ? e : `/${e}`;
  return t.length > 1 && t.endsWith(`/`) && (t = t.slice(0, -1)), t;
}
function x_(e = {}) {
  let t = Bg({ instrumentNavigation: !1 }),
    n;
  (e.useInstrumentationAPI || e.instrumentationOptions) &&
    (n = f_(e.instrumentationOptions));
  let r = () => ((n ||= f_(e.instrumentationOptions)), n);
  return {
    ...t,
    name: `ReactRouterTracingIntegration`,
    afterAllSetup(e) {
      t.afterAllSetup(e), g_();
    },
    get clientInstrumentation() {
      return r();
    }
  };
}
var S_ = t(e => {
    function t(e, t) {
      var n = e.length;
      e.push(t);
      a: for (; 0 < n; ) {
        var r = (n - 1) >>> 1,
          a = e[r];
        if (0 < i(a, t)) (e[r] = t), (e[n] = a), (n = r);
        else break a;
      }
    }
    function n(e) {
      return e.length === 0 ? null : e[0];
    }
    function r(e) {
      if (e.length === 0) return null;
      var t = e[0],
        n = e.pop();
      if (n !== t) {
        e[0] = n;
        a: for (var r = 0, a = e.length, o = a >>> 1; r < o; ) {
          var s = 2 * (r + 1) - 1,
            c = e[s],
            l = s + 1,
            u = e[l];
          if (0 > i(c, n))
            l < a && 0 > i(u, c)
              ? ((e[r] = u), (e[l] = n), (r = l))
              : ((e[r] = c), (e[s] = n), (r = s));
          else if (l < a && 0 > i(u, n)) (e[r] = u), (e[l] = n), (r = l);
          else break a;
        }
      }
      return t;
    }
    function i(e, t) {
      var n = e.sortIndex - t.sortIndex;
      return n === 0 ? e.id - t.id : n;
    }
    if (
      ((e.unstable_now = void 0),
      typeof performance == `object` && typeof performance.now == `function`)
    ) {
      var a = performance;
      e.unstable_now = function() {
        return a.now();
      };
    } else {
      var o = Date,
        s = o.now();
      e.unstable_now = function() {
        return o.now() - s;
      };
    }
    var c = [],
      l = [],
      u = 1,
      d = null,
      f = 3,
      p = !1,
      m = !1,
      h = !1,
      g = !1,
      _ = typeof setTimeout == `function` ? setTimeout : null,
      v = typeof clearTimeout == `function` ? clearTimeout : null,
      y = typeof setImmediate < `u` ? setImmediate : null;
    function b(e) {
      for (var i = n(l); i !== null; ) {
        if (i.callback === null) r(l);
        else if (i.startTime <= e)
          r(l), (i.sortIndex = i.expirationTime), t(c, i);
        else break;
        i = n(l);
      }
    }
    function x(e) {
      if (((h = !1), b(e), !m))
        if (n(c) !== null) (m = !0), S || ((S = !0), re());
        else {
          var t = n(l);
          t !== null && oe(x, t.startTime - e);
        }
    }
    var S = !1,
      C = -1,
      ee = 5,
      w = -1;
    function te() {
      return g ? !0 : !(e.unstable_now() - w < ee);
    }
    function ne() {
      if (((g = !1), S)) {
        var t = e.unstable_now();
        w = t;
        var i = !0;
        try {
          a: {
            (m = !1), h && ((h = !1), v(C), (C = -1)), (p = !0);
            var a = f;
            try {
              b: {
                for (
                  b(t), d = n(c);
                  d !== null && !(d.expirationTime > t && te());

                ) {
                  var o = d.callback;
                  if (typeof o == `function`) {
                    (d.callback = null), (f = d.priorityLevel);
                    var s = o(d.expirationTime <= t);
                    if (((t = e.unstable_now()), typeof s == `function`)) {
                      (d.callback = s), b(t), (i = !0);
                      break b;
                    }
                    d === n(c) && r(c), b(t);
                  } else r(c);
                  d = n(c);
                }
                if (d !== null) i = !0;
                else {
                  var u = n(l);
                  u !== null && oe(x, u.startTime - t), (i = !1);
                }
              }
              break a;
            } finally {
              (d = null), (f = a), (p = !1);
            }
            i = void 0;
          }
        } finally {
          i ? re() : (S = !1);
        }
      }
    }
    var re;
    if (typeof y == `function`)
      re = function() {
        y(ne);
      };
    else if (typeof MessageChannel < `u`) {
      var ie = new MessageChannel(),
        ae = ie.port2;
      (ie.port1.onmessage = ne),
        (re = function() {
          ae.postMessage(null);
        });
    } else
      re = function() {
        _(ne, 0);
      };
    function oe(t, n) {
      C = _(function() {
        t(e.unstable_now());
      }, n);
    }
    (e.unstable_IdlePriority = 5),
      (e.unstable_ImmediatePriority = 1),
      (e.unstable_LowPriority = 4),
      (e.unstable_NormalPriority = 3),
      (e.unstable_Profiling = null),
      (e.unstable_UserBlockingPriority = 2),
      (e.unstable_cancelCallback = function(e) {
        e.callback = null;
      }),
      (e.unstable_forceFrameRate = function(e) {
        0 > e || 125 < e
          ? console.error(
              `forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`
            )
          : (ee = 0 < e ? Math.floor(1e3 / e) : 5);
      }),
      (e.unstable_getCurrentPriorityLevel = function() {
        return f;
      }),
      (e.unstable_next = function(e) {
        switch (f) {
          case 1:
          case 2:
          case 3:
            var t = 3;
            break;
          default:
            t = f;
        }
        var n = f;
        f = t;
        try {
          return e();
        } finally {
          f = n;
        }
      }),
      (e.unstable_requestPaint = function() {
        g = !0;
      }),
      (e.unstable_runWithPriority = function(e, t) {
        switch (e) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            e = 3;
        }
        var n = f;
        f = e;
        try {
          return t();
        } finally {
          f = n;
        }
      }),
      (e.unstable_scheduleCallback = function(r, i, a) {
        var o = e.unstable_now();
        switch (
          (typeof a == `object` && a
            ? ((a = a.delay), (a = typeof a == `number` && 0 < a ? o + a : o))
            : (a = o),
          r)
        ) {
          case 1:
            var s = -1;
            break;
          case 2:
            s = 250;
            break;
          case 5:
            s = 1073741823;
            break;
          case 4:
            s = 1e4;
            break;
          default:
            s = 5e3;
        }
        return (
          (s = a + s),
          (r = {
            id: u++,
            callback: i,
            priorityLevel: r,
            startTime: a,
            expirationTime: s,
            sortIndex: -1
          }),
          a > o
            ? ((r.sortIndex = a),
              t(l, r),
              n(c) === null &&
                r === n(l) &&
                (h ? (v(C), (C = -1)) : (h = !0), oe(x, a - o)))
            : ((r.sortIndex = s),
              t(c, r),
              m || p || ((m = !0), S || ((S = !0), re()))),
          r
        );
      }),
      (e.unstable_shouldYield = te),
      (e.unstable_wrapCallback = function(e) {
        var t = f;
        return function() {
          var n = f;
          f = t;
          try {
            return e.apply(this, arguments);
          } finally {
            f = n;
          }
        };
      });
  }),
  C_ = t((e, t) => {
    t.exports = S_();
  }),
  w_ = t(e => {
    var t = C_(),
      n = Kt(),
      r = qt();
    function i(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function a(e) {
      return !(
        !e ||
        (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
      );
    }
    function o(e) {
      var t = e,
        n = e;
      if (e.alternate) for (; t.return; ) t = t.return;
      else {
        e = t;
        do (t = e), t.flags & 4098 && (n = t.return), (e = t.return);
        while (e);
      }
      return t.tag === 3 ? n : null;
    }
    function s(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function c(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function l(e) {
      if (o(e) !== e) throw Error(i(188));
    }
    function u(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = o(e)), t === null)) throw Error(i(188));
        return t === e ? e : null;
      }
      for (var n = e, r = t; ; ) {
        var a = n.return;
        if (a === null) break;
        var s = a.alternate;
        if (s === null) {
          if (((r = a.return), r !== null)) {
            n = r;
            continue;
          }
          break;
        }
        if (a.child === s.child) {
          for (s = a.child; s; ) {
            if (s === n) return l(a), e;
            if (s === r) return l(a), t;
            s = s.sibling;
          }
          throw Error(i(188));
        }
        if (n.return !== r.return) (n = a), (r = s);
        else {
          for (var c = !1, u = a.child; u; ) {
            if (u === n) {
              (c = !0), (n = a), (r = s);
              break;
            }
            if (u === r) {
              (c = !0), (r = a), (n = s);
              break;
            }
            u = u.sibling;
          }
          if (!c) {
            for (u = s.child; u; ) {
              if (u === n) {
                (c = !0), (n = s), (r = a);
                break;
              }
              if (u === r) {
                (c = !0), (r = s), (n = a);
                break;
              }
              u = u.sibling;
            }
            if (!c) throw Error(i(189));
          }
        }
        if (n.alternate !== r) throw Error(i(190));
      }
      if (n.tag !== 3) throw Error(i(188));
      return n.stateNode.current === n ? e : t;
    }
    function d(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null; ) {
        if (((t = d(e)), t !== null)) return t;
        e = e.sibling;
      }
      return null;
    }
    var f = Object.assign,
      p = Symbol.for(`react.element`),
      m = Symbol.for(`react.transitional.element`),
      h = Symbol.for(`react.portal`),
      g = Symbol.for(`react.fragment`),
      _ = Symbol.for(`react.strict_mode`),
      v = Symbol.for(`react.profiler`),
      y = Symbol.for(`react.consumer`),
      b = Symbol.for(`react.context`),
      x = Symbol.for(`react.forward_ref`),
      S = Symbol.for(`react.suspense`),
      C = Symbol.for(`react.suspense_list`),
      ee = Symbol.for(`react.memo`),
      w = Symbol.for(`react.lazy`),
      te = Symbol.for(`react.activity`),
      ne = Symbol.for(`react.memo_cache_sentinel`),
      re = Symbol.iterator;
    function ie(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (re && e[re]) || e[`@@iterator`]),
          typeof e == `function` ? e : null);
    }
    var ae = Symbol.for(`react.client.reference`);
    function oe(e) {
      if (e == null) return null;
      if (typeof e == `function`)
        return e.$$typeof === ae ? null : e.displayName || e.name || null;
      if (typeof e == `string`) return e;
      switch (e) {
        case g:
          return `Fragment`;
        case v:
          return `Profiler`;
        case _:
          return `StrictMode`;
        case S:
          return `Suspense`;
        case C:
          return `SuspenseList`;
        case te:
          return `Activity`;
      }
      if (typeof e == `object`)
        switch (e.$$typeof) {
          case h:
            return `Portal`;
          case b:
            return e.displayName || `Context`;
          case y:
            return (e._context.displayName || `Context`) + `.Consumer`;
          case x:
            var t = e.render;
            return (
              (e = e.displayName),
              (e ||=
                ((e = t.displayName || t.name || ``),
                e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`)),
              e
            );
          case ee:
            return (
              (t = e.displayName || null), t === null ? oe(e.type) || `Memo` : t
            );
          case w:
            (t = e._payload), (e = e._init);
            try {
              return oe(e(t));
            } catch {}
        }
      return null;
    }
    var se = Array.isArray,
      T = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      E = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      D = { pending: !1, data: null, method: null, action: null },
      ce = [],
      le = -1;
    function ue(e) {
      return { current: e };
    }
    function de(e) {
      0 > le || ((e.current = ce[le]), (ce[le] = null), le--);
    }
    function O(e, t) {
      le++, (ce[le] = e.current), (e.current = t);
    }
    var fe = ue(null),
      k = ue(null),
      pe = ue(null),
      me = ue(null);
    function he(e, t) {
      switch ((O(pe, t), O(k, e), O(fe, null), t.nodeType)) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? Kd(e) : 0;
          break;
        default:
          if (((e = t.tagName), (t = t.namespaceURI)))
            (t = Kd(t)), (e = qd(t, e));
          else
            switch (e) {
              case `svg`:
                e = 1;
                break;
              case `math`:
                e = 2;
                break;
              default:
                e = 0;
            }
      }
      de(fe), O(fe, e);
    }
    function ge() {
      de(fe), de(k), de(pe);
    }
    function _e(e) {
      e.memoizedState !== null && O(me, e);
      var t = fe.current,
        n = qd(t, e.type);
      t !== n && (O(k, e), O(fe, n));
    }
    function ve(e) {
      k.current === e && (de(fe), de(k)),
        me.current === e && (de(me), (ep._currentValue = D));
    }
    var ye, be;
    function xe(e) {
      if (ye === void 0)
        try {
          throw Error();
        } catch (e) {
          var t = e.stack.trim().match(/\n( *(at )?)/);
          (ye = (t && t[1]) || ``),
            (be =
              -1 <
              e.stack.indexOf(`
    at`)
                ? ` (<anonymous>)`
                : -1 < e.stack.indexOf(`@`)
                ? `@unknown:0:0`
                : ``);
        }
      return (
        `
` +
        ye +
        e +
        be
      );
    }
    var A = !1;
    function Se(e, t) {
      if (!e || A) return ``;
      A = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var r = {
          DetermineComponentFrameRoot: function() {
            try {
              if (t) {
                var n = function() {
                  throw Error();
                };
                if (
                  (Object.defineProperty(n.prototype, `props`, {
                    set: function() {
                      throw Error();
                    }
                  }),
                  typeof Reflect == `object` && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(n, []);
                  } catch (e) {
                    var r = e;
                  }
                  Reflect.construct(e, [], n);
                } else {
                  try {
                    n.call();
                  } catch (e) {
                    r = e;
                  }
                  e.call(n.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (e) {
                  r = e;
                }
                (n = e()) &&
                  typeof n.catch == `function` &&
                  n.catch(function() {});
              }
            } catch (e) {
              if (e && r && typeof e.stack == `string`)
                return [e.stack, r.stack];
            }
            return [null, null];
          }
        };
        r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
        var i = Object.getOwnPropertyDescriptor(
          r.DetermineComponentFrameRoot,
          `name`
        );
        i &&
          i.configurable &&
          Object.defineProperty(r.DetermineComponentFrameRoot, `name`, {
            value: `DetermineComponentFrameRoot`
          });
        var a = r.DetermineComponentFrameRoot(),
          o = a[0],
          s = a[1];
        if (o && s) {
          var c = o.split(`
`),
            l = s.split(`
`);
          for (
            i = r = 0;
            r < c.length && !c[r].includes(`DetermineComponentFrameRoot`);

          )
            r++;
          for (
            ;
            i < l.length && !l[i].includes(`DetermineComponentFrameRoot`);

          )
            i++;
          if (r === c.length || i === l.length)
            for (
              r = c.length - 1, i = l.length - 1;
              1 <= r && 0 <= i && c[r] !== l[i];

            )
              i--;
          for (; 1 <= r && 0 <= i; r--, i--)
            if (c[r] !== l[i]) {
              if (r !== 1 || i !== 1)
                do
                  if ((r--, i--, 0 > i || c[r] !== l[i])) {
                    var u =
                      `
` + c[r].replace(` at new `, ` at `);
                    return (
                      e.displayName &&
                        u.includes(`<anonymous>`) &&
                        (u = u.replace(`<anonymous>`, e.displayName)),
                      u
                    );
                  }
                while (1 <= r && 0 <= i);
              break;
            }
        }
      } finally {
        (A = !1), (Error.prepareStackTrace = n);
      }
      return (n = e ? e.displayName || e.name : ``) ? xe(n) : ``;
    }
    function Ce(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return xe(e.type);
        case 16:
          return xe(`Lazy`);
        case 13:
          return e.child !== t && t !== null
            ? xe(`Suspense Fallback`)
            : xe(`Suspense`);
        case 19:
          return xe(`SuspenseList`);
        case 0:
        case 15:
          return Se(e.type, !1);
        case 11:
          return Se(e.type.render, !1);
        case 1:
          return Se(e.type, !0);
        case 31:
          return xe(`Activity`);
        default:
          return ``;
      }
    }
    function we(e) {
      try {
        var t = ``,
          n = null;
        do (t += Ce(e, n)), (n = e), (e = e.return);
        while (e);
        return t;
      } catch (e) {
        return (
          `
Error generating stack: ` +
          e.message +
          `
` +
          e.stack
        );
      }
    }
    var Te = Object.prototype.hasOwnProperty,
      Ee = t.unstable_scheduleCallback,
      j = t.unstable_cancelCallback,
      De = t.unstable_shouldYield,
      Oe = t.unstable_requestPaint,
      ke = t.unstable_now,
      Ae = t.unstable_getCurrentPriorityLevel,
      je = t.unstable_ImmediatePriority,
      Me = t.unstable_UserBlockingPriority,
      Ne = t.unstable_NormalPriority,
      Pe = t.unstable_LowPriority,
      Fe = t.unstable_IdlePriority,
      Ie = t.log,
      Le = t.unstable_setDisableYieldValue,
      Re = null,
      ze = null;
    function Be(e) {
      if (
        (typeof Ie == `function` && Le(e),
        ze && typeof ze.setStrictMode == `function`)
      )
        try {
          ze.setStrictMode(Re, e);
        } catch {}
    }
    var Ve = Math.clz32 ? Math.clz32 : We,
      He = Math.log,
      Ue = Math.LN2;
    function We(e) {
      return (e >>>= 0), e === 0 ? 32 : (31 - ((He(e) / Ue) | 0)) | 0;
    }
    var Ge = 256,
      Ke = 262144,
      qe = 4194304;
    function Je(e) {
      var t = e & 42;
      if (t !== 0) return t;
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return e & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return e & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return e;
      }
    }
    function Ye(e, t, n) {
      var r = e.pendingLanes;
      if (r === 0) return 0;
      var i = 0,
        a = e.suspendedLanes,
        o = e.pingedLanes;
      e = e.warmLanes;
      var s = r & 134217727;
      return (
        s === 0
          ? ((s = r & ~a),
            s === 0
              ? o === 0
                ? n || ((n = r & ~e), n !== 0 && (i = Je(n)))
                : (i = Je(o))
              : (i = Je(s)))
          : ((r = s & ~a),
            r === 0
              ? ((o &= s),
                o === 0
                  ? n || ((n = s & ~e), n !== 0 && (i = Je(n)))
                  : (i = Je(o)))
              : (i = Je(r))),
        i === 0
          ? 0
          : t !== 0 &&
            t !== i &&
            (t & a) === 0 &&
            ((a = i & -i), (n = t & -t), a >= n || (a === 32 && n & 4194048))
          ? t
          : i
      );
    }
    function Xe(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function Ze(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function Qe() {
      var e = qe;
      return (qe <<= 1), !(qe & 62914560) && (qe = 4194304), e;
    }
    function $e(e) {
      for (var t = [], n = 0; 31 > n; n++) t.push(e);
      return t;
    }
    function et(e, t) {
      (e.pendingLanes |= t),
        t !== 268435456 &&
          ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0));
    }
    function tt(e, t, n, r, i, a) {
      var o = e.pendingLanes;
      (e.pendingLanes = n),
        (e.suspendedLanes = 0),
        (e.pingedLanes = 0),
        (e.warmLanes = 0),
        (e.expiredLanes &= n),
        (e.entangledLanes &= n),
        (e.errorRecoveryDisabledLanes &= n),
        (e.shellSuspendCounter = 0);
      var s = e.entanglements,
        c = e.expirationTimes,
        l = e.hiddenUpdates;
      for (n = o & ~n; 0 < n; ) {
        var u = 31 - Ve(n),
          d = 1 << u;
        (s[u] = 0), (c[u] = -1);
        var f = l[u];
        if (f !== null)
          for (l[u] = null, u = 0; u < f.length; u++) {
            var p = f[u];
            p !== null && (p.lane &= -536870913);
          }
        n &= ~d;
      }
      r !== 0 && nt(e, r, 0),
        a !== 0 &&
          i === 0 &&
          e.tag !== 0 &&
          (e.suspendedLanes |= a & ~(o & ~t));
    }
    function nt(e, t, n) {
      (e.pendingLanes |= t), (e.suspendedLanes &= ~t);
      var r = 31 - Ve(t);
      (e.entangledLanes |= t),
        (e.entanglements[r] = e.entanglements[r] | 1073741824 | (n & 261930));
    }
    function rt(e, t) {
      var n = (e.entangledLanes |= t);
      for (e = e.entanglements; n; ) {
        var r = 31 - Ve(n),
          i = 1 << r;
        (i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i);
      }
    }
    function it(e, t) {
      var n = t & -t;
      return (
        (n = n & 42 ? 1 : at(n)), (n & (e.suspendedLanes | t)) === 0 ? n : 0
      );
    }
    function at(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          e = 128;
          break;
        case 268435456:
          e = 134217728;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function ot(e) {
      return (
        (e &= -e), 2 < e ? (8 < e ? (e & 134217727 ? 32 : 268435456) : 8) : 2
      );
    }
    function st() {
      var e = E.p;
      return e === 0 ? ((e = window.event), e === void 0 ? 32 : gp(e.type)) : e;
    }
    function ct(e, t) {
      var n = E.p;
      try {
        return (E.p = e), t();
      } finally {
        E.p = n;
      }
    }
    var lt = Math.random()
        .toString(36)
        .slice(2),
      ut = `__reactFiber$` + lt,
      dt = `__reactProps$` + lt,
      ft = `__reactContainer$` + lt,
      pt = `__reactEvents$` + lt,
      mt = `__reactListeners$` + lt,
      ht = `__reactHandles$` + lt,
      gt = `__reactResources$` + lt,
      _t = `__reactMarker$` + lt;
    function vt(e) {
      delete e[ut], delete e[dt], delete e[pt], delete e[mt], delete e[ht];
    }
    function yt(e) {
      var t = e[ut];
      if (t) return t;
      for (var n = e.parentNode; n; ) {
        if ((t = n[ft] || n[ut])) {
          if (
            ((n = t.alternate),
            t.child !== null || (n !== null && n.child !== null))
          )
            for (e = pf(e); e !== null; ) {
              if ((n = e[ut])) return n;
              e = pf(e);
            }
          return t;
        }
        (e = n), (n = e.parentNode);
      }
      return null;
    }
    function bt(e) {
      if ((e = e[ut] || e[ft])) {
        var t = e.tag;
        if (
          t === 5 ||
          t === 6 ||
          t === 13 ||
          t === 31 ||
          t === 26 ||
          t === 27 ||
          t === 3
        )
          return e;
      }
      return null;
    }
    function xt(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(i(33));
    }
    function St(e) {
      var t = e[gt];
      return (
        (t ||= e[gt] = {
          hoistableStyles: new Map(),
          hoistableScripts: new Map()
        }),
        t
      );
    }
    function Ct(e) {
      e[_t] = !0;
    }
    var wt = new Set(),
      Tt = {};
    function Et(e, t) {
      Dt(e, t), Dt(e + `Capture`, t);
    }
    function Dt(e, t) {
      for (Tt[e] = t, e = 0; e < t.length; e++) wt.add(t[e]);
    }
    var Ot = RegExp(
        `^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`
      ),
      kt = {},
      At = {};
    function M(e) {
      return Te.call(At, e)
        ? !0
        : Te.call(kt, e)
        ? !1
        : Ot.test(e)
        ? (At[e] = !0)
        : ((kt[e] = !0), !1);
    }
    function jt(e, t, n) {
      if (M(t))
        if (n === null) e.removeAttribute(t);
        else {
          switch (typeof n) {
            case `undefined`:
            case `function`:
            case `symbol`:
              e.removeAttribute(t);
              return;
            case `boolean`:
              var r = t.toLowerCase().slice(0, 5);
              if (r !== `data-` && r !== `aria-`) {
                e.removeAttribute(t);
                return;
              }
          }
          e.setAttribute(t, `` + n);
        }
    }
    function Mt(e, t, n) {
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(t);
            return;
        }
        e.setAttribute(t, `` + n);
      }
    }
    function N(e, t, n, r) {
      if (r === null) e.removeAttribute(n);
      else {
        switch (typeof r) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(n);
            return;
        }
        e.setAttributeNS(t, n, `` + r);
      }
    }
    function Nt(e) {
      switch (typeof e) {
        case `bigint`:
        case `boolean`:
        case `number`:
        case `string`:
        case `undefined`:
          return e;
        case `object`:
          return e;
        default:
          return ``;
      }
    }
    function Pt(e) {
      var t = e.type;
      return (
        (e = e.nodeName) &&
        e.toLowerCase() === `input` &&
        (t === `checkbox` || t === `radio`)
      );
    }
    function Ft(e, t, n) {
      var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (
        !e.hasOwnProperty(t) &&
        r !== void 0 &&
        typeof r.get == `function` &&
        typeof r.set == `function`
      ) {
        var i = r.get,
          a = r.set;
        return (
          Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
              return i.call(this);
            },
            set: function(e) {
              (n = `` + e), a.call(this, e);
            }
          }),
          Object.defineProperty(e, t, { enumerable: r.enumerable }),
          {
            getValue: function() {
              return n;
            },
            setValue: function(e) {
              n = `` + e;
            },
            stopTracking: function() {
              (e._valueTracker = null), delete e[t];
            }
          }
        );
      }
    }
    function It(e) {
      if (!e._valueTracker) {
        var t = Pt(e) ? `checked` : `value`;
        e._valueTracker = Ft(e, t, `` + e[t]);
      }
    }
    function Lt(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var n = t.getValue(),
        r = ``;
      return (
        e && (r = Pt(e) ? (e.checked ? `true` : `false`) : e.value),
        (e = r),
        e === n ? !1 : (t.setValue(e), !0)
      );
    }
    function Rt(e) {
      if (((e ||= typeof document < `u` ? document : void 0), e === void 0))
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var zt = /[\n"\\]/g;
    function Bt(e) {
      return e.replace(zt, function(e) {
        return `\\` + e.charCodeAt(0).toString(16) + ` `;
      });
    }
    function Vt(e, t, n, r, i, a, o, s) {
      (e.name = ``),
        o != null &&
        typeof o != `function` &&
        typeof o != `symbol` &&
        typeof o != `boolean`
          ? (e.type = o)
          : e.removeAttribute(`type`),
        t == null
          ? (o !== `submit` && o !== `reset`) || e.removeAttribute(`value`)
          : o === `number`
          ? ((t === 0 && e.value === ``) || e.value != t) &&
            (e.value = `` + Nt(t))
          : e.value !== `` + Nt(t) && (e.value = `` + Nt(t)),
        t == null
          ? n == null
            ? r != null && e.removeAttribute(`value`)
            : P(e, o, Nt(n))
          : P(e, o, Nt(t)),
        i == null && a != null && (e.defaultChecked = !!a),
        i != null &&
          (e.checked = i && typeof i != `function` && typeof i != `symbol`),
        s != null &&
        typeof s != `function` &&
        typeof s != `symbol` &&
        typeof s != `boolean`
          ? (e.name = `` + Nt(s))
          : e.removeAttribute(`name`);
    }
    function Ht(e, t, n, r, i, a, o, s) {
      if (
        (a != null &&
          typeof a != `function` &&
          typeof a != `symbol` &&
          typeof a != `boolean` &&
          (e.type = a),
        t != null || n != null)
      ) {
        if (!((a !== `submit` && a !== `reset`) || t != null)) {
          It(e);
          return;
        }
        (n = n == null ? `` : `` + Nt(n)),
          (t = t == null ? n : `` + Nt(t)),
          s || t === e.value || (e.value = t),
          (e.defaultValue = t);
      }
      (r ??= i),
        (r = typeof r != `function` && typeof r != `symbol` && !!r),
        (e.checked = s ? e.checked : !!r),
        (e.defaultChecked = !!r),
        o != null &&
          typeof o != `function` &&
          typeof o != `symbol` &&
          typeof o != `boolean` &&
          (e.name = o),
        It(e);
    }
    function P(e, t, n) {
      (t === `number` && Rt(e.ownerDocument) === e) ||
        e.defaultValue === `` + n ||
        (e.defaultValue = `` + n);
    }
    function Ut(e, t, n, r) {
      if (((e = e.options), t)) {
        t = {};
        for (var i = 0; i < n.length; i++) t[`$` + n[i]] = !0;
        for (n = 0; n < e.length; n++)
          (i = t.hasOwnProperty(`$` + e[n].value)),
            e[n].selected !== i && (e[n].selected = i),
            i && r && (e[n].defaultSelected = !0);
      } else {
        for (n = `` + Nt(n), t = null, i = 0; i < e.length; i++) {
          if (e[i].value === n) {
            (e[i].selected = !0), r && (e[i].defaultSelected = !0);
            return;
          }
          t !== null || e[i].disabled || (t = e[i]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function Wt(e, t, n) {
      if (
        t != null &&
        ((t = `` + Nt(t)), t !== e.value && (e.value = t), n == null)
      ) {
        e.defaultValue !== t && (e.defaultValue = t);
        return;
      }
      e.defaultValue = n == null ? `` : `` + Nt(n);
    }
    function Gt(e, t, n, r) {
      if (t == null) {
        if (r != null) {
          if (n != null) throw Error(i(92));
          if (se(r)) {
            if (1 < r.length) throw Error(i(93));
            r = r[0];
          }
          n = r;
        }
        (n ??= ``), (t = n);
      }
      (n = Nt(t)),
        (e.defaultValue = n),
        (r = e.textContent),
        r === n && r !== `` && r !== null && (e.value = r),
        It(e);
    }
    function Jt(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var Yt = new Set(
      `animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(
        ` `
      )
    );
    function Xt(e, t, n) {
      var r = t.indexOf(`--`) === 0;
      n == null || typeof n == `boolean` || n === ``
        ? r
          ? e.setProperty(t, ``)
          : t === `float`
          ? (e.cssFloat = ``)
          : (e[t] = ``)
        : r
        ? e.setProperty(t, n)
        : typeof n != `number` || n === 0 || Yt.has(t)
        ? t === `float`
          ? (e.cssFloat = n)
          : (e[t] = (`` + n).trim())
        : (e[t] = n + `px`);
    }
    function Zt(e, t, n) {
      if (t != null && typeof t != `object`) throw Error(i(62));
      if (((e = e.style), n != null)) {
        for (var r in n)
          !n.hasOwnProperty(r) ||
            (t != null && t.hasOwnProperty(r)) ||
            (r.indexOf(`--`) === 0
              ? e.setProperty(r, ``)
              : r === `float`
              ? (e.cssFloat = ``)
              : (e[r] = ``));
        for (var a in t)
          (r = t[a]), t.hasOwnProperty(a) && n[a] !== r && Xt(e, a, r);
      } else for (var o in t) t.hasOwnProperty(o) && Xt(e, o, t[o]);
    }
    function Qt(e) {
      if (e.indexOf(`-`) === -1) return !1;
      switch (e) {
        case `annotation-xml`:
        case `color-profile`:
        case `font-face`:
        case `font-face-src`:
        case `font-face-uri`:
        case `font-face-format`:
        case `font-face-name`:
        case `missing-glyph`:
          return !1;
        default:
          return !0;
      }
    }
    var $t = new Map([
        [`acceptCharset`, `accept-charset`],
        [`htmlFor`, `for`],
        [`httpEquiv`, `http-equiv`],
        [`crossOrigin`, `crossorigin`],
        [`accentHeight`, `accent-height`],
        [`alignmentBaseline`, `alignment-baseline`],
        [`arabicForm`, `arabic-form`],
        [`baselineShift`, `baseline-shift`],
        [`capHeight`, `cap-height`],
        [`clipPath`, `clip-path`],
        [`clipRule`, `clip-rule`],
        [`colorInterpolation`, `color-interpolation`],
        [`colorInterpolationFilters`, `color-interpolation-filters`],
        [`colorProfile`, `color-profile`],
        [`colorRendering`, `color-rendering`],
        [`dominantBaseline`, `dominant-baseline`],
        [`enableBackground`, `enable-background`],
        [`fillOpacity`, `fill-opacity`],
        [`fillRule`, `fill-rule`],
        [`floodColor`, `flood-color`],
        [`floodOpacity`, `flood-opacity`],
        [`fontFamily`, `font-family`],
        [`fontSize`, `font-size`],
        [`fontSizeAdjust`, `font-size-adjust`],
        [`fontStretch`, `font-stretch`],
        [`fontStyle`, `font-style`],
        [`fontVariant`, `font-variant`],
        [`fontWeight`, `font-weight`],
        [`glyphName`, `glyph-name`],
        [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`],
        [`glyphOrientationVertical`, `glyph-orientation-vertical`],
        [`horizAdvX`, `horiz-adv-x`],
        [`horizOriginX`, `horiz-origin-x`],
        [`imageRendering`, `image-rendering`],
        [`letterSpacing`, `letter-spacing`],
        [`lightingColor`, `lighting-color`],
        [`markerEnd`, `marker-end`],
        [`markerMid`, `marker-mid`],
        [`markerStart`, `marker-start`],
        [`overlinePosition`, `overline-position`],
        [`overlineThickness`, `overline-thickness`],
        [`paintOrder`, `paint-order`],
        [`panose-1`, `panose-1`],
        [`pointerEvents`, `pointer-events`],
        [`renderingIntent`, `rendering-intent`],
        [`shapeRendering`, `shape-rendering`],
        [`stopColor`, `stop-color`],
        [`stopOpacity`, `stop-opacity`],
        [`strikethroughPosition`, `strikethrough-position`],
        [`strikethroughThickness`, `strikethrough-thickness`],
        [`strokeDasharray`, `stroke-dasharray`],
        [`strokeDashoffset`, `stroke-dashoffset`],
        [`strokeLinecap`, `stroke-linecap`],
        [`strokeLinejoin`, `stroke-linejoin`],
        [`strokeMiterlimit`, `stroke-miterlimit`],
        [`strokeOpacity`, `stroke-opacity`],
        [`strokeWidth`, `stroke-width`],
        [`textAnchor`, `text-anchor`],
        [`textDecoration`, `text-decoration`],
        [`textRendering`, `text-rendering`],
        [`transformOrigin`, `transform-origin`],
        [`underlinePosition`, `underline-position`],
        [`underlineThickness`, `underline-thickness`],
        [`unicodeBidi`, `unicode-bidi`],
        [`unicodeRange`, `unicode-range`],
        [`unitsPerEm`, `units-per-em`],
        [`vAlphabetic`, `v-alphabetic`],
        [`vHanging`, `v-hanging`],
        [`vIdeographic`, `v-ideographic`],
        [`vMathematical`, `v-mathematical`],
        [`vectorEffect`, `vector-effect`],
        [`vertAdvY`, `vert-adv-y`],
        [`vertOriginX`, `vert-origin-x`],
        [`vertOriginY`, `vert-origin-y`],
        [`wordSpacing`, `word-spacing`],
        [`writingMode`, `writing-mode`],
        [`xmlnsXlink`, `xmlns:xlink`],
        [`xHeight`, `x-height`]
      ]),
      en = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function tn(e) {
      return en.test(`` + e)
        ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`
        : e;
    }
    function nn() {}
    var rn = null;
    function an(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var on = null,
      sn = null;
    function cn(e) {
      var t = bt(e);
      if (t && (e = t.stateNode)) {
        var n = e[dt] || null;
        a: switch (((e = t.stateNode), t.type)) {
          case `input`:
            if (
              (Vt(
                e,
                n.value,
                n.defaultValue,
                n.defaultValue,
                n.checked,
                n.defaultChecked,
                n.type,
                n.name
              ),
              (t = n.name),
              n.type === `radio` && t != null)
            ) {
              for (n = e; n.parentNode; ) n = n.parentNode;
              for (
                n = n.querySelectorAll(
                  `input[name="` + Bt(`` + t) + `"][type="radio"]`
                ),
                  t = 0;
                t < n.length;
                t++
              ) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                  var a = r[dt] || null;
                  if (!a) throw Error(i(90));
                  Vt(
                    r,
                    a.value,
                    a.defaultValue,
                    a.defaultValue,
                    a.checked,
                    a.defaultChecked,
                    a.type,
                    a.name
                  );
                }
              }
              for (t = 0; t < n.length; t++)
                (r = n[t]), r.form === e.form && Lt(r);
            }
            break a;
          case `textarea`:
            Wt(e, n.value, n.defaultValue);
            break a;
          case `select`:
            (t = n.value), t != null && Ut(e, !!n.multiple, t, !1);
        }
      }
    }
    var ln = !1;
    function un(e, t, n) {
      if (ln) return e(t, n);
      ln = !0;
      try {
        return e(t);
      } finally {
        if (
          ((ln = !1),
          (on !== null || sn !== null) &&
            (Eu(), on && ((t = on), (e = sn), (sn = on = null), cn(t), e)))
        )
          for (t = 0; t < e.length; t++) cn(e[t]);
      }
    }
    function dn(e, t) {
      var n = e.stateNode;
      if (n === null) return null;
      var r = n[dt] || null;
      if (r === null) return null;
      n = r[t];
      a: switch (t) {
        case `onClick`:
        case `onClickCapture`:
        case `onDoubleClick`:
        case `onDoubleClickCapture`:
        case `onMouseDown`:
        case `onMouseDownCapture`:
        case `onMouseMove`:
        case `onMouseMoveCapture`:
        case `onMouseUp`:
        case `onMouseUpCapture`:
        case `onMouseEnter`:
          (r = !r.disabled) ||
            ((e = e.type),
            (r = !(
              e === `button` ||
              e === `input` ||
              e === `select` ||
              e === `textarea`
            ))),
            (e = !r);
          break a;
        default:
          e = !1;
      }
      if (e) return null;
      if (n && typeof n != `function`) throw Error(i(231, t, typeof n));
      return n;
    }
    var fn = !(
        typeof window > `u` ||
        window.document === void 0 ||
        window.document.createElement === void 0
      ),
      pn = !1;
    if (fn)
      try {
        var mn = {};
        Object.defineProperty(mn, `passive`, {
          get: function() {
            pn = !0;
          }
        }),
          window.addEventListener(`test`, mn, mn),
          window.removeEventListener(`test`, mn, mn);
      } catch {
        pn = !1;
      }
    var hn = null,
      gn = null,
      _n = null;
    function vn() {
      if (_n) return _n;
      var e,
        t = gn,
        n = t.length,
        r,
        i = `value` in hn ? hn.value : hn.textContent,
        a = i.length;
      for (e = 0; e < n && t[e] === i[e]; e++);
      var o = n - e;
      for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
      return (_n = i.slice(e, 1 < r ? 1 - r : void 0));
    }
    function yn(e) {
      var t = e.keyCode;
      return (
        `charCode` in e
          ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
          : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function bn() {
      return !0;
    }
    function xn() {
      return !1;
    }
    function Sn(e) {
      function t(t, n, r, i, a) {
        for (var o in ((this._reactName = t),
        (this._targetInst = r),
        (this.type = n),
        (this.nativeEvent = i),
        (this.target = a),
        (this.currentTarget = null),
        e))
          e.hasOwnProperty(o) && ((t = e[o]), (this[o] = t ? t(i) : i[o]));
        return (
          (this.isDefaultPrevented = (i.defaultPrevented == null
          ? !1 === i.returnValue
          : i.defaultPrevented)
            ? bn
            : xn),
          (this.isPropagationStopped = xn),
          this
        );
      }
      return (
        f(t.prototype, {
          preventDefault: function() {
            this.defaultPrevented = !0;
            var e = this.nativeEvent;
            e &&
              (e.preventDefault
                ? e.preventDefault()
                : typeof e.returnValue != `unknown` && (e.returnValue = !1),
              (this.isDefaultPrevented = bn));
          },
          stopPropagation: function() {
            var e = this.nativeEvent;
            e &&
              (e.stopPropagation
                ? e.stopPropagation()
                : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0),
              (this.isPropagationStopped = bn));
          },
          persist: function() {},
          isPersistent: bn
        }),
        t
      );
    }
    var Cn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0
      },
      wn = Sn(Cn),
      Tn = f({}, Cn, { view: 0, detail: 0 }),
      En = Sn(Tn),
      Dn,
      On,
      kn,
      An = f({}, Tn, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: Vn,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
          return e.relatedTarget === void 0
            ? e.fromElement === e.srcElement
              ? e.toElement
              : e.fromElement
            : e.relatedTarget;
        },
        movementX: function(e) {
          return `movementX` in e
            ? e.movementX
            : (e !== kn &&
                (kn && e.type === `mousemove`
                  ? ((Dn = e.screenX - kn.screenX),
                    (On = e.screenY - kn.screenY))
                  : (On = Dn = 0),
                (kn = e)),
              Dn);
        },
        movementY: function(e) {
          return `movementY` in e ? e.movementY : On;
        }
      }),
      jn = Sn(An),
      Mn = Sn(f({}, An, { dataTransfer: 0 })),
      Nn = Sn(f({}, Tn, { relatedTarget: 0 })),
      Pn = Sn(
        f({}, Cn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })
      ),
      Fn = Sn(
        f({}, Cn, {
          clipboardData: function(e) {
            return `clipboardData` in e
              ? e.clipboardData
              : window.clipboardData;
          }
        })
      ),
      In = Sn(f({}, Cn, { data: 0 })),
      Ln = {
        Esc: `Escape`,
        Spacebar: ` `,
        Left: `ArrowLeft`,
        Up: `ArrowUp`,
        Right: `ArrowRight`,
        Down: `ArrowDown`,
        Del: `Delete`,
        Win: `OS`,
        Menu: `ContextMenu`,
        Apps: `ContextMenu`,
        Scroll: `ScrollLock`,
        MozPrintableKey: `Unidentified`
      },
      Rn = {
        8: `Backspace`,
        9: `Tab`,
        12: `Clear`,
        13: `Enter`,
        16: `Shift`,
        17: `Control`,
        18: `Alt`,
        19: `Pause`,
        20: `CapsLock`,
        27: `Escape`,
        32: ` `,
        33: `PageUp`,
        34: `PageDown`,
        35: `End`,
        36: `Home`,
        37: `ArrowLeft`,
        38: `ArrowUp`,
        39: `ArrowRight`,
        40: `ArrowDown`,
        45: `Insert`,
        46: `Delete`,
        112: `F1`,
        113: `F2`,
        114: `F3`,
        115: `F4`,
        116: `F5`,
        117: `F6`,
        118: `F7`,
        119: `F8`,
        120: `F9`,
        121: `F10`,
        122: `F11`,
        123: `F12`,
        144: `NumLock`,
        145: `ScrollLock`,
        224: `Meta`
      },
      zn = {
        Alt: `altKey`,
        Control: `ctrlKey`,
        Meta: `metaKey`,
        Shift: `shiftKey`
      };
    function Bn(e) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(e)
        : (e = zn[e])
        ? !!t[e]
        : !1;
    }
    function Vn() {
      return Bn;
    }
    var Hn = Sn(
        f({}, Tn, {
          key: function(e) {
            if (e.key) {
              var t = Ln[e.key] || e.key;
              if (t !== `Unidentified`) return t;
            }
            return e.type === `keypress`
              ? ((e = yn(e)), e === 13 ? `Enter` : String.fromCharCode(e))
              : e.type === `keydown` || e.type === `keyup`
              ? Rn[e.keyCode] || `Unidentified`
              : ``;
          },
          code: 0,
          location: 0,
          ctrlKey: 0,
          shiftKey: 0,
          altKey: 0,
          metaKey: 0,
          repeat: 0,
          locale: 0,
          getModifierState: Vn,
          charCode: function(e) {
            return e.type === `keypress` ? yn(e) : 0;
          },
          keyCode: function(e) {
            return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
          },
          which: function(e) {
            return e.type === `keypress`
              ? yn(e)
              : e.type === `keydown` || e.type === `keyup`
              ? e.keyCode
              : 0;
          }
        })
      ),
      Un = Sn(
        f({}, An, {
          pointerId: 0,
          width: 0,
          height: 0,
          pressure: 0,
          tangentialPressure: 0,
          tiltX: 0,
          tiltY: 0,
          twist: 0,
          pointerType: 0,
          isPrimary: 0
        })
      ),
      Wn = Sn(
        f({}, Tn, {
          touches: 0,
          targetTouches: 0,
          changedTouches: 0,
          altKey: 0,
          metaKey: 0,
          ctrlKey: 0,
          shiftKey: 0,
          getModifierState: Vn
        })
      ),
      Gn = Sn(f({}, Cn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })),
      Kn = Sn(
        f({}, An, {
          deltaX: function(e) {
            return `deltaX` in e
              ? e.deltaX
              : `wheelDeltaX` in e
              ? -e.wheelDeltaX
              : 0;
          },
          deltaY: function(e) {
            return `deltaY` in e
              ? e.deltaY
              : `wheelDeltaY` in e
              ? -e.wheelDeltaY
              : `wheelDelta` in e
              ? -e.wheelDelta
              : 0;
          },
          deltaZ: 0,
          deltaMode: 0
        })
      ),
      qn = Sn(f({}, Cn, { newState: 0, oldState: 0 })),
      Jn = [9, 13, 27, 32],
      Yn = fn && `CompositionEvent` in window,
      Xn = null;
    fn && `documentMode` in document && (Xn = document.documentMode);
    var Zn = fn && `TextEvent` in window && !Xn,
      Qn = fn && (!Yn || (Xn && 8 < Xn && 11 >= Xn)),
      $n = ` `,
      er = !1;
    function tr(e, t) {
      switch (e) {
        case `keyup`:
          return Jn.indexOf(t.keyCode) !== -1;
        case `keydown`:
          return t.keyCode !== 229;
        case `keypress`:
        case `mousedown`:
        case `focusout`:
          return !0;
        default:
          return !1;
      }
    }
    function nr(e) {
      return (
        (e = e.detail), typeof e == `object` && `data` in e ? e.data : null
      );
    }
    var rr = !1;
    function ir(e, t) {
      switch (e) {
        case `compositionend`:
          return nr(t);
        case `keypress`:
          return t.which === 32 ? ((er = !0), $n) : null;
        case `textInput`:
          return (e = t.data), e === $n && er ? null : e;
        default:
          return null;
      }
    }
    function ar(e, t) {
      if (rr)
        return e === `compositionend` || (!Yn && tr(e, t))
          ? ((e = vn()), (_n = gn = hn = null), (rr = !1), e)
          : null;
      switch (e) {
        case `paste`:
          return null;
        case `keypress`:
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case `compositionend`:
          return Qn && t.locale !== `ko` ? null : t.data;
        default:
          return null;
      }
    }
    var or = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0
    };
    function sr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === `input` ? !!or[e.type] : t === `textarea`;
    }
    function cr(e, t, n, r) {
      on ? (sn ? sn.push(r) : (sn = [r])) : (on = r),
        (t = jd(t, `onChange`)),
        0 < t.length &&
          ((n = new wn(`onChange`, `change`, null, n, r)),
          e.push({ event: n, listeners: t }));
    }
    var lr = null,
      ur = null;
    function dr(e) {
      wd(e, 0);
    }
    function fr(e) {
      if (Lt(xt(e))) return e;
    }
    function pr(e, t) {
      if (e === `change`) return t;
    }
    var mr = !1;
    if (fn) {
      var hr;
      if (fn) {
        var gr = `oninput` in document;
        if (!gr) {
          var _r = document.createElement(`div`);
          _r.setAttribute(`oninput`, `return;`),
            (gr = typeof _r.oninput == `function`);
        }
        hr = gr;
      } else hr = !1;
      mr = hr && (!document.documentMode || 9 < document.documentMode);
    }
    function vr() {
      lr && (lr.detachEvent(`onpropertychange`, yr), (ur = lr = null));
    }
    function yr(e) {
      if (e.propertyName === `value` && fr(ur)) {
        var t = [];
        cr(t, ur, e, an(e)), un(dr, t);
      }
    }
    function br(e, t, n) {
      e === `focusin`
        ? (vr(), (lr = t), (ur = n), lr.attachEvent(`onpropertychange`, yr))
        : e === `focusout` && vr();
    }
    function xr(e) {
      if (e === `selectionchange` || e === `keyup` || e === `keydown`)
        return fr(ur);
    }
    function Sr(e, t) {
      if (e === `click`) return fr(t);
    }
    function Cr(e, t) {
      if (e === `input` || e === `change`) return fr(t);
    }
    function wr(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var Tr = typeof Object.is == `function` ? Object.is : wr;
    function Er(e, t) {
      if (Tr(e, t)) return !0;
      if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
      var n = Object.keys(e),
        r = Object.keys(t);
      if (n.length !== r.length) return !1;
      for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!Te.call(t, i) || !Tr(e[i], t[i])) return !1;
      }
      return !0;
    }
    function Dr(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function Or(e, t) {
      var n = Dr(e);
      e = 0;
      for (var r; n; ) {
        if (n.nodeType === 3) {
          if (((r = e + n.textContent.length), e <= t && r >= t))
            return { node: n, offset: t - e };
          e = r;
        }
        a: {
          for (; n; ) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break a;
            }
            n = n.parentNode;
          }
          n = void 0;
        }
        n = Dr(n);
      }
    }
    function kr(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
          ? kr(e, t.parentNode)
          : `contains` in e
          ? e.contains(t)
          : e.compareDocumentPosition
          ? !!(e.compareDocumentPosition(t) & 16)
          : !1
        : !1;
    }
    function Ar(e) {
      e =
        e != null &&
        e.ownerDocument != null &&
        e.ownerDocument.defaultView != null
          ? e.ownerDocument.defaultView
          : window;
      for (var t = Rt(e.document); t instanceof e.HTMLIFrameElement; ) {
        try {
          var n = typeof t.contentWindow.location.href == `string`;
        } catch {
          n = !1;
        }
        if (n) e = t.contentWindow;
        else break;
        t = Rt(e.document);
      }
      return t;
    }
    function jr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        ((t === `input` &&
          (e.type === `text` ||
            e.type === `search` ||
            e.type === `tel` ||
            e.type === `url` ||
            e.type === `password`)) ||
          t === `textarea` ||
          e.contentEditable === `true`)
      );
    }
    var Mr = fn && `documentMode` in document && 11 >= document.documentMode,
      Nr = null,
      Pr = null,
      Fr = null,
      Ir = !1;
    function Lr(e, t, n) {
      var r =
        n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      Ir ||
        Nr == null ||
        Nr !== Rt(r) ||
        ((r = Nr),
        `selectionStart` in r && jr(r)
          ? (r = { start: r.selectionStart, end: r.selectionEnd })
          : ((r = (
              (r.ownerDocument && r.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (r = {
              anchorNode: r.anchorNode,
              anchorOffset: r.anchorOffset,
              focusNode: r.focusNode,
              focusOffset: r.focusOffset
            })),
        (Fr && Er(Fr, r)) ||
          ((Fr = r),
          (r = jd(Pr, `onSelect`)),
          0 < r.length &&
            ((t = new wn(`onSelect`, `select`, null, t, n)),
            e.push({ event: t, listeners: r }),
            (t.target = Nr))));
    }
    function Rr(e, t) {
      var n = {};
      return (
        (n[e.toLowerCase()] = t.toLowerCase()),
        (n[`Webkit` + e] = `webkit` + t),
        (n[`Moz` + e] = `moz` + t),
        n
      );
    }
    var zr = {
        animationend: Rr(`Animation`, `AnimationEnd`),
        animationiteration: Rr(`Animation`, `AnimationIteration`),
        animationstart: Rr(`Animation`, `AnimationStart`),
        transitionrun: Rr(`Transition`, `TransitionRun`),
        transitionstart: Rr(`Transition`, `TransitionStart`),
        transitioncancel: Rr(`Transition`, `TransitionCancel`),
        transitionend: Rr(`Transition`, `TransitionEnd`)
      },
      Br = {},
      Vr = {};
    fn &&
      ((Vr = document.createElement(`div`).style),
      `AnimationEvent` in window ||
        (delete zr.animationend.animation,
        delete zr.animationiteration.animation,
        delete zr.animationstart.animation),
      `TransitionEvent` in window || delete zr.transitionend.transition);
    function Hr(e) {
      if (Br[e]) return Br[e];
      if (!zr[e]) return e;
      var t = zr[e],
        n;
      for (n in t) if (t.hasOwnProperty(n) && n in Vr) return (Br[e] = t[n]);
      return e;
    }
    var Ur = Hr(`animationend`),
      Wr = Hr(`animationiteration`),
      Gr = Hr(`animationstart`),
      Kr = Hr(`transitionrun`),
      qr = Hr(`transitionstart`),
      Jr = Hr(`transitioncancel`),
      Yr = Hr(`transitionend`),
      Xr = new Map(),
      Zr = `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(
        ` `
      );
    Zr.push(`scrollEnd`);
    function Qr(e, t) {
      Xr.set(e, t), Et(t, [e]);
    }
    var $r =
        typeof reportError == `function`
          ? reportError
          : function(e) {
              if (
                typeof window == `object` &&
                typeof window.ErrorEvent == `function`
              ) {
                var t = new window.ErrorEvent(`error`, {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == `object` && e && typeof e.message == `string`
                      ? String(e.message)
                      : String(e),
                  error: e
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == `object` &&
                typeof process.emit == `function`
              ) {
                process.emit(`uncaughtException`, e);
                return;
              }
              console.error(e);
            },
      ei = [],
      ti = 0,
      ni = 0;
    function ri() {
      for (var e = ti, t = (ni = ti = 0); t < e; ) {
        var n = ei[t];
        ei[t++] = null;
        var r = ei[t];
        ei[t++] = null;
        var i = ei[t];
        ei[t++] = null;
        var a = ei[t];
        if (((ei[t++] = null), r !== null && i !== null)) {
          var o = r.pending;
          o === null ? (i.next = i) : ((i.next = o.next), (o.next = i)),
            (r.pending = i);
        }
        a !== 0 && si(n, i, a);
      }
    }
    function ii(e, t, n, r) {
      (ei[ti++] = e),
        (ei[ti++] = t),
        (ei[ti++] = n),
        (ei[ti++] = r),
        (ni |= r),
        (e.lanes |= r),
        (e = e.alternate),
        e !== null && (e.lanes |= r);
    }
    function ai(e, t, n, r) {
      return ii(e, t, n, r), ci(e);
    }
    function oi(e, t) {
      return ii(e, null, null, t), ci(e);
    }
    function si(e, t, n) {
      e.lanes |= n;
      var r = e.alternate;
      r !== null && (r.lanes |= n);
      for (var i = !1, a = e.return; a !== null; )
        (a.childLanes |= n),
          (r = a.alternate),
          r !== null && (r.childLanes |= n),
          a.tag === 22 &&
            ((e = a.stateNode), e === null || e._visibility & 1 || (i = !0)),
          (e = a),
          (a = a.return);
      return e.tag === 3
        ? ((a = e.stateNode),
          i &&
            t !== null &&
            ((i = 31 - Ve(n)),
            (e = a.hiddenUpdates),
            (r = e[i]),
            r === null ? (e[i] = [t]) : r.push(t),
            (t.lane = n | 536870912)),
          a)
        : null;
    }
    function ci(e) {
      if (50 < _u) throw ((_u = 0), (vu = null), Error(i(185)));
      for (var t = e.return; t !== null; ) (e = t), (t = e.return);
      return e.tag === 3 ? e.stateNode : null;
    }
    var li = {};
    function ui(e, t, n, r) {
      (this.tag = e),
        (this.key = n),
        (this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = t),
        (this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null),
        (this.mode = r),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null);
    }
    function di(e, t, n, r) {
      return new ui(e, t, n, r);
    }
    function fi(e) {
      return (e = e.prototype), !(!e || !e.isReactComponent);
    }
    function pi(e, t) {
      var n = e.alternate;
      return (
        n === null
          ? ((n = di(e.tag, t, e.key, e.mode)),
            (n.elementType = e.elementType),
            (n.type = e.type),
            (n.stateNode = e.stateNode),
            (n.alternate = e),
            (e.alternate = n))
          : ((n.pendingProps = t),
            (n.type = e.type),
            (n.flags = 0),
            (n.subtreeFlags = 0),
            (n.deletions = null)),
        (n.flags = e.flags & 65011712),
        (n.childLanes = e.childLanes),
        (n.lanes = e.lanes),
        (n.child = e.child),
        (n.memoizedProps = e.memoizedProps),
        (n.memoizedState = e.memoizedState),
        (n.updateQueue = e.updateQueue),
        (t = e.dependencies),
        (n.dependencies =
          t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (n.sibling = e.sibling),
        (n.index = e.index),
        (n.ref = e.ref),
        (n.refCleanup = e.refCleanup),
        n
      );
    }
    function mi(e, t) {
      e.flags &= 65011714;
      var n = e.alternate;
      return (
        n === null
          ? ((e.childLanes = 0),
            (e.lanes = t),
            (e.child = null),
            (e.subtreeFlags = 0),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.updateQueue = null),
            (e.dependencies = null),
            (e.stateNode = null))
          : ((e.childLanes = n.childLanes),
            (e.lanes = n.lanes),
            (e.child = n.child),
            (e.subtreeFlags = 0),
            (e.deletions = null),
            (e.memoizedProps = n.memoizedProps),
            (e.memoizedState = n.memoizedState),
            (e.updateQueue = n.updateQueue),
            (e.type = n.type),
            (t = n.dependencies),
            (e.dependencies =
              t === null
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext })),
        e
      );
    }
    function hi(e, t, n, r, a, o) {
      var s = 0;
      if (((r = e), typeof e == `function`)) fi(e) && (s = 1);
      else if (typeof e == `string`)
        s = Gf(e, n, fe.current)
          ? 26
          : e === `html` || e === `head` || e === `body`
          ? 27
          : 5;
      else
        a: switch (e) {
          case te:
            return (
              (e = di(31, n, t, a)), (e.elementType = te), (e.lanes = o), e
            );
          case g:
            return gi(n.children, a, o, t);
          case _:
            (s = 8), (a |= 24);
            break;
          case v:
            return (
              (e = di(12, n, t, a | 2)), (e.elementType = v), (e.lanes = o), e
            );
          case S:
            return (e = di(13, n, t, a)), (e.elementType = S), (e.lanes = o), e;
          case C:
            return (e = di(19, n, t, a)), (e.elementType = C), (e.lanes = o), e;
          default:
            if (typeof e == `object` && e)
              switch (e.$$typeof) {
                case b:
                  s = 10;
                  break a;
                case y:
                  s = 9;
                  break a;
                case x:
                  s = 11;
                  break a;
                case ee:
                  s = 14;
                  break a;
                case w:
                  (s = 16), (r = null);
                  break a;
              }
            (s = 29),
              (n = Error(i(130, e === null ? `null` : typeof e, ``))),
              (r = null);
        }
      return (
        (t = di(s, n, t, a)),
        (t.elementType = e),
        (t.type = r),
        (t.lanes = o),
        t
      );
    }
    function gi(e, t, n, r) {
      return (e = di(7, e, r, t)), (e.lanes = n), e;
    }
    function _i(e, t, n) {
      return (e = di(6, e, null, t)), (e.lanes = n), e;
    }
    function vi(e) {
      var t = di(18, null, null, 0);
      return (t.stateNode = e), t;
    }
    function yi(e, t, n) {
      return (
        (t = di(4, e.children === null ? [] : e.children, e.key, t)),
        (t.lanes = n),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation
        }),
        t
      );
    }
    var bi = new WeakMap();
    function xi(e, t) {
      if (typeof e == `object` && e) {
        var n = bi.get(e);
        return n === void 0
          ? ((t = { value: e, source: t, stack: we(t) }), bi.set(e, t), t)
          : n;
      }
      return { value: e, source: t, stack: we(t) };
    }
    var Si = [],
      Ci = 0,
      wi = null,
      Ti = 0,
      Ei = [],
      Di = 0,
      Oi = null,
      ki = 1,
      Ai = ``;
    function ji(e, t) {
      (Si[Ci++] = Ti), (Si[Ci++] = wi), (wi = e), (Ti = t);
    }
    function Mi(e, t, n) {
      (Ei[Di++] = ki), (Ei[Di++] = Ai), (Ei[Di++] = Oi), (Oi = e);
      var r = ki;
      e = Ai;
      var i = 32 - Ve(r) - 1;
      (r &= ~(1 << i)), (n += 1);
      var a = 32 - Ve(t) + i;
      if (30 < a) {
        var o = i - (i % 5);
        (a = (r & ((1 << o) - 1)).toString(32)),
          (r >>= o),
          (i -= o),
          (ki = (1 << (32 - Ve(t) + i)) | (n << i) | r),
          (Ai = a + e);
      } else (ki = (1 << a) | (n << i) | r), (Ai = e);
    }
    function Ni(e) {
      e.return !== null && (ji(e, 1), Mi(e, 1, 0));
    }
    function Pi(e) {
      for (; e === wi; )
        (wi = Si[--Ci]), (Si[Ci] = null), (Ti = Si[--Ci]), (Si[Ci] = null);
      for (; e === Oi; )
        (Oi = Ei[--Di]),
          (Ei[Di] = null),
          (Ai = Ei[--Di]),
          (Ei[Di] = null),
          (ki = Ei[--Di]),
          (Ei[Di] = null);
    }
    function Fi(e, t) {
      (Ei[Di++] = ki),
        (Ei[Di++] = Ai),
        (Ei[Di++] = Oi),
        (ki = t.id),
        (Ai = t.overflow),
        (Oi = e);
    }
    var Ii = null,
      Li = null,
      F = !1,
      Ri = null,
      zi = !1,
      Bi = Error(i(519));
    function Vi(e) {
      throw (qi(
        xi(
          Error(
            i(
              418,
              1 < arguments.length && arguments[1] !== void 0 && arguments[1]
                ? `text`
                : `HTML`,
              ``
            )
          ),
          e
        )
      ),
      Bi);
    }
    function Hi(e) {
      var t = e.stateNode,
        n = e.type,
        r = e.memoizedProps;
      switch (((t[ut] = e), (t[dt] = r), n)) {
        case `dialog`:
          K(`cancel`, t), K(`close`, t);
          break;
        case `iframe`:
        case `object`:
        case `embed`:
          K(`load`, t);
          break;
        case `video`:
        case `audio`:
          for (n = 0; n < Sd.length; n++) K(Sd[n], t);
          break;
        case `source`:
          K(`error`, t);
          break;
        case `img`:
        case `image`:
        case `link`:
          K(`error`, t), K(`load`, t);
          break;
        case `details`:
          K(`toggle`, t);
          break;
        case `input`:
          K(`invalid`, t),
            Ht(
              t,
              r.value,
              r.defaultValue,
              r.checked,
              r.defaultChecked,
              r.type,
              r.name,
              !0
            );
          break;
        case `select`:
          K(`invalid`, t);
          break;
        case `textarea`:
          K(`invalid`, t), Gt(t, r.value, r.defaultValue, r.children);
      }
      (n = r.children),
        (typeof n != `string` &&
          typeof n != `number` &&
          typeof n != `bigint`) ||
        t.textContent === `` + n ||
        !0 === r.suppressHydrationWarning ||
        Ld(t.textContent, n)
          ? (r.popover != null && (K(`beforetoggle`, t), K(`toggle`, t)),
            r.onScroll != null && K(`scroll`, t),
            r.onScrollEnd != null && K(`scrollend`, t),
            r.onClick != null && (t.onclick = nn),
            (t = !0))
          : (t = !1),
        t || Vi(e, !0);
    }
    function Ui(e) {
      for (Ii = e.return; Ii; )
        switch (Ii.tag) {
          case 5:
          case 31:
          case 13:
            zi = !1;
            return;
          case 27:
          case 3:
            zi = !0;
            return;
          default:
            Ii = Ii.return;
        }
    }
    function Wi(e) {
      if (e !== Ii) return !1;
      if (!F) return Ui(e), (F = !0), !1;
      var t = e.tag,
        n;
      if (
        ((n = t !== 3 && t !== 27) &&
          ((n = t === 5) &&
            ((n = e.type),
            (n =
              !(n !== `form` && n !== `button`) || J(e.type, e.memoizedProps))),
          (n = !n)),
        n && Li && Vi(e),
        Ui(e),
        t === 13)
      ) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(i(317));
        Li = ff(e);
      } else if (t === 31) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(i(317));
        Li = ff(e);
      } else
        t === 27
          ? ((t = Li),
            ef(e.type) ? ((e = df), (df = null), (Li = e)) : (Li = t))
          : (Li = Ii ? X(e.stateNode.nextSibling) : null);
      return !0;
    }
    function Gi() {
      (Li = Ii = null), (F = !1);
    }
    function Ki() {
      var e = Ri;
      return (
        e !== null &&
          (ru === null ? (ru = e) : ru.push.apply(ru, e), (Ri = null)),
        e
      );
    }
    function qi(e) {
      Ri === null ? (Ri = [e]) : Ri.push(e);
    }
    var Ji = ue(null),
      Yi = null,
      Xi = null;
    function Zi(e, t, n) {
      O(Ji, t._currentValue), (t._currentValue = n);
    }
    function Qi(e) {
      (e._currentValue = Ji.current), de(Ji);
    }
    function $i(e, t, n) {
      for (; e !== null; ) {
        var r = e.alternate;
        if (
          ((e.childLanes & t) === t
            ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t)
            : ((e.childLanes |= t), r !== null && (r.childLanes |= t)),
          e === n)
        )
          break;
        e = e.return;
      }
    }
    function ea(e, t, n, r) {
      var a = e.child;
      for (a !== null && (a.return = e); a !== null; ) {
        var o = a.dependencies;
        if (o !== null) {
          var s = a.child;
          o = o.firstContext;
          a: for (; o !== null; ) {
            var c = o;
            o = a;
            for (var l = 0; l < t.length; l++)
              if (c.context === t[l]) {
                (o.lanes |= n),
                  (c = o.alternate),
                  c !== null && (c.lanes |= n),
                  $i(o.return, n, e),
                  r || (s = null);
                break a;
              }
            o = c.next;
          }
        } else if (a.tag === 18) {
          if (((s = a.return), s === null)) throw Error(i(341));
          (s.lanes |= n),
            (o = s.alternate),
            o !== null && (o.lanes |= n),
            $i(s, n, e),
            (s = null);
        } else s = a.child;
        if (s !== null) s.return = a;
        else
          for (s = a; s !== null; ) {
            if (s === e) {
              s = null;
              break;
            }
            if (((a = s.sibling), a !== null)) {
              (a.return = s.return), (s = a);
              break;
            }
            s = s.return;
          }
        a = s;
      }
    }
    function ta(e, t, n, r) {
      e = null;
      for (var a = t, o = !1; a !== null; ) {
        if (!o) {
          if (a.flags & 524288) o = !0;
          else if (a.flags & 262144) break;
        }
        if (a.tag === 10) {
          var s = a.alternate;
          if (s === null) throw Error(i(387));
          if (((s = s.memoizedProps), s !== null)) {
            var c = a.type;
            Tr(a.pendingProps.value, s.value) ||
              (e === null ? (e = [c]) : e.push(c));
          }
        } else if (a === me.current) {
          if (((s = a.alternate), s === null)) throw Error(i(387));
          s.memoizedState.memoizedState !== a.memoizedState.memoizedState &&
            (e === null ? (e = [ep]) : e.push(ep));
        }
        a = a.return;
      }
      e !== null && ea(t, e, n, r), (t.flags |= 262144);
    }
    function na(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!Tr(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next;
      }
      return !1;
    }
    function ra(e) {
      (Yi = e),
        (Xi = null),
        (e = e.dependencies),
        e !== null && (e.firstContext = null);
    }
    function ia(e) {
      return oa(Yi, e);
    }
    function aa(e, t) {
      return Yi === null && ra(e), oa(e, t);
    }
    function oa(e, t) {
      var n = t._currentValue;
      if (((t = { context: t, memoizedValue: n, next: null }), Xi === null)) {
        if (e === null) throw Error(i(308));
        (Xi = t),
          (e.dependencies = { lanes: 0, firstContext: t }),
          (e.flags |= 524288);
      } else Xi = Xi.next = t;
      return n;
    }
    var sa =
        typeof AbortController < `u`
          ? AbortController
          : function() {
              var e = [],
                t = (this.signal = {
                  aborted: !1,
                  addEventListener: function(t, n) {
                    e.push(n);
                  }
                });
              this.abort = function() {
                (t.aborted = !0),
                  e.forEach(function(e) {
                    return e();
                  });
              };
            },
      ca = t.unstable_scheduleCallback,
      la = t.unstable_NormalPriority,
      ua = {
        $$typeof: b,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
      };
    function da() {
      return { controller: new sa(), data: new Map(), refCount: 0 };
    }
    function fa(e) {
      e.refCount--,
        e.refCount === 0 &&
          ca(la, function() {
            e.controller.abort();
          });
    }
    var pa = null,
      ma = 0,
      ha = 0,
      ga = null;
    function _a(e, t) {
      if (pa === null) {
        var n = (pa = []);
        (ma = 0),
          (ha = gd()),
          (ga = {
            status: `pending`,
            value: void 0,
            then: function(e) {
              n.push(e);
            }
          });
      }
      return ma++, t.then(va, va), t;
    }
    function va() {
      if (--ma === 0 && pa !== null) {
        ga !== null && (ga.status = `fulfilled`);
        var e = pa;
        (pa = null), (ha = 0), (ga = null);
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function ya(e, t) {
      var n = [],
        r = {
          status: `pending`,
          value: null,
          reason: null,
          then: function(e) {
            n.push(e);
          }
        };
      return (
        e.then(
          function() {
            (r.status = `fulfilled`), (r.value = t);
            for (var e = 0; e < n.length; e++) (0, n[e])(t);
          },
          function(e) {
            for (r.status = `rejected`, r.reason = e, e = 0; e < n.length; e++)
              (0, n[e])(void 0);
          }
        ),
        r
      );
    }
    var ba = T.S;
    T.S = function(e, t) {
      (ou = ke()),
        typeof t == `object` && t && typeof t.then == `function` && _a(e, t),
        ba !== null && ba(e, t);
    };
    var xa = ue(null);
    function Sa() {
      var e = xa.current;
      return e === null ? B.pooledCache : e;
    }
    function Ca(e, t) {
      t === null ? O(xa, xa.current) : O(xa, t.pool);
    }
    function wa() {
      var e = Sa();
      return e === null ? null : { parent: ua._currentValue, pool: e };
    }
    var Ta = Error(i(460)),
      Ea = Error(i(474)),
      Da = Error(i(542)),
      Oa = { then: function() {} };
    function ka(e) {
      return (e = e.status), e === `fulfilled` || e === `rejected`;
    }
    function Aa(e, t, n) {
      switch (
        ((n = e[n]),
        n === void 0 ? e.push(t) : n !== t && (t.then(nn, nn), (t = n)),
        t.status)
      ) {
        case `fulfilled`:
          return t.value;
        case `rejected`:
          throw ((e = t.reason), Pa(e), e);
        default:
          if (typeof t.status == `string`) t.then(nn, nn);
          else {
            if (((e = B), e !== null && 100 < e.shellSuspendCounter))
              throw Error(i(482));
            (e = t),
              (e.status = `pending`),
              e.then(
                function(e) {
                  if (t.status === `pending`) {
                    var n = t;
                    (n.status = `fulfilled`), (n.value = e);
                  }
                },
                function(e) {
                  if (t.status === `pending`) {
                    var n = t;
                    (n.status = `rejected`), (n.reason = e);
                  }
                }
              );
          }
          switch (t.status) {
            case `fulfilled`:
              return t.value;
            case `rejected`:
              throw ((e = t.reason), Pa(e), e);
          }
          throw ((Ma = t), Ta);
      }
    }
    function ja(e) {
      try {
        var t = e._init;
        return t(e._payload);
      } catch (e) {
        throw typeof e == `object` && e && typeof e.then == `function`
          ? ((Ma = e), Ta)
          : e;
      }
    }
    var Ma = null;
    function Na() {
      if (Ma === null) throw Error(i(459));
      var e = Ma;
      return (Ma = null), e;
    }
    function Pa(e) {
      if (e === Ta || e === Da) throw Error(i(483));
    }
    var Fa = null,
      Ia = 0;
    function La(e) {
      var t = Ia;
      return (Ia += 1), Fa === null && (Fa = []), Aa(Fa, e, t);
    }
    function Ra(e, t) {
      (t = t.props.ref), (e.ref = t === void 0 ? null : t);
    }
    function za(e, t) {
      throw t.$$typeof === p
        ? Error(i(525))
        : ((e = Object.prototype.toString.call(t)),
          Error(
            i(
              31,
              e === `[object Object]`
                ? `object with keys {` + Object.keys(t).join(`, `) + `}`
                : e
            )
          ));
    }
    function Ba(e) {
      function t(t, n) {
        if (e) {
          var r = t.deletions;
          r === null ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
        }
      }
      function n(n, r) {
        if (!e) return null;
        for (; r !== null; ) t(n, r), (r = r.sibling);
        return null;
      }
      function r(e) {
        for (var t = new Map(); e !== null; )
          e.key === null ? t.set(e.index, e) : t.set(e.key, e), (e = e.sibling);
        return t;
      }
      function a(e, t) {
        return (e = pi(e, t)), (e.index = 0), (e.sibling = null), e;
      }
      function o(t, n, r) {
        return (
          (t.index = r),
          e
            ? ((r = t.alternate),
              r === null
                ? ((t.flags |= 67108866), n)
                : ((r = r.index), r < n ? ((t.flags |= 67108866), n) : r))
            : ((t.flags |= 1048576), n)
        );
      }
      function s(t) {
        return e && t.alternate === null && (t.flags |= 67108866), t;
      }
      function c(e, t, n, r) {
        return t === null || t.tag !== 6
          ? ((t = _i(n, e.mode, r)), (t.return = e), t)
          : ((t = a(t, n)), (t.return = e), t);
      }
      function l(e, t, n, r) {
        var i = n.type;
        return i === g
          ? d(e, t, n.props.children, r, n.key)
          : t !== null &&
            (t.elementType === i ||
              (typeof i == `object` &&
                i &&
                i.$$typeof === w &&
                ja(i) === t.type))
          ? ((t = a(t, n.props)), Ra(t, n), (t.return = e), t)
          : ((t = hi(n.type, n.key, n.props, null, e.mode, r)),
            Ra(t, n),
            (t.return = e),
            t);
      }
      function u(e, t, n, r) {
        return t === null ||
          t.tag !== 4 ||
          t.stateNode.containerInfo !== n.containerInfo ||
          t.stateNode.implementation !== n.implementation
          ? ((t = yi(n, e.mode, r)), (t.return = e), t)
          : ((t = a(t, n.children || [])), (t.return = e), t);
      }
      function d(e, t, n, r, i) {
        return t === null || t.tag !== 7
          ? ((t = gi(n, e.mode, r, i)), (t.return = e), t)
          : ((t = a(t, n)), (t.return = e), t);
      }
      function f(e, t, n) {
        if (
          (typeof t == `string` && t !== ``) ||
          typeof t == `number` ||
          typeof t == `bigint`
        )
          return (t = _i(`` + t, e.mode, n)), (t.return = e), t;
        if (typeof t == `object` && t) {
          switch (t.$$typeof) {
            case m:
              return (
                (n = hi(t.type, t.key, t.props, null, e.mode, n)),
                Ra(n, t),
                (n.return = e),
                n
              );
            case h:
              return (t = yi(t, e.mode, n)), (t.return = e), t;
            case w:
              return (t = ja(t)), f(e, t, n);
          }
          if (se(t) || ie(t))
            return (t = gi(t, e.mode, n, null)), (t.return = e), t;
          if (typeof t.then == `function`) return f(e, La(t), n);
          if (t.$$typeof === b) return f(e, aa(e, t), n);
          za(e, t);
        }
        return null;
      }
      function p(e, t, n, r) {
        var i = t === null ? null : t.key;
        if (
          (typeof n == `string` && n !== ``) ||
          typeof n == `number` ||
          typeof n == `bigint`
        )
          return i === null ? c(e, t, `` + n, r) : null;
        if (typeof n == `object` && n) {
          switch (n.$$typeof) {
            case m:
              return n.key === i ? l(e, t, n, r) : null;
            case h:
              return n.key === i ? u(e, t, n, r) : null;
            case w:
              return (n = ja(n)), p(e, t, n, r);
          }
          if (se(n) || ie(n)) return i === null ? d(e, t, n, r, null) : null;
          if (typeof n.then == `function`) return p(e, t, La(n), r);
          if (n.$$typeof === b) return p(e, t, aa(e, n), r);
          za(e, n);
        }
        return null;
      }
      function _(e, t, n, r, i) {
        if (
          (typeof r == `string` && r !== ``) ||
          typeof r == `number` ||
          typeof r == `bigint`
        )
          return (e = e.get(n) || null), c(t, e, `` + r, i);
        if (typeof r == `object` && r) {
          switch (r.$$typeof) {
            case m:
              return (
                (e = e.get(r.key === null ? n : r.key) || null), l(t, e, r, i)
              );
            case h:
              return (
                (e = e.get(r.key === null ? n : r.key) || null), u(t, e, r, i)
              );
            case w:
              return (r = ja(r)), _(e, t, n, r, i);
          }
          if (se(r) || ie(r))
            return (e = e.get(n) || null), d(t, e, r, i, null);
          if (typeof r.then == `function`) return _(e, t, n, La(r), i);
          if (r.$$typeof === b) return _(e, t, n, aa(t, r), i);
          za(t, r);
        }
        return null;
      }
      function v(i, a, s, c) {
        for (
          var l = null, u = null, d = a, m = (a = 0), h = null;
          d !== null && m < s.length;
          m++
        ) {
          d.index > m ? ((h = d), (d = null)) : (h = d.sibling);
          var g = p(i, d, s[m], c);
          if (g === null) {
            d === null && (d = h);
            break;
          }
          e && d && g.alternate === null && t(i, d),
            (a = o(g, a, m)),
            u === null ? (l = g) : (u.sibling = g),
            (u = g),
            (d = h);
        }
        if (m === s.length) return n(i, d), F && ji(i, m), l;
        if (d === null) {
          for (; m < s.length; m++)
            (d = f(i, s[m], c)),
              d !== null &&
                ((a = o(d, a, m)),
                u === null ? (l = d) : (u.sibling = d),
                (u = d));
          return F && ji(i, m), l;
        }
        for (d = r(d); m < s.length; m++)
          (h = _(d, i, m, s[m], c)),
            h !== null &&
              (e &&
                h.alternate !== null &&
                d.delete(h.key === null ? m : h.key),
              (a = o(h, a, m)),
              u === null ? (l = h) : (u.sibling = h),
              (u = h));
        return (
          e &&
            d.forEach(function(e) {
              return t(i, e);
            }),
          F && ji(i, m),
          l
        );
      }
      function y(a, s, c, l) {
        if (c == null) throw Error(i(151));
        for (
          var u = null, d = null, m = s, h = (s = 0), g = null, v = c.next();
          m !== null && !v.done;
          h++, v = c.next()
        ) {
          m.index > h ? ((g = m), (m = null)) : (g = m.sibling);
          var y = p(a, m, v.value, l);
          if (y === null) {
            m === null && (m = g);
            break;
          }
          e && m && y.alternate === null && t(a, m),
            (s = o(y, s, h)),
            d === null ? (u = y) : (d.sibling = y),
            (d = y),
            (m = g);
        }
        if (v.done) return n(a, m), F && ji(a, h), u;
        if (m === null) {
          for (; !v.done; h++, v = c.next())
            (v = f(a, v.value, l)),
              v !== null &&
                ((s = o(v, s, h)),
                d === null ? (u = v) : (d.sibling = v),
                (d = v));
          return F && ji(a, h), u;
        }
        for (m = r(m); !v.done; h++, v = c.next())
          (v = _(m, a, h, v.value, l)),
            v !== null &&
              (e &&
                v.alternate !== null &&
                m.delete(v.key === null ? h : v.key),
              (s = o(v, s, h)),
              d === null ? (u = v) : (d.sibling = v),
              (d = v));
        return (
          e &&
            m.forEach(function(e) {
              return t(a, e);
            }),
          F && ji(a, h),
          u
        );
      }
      function x(e, r, o, c) {
        if (
          (typeof o == `object` &&
            o &&
            o.type === g &&
            o.key === null &&
            (o = o.props.children),
          typeof o == `object` && o)
        ) {
          switch (o.$$typeof) {
            case m:
              a: {
                for (var l = o.key; r !== null; ) {
                  if (r.key === l) {
                    if (((l = o.type), l === g)) {
                      if (r.tag === 7) {
                        n(e, r.sibling),
                          (c = a(r, o.props.children)),
                          (c.return = e),
                          (e = c);
                        break a;
                      }
                    } else if (
                      r.elementType === l ||
                      (typeof l == `object` &&
                        l &&
                        l.$$typeof === w &&
                        ja(l) === r.type)
                    ) {
                      n(e, r.sibling),
                        (c = a(r, o.props)),
                        Ra(c, o),
                        (c.return = e),
                        (e = c);
                      break a;
                    }
                    n(e, r);
                    break;
                  } else t(e, r);
                  r = r.sibling;
                }
                o.type === g
                  ? ((c = gi(o.props.children, e.mode, c, o.key)),
                    (c.return = e),
                    (e = c))
                  : ((c = hi(o.type, o.key, o.props, null, e.mode, c)),
                    Ra(c, o),
                    (c.return = e),
                    (e = c));
              }
              return s(e);
            case h:
              a: {
                for (l = o.key; r !== null; ) {
                  if (r.key === l)
                    if (
                      r.tag === 4 &&
                      r.stateNode.containerInfo === o.containerInfo &&
                      r.stateNode.implementation === o.implementation
                    ) {
                      n(e, r.sibling),
                        (c = a(r, o.children || [])),
                        (c.return = e),
                        (e = c);
                      break a;
                    } else {
                      n(e, r);
                      break;
                    }
                  else t(e, r);
                  r = r.sibling;
                }
                (c = yi(o, e.mode, c)), (c.return = e), (e = c);
              }
              return s(e);
            case w:
              return (o = ja(o)), x(e, r, o, c);
          }
          if (se(o)) return v(e, r, o, c);
          if (ie(o)) {
            if (((l = ie(o)), typeof l != `function`)) throw Error(i(150));
            return (o = l.call(o)), y(e, r, o, c);
          }
          if (typeof o.then == `function`) return x(e, r, La(o), c);
          if (o.$$typeof === b) return x(e, r, aa(e, o), c);
          za(e, o);
        }
        return (typeof o == `string` && o !== ``) ||
          typeof o == `number` ||
          typeof o == `bigint`
          ? ((o = `` + o),
            r !== null && r.tag === 6
              ? (n(e, r.sibling), (c = a(r, o)), (c.return = e), (e = c))
              : (n(e, r), (c = _i(o, e.mode, c)), (c.return = e), (e = c)),
            s(e))
          : n(e, r);
      }
      return function(e, t, n, r) {
        try {
          Ia = 0;
          var i = x(e, t, n, r);
          return (Fa = null), i;
        } catch (t) {
          if (t === Ta || t === Da) throw t;
          var a = di(29, t, null, e.mode);
          return (a.lanes = r), (a.return = e), a;
        }
      };
    }
    var Va = Ba(!0),
      Ha = Ba(!1),
      Ua = !1;
    function Wa(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null
      };
    }
    function Ga(e, t) {
      (e = e.updateQueue),
        t.updateQueue === e &&
          (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null
          });
    }
    function Ka(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function qa(e, t, n) {
      var r = e.updateQueue;
      if (r === null) return null;
      if (((r = r.shared), z & 2)) {
        var i = r.pending;
        return (
          i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
          (r.pending = t),
          (t = ci(e)),
          si(e, null, n),
          t
        );
      }
      return ii(e, r, t, n), ci(e);
    }
    function Ja(e, t, n) {
      if (((t = t.updateQueue), t !== null && ((t = t.shared), n & 4194048))) {
        var r = t.lanes;
        (r &= e.pendingLanes), (n |= r), (t.lanes = n), rt(e, n);
      }
    }
    function Ya(e, t) {
      var n = e.updateQueue,
        r = e.alternate;
      if (r !== null && ((r = r.updateQueue), n === r)) {
        var i = null,
          a = null;
        if (((n = n.firstBaseUpdate), n !== null)) {
          do {
            var o = {
              lane: n.lane,
              tag: n.tag,
              payload: n.payload,
              callback: null,
              next: null
            };
            a === null ? (i = a = o) : (a = a.next = o), (n = n.next);
          } while (n !== null);
          a === null ? (i = a = t) : (a = a.next = t);
        } else i = a = t;
        (n = {
          baseState: r.baseState,
          firstBaseUpdate: i,
          lastBaseUpdate: a,
          shared: r.shared,
          callbacks: r.callbacks
        }),
          (e.updateQueue = n);
        return;
      }
      (e = n.lastBaseUpdate),
        e === null ? (n.firstBaseUpdate = t) : (e.next = t),
        (n.lastBaseUpdate = t);
    }
    var Xa = !1;
    function Za() {
      if (Xa) {
        var e = ga;
        if (e !== null) throw e;
      }
    }
    function Qa(e, t, n, r) {
      Xa = !1;
      var i = e.updateQueue;
      Ua = !1;
      var a = i.firstBaseUpdate,
        o = i.lastBaseUpdate,
        s = i.shared.pending;
      if (s !== null) {
        i.shared.pending = null;
        var c = s,
          l = c.next;
        (c.next = null), o === null ? (a = l) : (o.next = l), (o = c);
        var u = e.alternate;
        u !== null &&
          ((u = u.updateQueue),
          (s = u.lastBaseUpdate),
          s !== o &&
            (s === null ? (u.firstBaseUpdate = l) : (s.next = l),
            (u.lastBaseUpdate = c)));
      }
      if (a !== null) {
        var d = i.baseState;
        (o = 0), (u = l = c = null), (s = a);
        do {
          var p = s.lane & -536870913,
            m = p !== s.lane;
          if (m ? (H & p) === p : (r & p) === p) {
            p !== 0 && p === ha && (Xa = !0),
              u !== null &&
                (u = u.next = {
                  lane: 0,
                  tag: s.tag,
                  payload: s.payload,
                  callback: null,
                  next: null
                });
            a: {
              var h = e,
                g = s;
              p = t;
              var _ = n;
              switch (g.tag) {
                case 1:
                  if (((h = g.payload), typeof h == `function`)) {
                    d = h.call(_, d, p);
                    break a;
                  }
                  d = h;
                  break a;
                case 3:
                  h.flags = (h.flags & -65537) | 128;
                case 0:
                  if (
                    ((h = g.payload),
                    (p = typeof h == `function` ? h.call(_, d, p) : h),
                    p == null)
                  )
                    break a;
                  d = f({}, d, p);
                  break a;
                case 2:
                  Ua = !0;
              }
            }
            (p = s.callback),
              p !== null &&
                ((e.flags |= 64),
                m && (e.flags |= 8192),
                (m = i.callbacks),
                m === null ? (i.callbacks = [p]) : m.push(p));
          } else
            (m = {
              lane: p,
              tag: s.tag,
              payload: s.payload,
              callback: s.callback,
              next: null
            }),
              u === null ? ((l = u = m), (c = d)) : (u = u.next = m),
              (o |= p);
          if (((s = s.next), s === null)) {
            if (((s = i.shared.pending), s === null)) break;
            (m = s),
              (s = m.next),
              (m.next = null),
              (i.lastBaseUpdate = m),
              (i.shared.pending = null);
          }
        } while (1);
        u === null && (c = d),
          (i.baseState = c),
          (i.firstBaseUpdate = l),
          (i.lastBaseUpdate = u),
          a === null && (i.shared.lanes = 0),
          (Zl |= o),
          (e.lanes = o),
          (e.memoizedState = d);
      }
    }
    function $a(e, t) {
      if (typeof e != `function`) throw Error(i(191, e));
      e.call(t);
    }
    function I(e, t) {
      var n = e.callbacks;
      if (n !== null)
        for (e.callbacks = null, e = 0; e < n.length; e++) $a(n[e], t);
    }
    var eo = ue(null),
      to = ue(0);
    function no(e, t) {
      (e = Yl), O(to, e), O(eo, t), (Yl = e | t.baseLanes);
    }
    function ro() {
      O(to, Yl), O(eo, eo.current);
    }
    function io() {
      (Yl = to.current), de(eo), de(to);
    }
    var ao = ue(null),
      oo = null;
    function so(e) {
      var t = e.alternate;
      O(po, po.current & 1),
        O(ao, e),
        oo === null &&
          (t === null || eo.current !== null || t.memoizedState !== null) &&
          (oo = e);
    }
    function co(e) {
      O(po, po.current), O(ao, e), oo === null && (oo = e);
    }
    function lo(e) {
      e.tag === 22
        ? (O(po, po.current), O(ao, e), oo === null && (oo = e))
        : uo(e);
    }
    function uo() {
      O(po, po.current), O(ao, ao.current);
    }
    function fo(e) {
      de(ao), oo === e && (oo = null), de(po);
    }
    var po = ue(0);
    function mo(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === 13) {
          var n = t.memoizedState;
          if (n !== null && ((n = n.dehydrated), n === null || cf(n) || lf(n)))
            return t;
        } else if (
          t.tag === 19 &&
          (t.memoizedProps.revealOrder === `forwards` ||
            t.memoizedProps.revealOrder === `backwards` ||
            t.memoizedProps.revealOrder === `unstable_legacy-backwards` ||
            t.memoizedProps.revealOrder === `together`)
        ) {
          if (t.flags & 128) return t;
        } else if (t.child !== null) {
          (t.child.return = t), (t = t.child);
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        (t.sibling.return = t.return), (t = t.sibling);
      }
      return null;
    }
    var ho = 0,
      L = null,
      R = null,
      go = null,
      _o = !1,
      vo = !1,
      yo = !1,
      bo = 0,
      xo = 0,
      So = null,
      Co = 0;
    function wo() {
      throw Error(i(321));
    }
    function To(e, t) {
      if (t === null) return !1;
      for (var n = 0; n < t.length && n < e.length; n++)
        if (!Tr(e[n], t[n])) return !1;
      return !0;
    }
    function Eo(e, t, n, r, i, a) {
      return (
        (ho = a),
        (L = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (T.H = e === null || e.memoizedState === null ? Us : Ws),
        (yo = !1),
        (a = n(r, i)),
        (yo = !1),
        vo && (a = Oo(t, n, r, i)),
        Do(e),
        a
      );
    }
    function Do(e) {
      T.H = Hs;
      var t = R !== null && R.next !== null;
      if (((ho = 0), (go = R = L = null), (_o = !1), (xo = 0), (So = null), t))
        throw Error(i(300));
      e === null ||
        sc ||
        ((e = e.dependencies), e !== null && na(e) && (sc = !0));
    }
    function Oo(e, t, n, r) {
      L = e;
      var a = 0;
      do {
        if ((vo && (So = null), (xo = 0), (vo = !1), 25 <= a))
          throw Error(i(301));
        if (((a += 1), (go = R = null), e.updateQueue != null)) {
          var o = e.updateQueue;
          (o.lastEffect = null),
            (o.events = null),
            (o.stores = null),
            o.memoCache != null && (o.memoCache.index = 0);
        }
        (T.H = Gs), (o = t(n, r));
      } while (vo);
      return o;
    }
    function ko() {
      var e = T.H,
        t = e.useState()[0];
      return (
        (t = typeof t.then == `function` ? Io(t) : t),
        (e = e.useState()[0]),
        (R === null ? null : R.memoizedState) !== e && (L.flags |= 1024),
        t
      );
    }
    function Ao() {
      var e = bo !== 0;
      return (bo = 0), e;
    }
    function jo(e, t, n) {
      (t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n);
    }
    function Mo(e) {
      if (_o) {
        for (e = e.memoizedState; e !== null; ) {
          var t = e.queue;
          t !== null && (t.pending = null), (e = e.next);
        }
        _o = !1;
      }
      (ho = 0), (go = R = L = null), (vo = !1), (xo = bo = 0), (So = null);
    }
    function No() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return go === null ? (L.memoizedState = go = e) : (go = go.next = e), go;
    }
    function Po() {
      if (R === null) {
        var e = L.alternate;
        e = e === null ? null : e.memoizedState;
      } else e = R.next;
      var t = go === null ? L.memoizedState : go.next;
      if (t !== null) (go = t), (R = e);
      else {
        if (e === null)
          throw L.alternate === null ? Error(i(467)) : Error(i(310));
        (R = e),
          (e = {
            memoizedState: R.memoizedState,
            baseState: R.baseState,
            baseQueue: R.baseQueue,
            queue: R.queue,
            next: null
          }),
          go === null ? (L.memoizedState = go = e) : (go = go.next = e);
      }
      return go;
    }
    function Fo() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function Io(e) {
      var t = xo;
      return (
        (xo += 1),
        So === null && (So = []),
        (e = Aa(So, e, t)),
        (t = L),
        (go === null ? t.memoizedState : go.next) === null &&
          ((t = t.alternate),
          (T.H = t === null || t.memoizedState === null ? Us : Ws)),
        e
      );
    }
    function Lo(e) {
      if (typeof e == `object` && e) {
        if (typeof e.then == `function`) return Io(e);
        if (e.$$typeof === b) return ia(e);
      }
      throw Error(i(438, String(e)));
    }
    function Ro(e) {
      var t = null,
        n = L.updateQueue;
      if ((n !== null && (t = n.memoCache), t == null)) {
        var r = L.alternate;
        r !== null &&
          ((r = r.updateQueue),
          r !== null &&
            ((r = r.memoCache),
            r != null &&
              (t = {
                data: r.data.map(function(e) {
                  return e.slice();
                }),
                index: 0
              })));
      }
      if (
        ((t ??= { data: [], index: 0 }),
        n === null && ((n = Fo()), (L.updateQueue = n)),
        (n.memoCache = t),
        (n = t.data[t.index]),
        n === void 0)
      )
        for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ne;
      return t.index++, n;
    }
    function zo(e, t) {
      return typeof t == `function` ? t(e) : t;
    }
    function Bo(e) {
      return Vo(Po(), R, e);
    }
    function Vo(e, t, n) {
      var r = e.queue;
      if (r === null) throw Error(i(311));
      r.lastRenderedReducer = n;
      var a = e.baseQueue,
        o = r.pending;
      if (o !== null) {
        if (a !== null) {
          var s = a.next;
          (a.next = o.next), (o.next = s);
        }
        (t.baseQueue = a = o), (r.pending = null);
      }
      if (((o = e.baseState), a === null)) e.memoizedState = o;
      else {
        t = a.next;
        var c = (s = null),
          l = null,
          u = t,
          d = !1;
        do {
          var f = u.lane & -536870913;
          if (f === u.lane ? (ho & f) === f : (H & f) === f) {
            var p = u.revertLane;
            if (p === 0)
              l !== null &&
                (l = l.next = {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: u.action,
                  hasEagerState: u.hasEagerState,
                  eagerState: u.eagerState,
                  next: null
                }),
                f === ha && (d = !0);
            else if ((ho & p) === p) {
              (u = u.next), p === ha && (d = !0);
              continue;
            } else
              (f = {
                lane: 0,
                revertLane: u.revertLane,
                gesture: null,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null
              }),
                l === null ? ((c = l = f), (s = o)) : (l = l.next = f),
                (L.lanes |= p),
                (Zl |= p);
            (f = u.action),
              yo && n(o, f),
              (o = u.hasEagerState ? u.eagerState : n(o, f));
          } else
            (p = {
              lane: f,
              revertLane: u.revertLane,
              gesture: u.gesture,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null
            }),
              l === null ? ((c = l = p), (s = o)) : (l = l.next = p),
              (L.lanes |= f),
              (Zl |= f);
          u = u.next;
        } while (u !== null && u !== t);
        if (
          (l === null ? (s = o) : (l.next = c),
          !Tr(o, e.memoizedState) && ((sc = !0), d && ((n = ga), n !== null)))
        )
          throw n;
        (e.memoizedState = o),
          (e.baseState = s),
          (e.baseQueue = l),
          (r.lastRenderedState = o);
      }
      return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
    }
    function Ho(e) {
      var t = Po(),
        n = t.queue;
      if (n === null) throw Error(i(311));
      n.lastRenderedReducer = e;
      var r = n.dispatch,
        a = n.pending,
        o = t.memoizedState;
      if (a !== null) {
        n.pending = null;
        var s = (a = a.next);
        do (o = e(o, s.action)), (s = s.next);
        while (s !== a);
        Tr(o, t.memoizedState) || (sc = !0),
          (t.memoizedState = o),
          t.baseQueue === null && (t.baseState = o),
          (n.lastRenderedState = o);
      }
      return [o, r];
    }
    function Uo(e, t, n) {
      var r = L,
        a = Po(),
        o = F;
      if (o) {
        if (n === void 0) throw Error(i(407));
        n = n();
      } else n = t();
      var s = !Tr((R || a).memoizedState, n);
      if (
        (s && ((a.memoizedState = n), (sc = !0)),
        (a = a.queue),
        ms(Ko.bind(null, r, a, e), [e]),
        a.getSnapshot !== t || s || (go !== null && go.memoizedState.tag & 1))
      ) {
        if (
          ((r.flags |= 2048),
          ls(9, { destroy: void 0 }, Go.bind(null, r, a, n, t), null),
          B === null)
        )
          throw Error(i(349));
        o || ho & 127 || Wo(r, t, n);
      }
      return n;
    }
    function Wo(e, t, n) {
      (e.flags |= 16384),
        (e = { getSnapshot: t, value: n }),
        (t = L.updateQueue),
        t === null
          ? ((t = Fo()), (L.updateQueue = t), (t.stores = [e]))
          : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e));
    }
    function Go(e, t, n, r) {
      (t.value = n), (t.getSnapshot = r), qo(t) && Jo(e);
    }
    function Ko(e, t, n) {
      return n(function() {
        qo(t) && Jo(e);
      });
    }
    function qo(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !Tr(e, n);
      } catch {
        return !0;
      }
    }
    function Jo(e) {
      var t = oi(e, 2);
      t !== null && xu(t, e, 2);
    }
    function Yo(e) {
      var t = No();
      if (typeof e == `function`) {
        var n = e;
        if (((e = n()), yo)) {
          Be(!0);
          try {
            n();
          } finally {
            Be(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = e),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: zo,
          lastRenderedState: e
        }),
        t
      );
    }
    function Xo(e, t, n, r) {
      return (e.baseState = n), Vo(e, R, typeof r == `function` ? r : zo);
    }
    function Zo(e, t, n, r, a) {
      if (zs(e)) throw Error(i(485));
      if (((e = t.action), e !== null)) {
        var o = {
          payload: a,
          action: e,
          next: null,
          isTransition: !0,
          status: `pending`,
          value: null,
          reason: null,
          listeners: [],
          then: function(e) {
            o.listeners.push(e);
          }
        };
        T.T === null ? (o.isTransition = !1) : n(!0),
          r(o),
          (n = t.pending),
          n === null
            ? ((o.next = t.pending = o), Qo(t, o))
            : ((o.next = n.next), (t.pending = n.next = o));
      }
    }
    function Qo(e, t) {
      var n = t.action,
        r = t.payload,
        i = e.state;
      if (t.isTransition) {
        var a = T.T,
          o = {};
        T.T = o;
        try {
          var s = n(i, r),
            c = T.S;
          c !== null && c(o, s), $o(e, t, s);
        } catch (n) {
          ts(e, t, n);
        } finally {
          a !== null && o.types !== null && (a.types = o.types), (T.T = a);
        }
      } else
        try {
          (a = n(i, r)), $o(e, t, a);
        } catch (n) {
          ts(e, t, n);
        }
    }
    function $o(e, t, n) {
      typeof n == `object` && n && typeof n.then == `function`
        ? n.then(
            function(n) {
              es(e, t, n);
            },
            function(n) {
              return ts(e, t, n);
            }
          )
        : es(e, t, n);
    }
    function es(e, t, n) {
      (t.status = `fulfilled`),
        (t.value = n),
        ns(t),
        (e.state = n),
        (t = e.pending),
        t !== null &&
          ((n = t.next),
          n === t
            ? (e.pending = null)
            : ((n = n.next), (t.next = n), Qo(e, n)));
    }
    function ts(e, t, n) {
      var r = e.pending;
      if (((e.pending = null), r !== null)) {
        r = r.next;
        do (t.status = `rejected`), (t.reason = n), ns(t), (t = t.next);
        while (t !== r);
      }
      e.action = null;
    }
    function ns(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function rs(e, t) {
      return t;
    }
    function is(e, t) {
      if (F) {
        var n = B.formState;
        if (n !== null) {
          a: {
            var r = L;
            if (F) {
              if (Li) {
                b: {
                  for (var i = Li, a = zi; i.nodeType !== 8; ) {
                    if (!a) {
                      i = null;
                      break b;
                    }
                    if (((i = X(i.nextSibling)), i === null)) {
                      i = null;
                      break b;
                    }
                  }
                  (a = i.data), (i = a === `F!` || a === `F` ? i : null);
                }
                if (i) {
                  (Li = X(i.nextSibling)), (r = i.data === `F!`);
                  break a;
                }
              }
              Vi(r);
            }
            r = !1;
          }
          r && (t = n[0]);
        }
      }
      return (
        (n = No()),
        (n.memoizedState = n.baseState = t),
        (r = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: rs,
          lastRenderedState: t
        }),
        (n.queue = r),
        (n = Is.bind(null, L, r)),
        (r.dispatch = n),
        (r = Yo(!1)),
        (a = Rs.bind(null, L, !1, r.queue)),
        (r = No()),
        (i = { state: t, dispatch: null, action: e, pending: null }),
        (r.queue = i),
        (n = Zo.bind(null, L, i, a, n)),
        (i.dispatch = n),
        (r.memoizedState = e),
        [t, n, !1]
      );
    }
    function as(e) {
      return os(Po(), R, e);
    }
    function os(e, t, n) {
      if (
        ((t = Vo(e, t, rs)[0]),
        (e = Bo(zo)[0]),
        typeof t == `object` && t && typeof t.then == `function`)
      )
        try {
          var r = Io(t);
        } catch (e) {
          throw e === Ta ? Da : e;
        }
      else r = t;
      t = Po();
      var i = t.queue,
        a = i.dispatch;
      return (
        n !== t.memoizedState &&
          ((L.flags |= 2048),
          ls(9, { destroy: void 0 }, ss.bind(null, i, n), null)),
        [r, a, e]
      );
    }
    function ss(e, t) {
      e.action = t;
    }
    function cs(e) {
      var t = Po(),
        n = R;
      if (n !== null) return os(t, n, e);
      Po(), (t = t.memoizedState), (n = Po());
      var r = n.queue.dispatch;
      return (n.memoizedState = e), [t, r, !1];
    }
    function ls(e, t, n, r) {
      return (
        (e = { tag: e, create: n, deps: r, inst: t, next: null }),
        (t = L.updateQueue),
        t === null && ((t = Fo()), (L.updateQueue = t)),
        (n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e)),
        e
      );
    }
    function us() {
      return Po().memoizedState;
    }
    function ds(e, t, n, r) {
      var i = No();
      (L.flags |= e),
        (i.memoizedState = ls(
          1 | t,
          { destroy: void 0 },
          n,
          r === void 0 ? null : r
        ));
    }
    function fs(e, t, n, r) {
      var i = Po();
      r = r === void 0 ? null : r;
      var a = i.memoizedState.inst;
      R !== null && r !== null && To(r, R.memoizedState.deps)
        ? (i.memoizedState = ls(t, a, n, r))
        : ((L.flags |= e), (i.memoizedState = ls(1 | t, a, n, r)));
    }
    function ps(e, t) {
      ds(8390656, 8, e, t);
    }
    function ms(e, t) {
      fs(2048, 8, e, t);
    }
    function hs(e) {
      L.flags |= 4;
      var t = L.updateQueue;
      if (t === null) (t = Fo()), (L.updateQueue = t), (t.events = [e]);
      else {
        var n = t.events;
        n === null ? (t.events = [e]) : n.push(e);
      }
    }
    function gs(e) {
      var t = Po().memoizedState;
      return (
        hs({ ref: t, nextImpl: e }),
        function() {
          if (z & 2) throw Error(i(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function _s(e, t) {
      return fs(4, 2, e, t);
    }
    function vs(e, t) {
      return fs(4, 4, e, t);
    }
    function ys(e, t) {
      if (typeof t == `function`) {
        e = e();
        var n = t(e);
        return function() {
          typeof n == `function` ? n() : t(null);
        };
      }
      if (t != null)
        return (
          (e = e()),
          (t.current = e),
          function() {
            t.current = null;
          }
        );
    }
    function bs(e, t, n) {
      (n = n == null ? null : n.concat([e])), fs(4, 4, ys.bind(null, t, e), n);
    }
    function xs() {}
    function Ss(e, t) {
      var n = Po();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return t !== null && To(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
    }
    function Cs(e, t) {
      var n = Po();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      if (t !== null && To(t, r[1])) return r[0];
      if (((r = e()), yo)) {
        Be(!0);
        try {
          e();
        } finally {
          Be(!1);
        }
      }
      return (n.memoizedState = [r, t]), r;
    }
    function ws(e, t, n) {
      return n === void 0 || (ho & 1073741824 && !(H & 261930))
        ? (e.memoizedState = t)
        : ((e.memoizedState = n), (e = bu()), (L.lanes |= e), (Zl |= e), n);
    }
    function Ts(e, t, n, r) {
      return Tr(n, t)
        ? n
        : eo.current === null
        ? !(ho & 42) || (ho & 1073741824 && !(H & 261930))
          ? ((sc = !0), (e.memoizedState = n))
          : ((e = bu()), (L.lanes |= e), (Zl |= e), t)
        : ((e = ws(e, n, r)), Tr(e, t) || (sc = !0), e);
    }
    function Es(e, t, n, r, i) {
      var a = E.p;
      E.p = a !== 0 && 8 > a ? a : 8;
      var o = T.T,
        s = {};
      (T.T = s), Rs(e, !1, t, n);
      try {
        var c = i(),
          l = T.S;
        l !== null && l(s, c),
          typeof c == `object` && c && typeof c.then == `function`
            ? Ls(e, t, ya(c, r), yu(e))
            : Ls(e, t, r, yu(e));
      } catch (n) {
        Ls(e, t, { then: function() {}, status: `rejected`, reason: n }, yu());
      } finally {
        (E.p = a),
          o !== null && s.types !== null && (o.types = s.types),
          (T.T = o);
      }
    }
    function Ds() {}
    function Os(e, t, n, r) {
      if (e.tag !== 5) throw Error(i(476));
      var a = ks(e).queue;
      Es(
        e,
        a,
        t,
        D,
        n === null
          ? Ds
          : function() {
              return As(e), n(r);
            }
      );
    }
    function ks(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: D,
        baseState: D,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: zo,
          lastRenderedState: D
        },
        next: null
      };
      var n = {};
      return (
        (t.next = {
          memoizedState: n,
          baseState: n,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: zo,
            lastRenderedState: n
          },
          next: null
        }),
        (e.memoizedState = t),
        (e = e.alternate),
        e !== null && (e.memoizedState = t),
        t
      );
    }
    function As(e) {
      var t = ks(e);
      t.next === null && (t = e.alternate.memoizedState),
        Ls(e, t.next.queue, {}, yu());
    }
    function js() {
      return ia(ep);
    }
    function Ms() {
      return Po().memoizedState;
    }
    function Ns() {
      return Po().memoizedState;
    }
    function Ps(e) {
      for (var t = e.return; t !== null; ) {
        switch (t.tag) {
          case 24:
          case 3:
            var n = yu();
            e = Ka(n);
            var r = qa(t, e, n);
            r !== null && (xu(r, t, n), Ja(r, t, n)),
              (t = { cache: da() }),
              (e.payload = t);
            return;
        }
        t = t.return;
      }
    }
    function Fs(e, t, n) {
      var r = yu();
      (n = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }),
        zs(e)
          ? Bs(t, n)
          : ((n = ai(e, t, n, r)), n !== null && (xu(n, e, r), Vs(n, t, r)));
    }
    function Is(e, t, n) {
      Ls(e, t, n, yu());
    }
    function Ls(e, t, n, r) {
      var i = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (zs(e)) Bs(t, i);
      else {
        var a = e.alternate;
        if (
          e.lanes === 0 &&
          (a === null || a.lanes === 0) &&
          ((a = t.lastRenderedReducer), a !== null)
        )
          try {
            var o = t.lastRenderedState,
              s = a(o, n);
            if (((i.hasEagerState = !0), (i.eagerState = s), Tr(s, o)))
              return ii(e, t, i, 0), B === null && ri(), !1;
          } catch {}
        if (((n = ai(e, t, i, r)), n !== null))
          return xu(n, e, r), Vs(n, t, r), !0;
      }
      return !1;
    }
    function Rs(e, t, n, r) {
      if (
        ((r = {
          lane: 2,
          revertLane: gd(),
          gesture: null,
          action: r,
          hasEagerState: !1,
          eagerState: null,
          next: null
        }),
        zs(e))
      ) {
        if (t) throw Error(i(479));
      } else (t = ai(e, n, r, 2)), t !== null && xu(t, e, 2);
    }
    function zs(e) {
      var t = e.alternate;
      return e === L || (t !== null && t === L);
    }
    function Bs(e, t) {
      vo = _o = !0;
      var n = e.pending;
      n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (e.pending = t);
    }
    function Vs(e, t, n) {
      if (n & 4194048) {
        var r = t.lanes;
        (r &= e.pendingLanes), (n |= r), (t.lanes = n), rt(e, n);
      }
    }
    var Hs = {
      readContext: ia,
      use: Lo,
      useCallback: wo,
      useContext: wo,
      useEffect: wo,
      useImperativeHandle: wo,
      useLayoutEffect: wo,
      useInsertionEffect: wo,
      useMemo: wo,
      useReducer: wo,
      useRef: wo,
      useState: wo,
      useDebugValue: wo,
      useDeferredValue: wo,
      useTransition: wo,
      useSyncExternalStore: wo,
      useId: wo,
      useHostTransitionStatus: wo,
      useFormState: wo,
      useActionState: wo,
      useOptimistic: wo,
      useMemoCache: wo,
      useCacheRefresh: wo
    };
    Hs.useEffectEvent = wo;
    var Us = {
        readContext: ia,
        use: Lo,
        useCallback: function(e, t) {
          return (No().memoizedState = [e, t === void 0 ? null : t]), e;
        },
        useContext: ia,
        useEffect: ps,
        useImperativeHandle: function(e, t, n) {
          (n = n == null ? null : n.concat([e])),
            ds(4194308, 4, ys.bind(null, t, e), n);
        },
        useLayoutEffect: function(e, t) {
          return ds(4194308, 4, e, t);
        },
        useInsertionEffect: function(e, t) {
          ds(4, 2, e, t);
        },
        useMemo: function(e, t) {
          var n = No();
          t = t === void 0 ? null : t;
          var r = e();
          if (yo) {
            Be(!0);
            try {
              e();
            } finally {
              Be(!1);
            }
          }
          return (n.memoizedState = [r, t]), r;
        },
        useReducer: function(e, t, n) {
          var r = No();
          if (n !== void 0) {
            var i = n(t);
            if (yo) {
              Be(!0);
              try {
                n(t);
              } finally {
                Be(!1);
              }
            }
          } else i = t;
          return (
            (r.memoizedState = r.baseState = i),
            (e = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: i
            }),
            (r.queue = e),
            (e = e.dispatch = Fs.bind(null, L, e)),
            [r.memoizedState, e]
          );
        },
        useRef: function(e) {
          var t = No();
          return (e = { current: e }), (t.memoizedState = e);
        },
        useState: function(e) {
          e = Yo(e);
          var t = e.queue,
            n = Is.bind(null, L, t);
          return (t.dispatch = n), [e.memoizedState, n];
        },
        useDebugValue: xs,
        useDeferredValue: function(e, t) {
          return ws(No(), e, t);
        },
        useTransition: function() {
          var e = Yo(!1);
          return (
            (e = Es.bind(null, L, e.queue, !0, !1)),
            (No().memoizedState = e),
            [!1, e]
          );
        },
        useSyncExternalStore: function(e, t, n) {
          var r = L,
            a = No();
          if (F) {
            if (n === void 0) throw Error(i(407));
            n = n();
          } else {
            if (((n = t()), B === null)) throw Error(i(349));
            H & 127 || Wo(r, t, n);
          }
          a.memoizedState = n;
          var o = { value: n, getSnapshot: t };
          return (
            (a.queue = o),
            ps(Ko.bind(null, r, o, e), [e]),
            (r.flags |= 2048),
            ls(9, { destroy: void 0 }, Go.bind(null, r, o, n, t), null),
            n
          );
        },
        useId: function() {
          var e = No(),
            t = B.identifierPrefix;
          if (F) {
            var n = Ai,
              r = ki;
            (n = (r & ~(1 << (32 - Ve(r) - 1))).toString(32) + n),
              (t = `_` + t + `R_` + n),
              (n = bo++),
              0 < n && (t += `H` + n.toString(32)),
              (t += `_`);
          } else (n = Co++), (t = `_` + t + `r_` + n.toString(32) + `_`);
          return (e.memoizedState = t);
        },
        useHostTransitionStatus: js,
        useFormState: is,
        useActionState: is,
        useOptimistic: function(e) {
          var t = No();
          t.memoizedState = t.baseState = e;
          var n = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null
          };
          return (
            (t.queue = n),
            (t = Rs.bind(null, L, !0, n)),
            (n.dispatch = t),
            [e, t]
          );
        },
        useMemoCache: Ro,
        useCacheRefresh: function() {
          return (No().memoizedState = Ps.bind(null, L));
        },
        useEffectEvent: function(e) {
          var t = No(),
            n = { impl: e };
          return (
            (t.memoizedState = n),
            function() {
              if (z & 2) throw Error(i(440));
              return n.impl.apply(void 0, arguments);
            }
          );
        }
      },
      Ws = {
        readContext: ia,
        use: Lo,
        useCallback: Ss,
        useContext: ia,
        useEffect: ms,
        useImperativeHandle: bs,
        useInsertionEffect: _s,
        useLayoutEffect: vs,
        useMemo: Cs,
        useReducer: Bo,
        useRef: us,
        useState: function() {
          return Bo(zo);
        },
        useDebugValue: xs,
        useDeferredValue: function(e, t) {
          return Ts(Po(), R.memoizedState, e, t);
        },
        useTransition: function() {
          var e = Bo(zo)[0],
            t = Po().memoizedState;
          return [typeof e == `boolean` ? e : Io(e), t];
        },
        useSyncExternalStore: Uo,
        useId: Ms,
        useHostTransitionStatus: js,
        useFormState: as,
        useActionState: as,
        useOptimistic: function(e, t) {
          return Xo(Po(), R, e, t);
        },
        useMemoCache: Ro,
        useCacheRefresh: Ns
      };
    Ws.useEffectEvent = gs;
    var Gs = {
      readContext: ia,
      use: Lo,
      useCallback: Ss,
      useContext: ia,
      useEffect: ms,
      useImperativeHandle: bs,
      useInsertionEffect: _s,
      useLayoutEffect: vs,
      useMemo: Cs,
      useReducer: Ho,
      useRef: us,
      useState: function() {
        return Ho(zo);
      },
      useDebugValue: xs,
      useDeferredValue: function(e, t) {
        var n = Po();
        return R === null ? ws(n, e, t) : Ts(n, R.memoizedState, e, t);
      },
      useTransition: function() {
        var e = Ho(zo)[0],
          t = Po().memoizedState;
        return [typeof e == `boolean` ? e : Io(e), t];
      },
      useSyncExternalStore: Uo,
      useId: Ms,
      useHostTransitionStatus: js,
      useFormState: cs,
      useActionState: cs,
      useOptimistic: function(e, t) {
        var n = Po();
        return R === null
          ? ((n.baseState = e), [e, n.queue.dispatch])
          : Xo(n, R, e, t);
      },
      useMemoCache: Ro,
      useCacheRefresh: Ns
    };
    Gs.useEffectEvent = gs;
    function Ks(e, t, n, r) {
      (t = e.memoizedState),
        (n = n(r, t)),
        (n = n == null ? t : f({}, t, n)),
        (e.memoizedState = n),
        e.lanes === 0 && (e.updateQueue.baseState = n);
    }
    var qs = {
      enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = yu(),
          i = Ka(r);
        (i.payload = t),
          n != null && (i.callback = n),
          (t = qa(e, i, r)),
          t !== null && (xu(t, e, r), Ja(t, e, r));
      },
      enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = yu(),
          i = Ka(r);
        (i.tag = 1),
          (i.payload = t),
          n != null && (i.callback = n),
          (t = qa(e, i, r)),
          t !== null && (xu(t, e, r), Ja(t, e, r));
      },
      enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = yu(),
          r = Ka(n);
        (r.tag = 2),
          t != null && (r.callback = t),
          (t = qa(e, r, n)),
          t !== null && (xu(t, e, n), Ja(t, e, n));
      }
    };
    function Js(e, t, n, r, i, a, o) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == `function`
          ? e.shouldComponentUpdate(r, a, o)
          : t.prototype && t.prototype.isPureReactComponent
          ? !Er(n, r) || !Er(i, a)
          : !0
      );
    }
    function Ys(e, t, n, r) {
      (e = t.state),
        typeof t.componentWillReceiveProps == `function` &&
          t.componentWillReceiveProps(n, r),
        typeof t.UNSAFE_componentWillReceiveProps == `function` &&
          t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && qs.enqueueReplaceState(t, t.state, null);
    }
    function Xs(e, t) {
      var n = t;
      if (`ref` in t) for (var r in ((n = {}), t)) r !== `ref` && (n[r] = t[r]);
      if ((e = e.defaultProps))
        for (var i in (n === t && (n = f({}, n)), e))
          n[i] === void 0 && (n[i] = e[i]);
      return n;
    }
    function Zs(e) {
      $r(e);
    }
    function Qs(e) {
      console.error(e);
    }
    function $s(e) {
      $r(e);
    }
    function ec(e, t) {
      try {
        var n = e.onUncaughtError;
        n(t.value, { componentStack: t.stack });
      } catch (e) {
        setTimeout(function() {
          throw e;
        });
      }
    }
    function tc(e, t, n) {
      try {
        var r = e.onCaughtError;
        r(n.value, {
          componentStack: n.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null
        });
      } catch (e) {
        setTimeout(function() {
          throw e;
        });
      }
    }
    function nc(e, t, n) {
      return (
        (n = Ka(n)),
        (n.tag = 3),
        (n.payload = { element: null }),
        (n.callback = function() {
          ec(e, t);
        }),
        n
      );
    }
    function rc(e) {
      return (e = Ka(e)), (e.tag = 3), e;
    }
    function ic(e, t, n, r) {
      var i = n.type.getDerivedStateFromError;
      if (typeof i == `function`) {
        var a = r.value;
        (e.payload = function() {
          return i(a);
        }),
          (e.callback = function() {
            tc(t, n, r);
          });
      }
      var o = n.stateNode;
      o !== null &&
        typeof o.componentDidCatch == `function` &&
        (e.callback = function() {
          tc(t, n, r),
            typeof i != `function` &&
              (lu === null ? (lu = new Set([this])) : lu.add(this));
          var e = r.stack;
          this.componentDidCatch(r.value, {
            componentStack: e === null ? `` : e
          });
        });
    }
    function ac(e, t, n, r, a) {
      if (
        ((n.flags |= 32768),
        typeof r == `object` && r && typeof r.then == `function`)
      ) {
        if (
          ((t = n.alternate),
          t !== null && ta(t, n, a, !0),
          (n = ao.current),
          n !== null)
        ) {
          switch (n.tag) {
            case 31:
            case 13:
              return (
                oo === null
                  ? Nu()
                  : n.alternate === null && Xl === 0 && (Xl = 3),
                (n.flags &= -257),
                (n.flags |= 65536),
                (n.lanes = a),
                r === Oa
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null ? (n.updateQueue = new Set([r])) : t.add(r),
                    Zu(e, r, a)),
                !1
              );
            case 22:
              return (
                (n.flags |= 65536),
                r === Oa
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null
                      ? ((t = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([r])
                        }),
                        (n.updateQueue = t))
                      : ((n = t.retryQueue),
                        n === null ? (t.retryQueue = new Set([r])) : n.add(r)),
                    Zu(e, r, a)),
                !1
              );
          }
          throw Error(i(435, n.tag));
        }
        return Zu(e, r, a), Nu(), !1;
      }
      if (F)
        return (
          (t = ao.current),
          t === null
            ? (r !== Bi && ((t = Error(i(423), { cause: r })), qi(xi(t, n))),
              (e = e.current.alternate),
              (e.flags |= 65536),
              (a &= -a),
              (e.lanes |= a),
              (r = xi(r, n)),
              (a = nc(e.stateNode, r, a)),
              Ya(e, a),
              Xl !== 4 && (Xl = 2))
            : (!(t.flags & 65536) && (t.flags |= 256),
              (t.flags |= 65536),
              (t.lanes = a),
              r !== Bi && ((e = Error(i(422), { cause: r })), qi(xi(e, n)))),
          !1
        );
      var o = Error(i(520), { cause: r });
      if (
        ((o = xi(o, n)),
        nu === null ? (nu = [o]) : nu.push(o),
        Xl !== 4 && (Xl = 2),
        t === null)
      )
        return !0;
      (r = xi(r, n)), (n = t);
      do {
        switch (n.tag) {
          case 3:
            return (
              (n.flags |= 65536),
              (e = a & -a),
              (n.lanes |= e),
              (e = nc(n.stateNode, r, e)),
              Ya(n, e),
              !1
            );
          case 1:
            if (
              ((t = n.type),
              (o = n.stateNode),
              !(n.flags & 128) &&
                (typeof t.getDerivedStateFromError == `function` ||
                  (o !== null &&
                    typeof o.componentDidCatch == `function` &&
                    (lu === null || !lu.has(o)))))
            )
              return (
                (n.flags |= 65536),
                (a &= -a),
                (n.lanes |= a),
                (a = rc(a)),
                ic(a, e, n, r),
                Ya(n, a),
                !1
              );
        }
        n = n.return;
      } while (n !== null);
      return !1;
    }
    var oc = Error(i(461)),
      sc = !1;
    function cc(e, t, n, r) {
      t.child = e === null ? Ha(t, null, n, r) : Va(t, e.child, n, r);
    }
    function lc(e, t, n, r, i) {
      n = n.render;
      var a = t.ref;
      if (`ref` in r) {
        var o = {};
        for (var s in r) s !== `ref` && (o[s] = r[s]);
      } else o = r;
      return (
        ra(t),
        (r = Eo(e, t, n, o, a, i)),
        (s = Ao()),
        e !== null && !sc
          ? (jo(e, t, i), Nc(e, t, i))
          : (F && s && Ni(t), (t.flags |= 1), cc(e, t, r, i), t.child)
      );
    }
    function uc(e, t, n, r, i) {
      if (e === null) {
        var a = n.type;
        return typeof a == `function` &&
          !fi(a) &&
          a.defaultProps === void 0 &&
          n.compare === null
          ? ((t.tag = 15), (t.type = a), dc(e, t, a, r, i))
          : ((e = hi(n.type, null, r, t, t.mode, i)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((a = e.child), !Pc(e, i))) {
        var o = a.memoizedProps;
        if (
          ((n = n.compare),
          (n = n === null ? Er : n),
          n(o, r) && e.ref === t.ref)
        )
          return Nc(e, t, i);
      }
      return (
        (t.flags |= 1),
        (e = pi(a, r)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e)
      );
    }
    function dc(e, t, n, r, i) {
      if (e !== null) {
        var a = e.memoizedProps;
        if (Er(a, r) && e.ref === t.ref)
          if (((sc = !1), (t.pendingProps = r = a), Pc(e, i)))
            e.flags & 131072 && (sc = !0);
          else return (t.lanes = e.lanes), Nc(e, t, i);
      }
      return yc(e, t, n, r, i);
    }
    function fc(e, t, n, r) {
      var i = r.children,
        a = e === null ? null : e.memoizedState;
      if (
        (e === null &&
          t.stateNode === null &&
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
          }),
        r.mode === `hidden`)
      ) {
        if (t.flags & 128) {
          if (((a = a === null ? n : a.baseLanes | n), e !== null)) {
            for (r = t.child = e.child, i = 0; r !== null; )
              (i = i | r.lanes | r.childLanes), (r = r.sibling);
            r = i & ~a;
          } else (r = 0), (t.child = null);
          return mc(e, t, a, n, r);
        }
        if (n & 536870912)
          (t.memoizedState = { baseLanes: 0, cachePool: null }),
            e !== null && Ca(t, a === null ? null : a.cachePool),
            a === null ? ro() : no(t, a),
            lo(t);
        else
          return (
            (r = t.lanes = 536870912),
            mc(e, t, a === null ? n : a.baseLanes | n, n, r)
          );
      } else
        a === null
          ? (e !== null && Ca(t, null), ro(), uo(t))
          : (Ca(t, a.cachePool), no(t, a), uo(t), (t.memoizedState = null));
      return cc(e, t, i, n), t.child;
    }
    function pc(e, t) {
      return (
        (e !== null && e.tag === 22) ||
          t.stateNode !== null ||
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
          }),
        t.sibling
      );
    }
    function mc(e, t, n, r, i) {
      var a = Sa();
      return (
        (a = a === null ? null : { parent: ua._currentValue, pool: a }),
        (t.memoizedState = { baseLanes: n, cachePool: a }),
        e !== null && Ca(t, null),
        ro(),
        lo(t),
        e !== null && ta(e, t, r, !0),
        (t.childLanes = i),
        null
      );
    }
    function hc(e, t) {
      return (
        (t = Oc({ mode: t.mode, children: t.children }, e.mode)),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function gc(e, t, n) {
      return (
        Va(t, e.child, null, n),
        (e = hc(t, t.pendingProps)),
        (e.flags |= 2),
        fo(t),
        (t.memoizedState = null),
        e
      );
    }
    function _c(e, t, n) {
      var r = t.pendingProps,
        a = (t.flags & 128) != 0;
      if (((t.flags &= -129), e === null)) {
        if (F) {
          if (r.mode === `hidden`)
            return (e = hc(t, r)), (t.lanes = 536870912), pc(null, e);
          if (
            (co(t),
            (e = Li)
              ? ((e = sf(e, zi)),
                (e = e !== null && e.data === `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: Oi === null ? null : { id: ki, overflow: Ai },
                    retryLane: 536870912,
                    hydrationErrors: null
                  }),
                  (n = vi(e)),
                  (n.return = t),
                  (t.child = n),
                  (Ii = t),
                  (Li = null)))
              : (e = null),
            e === null)
          )
            throw Vi(t);
          return (t.lanes = 536870912), null;
        }
        return hc(t, r);
      }
      var o = e.memoizedState;
      if (o !== null) {
        var s = o.dehydrated;
        if ((co(t), a))
          if (t.flags & 256) (t.flags &= -257), (t = gc(e, t, n));
          else if (t.memoizedState !== null)
            (t.child = e.child), (t.flags |= 128), (t = null);
          else throw Error(i(558));
        else if (
          (sc || ta(e, t, n, !1), (a = (n & e.childLanes) !== 0), sc || a)
        ) {
          if (
            ((r = B),
            r !== null && ((s = it(r, n)), s !== 0 && s !== o.retryLane))
          )
            throw ((o.retryLane = s), oi(e, s), xu(r, e, s), oc);
          Nu(), (t = gc(e, t, n));
        } else
          (e = o.treeContext),
            (Li = X(s.nextSibling)),
            (Ii = t),
            (F = !0),
            (Ri = null),
            (zi = !1),
            e !== null && Fi(t, e),
            (t = hc(t, r)),
            (t.flags |= 4096);
        return t;
      }
      return (
        (e = pi(e.child, { mode: r.mode, children: r.children })),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function vc(e, t) {
      var n = t.ref;
      if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof n != `function` && typeof n != `object`) throw Error(i(284));
        (e === null || e.ref !== n) && (t.flags |= 4194816);
      }
    }
    function yc(e, t, n, r, i) {
      return (
        ra(t),
        (n = Eo(e, t, n, r, void 0, i)),
        (r = Ao()),
        e !== null && !sc
          ? (jo(e, t, i), Nc(e, t, i))
          : (F && r && Ni(t), (t.flags |= 1), cc(e, t, n, i), t.child)
      );
    }
    function bc(e, t, n, r, i, a) {
      return (
        ra(t),
        (t.updateQueue = null),
        (n = Oo(t, r, n, i)),
        Do(e),
        (r = Ao()),
        e !== null && !sc
          ? (jo(e, t, a), Nc(e, t, a))
          : (F && r && Ni(t), (t.flags |= 1), cc(e, t, n, a), t.child)
      );
    }
    function xc(e, t, n, r, i) {
      if ((ra(t), t.stateNode === null)) {
        var a = li,
          o = n.contextType;
        typeof o == `object` && o && (a = ia(o)),
          (a = new n(r, a)),
          (t.memoizedState =
            a.state !== null && a.state !== void 0 ? a.state : null),
          (a.updater = qs),
          (t.stateNode = a),
          (a._reactInternals = t),
          (a = t.stateNode),
          (a.props = r),
          (a.state = t.memoizedState),
          (a.refs = {}),
          Wa(t),
          (o = n.contextType),
          (a.context = typeof o == `object` && o ? ia(o) : li),
          (a.state = t.memoizedState),
          (o = n.getDerivedStateFromProps),
          typeof o == `function` &&
            (Ks(t, n, o, r), (a.state = t.memoizedState)),
          typeof n.getDerivedStateFromProps == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function` ||
            (typeof a.UNSAFE_componentWillMount != `function` &&
              typeof a.componentWillMount != `function`) ||
            ((o = a.state),
            typeof a.componentWillMount == `function` && a.componentWillMount(),
            typeof a.UNSAFE_componentWillMount == `function` &&
              a.UNSAFE_componentWillMount(),
            o !== a.state && qs.enqueueReplaceState(a, a.state, null),
            Qa(t, r, a, i),
            Za(),
            (a.state = t.memoizedState)),
          typeof a.componentDidMount == `function` && (t.flags |= 4194308),
          (r = !0);
      } else if (e === null) {
        a = t.stateNode;
        var s = t.memoizedProps,
          c = Xs(n, s);
        a.props = c;
        var l = a.context,
          u = n.contextType;
        (o = li), typeof u == `object` && u && (o = ia(u));
        var d = n.getDerivedStateFromProps;
        (u =
          typeof d == `function` ||
          typeof a.getSnapshotBeforeUpdate == `function`),
          (s = t.pendingProps !== s),
          u ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((s || l !== o) && Ys(t, a, r, o)),
          (Ua = !1);
        var f = t.memoizedState;
        (a.state = f),
          Qa(t, r, a, i),
          Za(),
          (l = t.memoizedState),
          s || f !== l || Ua
            ? (typeof d == `function` &&
                (Ks(t, n, d, r), (l = t.memoizedState)),
              (c = Ua || Js(t, n, c, r, f, l, o))
                ? (u ||
                    (typeof a.UNSAFE_componentWillMount != `function` &&
                      typeof a.componentWillMount != `function`) ||
                    (typeof a.componentWillMount == `function` &&
                      a.componentWillMount(),
                    typeof a.UNSAFE_componentWillMount == `function` &&
                      a.UNSAFE_componentWillMount()),
                  typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308))
                : (typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = r),
                  (t.memoizedState = l)),
              (a.props = r),
              (a.state = l),
              (a.context = o),
              (r = c))
            : (typeof a.componentDidMount == `function` && (t.flags |= 4194308),
              (r = !1));
      } else {
        (a = t.stateNode),
          Ga(e, t),
          (o = t.memoizedProps),
          (u = Xs(n, o)),
          (a.props = u),
          (d = t.pendingProps),
          (f = a.context),
          (l = n.contextType),
          (c = li),
          typeof l == `object` && l && (c = ia(l)),
          (s = n.getDerivedStateFromProps),
          (l =
            typeof s == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function`) ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((o !== d || f !== c) && Ys(t, a, r, c)),
          (Ua = !1),
          (f = t.memoizedState),
          (a.state = f),
          Qa(t, r, a, i),
          Za();
        var p = t.memoizedState;
        o !== d ||
        f !== p ||
        Ua ||
        (e !== null && e.dependencies !== null && na(e.dependencies))
          ? (typeof s == `function` && (Ks(t, n, s, r), (p = t.memoizedState)),
            (u =
              Ua ||
              Js(t, n, u, r, f, p, c) ||
              (e !== null && e.dependencies !== null && na(e.dependencies)))
              ? (l ||
                  (typeof a.UNSAFE_componentWillUpdate != `function` &&
                    typeof a.componentWillUpdate != `function`) ||
                  (typeof a.componentWillUpdate == `function` &&
                    a.componentWillUpdate(r, p, c),
                  typeof a.UNSAFE_componentWillUpdate == `function` &&
                    a.UNSAFE_componentWillUpdate(r, p, c)),
                typeof a.componentDidUpdate == `function` && (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate == `function` &&
                  (t.flags |= 1024))
              : (typeof a.componentDidUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = r),
                (t.memoizedState = p)),
            (a.props = r),
            (a.state = p),
            (a.context = c),
            (r = u))
          : (typeof a.componentDidUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 4),
            typeof a.getSnapshotBeforeUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 1024),
            (r = !1));
      }
      return (
        (a = r),
        vc(e, t),
        (r = (t.flags & 128) != 0),
        a || r
          ? ((a = t.stateNode),
            (n =
              r && typeof n.getDerivedStateFromError != `function`
                ? null
                : a.render()),
            (t.flags |= 1),
            e !== null && r
              ? ((t.child = Va(t, e.child, null, i)),
                (t.child = Va(t, null, n, i)))
              : cc(e, t, n, i),
            (t.memoizedState = a.state),
            (e = t.child))
          : (e = Nc(e, t, i)),
        e
      );
    }
    function Sc(e, t, n, r) {
      return Gi(), (t.flags |= 256), cc(e, t, n, r), t.child;
    }
    var Cc = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };
    function wc(e) {
      return { baseLanes: e, cachePool: wa() };
    }
    function Tc(e, t, n) {
      return (e = e === null ? 0 : e.childLanes & ~n), t && (e |= eu), e;
    }
    function Ec(e, t, n) {
      var r = t.pendingProps,
        a = !1,
        o = (t.flags & 128) != 0,
        s;
      if (
        ((s = o) ||
          (s =
            e !== null && e.memoizedState === null
              ? !1
              : (po.current & 2) != 0),
        s && ((a = !0), (t.flags &= -129)),
        (s = (t.flags & 32) != 0),
        (t.flags &= -33),
        e === null)
      ) {
        if (F) {
          if (
            (a ? so(t) : uo(t),
            (e = Li)
              ? ((e = sf(e, zi)),
                (e = e !== null && e.data !== `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: Oi === null ? null : { id: ki, overflow: Ai },
                    retryLane: 536870912,
                    hydrationErrors: null
                  }),
                  (n = vi(e)),
                  (n.return = t),
                  (t.child = n),
                  (Ii = t),
                  (Li = null)))
              : (e = null),
            e === null)
          )
            throw Vi(t);
          return lf(e) ? (t.lanes = 32) : (t.lanes = 536870912), null;
        }
        var c = r.children;
        return (
          (r = r.fallback),
          a
            ? (uo(t),
              (a = t.mode),
              (c = Oc({ mode: `hidden`, children: c }, a)),
              (r = gi(r, a, n, null)),
              (c.return = t),
              (r.return = t),
              (c.sibling = r),
              (t.child = c),
              (r = t.child),
              (r.memoizedState = wc(n)),
              (r.childLanes = Tc(e, s, n)),
              (t.memoizedState = Cc),
              pc(null, r))
            : (so(t), Dc(t, c))
        );
      }
      var l = e.memoizedState;
      if (l !== null && ((c = l.dehydrated), c !== null)) {
        if (o)
          t.flags & 256
            ? (so(t), (t.flags &= -257), (t = kc(e, t, n)))
            : t.memoizedState === null
            ? (uo(t),
              (c = r.fallback),
              (a = t.mode),
              (r = Oc({ mode: `visible`, children: r.children }, a)),
              (c = gi(c, a, n, null)),
              (c.flags |= 2),
              (r.return = t),
              (c.return = t),
              (r.sibling = c),
              (t.child = r),
              Va(t, e.child, null, n),
              (r = t.child),
              (r.memoizedState = wc(n)),
              (r.childLanes = Tc(e, s, n)),
              (t.memoizedState = Cc),
              (t = pc(null, r)))
            : (uo(t), (t.child = e.child), (t.flags |= 128), (t = null));
        else if ((so(t), lf(c))) {
          if (((s = c.nextSibling && c.nextSibling.dataset), s)) var u = s.dgst;
          (s = u),
            (r = Error(i(419))),
            (r.stack = ``),
            (r.digest = s),
            qi({ value: r, source: null, stack: null }),
            (t = kc(e, t, n));
        } else if (
          (sc || ta(e, t, n, !1), (s = (n & e.childLanes) !== 0), sc || s)
        ) {
          if (
            ((s = B),
            s !== null && ((r = it(s, n)), r !== 0 && r !== l.retryLane))
          )
            throw ((l.retryLane = r), oi(e, r), xu(s, e, r), oc);
          cf(c) || Nu(), (t = kc(e, t, n));
        } else
          cf(c)
            ? ((t.flags |= 192), (t.child = e.child), (t = null))
            : ((e = l.treeContext),
              (Li = X(c.nextSibling)),
              (Ii = t),
              (F = !0),
              (Ri = null),
              (zi = !1),
              e !== null && Fi(t, e),
              (t = Dc(t, r.children)),
              (t.flags |= 4096));
        return t;
      }
      return a
        ? (uo(t),
          (c = r.fallback),
          (a = t.mode),
          (l = e.child),
          (u = l.sibling),
          (r = pi(l, { mode: `hidden`, children: r.children })),
          (r.subtreeFlags = l.subtreeFlags & 65011712),
          u === null
            ? ((c = gi(c, a, n, null)), (c.flags |= 2))
            : (c = pi(u, c)),
          (c.return = t),
          (r.return = t),
          (r.sibling = c),
          (t.child = r),
          pc(null, r),
          (r = t.child),
          (c = e.child.memoizedState),
          c === null
            ? (c = wc(n))
            : ((a = c.cachePool),
              a === null
                ? (a = wa())
                : ((l = ua._currentValue),
                  (a = a.parent === l ? a : { parent: l, pool: l })),
              (c = { baseLanes: c.baseLanes | n, cachePool: a })),
          (r.memoizedState = c),
          (r.childLanes = Tc(e, s, n)),
          (t.memoizedState = Cc),
          pc(e.child, r))
        : (so(t),
          (n = e.child),
          (e = n.sibling),
          (n = pi(n, { mode: `visible`, children: r.children })),
          (n.return = t),
          (n.sibling = null),
          e !== null &&
            ((s = t.deletions),
            s === null ? ((t.deletions = [e]), (t.flags |= 16)) : s.push(e)),
          (t.child = n),
          (t.memoizedState = null),
          n);
    }
    function Dc(e, t) {
      return (
        (t = Oc({ mode: `visible`, children: t }, e.mode)),
        (t.return = e),
        (e.child = t)
      );
    }
    function Oc(e, t) {
      return (e = di(22, e, null, t)), (e.lanes = 0), e;
    }
    function kc(e, t, n) {
      return (
        Va(t, e.child, null, n),
        (e = Dc(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function Ac(e, t, n) {
      e.lanes |= t;
      var r = e.alternate;
      r !== null && (r.lanes |= t), $i(e.return, t, n);
    }
    function jc(e, t, n, r, i, a) {
      var o = e.memoizedState;
      o === null
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: i,
            treeForkCount: a
          })
        : ((o.isBackwards = t),
          (o.rendering = null),
          (o.renderingStartTime = 0),
          (o.last = r),
          (o.tail = n),
          (o.tailMode = i),
          (o.treeForkCount = a));
    }
    function Mc(e, t, n) {
      var r = t.pendingProps,
        i = r.revealOrder,
        a = r.tail;
      r = r.children;
      var o = po.current,
        s = (o & 2) != 0;
      if (
        (s ? ((o = (o & 1) | 2), (t.flags |= 128)) : (o &= 1),
        O(po, o),
        cc(e, t, r, n),
        (r = F ? Ti : 0),
        !s && e !== null && e.flags & 128)
      )
        a: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && Ac(e, n, t);
          else if (e.tag === 19) Ac(e, n, t);
          else if (e.child !== null) {
            (e.child.return = e), (e = e.child);
            continue;
          }
          if (e === t) break a;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break a;
            e = e.return;
          }
          (e.sibling.return = e.return), (e = e.sibling);
        }
      switch (i) {
        case `forwards`:
          for (n = t.child, i = null; n !== null; )
            (e = n.alternate),
              e !== null && mo(e) === null && (i = n),
              (n = n.sibling);
          (n = i),
            n === null
              ? ((i = t.child), (t.child = null))
              : ((i = n.sibling), (n.sibling = null)),
            jc(t, !1, i, n, a, r);
          break;
        case `backwards`:
        case `unstable_legacy-backwards`:
          for (n = null, i = t.child, t.child = null; i !== null; ) {
            if (((e = i.alternate), e !== null && mo(e) === null)) {
              t.child = i;
              break;
            }
            (e = i.sibling), (i.sibling = n), (n = i), (i = e);
          }
          jc(t, !0, n, null, a, r);
          break;
        case `together`:
          jc(t, !1, null, null, void 0, r);
          break;
        default:
          t.memoizedState = null;
      }
      return t.child;
    }
    function Nc(e, t, n) {
      if (
        (e !== null && (t.dependencies = e.dependencies),
        (Zl |= t.lanes),
        (n & t.childLanes) === 0)
      )
        if (e !== null) {
          if ((ta(e, t, n, !1), (n & t.childLanes) === 0)) return null;
        } else return null;
      if (e !== null && t.child !== e.child) throw Error(i(153));
      if (t.child !== null) {
        for (
          e = t.child, n = pi(e, e.pendingProps), t.child = n, n.return = t;
          e.sibling !== null;

        )
          (e = e.sibling),
            (n = n.sibling = pi(e, e.pendingProps)),
            (n.return = t);
        n.sibling = null;
      }
      return t.child;
    }
    function Pc(e, t) {
      return (e.lanes & t) === 0
        ? ((e = e.dependencies), !!(e !== null && na(e)))
        : !0;
    }
    function Fc(e, t, n) {
      switch (t.tag) {
        case 3:
          he(t, t.stateNode.containerInfo),
            Zi(t, ua, e.memoizedState.cache),
            Gi();
          break;
        case 27:
        case 5:
          _e(t);
          break;
        case 4:
          he(t, t.stateNode.containerInfo);
          break;
        case 10:
          Zi(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return (t.flags |= 128), co(t), null;
          break;
        case 13:
          var r = t.memoizedState;
          if (r !== null)
            return r.dehydrated === null
              ? (n & t.child.childLanes) === 0
                ? (so(t), (e = Nc(e, t, n)), e === null ? null : e.sibling)
                : Ec(e, t, n)
              : (so(t), (t.flags |= 128), null);
          so(t);
          break;
        case 19:
          var i = (e.flags & 128) != 0;
          if (
            ((r = (n & t.childLanes) !== 0),
            (r ||= (ta(e, t, n, !1), (n & t.childLanes) !== 0)),
            i)
          ) {
            if (r) return Mc(e, t, n);
            t.flags |= 128;
          }
          if (
            ((i = t.memoizedState),
            i !== null &&
              ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
            O(po, po.current),
            r)
          )
            break;
          return null;
        case 22:
          return (t.lanes = 0), fc(e, t, n, t.pendingProps);
        case 24:
          Zi(t, ua, e.memoizedState.cache);
      }
      return Nc(e, t, n);
    }
    function Ic(e, t, n) {
      if (e !== null)
        if (e.memoizedProps !== t.pendingProps) sc = !0;
        else {
          if (!Pc(e, n) && !(t.flags & 128)) return (sc = !1), Fc(e, t, n);
          sc = !!(e.flags & 131072);
        }
      else (sc = !1), F && t.flags & 1048576 && Mi(t, Ti, t.index);
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          a: {
            var r = t.pendingProps;
            if (((e = ja(t.elementType)), (t.type = e), typeof e == `function`))
              fi(e)
                ? ((r = Xs(e, r)), (t.tag = 1), (t = xc(null, t, e, r, n)))
                : ((t.tag = 0), (t = yc(null, t, e, r, n)));
            else {
              if (e != null) {
                var a = e.$$typeof;
                if (a === x) {
                  (t.tag = 11), (t = lc(null, t, e, r, n));
                  break a;
                } else if (a === ee) {
                  (t.tag = 14), (t = uc(null, t, e, r, n));
                  break a;
                }
              }
              throw ((t = oe(e) || e), Error(i(306, t, ``)));
            }
          }
          return t;
        case 0:
          return yc(e, t, t.type, t.pendingProps, n);
        case 1:
          return (r = t.type), (a = Xs(r, t.pendingProps)), xc(e, t, r, a, n);
        case 3:
          a: {
            if ((he(t, t.stateNode.containerInfo), e === null))
              throw Error(i(387));
            r = t.pendingProps;
            var o = t.memoizedState;
            (a = o.element), Ga(e, t), Qa(t, r, null, n);
            var s = t.memoizedState;
            if (
              ((r = s.cache),
              Zi(t, ua, r),
              r !== o.cache && ea(t, [ua], n, !0),
              Za(),
              (r = s.element),
              o.isDehydrated)
            )
              if (
                ((o = { element: r, isDehydrated: !1, cache: s.cache }),
                (t.updateQueue.baseState = o),
                (t.memoizedState = o),
                t.flags & 256)
              ) {
                t = Sc(e, t, r, n);
                break a;
              } else if (r !== a) {
                (a = xi(Error(i(424)), t)), qi(a), (t = Sc(e, t, r, n));
                break a;
              } else {
                switch (((e = t.stateNode.containerInfo), e.nodeType)) {
                  case 9:
                    e = e.body;
                    break;
                  default:
                    e = e.nodeName === `HTML` ? e.ownerDocument.body : e;
                }
                for (
                  Li = X(e.firstChild),
                    Ii = t,
                    F = !0,
                    Ri = null,
                    zi = !0,
                    n = Ha(t, null, r, n),
                    t.child = n;
                  n;

                )
                  (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
              }
            else {
              if ((Gi(), r === a)) {
                t = Nc(e, t, n);
                break a;
              }
              cc(e, t, r, n);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            vc(e, t),
            e === null
              ? (n = jf(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = n)
                : F ||
                  ((n = t.type),
                  (e = t.pendingProps),
                  (r = Gd(pe.current).createElement(n)),
                  (r[ut] = t),
                  (r[dt] = e),
                  zd(r, n, e),
                  Ct(r),
                  (t.stateNode = r))
              : (t.memoizedState = jf(
                  t.type,
                  e.memoizedProps,
                  t.pendingProps,
                  e.memoizedState
                )),
            null
          );
        case 27:
          return (
            _e(t),
            e === null &&
              F &&
              ((r = t.stateNode = mf(t.type, t.pendingProps, pe.current)),
              (Ii = t),
              (zi = !0),
              (a = Li),
              ef(t.type) ? ((df = a), (Li = X(r.firstChild))) : (Li = a)),
            cc(e, t, t.pendingProps.children, n),
            vc(e, t),
            e === null && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            e === null &&
              F &&
              ((a = r = Li) &&
                ((r = af(r, t.type, t.pendingProps, zi)),
                r === null
                  ? (a = !1)
                  : ((t.stateNode = r),
                    (Ii = t),
                    (Li = X(r.firstChild)),
                    (zi = !1),
                    (a = !0))),
              a || Vi(t)),
            _e(t),
            (a = t.type),
            (o = t.pendingProps),
            (s = e === null ? null : e.memoizedProps),
            (r = o.children),
            J(a, o) ? (r = null) : s !== null && J(a, s) && (t.flags |= 32),
            t.memoizedState !== null &&
              ((a = Eo(e, t, ko, null, null, n)), (ep._currentValue = a)),
            vc(e, t),
            cc(e, t, r, n),
            t.child
          );
        case 6:
          return (
            e === null &&
              F &&
              ((e = n = Li) &&
                ((n = of(n, t.pendingProps, zi)),
                n === null
                  ? (e = !1)
                  : ((t.stateNode = n), (Ii = t), (Li = null), (e = !0))),
              e || Vi(t)),
            null
          );
        case 13:
          return Ec(e, t, n);
        case 4:
          return (
            he(t, t.stateNode.containerInfo),
            (r = t.pendingProps),
            e === null ? (t.child = Va(t, null, r, n)) : cc(e, t, r, n),
            t.child
          );
        case 11:
          return lc(e, t, t.type, t.pendingProps, n);
        case 7:
          return cc(e, t, t.pendingProps, n), t.child;
        case 8:
          return cc(e, t, t.pendingProps.children, n), t.child;
        case 12:
          return cc(e, t, t.pendingProps.children, n), t.child;
        case 10:
          return (
            (r = t.pendingProps),
            Zi(t, t.type, r.value),
            cc(e, t, r.children, n),
            t.child
          );
        case 9:
          return (
            (a = t.type._context),
            (r = t.pendingProps.children),
            ra(t),
            (a = ia(a)),
            (r = r(a)),
            (t.flags |= 1),
            cc(e, t, r, n),
            t.child
          );
        case 14:
          return uc(e, t, t.type, t.pendingProps, n);
        case 15:
          return dc(e, t, t.type, t.pendingProps, n);
        case 19:
          return Mc(e, t, n);
        case 31:
          return _c(e, t, n);
        case 22:
          return fc(e, t, n, t.pendingProps);
        case 24:
          return (
            ra(t),
            (r = ia(ua)),
            e === null
              ? ((a = Sa()),
                a === null &&
                  ((a = B),
                  (o = da()),
                  (a.pooledCache = o),
                  o.refCount++,
                  o !== null && (a.pooledCacheLanes |= n),
                  (a = o)),
                (t.memoizedState = { parent: r, cache: a }),
                Wa(t),
                Zi(t, ua, a))
              : ((e.lanes & n) !== 0 && (Ga(e, t), Qa(t, null, null, n), Za()),
                (a = e.memoizedState),
                (o = t.memoizedState),
                a.parent === r
                  ? ((r = o.cache),
                    Zi(t, ua, r),
                    r !== a.cache && ea(t, [ua], n, !0))
                  : ((a = { parent: r, cache: r }),
                    (t.memoizedState = a),
                    t.lanes === 0 &&
                      (t.memoizedState = t.updateQueue.baseState = a),
                    Zi(t, ua, r))),
            cc(e, t, t.pendingProps.children, n),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(i(156, t.tag));
    }
    function Lc(e) {
      e.flags |= 4;
    }
    function Rc(e, t, n, r, i) {
      if (((t = (e.mode & 32) != 0) && (t = !1), t)) {
        if (((e.flags |= 16777216), (i & 335544128) === i))
          if (e.stateNode.complete) e.flags |= 8192;
          else if (Au()) e.flags |= 8192;
          else throw ((Ma = Oa), Ea);
      } else e.flags &= -16777217;
    }
    function zc(e, t) {
      if (t.type !== `stylesheet` || t.state.loading & 4) e.flags &= -16777217;
      else if (((e.flags |= 16777216), !Kf(t)))
        if (Au()) e.flags |= 8192;
        else throw ((Ma = Oa), Ea);
    }
    function Bc(e, t) {
      t !== null && (e.flags |= 4),
        e.flags & 16384 &&
          ((t = e.tag === 22 ? 536870912 : Qe()), (e.lanes |= t), (tu |= t));
    }
    function Vc(e, t) {
      if (!F)
        switch (e.tailMode) {
          case `hidden`:
            t = e.tail;
            for (var n = null; t !== null; )
              t.alternate !== null && (n = t), (t = t.sibling);
            n === null ? (e.tail = null) : (n.sibling = null);
            break;
          case `collapsed`:
            n = e.tail;
            for (var r = null; n !== null; )
              n.alternate !== null && (r = n), (n = n.sibling);
            r === null
              ? t || e.tail === null
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (r.sibling = null);
        }
    }
    function Hc(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
      if (t)
        for (var i = e.child; i !== null; )
          (n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags & 65011712),
            (r |= i.flags & 65011712),
            (i.return = e),
            (i = i.sibling);
      else
        for (i = e.child; i !== null; )
          (n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags),
            (r |= i.flags),
            (i.return = e),
            (i = i.sibling);
      return (e.subtreeFlags |= r), (e.childLanes = n), t;
    }
    function Uc(e, t, n) {
      var r = t.pendingProps;
      switch ((Pi(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return Hc(t), null;
        case 1:
          return Hc(t), null;
        case 3:
          return (
            (n = t.stateNode),
            (r = null),
            e !== null && (r = e.memoizedState.cache),
            t.memoizedState.cache !== r && (t.flags |= 2048),
            Qi(ua),
            ge(),
            n.pendingContext &&
              ((n.context = n.pendingContext), (n.pendingContext = null)),
            (e === null || e.child === null) &&
              (Wi(t)
                ? Lc(t)
                : e === null ||
                  (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                  ((t.flags |= 1024), Ki())),
            Hc(t),
            null
          );
        case 26:
          var a = t.type,
            o = t.memoizedState;
          return (
            e === null
              ? (Lc(t),
                o === null ? (Hc(t), Rc(t, a, null, r, n)) : (Hc(t), zc(t, o)))
              : o
              ? o === e.memoizedState
                ? (Hc(t), (t.flags &= -16777217))
                : (Lc(t), Hc(t), zc(t, o))
              : ((e = e.memoizedProps),
                e !== r && Lc(t),
                Hc(t),
                Rc(t, a, e, r, n)),
            null
          );
        case 27:
          if (
            (ve(t),
            (n = pe.current),
            (a = t.type),
            e !== null && t.stateNode != null)
          )
            e.memoizedProps !== r && Lc(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(i(166));
              return Hc(t), null;
            }
            (e = fe.current),
              Wi(t) ? Hi(t, e) : ((e = mf(a, r, n)), (t.stateNode = e), Lc(t));
          }
          return Hc(t), null;
        case 5:
          if ((ve(t), (a = t.type), e !== null && t.stateNode != null))
            e.memoizedProps !== r && Lc(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(i(166));
              return Hc(t), null;
            }
            if (((o = fe.current), Wi(t))) Hi(t, o);
            else {
              var s = Gd(pe.current);
              switch (o) {
                case 1:
                  o = s.createElementNS(`http://www.w3.org/2000/svg`, a);
                  break;
                case 2:
                  o = s.createElementNS(
                    `http://www.w3.org/1998/Math/MathML`,
                    a
                  );
                  break;
                default:
                  switch (a) {
                    case `svg`:
                      o = s.createElementNS(`http://www.w3.org/2000/svg`, a);
                      break;
                    case `math`:
                      o = s.createElementNS(
                        `http://www.w3.org/1998/Math/MathML`,
                        a
                      );
                      break;
                    case `script`:
                      (o = s.createElement(`div`)),
                        (o.innerHTML = `<script><\/script>`),
                        (o = o.removeChild(o.firstChild));
                      break;
                    case `select`:
                      (o =
                        typeof r.is == `string`
                          ? s.createElement(`select`, { is: r.is })
                          : s.createElement(`select`)),
                        r.multiple
                          ? (o.multiple = !0)
                          : r.size && (o.size = r.size);
                      break;
                    default:
                      o =
                        typeof r.is == `string`
                          ? s.createElement(a, { is: r.is })
                          : s.createElement(a);
                  }
              }
              (o[ut] = t), (o[dt] = r);
              a: for (s = t.child; s !== null; ) {
                if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
                else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                  (s.child.return = s), (s = s.child);
                  continue;
                }
                if (s === t) break a;
                for (; s.sibling === null; ) {
                  if (s.return === null || s.return === t) break a;
                  s = s.return;
                }
                (s.sibling.return = s.return), (s = s.sibling);
              }
              t.stateNode = o;
              a: switch ((zd(o, a, r), a)) {
                case `button`:
                case `input`:
                case `select`:
                case `textarea`:
                  r = !!r.autoFocus;
                  break a;
                case `img`:
                  r = !0;
                  break a;
                default:
                  r = !1;
              }
              r && Lc(t);
            }
          }
          return (
            Hc(t),
            Rc(
              t,
              t.type,
              e === null ? null : e.memoizedProps,
              t.pendingProps,
              n
            ),
            null
          );
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== r && Lc(t);
          else {
            if (typeof r != `string` && t.stateNode === null)
              throw Error(i(166));
            if (((e = pe.current), Wi(t))) {
              if (
                ((e = t.stateNode),
                (n = t.memoizedProps),
                (r = null),
                (a = Ii),
                a !== null)
              )
                switch (a.tag) {
                  case 27:
                  case 5:
                    r = a.memoizedProps;
                }
              (e[ut] = t),
                (e = !!(
                  e.nodeValue === n ||
                  (r !== null && !0 === r.suppressHydrationWarning) ||
                  Ld(e.nodeValue, n)
                )),
                e || Vi(t, !0);
            } else
              (e = Gd(e).createTextNode(r)), (e[ut] = t), (t.stateNode = e);
          }
          return Hc(t), null;
        case 31:
          if (((n = t.memoizedState), e === null || e.memoizedState !== null)) {
            if (((r = Wi(t)), n !== null)) {
              if (e === null) {
                if (!r) throw Error(i(318));
                if (
                  ((e = t.memoizedState),
                  (e = e === null ? null : e.dehydrated),
                  !e)
                )
                  throw Error(i(557));
                e[ut] = t;
              } else
                Gi(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4);
              Hc(t), (e = !1);
            } else
              (n = Ki()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = n),
                (e = !0);
            if (!e) return t.flags & 256 ? (fo(t), t) : (fo(t), null);
            if (t.flags & 128) throw Error(i(558));
          }
          return Hc(t), null;
        case 13:
          if (
            ((r = t.memoizedState),
            e === null ||
              (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (((a = Wi(t)), r !== null && r.dehydrated !== null)) {
              if (e === null) {
                if (!a) throw Error(i(318));
                if (
                  ((a = t.memoizedState),
                  (a = a === null ? null : a.dehydrated),
                  !a)
                )
                  throw Error(i(317));
                a[ut] = t;
              } else
                Gi(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4);
              Hc(t), (a = !1);
            } else
              (a = Ki()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = a),
                (a = !0);
            if (!a) return t.flags & 256 ? (fo(t), t) : (fo(t), null);
          }
          return (
            fo(t),
            t.flags & 128
              ? ((t.lanes = n), t)
              : ((n = r !== null),
                (e = e !== null && e.memoizedState !== null),
                n &&
                  ((r = t.child),
                  (a = null),
                  r.alternate !== null &&
                    r.alternate.memoizedState !== null &&
                    r.alternate.memoizedState.cachePool !== null &&
                    (a = r.alternate.memoizedState.cachePool.pool),
                  (o = null),
                  r.memoizedState !== null &&
                    r.memoizedState.cachePool !== null &&
                    (o = r.memoizedState.cachePool.pool),
                  o !== a && (r.flags |= 2048)),
                n !== e && n && (t.child.flags |= 8192),
                Bc(t, t.updateQueue),
                Hc(t),
                null)
          );
        case 4:
          return ge(), e === null && Dd(t.stateNode.containerInfo), Hc(t), null;
        case 10:
          return Qi(t.type), Hc(t), null;
        case 19:
          if ((de(po), (r = t.memoizedState), r === null)) return Hc(t), null;
          if (((a = (t.flags & 128) != 0), (o = r.rendering), o === null))
            if (a) Vc(r, !1);
            else {
              if (Xl !== 0 || (e !== null && e.flags & 128))
                for (e = t.child; e !== null; ) {
                  if (((o = mo(e)), o !== null)) {
                    for (
                      t.flags |= 128,
                        Vc(r, !1),
                        e = o.updateQueue,
                        t.updateQueue = e,
                        Bc(t, e),
                        t.subtreeFlags = 0,
                        e = n,
                        n = t.child;
                      n !== null;

                    )
                      mi(n, e), (n = n.sibling);
                    return (
                      O(po, (po.current & 1) | 2),
                      F && ji(t, r.treeForkCount),
                      t.child
                    );
                  }
                  e = e.sibling;
                }
              r.tail !== null &&
                ke() > su &&
                ((t.flags |= 128), (a = !0), Vc(r, !1), (t.lanes = 4194304));
            }
          else {
            if (!a)
              if (((e = mo(o)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (a = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  Bc(t, e),
                  Vc(r, !0),
                  r.tail === null &&
                    r.tailMode === `hidden` &&
                    !o.alternate &&
                    !F)
                )
                  return Hc(t), null;
              } else
                2 * ke() - r.renderingStartTime > su &&
                  n !== 536870912 &&
                  ((t.flags |= 128), (a = !0), Vc(r, !1), (t.lanes = 4194304));
            r.isBackwards
              ? ((o.sibling = t.child), (t.child = o))
              : ((e = r.last),
                e === null ? (t.child = o) : (e.sibling = o),
                (r.last = o));
          }
          return r.tail === null
            ? (Hc(t), null)
            : ((e = r.tail),
              (r.rendering = e),
              (r.tail = e.sibling),
              (r.renderingStartTime = ke()),
              (e.sibling = null),
              (n = po.current),
              O(po, a ? (n & 1) | 2 : n & 1),
              F && ji(t, r.treeForkCount),
              e);
        case 22:
        case 23:
          return (
            fo(t),
            io(),
            (r = t.memoizedState !== null),
            e === null
              ? r && (t.flags |= 8192)
              : (e.memoizedState !== null) !== r && (t.flags |= 8192),
            r
              ? n & 536870912 &&
                !(t.flags & 128) &&
                (Hc(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : Hc(t),
            (n = t.updateQueue),
            n !== null && Bc(t, n.retryQueue),
            (n = null),
            e !== null &&
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (n = e.memoizedState.cachePool.pool),
            (r = null),
            t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (r = t.memoizedState.cachePool.pool),
            r !== n && (t.flags |= 2048),
            e !== null && de(xa),
            null
          );
        case 24:
          return (
            (n = null),
            e !== null && (n = e.memoizedState.cache),
            t.memoizedState.cache !== n && (t.flags |= 2048),
            Qi(ua),
            Hc(t),
            null
          );
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(i(156, t.tag));
    }
    function Wc(e, t) {
      switch ((Pi(t), t.tag)) {
        case 1:
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 3:
          return (
            Qi(ua),
            ge(),
            (e = t.flags),
            e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 26:
        case 27:
        case 5:
          return ve(t), null;
        case 31:
          if (t.memoizedState !== null) {
            if ((fo(t), t.alternate === null)) throw Error(i(340));
            Gi();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 13:
          if (
            (fo(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(i(340));
            Gi();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 19:
          return de(po), null;
        case 4:
          return ge(), null;
        case 10:
          return Qi(t.type), null;
        case 22:
        case 23:
          return (
            fo(t),
            io(),
            e !== null && de(xa),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 24:
          return Qi(ua), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Gc(e, t) {
      switch ((Pi(t), t.tag)) {
        case 3:
          Qi(ua), ge();
          break;
        case 26:
        case 27:
        case 5:
          ve(t);
          break;
        case 4:
          ge();
          break;
        case 31:
          t.memoizedState !== null && fo(t);
          break;
        case 13:
          fo(t);
          break;
        case 19:
          de(po);
          break;
        case 10:
          Qi(t.type);
          break;
        case 22:
        case 23:
          fo(t), io(), e !== null && de(xa);
          break;
        case 24:
          Qi(ua);
      }
    }
    function Kc(e, t) {
      try {
        var n = t.updateQueue,
          r = n === null ? null : n.lastEffect;
        if (r !== null) {
          var i = r.next;
          n = i;
          do {
            if ((n.tag & e) === e) {
              r = void 0;
              var a = n.create,
                o = n.inst;
              (r = a()), (o.destroy = r);
            }
            n = n.next;
          } while (n !== i);
        }
      } catch (e) {
        W(t, t.return, e);
      }
    }
    function qc(e, t, n) {
      try {
        var r = t.updateQueue,
          i = r === null ? null : r.lastEffect;
        if (i !== null) {
          var a = i.next;
          r = a;
          do {
            if ((r.tag & e) === e) {
              var o = r.inst,
                s = o.destroy;
              if (s !== void 0) {
                (o.destroy = void 0), (i = t);
                var c = n,
                  l = s;
                try {
                  l();
                } catch (e) {
                  W(i, c, e);
                }
              }
            }
            r = r.next;
          } while (r !== a);
        }
      } catch (e) {
        W(t, t.return, e);
      }
    }
    function Jc(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var n = e.stateNode;
        try {
          I(t, n);
        } catch (t) {
          W(e, e.return, t);
        }
      }
    }
    function Yc(e, t, n) {
      (n.props = Xs(e.type, e.memoizedProps)), (n.state = e.memoizedState);
      try {
        n.componentWillUnmount();
      } catch (n) {
        W(e, t, n);
      }
    }
    function Xc(e, t) {
      try {
        var n = e.ref;
        if (n !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var r = e.stateNode;
              break;
            case 30:
              r = e.stateNode;
              break;
            default:
              r = e.stateNode;
          }
          typeof n == `function` ? (e.refCleanup = n(r)) : (n.current = r);
        }
      } catch (n) {
        W(e, t, n);
      }
    }
    function Zc(e, t) {
      var n = e.ref,
        r = e.refCleanup;
      if (n !== null)
        if (typeof r == `function`)
          try {
            r();
          } catch (n) {
            W(e, t, n);
          } finally {
            (e.refCleanup = null),
              (e = e.alternate),
              e != null && (e.refCleanup = null);
          }
        else if (typeof n == `function`)
          try {
            n(null);
          } catch (n) {
            W(e, t, n);
          }
        else n.current = null;
    }
    function Qc(e) {
      var t = e.type,
        n = e.memoizedProps,
        r = e.stateNode;
      try {
        a: switch (t) {
          case `button`:
          case `input`:
          case `select`:
          case `textarea`:
            n.autoFocus && r.focus();
            break a;
          case `img`:
            n.src ? (r.src = n.src) : n.srcSet && (r.srcset = n.srcSet);
        }
      } catch (t) {
        W(e, e.return, t);
      }
    }
    function $c(e, t, n) {
      try {
        var r = e.stateNode;
        Bd(r, e.type, n, t), (r[dt] = t);
      } catch (t) {
        W(e, e.return, t);
      }
    }
    function el(e) {
      return (
        e.tag === 5 ||
        e.tag === 3 ||
        e.tag === 26 ||
        (e.tag === 27 && ef(e.type)) ||
        e.tag === 4
      );
    }
    function tl(e) {
      a: for (;;) {
        for (; e.sibling === null; ) {
          if (e.return === null || el(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

        ) {
          if (
            (e.tag === 27 && ef(e.type)) ||
            e.flags & 2 ||
            e.child === null ||
            e.tag === 4
          )
            continue a;
          (e.child.return = e), (e = e.child);
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function nl(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6)
        (e = e.stateNode),
          t
            ? (n.nodeType === 9
                ? n.body
                : n.nodeName === `HTML`
                ? n.ownerDocument.body
                : n
              ).insertBefore(e, t)
            : ((t =
                n.nodeType === 9
                  ? n.body
                  : n.nodeName === `HTML`
                  ? n.ownerDocument.body
                  : n),
              t.appendChild(e),
              (n = n._reactRootContainer),
              n != null || t.onclick !== null || (t.onclick = nn));
      else if (
        r !== 4 &&
        (r === 27 && ef(e.type) && ((n = e.stateNode), (t = null)),
        (e = e.child),
        e !== null)
      )
        for (nl(e, t, n), e = e.sibling; e !== null; )
          nl(e, t, n), (e = e.sibling);
    }
    function rl(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6)
        (e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e);
      else if (
        r !== 4 &&
        (r === 27 && ef(e.type) && (n = e.stateNode), (e = e.child), e !== null)
      )
        for (rl(e, t, n), e = e.sibling; e !== null; )
          rl(e, t, n), (e = e.sibling);
    }
    function il(e) {
      var t = e.stateNode,
        n = e.memoizedProps;
      try {
        for (var r = e.type, i = t.attributes; i.length; )
          t.removeAttributeNode(i[0]);
        zd(t, r, n), (t[ut] = e), (t[dt] = n);
      } catch (t) {
        W(e, e.return, t);
      }
    }
    var al = !1,
      ol = !1,
      sl = !1,
      cl = typeof WeakSet == `function` ? WeakSet : Set,
      ll = null;
    function ul(e, t) {
      if (((e = e.containerInfo), (Ud = lp), (e = Ar(e)), jr(e))) {
        if (`selectionStart` in e)
          var n = { start: e.selectionStart, end: e.selectionEnd };
        else
          a: {
            n = ((n = e.ownerDocument) && n.defaultView) || window;
            var r = n.getSelection && n.getSelection();
            if (r && r.rangeCount !== 0) {
              n = r.anchorNode;
              var a = r.anchorOffset,
                o = r.focusNode;
              r = r.focusOffset;
              try {
                n.nodeType, o.nodeType;
              } catch {
                n = null;
                break a;
              }
              var s = 0,
                c = -1,
                l = -1,
                u = 0,
                d = 0,
                f = e,
                p = null;
              b: for (;;) {
                for (
                  var m;
                  f !== n || (a !== 0 && f.nodeType !== 3) || (c = s + a),
                    f !== o || (r !== 0 && f.nodeType !== 3) || (l = s + r),
                    f.nodeType === 3 && (s += f.nodeValue.length),
                    (m = f.firstChild) !== null;

                )
                  (p = f), (f = m);
                for (;;) {
                  if (f === e) break b;
                  if (
                    (p === n && ++u === a && (c = s),
                    p === o && ++d === r && (l = s),
                    (m = f.nextSibling) !== null)
                  )
                    break;
                  (f = p), (p = f.parentNode);
                }
                f = m;
              }
              n = c === -1 || l === -1 ? null : { start: c, end: l };
            } else n = null;
          }
        n ||= { start: 0, end: 0 };
      } else n = null;
      for (
        Wd = { focusedElem: e, selectionRange: n }, lp = !1, ll = t;
        ll !== null;

      )
        if (((t = ll), (e = t.child), t.subtreeFlags & 1028 && e !== null))
          (e.return = t), (ll = e);
        else
          for (; ll !== null; ) {
            switch (((t = ll), (o = t.alternate), (e = t.flags), t.tag)) {
              case 0:
                if (
                  e & 4 &&
                  ((e = t.updateQueue),
                  (e = e === null ? null : e.events),
                  e !== null)
                )
                  for (n = 0; n < e.length; n++)
                    (a = e[n]), (a.ref.impl = a.nextImpl);
                break;
              case 11:
              case 15:
                break;
              case 1:
                if (e & 1024 && o !== null) {
                  (e = void 0),
                    (n = t),
                    (a = o.memoizedProps),
                    (o = o.memoizedState),
                    (r = n.stateNode);
                  try {
                    var h = Xs(n.type, a);
                    (e = r.getSnapshotBeforeUpdate(h, o)),
                      (r.__reactInternalSnapshotBeforeUpdate = e);
                  } catch (e) {
                    W(n, n.return, e);
                  }
                }
                break;
              case 3:
                if (e & 1024) {
                  if (
                    ((e = t.stateNode.containerInfo), (n = e.nodeType), n === 9)
                  )
                    rf(e);
                  else if (n === 1)
                    switch (e.nodeName) {
                      case `HEAD`:
                      case `HTML`:
                      case `BODY`:
                        rf(e);
                        break;
                      default:
                        e.textContent = ``;
                    }
                }
                break;
              case 5:
              case 26:
              case 27:
              case 6:
              case 4:
              case 17:
                break;
              default:
                if (e & 1024) throw Error(i(163));
            }
            if (((e = t.sibling), e !== null)) {
              (e.return = t.return), (ll = e);
              break;
            }
            ll = t.return;
          }
    }
    function dl(e, t, n) {
      var r = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          El(e, n), r & 4 && Kc(5, n);
          break;
        case 1:
          if ((El(e, n), r & 4))
            if (((e = n.stateNode), t === null))
              try {
                e.componentDidMount();
              } catch (e) {
                W(n, n.return, e);
              }
            else {
              var i = Xs(n.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                e.componentDidUpdate(
                  i,
                  t,
                  e.__reactInternalSnapshotBeforeUpdate
                );
              } catch (e) {
                W(n, n.return, e);
              }
            }
          r & 64 && Jc(n), r & 512 && Xc(n, n.return);
          break;
        case 3:
          if ((El(e, n), r & 64 && ((e = n.updateQueue), e !== null))) {
            if (((t = null), n.child !== null))
              switch (n.child.tag) {
                case 27:
                case 5:
                  t = n.child.stateNode;
                  break;
                case 1:
                  t = n.child.stateNode;
              }
            try {
              I(e, t);
            } catch (e) {
              W(n, n.return, e);
            }
          }
          break;
        case 27:
          t === null && r & 4 && il(n);
        case 26:
        case 5:
          El(e, n), t === null && r & 4 && Qc(n), r & 512 && Xc(n, n.return);
          break;
        case 12:
          El(e, n);
          break;
        case 31:
          El(e, n), r & 4 && _l(e, n);
          break;
        case 13:
          El(e, n),
            r & 4 && vl(e, n),
            r & 64 &&
              ((e = n.memoizedState),
              e !== null &&
                ((e = e.dehydrated),
                e !== null && ((n = ed.bind(null, n)), uf(e, n))));
          break;
        case 22:
          if (((r = n.memoizedState !== null || al), !r)) {
            (t = (t !== null && t.memoizedState !== null) || ol), (i = al);
            var a = ol;
            (al = r),
              (ol = t) && !a
                ? Ol(e, n, (n.subtreeFlags & 8772) != 0)
                : El(e, n),
              (al = i),
              (ol = a);
          }
          break;
        case 30:
          break;
        default:
          El(e, n);
      }
    }
    function fl(e) {
      var t = e.alternate;
      t !== null && ((e.alternate = null), fl(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 && ((t = e.stateNode), t !== null && vt(t)),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null);
    }
    var pl = null,
      ml = !1;
    function hl(e, t, n) {
      for (n = n.child; n !== null; ) gl(e, t, n), (n = n.sibling);
    }
    function gl(e, t, n) {
      if (ze && typeof ze.onCommitFiberUnmount == `function`)
        try {
          ze.onCommitFiberUnmount(Re, n);
        } catch {}
      switch (n.tag) {
        case 26:
          ol || Zc(n, t),
            hl(e, t, n),
            n.memoizedState
              ? n.memoizedState.count--
              : n.stateNode && ((n = n.stateNode), n.parentNode.removeChild(n));
          break;
        case 27:
          ol || Zc(n, t);
          var r = pl,
            i = ml;
          ef(n.type) && ((pl = n.stateNode), (ml = !1)),
            hl(e, t, n),
            hf(n.stateNode),
            (pl = r),
            (ml = i);
          break;
        case 5:
          ol || Zc(n, t);
        case 6:
          if (
            ((r = pl),
            (i = ml),
            (pl = null),
            hl(e, t, n),
            (pl = r),
            (ml = i),
            pl !== null)
          )
            if (ml)
              try {
                (pl.nodeType === 9
                  ? pl.body
                  : pl.nodeName === `HTML`
                  ? pl.ownerDocument.body
                  : pl
                ).removeChild(n.stateNode);
              } catch (e) {
                W(n, t, e);
              }
            else
              try {
                pl.removeChild(n.stateNode);
              } catch (e) {
                W(n, t, e);
              }
          break;
        case 18:
          pl !== null &&
            (ml
              ? ((e = pl),
                tf(
                  e.nodeType === 9
                    ? e.body
                    : e.nodeName === `HTML`
                    ? e.ownerDocument.body
                    : e,
                  n.stateNode
                ),
                Fp(e))
              : tf(pl, n.stateNode));
          break;
        case 4:
          (r = pl),
            (i = ml),
            (pl = n.stateNode.containerInfo),
            (ml = !0),
            hl(e, t, n),
            (pl = r),
            (ml = i);
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          qc(2, n, t), ol || qc(4, n, t), hl(e, t, n);
          break;
        case 1:
          ol ||
            (Zc(n, t),
            (r = n.stateNode),
            typeof r.componentWillUnmount == `function` && Yc(n, t, r)),
            hl(e, t, n);
          break;
        case 21:
          hl(e, t, n);
          break;
        case 22:
          (ol = (r = ol) || n.memoizedState !== null), hl(e, t, n), (ol = r);
          break;
        default:
          hl(e, t, n);
      }
    }
    function _l(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
      ) {
        e = e.dehydrated;
        try {
          Fp(e);
        } catch (e) {
          W(t, t.return, e);
        }
      }
    }
    function vl(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate),
        e !== null &&
          ((e = e.memoizedState),
          e !== null && ((e = e.dehydrated), e !== null)))
      )
        try {
          Fp(e);
        } catch (e) {
          W(t, t.return, e);
        }
    }
    function yl(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return t === null && (t = e.stateNode = new cl()), t;
        case 22:
          return (
            (e = e.stateNode),
            (t = e._retryCache),
            t === null && (t = e._retryCache = new cl()),
            t
          );
        default:
          throw Error(i(435, e.tag));
      }
    }
    function bl(e, t) {
      var n = yl(e);
      t.forEach(function(t) {
        if (!n.has(t)) {
          n.add(t);
          var r = td.bind(null, e, t);
          t.then(r, r);
        }
      });
    }
    function xl(e, t) {
      var n = t.deletions;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var a = n[r],
            o = e,
            s = t,
            c = s;
          a: for (; c !== null; ) {
            switch (c.tag) {
              case 27:
                if (ef(c.type)) {
                  (pl = c.stateNode), (ml = !1);
                  break a;
                }
                break;
              case 5:
                (pl = c.stateNode), (ml = !1);
                break a;
              case 3:
              case 4:
                (pl = c.stateNode.containerInfo), (ml = !0);
                break a;
            }
            c = c.return;
          }
          if (pl === null) throw Error(i(160));
          gl(o, s, a),
            (pl = null),
            (ml = !1),
            (o = a.alternate),
            o !== null && (o.return = null),
            (a.return = null);
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null; ) Cl(t, e), (t = t.sibling);
    }
    var Sl = null;
    function Cl(e, t) {
      var n = e.alternate,
        r = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          xl(t, e),
            wl(e),
            r & 4 && (qc(3, e, e.return), Kc(3, e), qc(5, e, e.return));
          break;
        case 1:
          xl(t, e),
            wl(e),
            r & 512 && (ol || n === null || Zc(n, n.return)),
            r & 64 &&
              al &&
              ((e = e.updateQueue),
              e !== null &&
                ((r = e.callbacks),
                r !== null &&
                  ((n = e.shared.hiddenCallbacks),
                  (e.shared.hiddenCallbacks = n === null ? r : n.concat(r)))));
          break;
        case 26:
          var a = Sl;
          if (
            (xl(t, e),
            wl(e),
            r & 512 && (ol || n === null || Zc(n, n.return)),
            r & 4)
          ) {
            var o = n === null ? null : n.memoizedState;
            if (((r = e.memoizedState), n === null))
              if (r === null)
                if (e.stateNode === null) {
                  a: {
                    (r = e.type),
                      (n = e.memoizedProps),
                      (a = a.ownerDocument || a);
                    b: switch (r) {
                      case `title`:
                        (o = a.getElementsByTagName(`title`)[0]),
                          (!o ||
                            o[_t] ||
                            o[ut] ||
                            o.namespaceURI === `http://www.w3.org/2000/svg` ||
                            o.hasAttribute(`itemprop`)) &&
                            ((o = a.createElement(r)),
                            a.head.insertBefore(
                              o,
                              a.querySelector(`head > title`)
                            )),
                          zd(o, r, n),
                          (o[ut] = e),
                          Ct(o),
                          (r = o);
                        break a;
                      case `link`:
                        var s = Uf(`link`, `href`, a).get(r + (n.href || ``));
                        if (s) {
                          for (var c = 0; c < s.length; c++)
                            if (
                              ((o = s[c]),
                              o.getAttribute(`href`) ===
                                (n.href == null || n.href === ``
                                  ? null
                                  : n.href) &&
                                o.getAttribute(`rel`) ===
                                  (n.rel == null ? null : n.rel) &&
                                o.getAttribute(`title`) ===
                                  (n.title == null ? null : n.title) &&
                                o.getAttribute(`crossorigin`) ===
                                  (n.crossOrigin == null
                                    ? null
                                    : n.crossOrigin))
                            ) {
                              s.splice(c, 1);
                              break b;
                            }
                        }
                        (o = a.createElement(r)),
                          zd(o, r, n),
                          a.head.appendChild(o);
                        break;
                      case `meta`:
                        if (
                          (s = Uf(`meta`, `content`, a).get(
                            r + (n.content || ``)
                          ))
                        ) {
                          for (c = 0; c < s.length; c++)
                            if (
                              ((o = s[c]),
                              o.getAttribute(`content`) ===
                                (n.content == null ? null : `` + n.content) &&
                                o.getAttribute(`name`) ===
                                  (n.name == null ? null : n.name) &&
                                o.getAttribute(`property`) ===
                                  (n.property == null ? null : n.property) &&
                                o.getAttribute(`http-equiv`) ===
                                  (n.httpEquiv == null ? null : n.httpEquiv) &&
                                o.getAttribute(`charset`) ===
                                  (n.charSet == null ? null : n.charSet))
                            ) {
                              s.splice(c, 1);
                              break b;
                            }
                        }
                        (o = a.createElement(r)),
                          zd(o, r, n),
                          a.head.appendChild(o);
                        break;
                      default:
                        throw Error(i(468, r));
                    }
                    (o[ut] = e), Ct(o), (r = o);
                  }
                  e.stateNode = r;
                } else Wf(a, e.type, e.stateNode);
              else e.stateNode = Rf(a, r, e.memoizedProps);
            else
              o === r
                ? r === null &&
                  e.stateNode !== null &&
                  $c(e, e.memoizedProps, n.memoizedProps)
                : (o === null
                    ? n.stateNode !== null &&
                      ((n = n.stateNode), n.parentNode.removeChild(n))
                    : o.count--,
                  r === null
                    ? Wf(a, e.type, e.stateNode)
                    : Rf(a, r, e.memoizedProps));
          }
          break;
        case 27:
          xl(t, e),
            wl(e),
            r & 512 && (ol || n === null || Zc(n, n.return)),
            n !== null && r & 4 && $c(e, e.memoizedProps, n.memoizedProps);
          break;
        case 5:
          if (
            (xl(t, e),
            wl(e),
            r & 512 && (ol || n === null || Zc(n, n.return)),
            e.flags & 32)
          ) {
            a = e.stateNode;
            try {
              Jt(a, ``);
            } catch (t) {
              W(e, e.return, t);
            }
          }
          r & 4 &&
            e.stateNode != null &&
            ((a = e.memoizedProps), $c(e, a, n === null ? a : n.memoizedProps)),
            r & 1024 && (sl = !0);
          break;
        case 6:
          if ((xl(t, e), wl(e), r & 4)) {
            if (e.stateNode === null) throw Error(i(162));
            (r = e.memoizedProps), (n = e.stateNode);
            try {
              n.nodeValue = r;
            } catch (t) {
              W(e, e.return, t);
            }
          }
          break;
        case 3:
          if (
            ((Hf = null),
            (a = Sl),
            (Sl = vf(t.containerInfo)),
            xl(t, e),
            (Sl = a),
            wl(e),
            r & 4 && n !== null && n.memoizedState.isDehydrated)
          )
            try {
              Fp(t.containerInfo);
            } catch (t) {
              W(e, e.return, t);
            }
          sl && ((sl = !1), Tl(e));
          break;
        case 4:
          (r = Sl),
            (Sl = vf(e.stateNode.containerInfo)),
            xl(t, e),
            wl(e),
            (Sl = r);
          break;
        case 12:
          xl(t, e), wl(e);
          break;
        case 31:
          xl(t, e),
            wl(e),
            r & 4 &&
              ((r = e.updateQueue),
              r !== null && ((e.updateQueue = null), bl(e, r)));
          break;
        case 13:
          xl(t, e),
            wl(e),
            e.child.flags & 8192 &&
              (e.memoizedState !== null) !=
                (n !== null && n.memoizedState !== null) &&
              (au = ke()),
            r & 4 &&
              ((r = e.updateQueue),
              r !== null && ((e.updateQueue = null), bl(e, r)));
          break;
        case 22:
          a = e.memoizedState !== null;
          var l = n !== null && n.memoizedState !== null,
            u = al,
            d = ol;
          if (
            ((al = u || a),
            (ol = d || l),
            xl(t, e),
            (ol = d),
            (al = u),
            wl(e),
            r & 8192)
          )
            a: for (
              t = e.stateNode,
                t._visibility = a ? t._visibility & -2 : t._visibility | 1,
                a && (n === null || l || al || ol || Dl(e)),
                n = null,
                t = e;
              ;

            ) {
              if (t.tag === 5 || t.tag === 26) {
                if (n === null) {
                  l = n = t;
                  try {
                    if (((o = l.stateNode), a))
                      (s = o.style),
                        typeof s.setProperty == `function`
                          ? s.setProperty(`display`, `none`, `important`)
                          : (s.display = `none`);
                    else {
                      c = l.stateNode;
                      var f = l.memoizedProps.style,
                        p =
                          f != null && f.hasOwnProperty(`display`)
                            ? f.display
                            : null;
                      c.style.display =
                        p == null || typeof p == `boolean`
                          ? ``
                          : (`` + p).trim();
                    }
                  } catch (e) {
                    W(l, l.return, e);
                  }
                }
              } else if (t.tag === 6) {
                if (n === null) {
                  l = t;
                  try {
                    l.stateNode.nodeValue = a ? `` : l.memoizedProps;
                  } catch (e) {
                    W(l, l.return, e);
                  }
                }
              } else if (t.tag === 18) {
                if (n === null) {
                  l = t;
                  try {
                    var m = l.stateNode;
                    a ? nf(m, !0) : nf(l.stateNode, !1);
                  } catch (e) {
                    W(l, l.return, e);
                  }
                }
              } else if (
                ((t.tag !== 22 && t.tag !== 23) ||
                  t.memoizedState === null ||
                  t === e) &&
                t.child !== null
              ) {
                (t.child.return = t), (t = t.child);
                continue;
              }
              if (t === e) break a;
              for (; t.sibling === null; ) {
                if (t.return === null || t.return === e) break a;
                n === t && (n = null), (t = t.return);
              }
              n === t && (n = null),
                (t.sibling.return = t.return),
                (t = t.sibling);
            }
          r & 4 &&
            ((r = e.updateQueue),
            r !== null &&
              ((n = r.retryQueue),
              n !== null && ((r.retryQueue = null), bl(e, n))));
          break;
        case 19:
          xl(t, e),
            wl(e),
            r & 4 &&
              ((r = e.updateQueue),
              r !== null && ((e.updateQueue = null), bl(e, r)));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          xl(t, e), wl(e);
      }
    }
    function wl(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var n, r = e.return; r !== null; ) {
            if (el(r)) {
              n = r;
              break;
            }
            r = r.return;
          }
          if (n == null) throw Error(i(160));
          switch (n.tag) {
            case 27:
              var a = n.stateNode;
              rl(e, tl(e), a);
              break;
            case 5:
              var o = n.stateNode;
              n.flags & 32 && (Jt(o, ``), (n.flags &= -33)), rl(e, tl(e), o);
              break;
            case 3:
            case 4:
              var s = n.stateNode.containerInfo;
              nl(e, tl(e), s);
              break;
            default:
              throw Error(i(161));
          }
        } catch (t) {
          W(e, e.return, t);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function Tl(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var t = e;
          Tl(t),
            t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
            (e = e.sibling);
        }
    }
    function El(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null; ) dl(e, t.alternate, t), (t = t.sibling);
    }
    function Dl(e) {
      for (e = e.child; e !== null; ) {
        var t = e;
        switch (t.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            qc(4, t, t.return), Dl(t);
            break;
          case 1:
            Zc(t, t.return);
            var n = t.stateNode;
            typeof n.componentWillUnmount == `function` && Yc(t, t.return, n),
              Dl(t);
            break;
          case 27:
            hf(t.stateNode);
          case 26:
          case 5:
            Zc(t, t.return), Dl(t);
            break;
          case 22:
            t.memoizedState === null && Dl(t);
            break;
          case 30:
            Dl(t);
            break;
          default:
            Dl(t);
        }
        e = e.sibling;
      }
    }
    function Ol(e, t, n) {
      for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null; ) {
        var r = t.alternate,
          i = e,
          a = t,
          o = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            Ol(i, a, n), Kc(4, a);
            break;
          case 1:
            if (
              (Ol(i, a, n),
              (r = a),
              (i = r.stateNode),
              typeof i.componentDidMount == `function`)
            )
              try {
                i.componentDidMount();
              } catch (e) {
                W(r, r.return, e);
              }
            if (((r = a), (i = r.updateQueue), i !== null)) {
              var s = r.stateNode;
              try {
                var c = i.shared.hiddenCallbacks;
                if (c !== null)
                  for (
                    i.shared.hiddenCallbacks = null, i = 0;
                    i < c.length;
                    i++
                  )
                    $a(c[i], s);
              } catch (e) {
                W(r, r.return, e);
              }
            }
            n && o & 64 && Jc(a), Xc(a, a.return);
            break;
          case 27:
            il(a);
          case 26:
          case 5:
            Ol(i, a, n), n && r === null && o & 4 && Qc(a), Xc(a, a.return);
            break;
          case 12:
            Ol(i, a, n);
            break;
          case 31:
            Ol(i, a, n), n && o & 4 && _l(i, a);
            break;
          case 13:
            Ol(i, a, n), n && o & 4 && vl(i, a);
            break;
          case 22:
            a.memoizedState === null && Ol(i, a, n), Xc(a, a.return);
            break;
          case 30:
            break;
          default:
            Ol(i, a, n);
        }
        t = t.sibling;
      }
    }
    function kl(e, t) {
      var n = null;
      e !== null &&
        e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (n = e.memoizedState.cachePool.pool),
        (e = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (e = t.memoizedState.cachePool.pool),
        e !== n && (e != null && e.refCount++, n != null && fa(n));
    }
    function Al(e, t) {
      (e = null),
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache),
        t !== e && (t.refCount++, e != null && fa(e));
    }
    function jl(e, t, n, r) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) Ml(e, t, n, r), (t = t.sibling);
    }
    function Ml(e, t, n, r) {
      var i = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          jl(e, t, n, r), i & 2048 && Kc(9, t);
          break;
        case 1:
          jl(e, t, n, r);
          break;
        case 3:
          jl(e, t, n, r),
            i & 2048 &&
              ((e = null),
              t.alternate !== null && (e = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache),
              t !== e && (t.refCount++, e != null && fa(e)));
          break;
        case 12:
          if (i & 2048) {
            jl(e, t, n, r), (e = t.stateNode);
            try {
              var a = t.memoizedProps,
                o = a.id,
                s = a.onPostCommit;
              typeof s == `function` &&
                s(
                  o,
                  t.alternate === null ? `mount` : `update`,
                  e.passiveEffectDuration,
                  -0
                );
            } catch (e) {
              W(t, t.return, e);
            }
          } else jl(e, t, n, r);
          break;
        case 31:
          jl(e, t, n, r);
          break;
        case 13:
          jl(e, t, n, r);
          break;
        case 23:
          break;
        case 22:
          (a = t.stateNode),
            (o = t.alternate),
            t.memoizedState === null
              ? a._visibility & 2
                ? jl(e, t, n, r)
                : ((a._visibility |= 2),
                  Nl(e, t, n, r, (t.subtreeFlags & 10256) != 0 || !1))
              : a._visibility & 2
              ? jl(e, t, n, r)
              : Pl(e, t),
            i & 2048 && kl(o, t);
          break;
        case 24:
          jl(e, t, n, r), i & 2048 && Al(t.alternate, t);
          break;
        default:
          jl(e, t, n, r);
      }
    }
    function Nl(e, t, n, r, i) {
      for (
        i &&= (t.subtreeFlags & 10256) != 0 || !1, t = t.child;
        t !== null;

      ) {
        var a = e,
          o = t,
          s = n,
          c = r,
          l = o.flags;
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            Nl(a, o, s, c, i), Kc(8, o);
            break;
          case 23:
            break;
          case 22:
            var u = o.stateNode;
            o.memoizedState === null
              ? ((u._visibility |= 2), Nl(a, o, s, c, i))
              : u._visibility & 2
              ? Nl(a, o, s, c, i)
              : Pl(a, o),
              i && l & 2048 && kl(o.alternate, o);
            break;
          case 24:
            Nl(a, o, s, c, i), i && l & 2048 && Al(o.alternate, o);
            break;
          default:
            Nl(a, o, s, c, i);
        }
        t = t.sibling;
      }
    }
    function Pl(e, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) {
          var n = e,
            r = t,
            i = r.flags;
          switch (r.tag) {
            case 22:
              Pl(n, r), i & 2048 && kl(r.alternate, r);
              break;
            case 24:
              Pl(n, r), i & 2048 && Al(r.alternate, r);
              break;
            default:
              Pl(n, r);
          }
          t = t.sibling;
        }
    }
    var Fl = 8192;
    function Il(e, t, n) {
      if (e.subtreeFlags & Fl)
        for (e = e.child; e !== null; ) Ll(e, t, n), (e = e.sibling);
    }
    function Ll(e, t, n) {
      switch (e.tag) {
        case 26:
          Il(e, t, n),
            e.flags & Fl &&
              e.memoizedState !== null &&
              qf(n, Sl, e.memoizedState, e.memoizedProps);
          break;
        case 5:
          Il(e, t, n);
          break;
        case 3:
        case 4:
          var r = Sl;
          (Sl = vf(e.stateNode.containerInfo)), Il(e, t, n), (Sl = r);
          break;
        case 22:
          e.memoizedState === null &&
            ((r = e.alternate),
            r !== null && r.memoizedState !== null
              ? ((r = Fl), (Fl = 16777216), Il(e, t, n), (Fl = r))
              : Il(e, t, n));
          break;
        default:
          Il(e, t, n);
      }
    }
    function Rl(e) {
      var t = e.alternate;
      if (t !== null && ((e = t.child), e !== null)) {
        t.child = null;
        do (t = e.sibling), (e.sibling = null), (e = t);
        while (e !== null);
      }
    }
    function zl(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            (ll = r), Hl(r, e);
          }
        Rl(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; ) Bl(e), (e = e.sibling);
    }
    function Bl(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          zl(e), e.flags & 2048 && qc(9, e, e.return);
          break;
        case 3:
          zl(e);
          break;
        case 12:
          zl(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null &&
          t._visibility & 2 &&
          (e.return === null || e.return.tag !== 13)
            ? ((t._visibility &= -3), Vl(e))
            : zl(e);
          break;
        default:
          zl(e);
      }
    }
    function Vl(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            (ll = r), Hl(r, e);
          }
        Rl(e);
      }
      for (e = e.child; e !== null; ) {
        switch (((t = e), t.tag)) {
          case 0:
          case 11:
          case 15:
            qc(8, t, t.return), Vl(t);
            break;
          case 22:
            (n = t.stateNode),
              n._visibility & 2 && ((n._visibility &= -3), Vl(t));
            break;
          default:
            Vl(t);
        }
        e = e.sibling;
      }
    }
    function Hl(e, t) {
      for (; ll !== null; ) {
        var n = ll;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            qc(8, n, t);
            break;
          case 23:
          case 22:
            if (
              n.memoizedState !== null &&
              n.memoizedState.cachePool !== null
            ) {
              var r = n.memoizedState.cachePool.pool;
              r != null && r.refCount++;
            }
            break;
          case 24:
            fa(n.memoizedState.cache);
        }
        if (((r = n.child), r !== null)) (r.return = n), (ll = r);
        else
          a: for (n = e; ll !== null; ) {
            r = ll;
            var i = r.sibling,
              a = r.return;
            if ((fl(r), r === n)) {
              ll = null;
              break a;
            }
            if (i !== null) {
              (i.return = a), (ll = i);
              break a;
            }
            ll = a;
          }
      }
    }
    var Ul = {
        getCacheForType: function(e) {
          var t = ia(ua),
            n = t.data.get(e);
          return n === void 0 && ((n = e()), t.data.set(e, n)), n;
        },
        cacheSignal: function() {
          return ia(ua).controller.signal;
        }
      },
      Wl = typeof WeakMap == `function` ? WeakMap : Map,
      z = 0,
      B = null,
      V = null,
      H = 0,
      U = 0,
      Gl = null,
      Kl = !1,
      ql = !1,
      Jl = !1,
      Yl = 0,
      Xl = 0,
      Zl = 0,
      Ql = 0,
      $l = 0,
      eu = 0,
      tu = 0,
      nu = null,
      ru = null,
      iu = !1,
      au = 0,
      ou = 0,
      su = 1 / 0,
      cu = null,
      lu = null,
      uu = 0,
      du = null,
      fu = null,
      pu = 0,
      mu = 0,
      hu = null,
      gu = null,
      _u = 0,
      vu = null;
    function yu() {
      return z & 2 && H !== 0 ? H & -H : T.T === null ? st() : gd();
    }
    function bu() {
      if (eu === 0)
        if (!(H & 536870912) || F) {
          var e = Ke;
          (Ke <<= 1), !(Ke & 3932160) && (Ke = 262144), (eu = e);
        } else eu = 536870912;
      return (e = ao.current), e !== null && (e.flags |= 32), eu;
    }
    function xu(e, t, n) {
      ((e === B && (U === 2 || U === 9)) || e.cancelPendingCommit !== null) &&
        (Ou(e, 0), Tu(e, H, eu, !1)),
        et(e, n),
        (!(z & 2) || e !== B) &&
          (e === B && (!(z & 2) && (Ql |= n), Xl === 4 && Tu(e, H, eu, !1)),
          ld(e));
    }
    function Su(e, t, n) {
      if (z & 6) throw Error(i(327));
      var r = (!n && (t & 127) == 0 && (t & e.expiredLanes) === 0) || Xe(e, t),
        a = r ? Iu(e, t) : Pu(e, t, !0),
        o = r;
      do {
        if (a === 0) {
          ql && !r && Tu(e, t, 0, !1);
          break;
        } else {
          if (((n = e.current.alternate), o && !wu(n))) {
            (a = Pu(e, t, !1)), (o = !1);
            continue;
          }
          if (a === 2) {
            if (((o = t), e.errorRecoveryDisabledLanes & o)) var s = 0;
            else
              (s = e.pendingLanes & -536870913),
                (s = s === 0 ? (s & 536870912 ? 536870912 : 0) : s);
            if (s !== 0) {
              t = s;
              a: {
                var c = e;
                a = nu;
                var l = c.current.memoizedState.isDehydrated;
                if (
                  (l && (Ou(c, s).flags |= 256), (s = Pu(c, s, !1)), s !== 2)
                ) {
                  if (Jl && !l) {
                    (c.errorRecoveryDisabledLanes |= o), (Ql |= o), (a = 4);
                    break a;
                  }
                  (o = ru),
                    (ru = a),
                    o !== null &&
                      (ru === null ? (ru = o) : ru.push.apply(ru, o));
                }
                a = s;
              }
              if (((o = !1), a !== 2)) continue;
            }
          }
          if (a === 1) {
            Ou(e, 0), Tu(e, t, 0, !0);
            break;
          }
          a: {
            switch (((r = e), (o = a), o)) {
              case 0:
              case 1:
                throw Error(i(345));
              case 4:
                if ((t & 4194048) !== t) break;
              case 6:
                Tu(r, t, eu, !Kl);
                break a;
              case 2:
                ru = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(i(329));
            }
            if ((t & 62914560) === t && ((a = au + 300 - ke()), 10 < a)) {
              if ((Tu(r, t, eu, !Kl), Ye(r, 0, !0) !== 0)) break a;
              (pu = t),
                (r.timeoutHandle = Yd(
                  Cu.bind(
                    null,
                    r,
                    n,
                    ru,
                    cu,
                    iu,
                    t,
                    eu,
                    Ql,
                    tu,
                    Kl,
                    o,
                    `Throttled`,
                    -0,
                    0
                  ),
                  a
                ));
              break a;
            }
            Cu(r, n, ru, cu, iu, t, eu, Ql, tu, Kl, o, null, -0, 0);
          }
        }
        break;
      } while (1);
      ld(e);
    }
    function Cu(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
      if (
        ((e.timeoutHandle = -1),
        (d = t.subtreeFlags),
        d & 8192 || (d & 16785408) == 16785408)
      ) {
        (d = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: nn
        }),
          Ll(t, a, d);
        var m =
          (a & 62914560) === a
            ? au - ke()
            : (a & 4194048) === a
            ? ou - ke()
            : 0;
        if (((m = Yf(d, m)), m !== null)) {
          (pu = a),
            (e.cancelPendingCommit = m(
              Uu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)
            )),
            Tu(e, a, o, !l);
          return;
        }
      }
      Uu(e, t, a, n, r, i, o, s, c);
    }
    function wu(e) {
      for (var t = e; ; ) {
        var n = t.tag;
        if (
          (n === 0 || n === 11 || n === 15) &&
          t.flags & 16384 &&
          ((n = t.updateQueue), n !== null && ((n = n.stores), n !== null))
        )
          for (var r = 0; r < n.length; r++) {
            var i = n[r],
              a = i.getSnapshot;
            i = i.value;
            try {
              if (!Tr(a(), i)) return !1;
            } catch {
              return !1;
            }
          }
        if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
          (n.return = t), (t = n);
        else {
          if (t === e) break;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          (t.sibling.return = t.return), (t = t.sibling);
        }
      }
      return !0;
    }
    function Tu(e, t, n, r) {
      (t &= ~$l),
        (t &= ~Ql),
        (e.suspendedLanes |= t),
        (e.pingedLanes &= ~t),
        r && (e.warmLanes |= t),
        (r = e.expirationTimes);
      for (var i = t; 0 < i; ) {
        var a = 31 - Ve(i),
          o = 1 << a;
        (r[a] = -1), (i &= ~o);
      }
      n !== 0 && nt(e, n, t);
    }
    function Eu() {
      return z & 6 ? !0 : (ud(0, !1), !1);
    }
    function Du() {
      if (V !== null) {
        if (U === 0) var e = V.return;
        else (e = V), (Xi = Yi = null), Mo(e), (Fa = null), (Ia = 0), (e = V);
        for (; e !== null; ) Gc(e.alternate, e), (e = e.return);
        V = null;
      }
    }
    function Ou(e, t) {
      var n = e.timeoutHandle;
      n !== -1 && ((e.timeoutHandle = -1), Xd(n)),
        (n = e.cancelPendingCommit),
        n !== null && ((e.cancelPendingCommit = null), n()),
        (pu = 0),
        Du(),
        (B = e),
        (V = n = pi(e.current, null)),
        (H = t),
        (U = 0),
        (Gl = null),
        (Kl = !1),
        (ql = Xe(e, t)),
        (Jl = !1),
        (tu = eu = $l = Ql = Zl = Xl = 0),
        (ru = nu = null),
        (iu = !1),
        t & 8 && (t |= t & 32);
      var r = e.entangledLanes;
      if (r !== 0)
        for (e = e.entanglements, r &= t; 0 < r; ) {
          var i = 31 - Ve(r),
            a = 1 << i;
          (t |= e[i]), (r &= ~a);
        }
      return (Yl = t), ri(), n;
    }
    function ku(e, t) {
      (L = null),
        (T.H = Hs),
        t === Ta || t === Da
          ? ((t = Na()), (U = 3))
          : t === Ea
          ? ((t = Na()), (U = 4))
          : (U =
              t === oc
                ? 8
                : typeof t == `object` && t && typeof t.then == `function`
                ? 6
                : 1),
        (Gl = t),
        V === null && ((Xl = 1), ec(e, xi(t, e.current)));
    }
    function Au() {
      var e = ao.current;
      return e === null
        ? !0
        : (H & 4194048) === H
        ? oo === null
        : (H & 62914560) === H || H & 536870912
        ? e === oo
        : !1;
    }
    function ju() {
      var e = T.H;
      return (T.H = Hs), e === null ? Hs : e;
    }
    function Mu() {
      var e = T.A;
      return (T.A = Ul), e;
    }
    function Nu() {
      (Xl = 4),
        Kl || ((H & 4194048) !== H && ao.current !== null) || (ql = !0),
        (!(Zl & 134217727) && !(Ql & 134217727)) ||
          B === null ||
          Tu(B, H, eu, !1);
    }
    function Pu(e, t, n) {
      var r = z;
      z |= 2;
      var i = ju(),
        a = Mu();
      (B !== e || H !== t) && ((cu = null), Ou(e, t)), (t = !1);
      var o = Xl;
      a: do
        try {
          if (U !== 0 && V !== null) {
            var s = V,
              c = Gl;
            switch (U) {
              case 8:
                Du(), (o = 6);
                break a;
              case 3:
              case 2:
              case 9:
              case 6:
                ao.current === null && (t = !0);
                var l = U;
                if (((U = 0), (Gl = null), Bu(e, s, c, l), n && ql)) {
                  o = 0;
                  break a;
                }
                break;
              default:
                (l = U), (U = 0), (Gl = null), Bu(e, s, c, l);
            }
          }
          Fu(), (o = Xl);
          break;
        } catch (t) {
          ku(e, t);
        }
      while (1);
      return (
        t && e.shellSuspendCounter++,
        (Xi = Yi = null),
        (z = r),
        (T.H = i),
        (T.A = a),
        V === null && ((B = null), (H = 0), ri()),
        o
      );
    }
    function Fu() {
      for (; V !== null; ) Ru(V);
    }
    function Iu(e, t) {
      var n = z;
      z |= 2;
      var r = ju(),
        a = Mu();
      B !== e || H !== t
        ? ((cu = null), (su = ke() + 500), Ou(e, t))
        : (ql = Xe(e, t));
      a: do
        try {
          if (U !== 0 && V !== null) {
            t = V;
            var o = Gl;
            b: switch (U) {
              case 1:
                (U = 0), (Gl = null), Bu(e, t, o, 1);
                break;
              case 2:
              case 9:
                if (ka(o)) {
                  (U = 0), (Gl = null), zu(t);
                  break;
                }
                (t = function() {
                  (U !== 2 && U !== 9) || B !== e || (U = 7), ld(e);
                }),
                  o.then(t, t);
                break a;
              case 3:
                U = 7;
                break a;
              case 4:
                U = 5;
                break a;
              case 7:
                ka(o)
                  ? ((U = 0), (Gl = null), zu(t))
                  : ((U = 0), (Gl = null), Bu(e, t, o, 7));
                break;
              case 5:
                var s = null;
                switch (V.tag) {
                  case 26:
                    s = V.memoizedState;
                  case 5:
                  case 27:
                    var c = V;
                    if (s ? Kf(s) : c.stateNode.complete) {
                      (U = 0), (Gl = null);
                      var l = c.sibling;
                      if (l !== null) V = l;
                      else {
                        var u = c.return;
                        u === null ? (V = null) : ((V = u), Vu(u));
                      }
                      break b;
                    }
                }
                (U = 0), (Gl = null), Bu(e, t, o, 5);
                break;
              case 6:
                (U = 0), (Gl = null), Bu(e, t, o, 6);
                break;
              case 8:
                Du(), (Xl = 6);
                break a;
              default:
                throw Error(i(462));
            }
          }
          Lu();
          break;
        } catch (t) {
          ku(e, t);
        }
      while (1);
      return (
        (Xi = Yi = null),
        (T.H = r),
        (T.A = a),
        (z = n),
        V === null ? ((B = null), (H = 0), ri(), Xl) : 0
      );
    }
    function Lu() {
      for (; V !== null && !De(); ) Ru(V);
    }
    function Ru(e) {
      var t = Ic(e.alternate, e, Yl);
      (e.memoizedProps = e.pendingProps), t === null ? Vu(e) : (V = t);
    }
    function zu(e) {
      var t = e,
        n = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = bc(n, t, t.pendingProps, t.type, void 0, H);
          break;
        case 11:
          t = bc(n, t, t.pendingProps, t.type.render, t.ref, H);
          break;
        case 5:
          Mo(t);
        default:
          Gc(n, t), (t = V = mi(t, Yl)), (t = Ic(n, t, Yl));
      }
      (e.memoizedProps = e.pendingProps), t === null ? Vu(e) : (V = t);
    }
    function Bu(e, t, n, r) {
      (Xi = Yi = null), Mo(t), (Fa = null), (Ia = 0);
      var i = t.return;
      try {
        if (ac(e, i, t, n, H)) {
          (Xl = 1), ec(e, xi(n, e.current)), (V = null);
          return;
        }
      } catch (t) {
        if (i !== null) throw ((V = i), t);
        (Xl = 1), ec(e, xi(n, e.current)), (V = null);
        return;
      }
      t.flags & 32768
        ? (F || r === 1
            ? (e = !0)
            : ql || H & 536870912
            ? (e = !1)
            : ((Kl = e = !0),
              (r === 2 || r === 9 || r === 3 || r === 6) &&
                ((r = ao.current),
                r !== null && r.tag === 13 && (r.flags |= 16384))),
          Hu(t, e))
        : Vu(t);
    }
    function Vu(e) {
      var t = e;
      do {
        if (t.flags & 32768) {
          Hu(t, Kl);
          return;
        }
        e = t.return;
        var n = Uc(t.alternate, t, Yl);
        if (n !== null) {
          V = n;
          return;
        }
        if (((t = t.sibling), t !== null)) {
          V = t;
          return;
        }
        V = t = e;
      } while (t !== null);
      Xl === 0 && (Xl = 5);
    }
    function Hu(e, t) {
      do {
        var n = Wc(e.alternate, e);
        if (n !== null) {
          (n.flags &= 32767), (V = n);
          return;
        }
        if (
          ((n = e.return),
          n !== null &&
            ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
          !t && ((e = e.sibling), e !== null))
        ) {
          V = e;
          return;
        }
        V = e = n;
      } while (e !== null);
      (Xl = 6), (V = null);
    }
    function Uu(e, t, n, r, a, o, s, c, l) {
      e.cancelPendingCommit = null;
      do Ju();
      while (uu !== 0);
      if (z & 6) throw Error(i(327));
      if (t !== null) {
        if (t === e.current) throw Error(i(177));
        if (
          ((o = t.lanes | t.childLanes),
          (o |= ni),
          tt(e, n, o, s, c, l),
          e === B && ((V = B = null), (H = 0)),
          (fu = t),
          (du = e),
          (pu = n),
          (mu = o),
          (hu = a),
          (gu = r),
          t.subtreeFlags & 10256 || t.flags & 10256
            ? ((e.callbackNode = null),
              (e.callbackPriority = 0),
              nd(Ne, function() {
                return Yu(), null;
              }))
            : ((e.callbackNode = null), (e.callbackPriority = 0)),
          (r = (t.flags & 13878) != 0),
          t.subtreeFlags & 13878 || r)
        ) {
          (r = T.T), (T.T = null), (a = E.p), (E.p = 2), (s = z), (z |= 4);
          try {
            ul(e, t, n);
          } finally {
            (z = s), (E.p = a), (T.T = r);
          }
        }
        (uu = 1), Wu(), Gu(), Ku();
      }
    }
    function Wu() {
      if (uu === 1) {
        uu = 0;
        var e = du,
          t = fu,
          n = (t.flags & 13878) != 0;
        if (t.subtreeFlags & 13878 || n) {
          (n = T.T), (T.T = null);
          var r = E.p;
          E.p = 2;
          var i = z;
          z |= 4;
          try {
            Cl(t, e);
            var a = Wd,
              o = Ar(e.containerInfo),
              s = a.focusedElem,
              c = a.selectionRange;
            if (
              o !== s &&
              s &&
              s.ownerDocument &&
              kr(s.ownerDocument.documentElement, s)
            ) {
              if (c !== null && jr(s)) {
                var l = c.start,
                  u = c.end;
                if ((u === void 0 && (u = l), `selectionStart` in s))
                  (s.selectionStart = l),
                    (s.selectionEnd = Math.min(u, s.value.length));
                else {
                  var d = s.ownerDocument || document,
                    f = (d && d.defaultView) || window;
                  if (f.getSelection) {
                    var p = f.getSelection(),
                      m = s.textContent.length,
                      h = Math.min(c.start, m),
                      g = c.end === void 0 ? h : Math.min(c.end, m);
                    !p.extend && h > g && ((o = g), (g = h), (h = o));
                    var _ = Or(s, h),
                      v = Or(s, g);
                    if (
                      _ &&
                      v &&
                      (p.rangeCount !== 1 ||
                        p.anchorNode !== _.node ||
                        p.anchorOffset !== _.offset ||
                        p.focusNode !== v.node ||
                        p.focusOffset !== v.offset)
                    ) {
                      var y = d.createRange();
                      y.setStart(_.node, _.offset),
                        p.removeAllRanges(),
                        h > g
                          ? (p.addRange(y), p.extend(v.node, v.offset))
                          : (y.setEnd(v.node, v.offset), p.addRange(y));
                    }
                  }
                }
              }
              for (d = [], p = s; (p = p.parentNode); )
                p.nodeType === 1 &&
                  d.push({ element: p, left: p.scrollLeft, top: p.scrollTop });
              for (
                typeof s.focus == `function` && s.focus(), s = 0;
                s < d.length;
                s++
              ) {
                var b = d[s];
                (b.element.scrollLeft = b.left), (b.element.scrollTop = b.top);
              }
            }
            (lp = !!Ud), (Wd = Ud = null);
          } finally {
            (z = i), (E.p = r), (T.T = n);
          }
        }
        (e.current = t), (uu = 2);
      }
    }
    function Gu() {
      if (uu === 2) {
        uu = 0;
        var e = du,
          t = fu,
          n = (t.flags & 8772) != 0;
        if (t.subtreeFlags & 8772 || n) {
          (n = T.T), (T.T = null);
          var r = E.p;
          E.p = 2;
          var i = z;
          z |= 4;
          try {
            dl(e, t.alternate, t);
          } finally {
            (z = i), (E.p = r), (T.T = n);
          }
        }
        uu = 3;
      }
    }
    function Ku() {
      if (uu === 4 || uu === 3) {
        (uu = 0), Oe();
        var e = du,
          t = fu,
          n = pu,
          r = gu;
        t.subtreeFlags & 10256 || t.flags & 10256
          ? (uu = 5)
          : ((uu = 0), (fu = du = null), qu(e, e.pendingLanes));
        var i = e.pendingLanes;
        if (
          (i === 0 && (lu = null),
          ot(n),
          (t = t.stateNode),
          ze && typeof ze.onCommitFiberRoot == `function`)
        )
          try {
            ze.onCommitFiberRoot(Re, t, void 0, (t.current.flags & 128) == 128);
          } catch {}
        if (r !== null) {
          (t = T.T), (i = E.p), (E.p = 2), (T.T = null);
          try {
            for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
              var s = r[o];
              a(s.value, { componentStack: s.stack });
            }
          } finally {
            (T.T = t), (E.p = i);
          }
        }
        pu & 3 && Ju(),
          ld(e),
          (i = e.pendingLanes),
          n & 261930 && i & 42
            ? e === vu
              ? _u++
              : ((_u = 0), (vu = e))
            : (_u = 0),
          ud(0, !1);
      }
    }
    function qu(e, t) {
      (e.pooledCacheLanes &= t) === 0 &&
        ((t = e.pooledCache), t != null && ((e.pooledCache = null), fa(t)));
    }
    function Ju() {
      return Wu(), Gu(), Ku(), Yu();
    }
    function Yu() {
      if (uu !== 5) return !1;
      var e = du,
        t = mu;
      mu = 0;
      var n = ot(pu),
        r = T.T,
        a = E.p;
      try {
        (E.p = 32 > n ? 32 : n), (T.T = null), (n = hu), (hu = null);
        var o = du,
          s = pu;
        if (((uu = 0), (fu = du = null), (pu = 0), z & 6)) throw Error(i(331));
        var c = z;
        if (
          ((z |= 4),
          Bl(o.current),
          Ml(o, o.current, s, n),
          (z = c),
          ud(0, !1),
          ze && typeof ze.onPostCommitFiberRoot == `function`)
        )
          try {
            ze.onPostCommitFiberRoot(Re, o);
          } catch {}
        return !0;
      } finally {
        (E.p = a), (T.T = r), qu(e, t);
      }
    }
    function Xu(e, t, n) {
      (t = xi(n, t)),
        (t = nc(e.stateNode, t, 2)),
        (e = qa(e, t, 2)),
        e !== null && (et(e, 2), ld(e));
    }
    function W(e, t, n) {
      if (e.tag === 3) Xu(e, e, n);
      else
        for (; t !== null; ) {
          if (t.tag === 3) {
            Xu(t, e, n);
            break;
          } else if (t.tag === 1) {
            var r = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == `function` ||
              (typeof r.componentDidCatch == `function` &&
                (lu === null || !lu.has(r)))
            ) {
              (e = xi(n, e)),
                (n = rc(2)),
                (r = qa(t, n, 2)),
                r !== null && (ic(n, r, t, e), et(r, 2), ld(r));
              break;
            }
          }
          t = t.return;
        }
    }
    function Zu(e, t, n) {
      var r = e.pingCache;
      if (r === null) {
        r = e.pingCache = new Wl();
        var i = new Set();
        r.set(t, i);
      } else (i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i));
      i.has(n) ||
        ((Jl = !0), i.add(n), (e = Qu.bind(null, e, t, n)), t.then(e, e));
    }
    function Qu(e, t, n) {
      var r = e.pingCache;
      r !== null && r.delete(t),
        (e.pingedLanes |= e.suspendedLanes & n),
        (e.warmLanes &= ~n),
        B === e &&
          (H & n) === n &&
          (Xl === 4 || (Xl === 3 && (H & 62914560) === H && 300 > ke() - au)
            ? !(z & 2) && Ou(e, 0)
            : ($l |= n),
          tu === H && (tu = 0)),
        ld(e);
    }
    function $u(e, t) {
      t === 0 && (t = Qe()), (e = oi(e, t)), e !== null && (et(e, t), ld(e));
    }
    function ed(e) {
      var t = e.memoizedState,
        n = 0;
      t !== null && (n = t.retryLane), $u(e, n);
    }
    function td(e, t) {
      var n = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var r = e.stateNode,
            a = e.memoizedState;
          a !== null && (n = a.retryLane);
          break;
        case 19:
          r = e.stateNode;
          break;
        case 22:
          r = e.stateNode._retryCache;
          break;
        default:
          throw Error(i(314));
      }
      r !== null && r.delete(t), $u(e, n);
    }
    function nd(e, t) {
      return Ee(e, t);
    }
    var rd = null,
      id = null,
      ad = !1,
      od = !1,
      sd = !1,
      cd = 0;
    function ld(e) {
      e !== id &&
        e.next === null &&
        (id === null ? (rd = id = e) : (id = id.next = e)),
        (od = !0),
        ad || ((ad = !0), hd());
    }
    function ud(e, t) {
      if (!sd && od) {
        sd = !0;
        do
          for (var n = !1, r = rd; r !== null; ) {
            if (!t)
              if (e !== 0) {
                var i = r.pendingLanes;
                if (i === 0) var a = 0;
                else {
                  var o = r.suspendedLanes,
                    s = r.pingedLanes;
                  (a = (1 << (31 - Ve(42 | e) + 1)) - 1),
                    (a &= i & ~(o & ~s)),
                    (a = a & 201326741 ? (a & 201326741) | 1 : a ? a | 2 : 0);
                }
                a !== 0 && ((n = !0), G(r, a));
              } else
                (a = H),
                  (a = Ye(
                    r,
                    r === B ? a : 0,
                    r.cancelPendingCommit !== null || r.timeoutHandle !== -1
                  )),
                  !(a & 3) || Xe(r, a) || ((n = !0), G(r, a));
            r = r.next;
          }
        while (n);
        sd = !1;
      }
    }
    function dd() {
      fd();
    }
    function fd() {
      od = ad = !1;
      var e = 0;
      cd !== 0 && Jd() && (e = cd);
      for (var t = ke(), n = null, r = rd; r !== null; ) {
        var i = r.next,
          a = pd(r, t);
        a === 0
          ? ((r.next = null),
            n === null ? (rd = i) : (n.next = i),
            i === null && (id = n))
          : ((n = r), (e !== 0 || a & 3) && (od = !0)),
          (r = i);
      }
      (uu !== 0 && uu !== 5) || ud(e, !1), cd !== 0 && (cd = 0);
    }
    function pd(e, t) {
      for (
        var n = e.suspendedLanes,
          r = e.pingedLanes,
          i = e.expirationTimes,
          a = e.pendingLanes & -62914561;
        0 < a;

      ) {
        var o = 31 - Ve(a),
          s = 1 << o,
          c = i[o];
        c === -1
          ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Ze(s, t))
          : c <= t && (e.expiredLanes |= s),
          (a &= ~s);
      }
      if (
        ((t = B),
        (n = H),
        (n = Ye(
          e,
          e === t ? n : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1
        )),
        (r = e.callbackNode),
        n === 0 ||
          (e === t && (U === 2 || U === 9)) ||
          e.cancelPendingCommit !== null)
      )
        return (
          r !== null && r !== null && j(r),
          (e.callbackNode = null),
          (e.callbackPriority = 0)
        );
      if (!(n & 3) || Xe(e, n)) {
        if (((t = n & -n), t === e.callbackPriority)) return t;
        switch ((r !== null && j(r), ot(n))) {
          case 2:
          case 8:
            n = Me;
            break;
          case 32:
            n = Ne;
            break;
          case 268435456:
            n = Fe;
            break;
          default:
            n = Ne;
        }
        return (
          (r = md.bind(null, e)),
          (n = Ee(n, r)),
          (e.callbackPriority = t),
          (e.callbackNode = n),
          t
        );
      }
      return (
        r !== null && r !== null && j(r),
        (e.callbackPriority = 2),
        (e.callbackNode = null),
        2
      );
    }
    function md(e, t) {
      if (uu !== 0 && uu !== 5)
        return (e.callbackNode = null), (e.callbackPriority = 0), null;
      var n = e.callbackNode;
      if (Ju() && e.callbackNode !== n) return null;
      var r = H;
      return (
        (r = Ye(
          e,
          e === B ? r : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1
        )),
        r === 0
          ? null
          : (Su(e, r, t),
            pd(e, ke()),
            e.callbackNode != null && e.callbackNode === n
              ? md.bind(null, e)
              : null)
      );
    }
    function G(e, t) {
      if (Ju()) return null;
      Su(e, t, !0);
    }
    function hd() {
      Qd(function() {
        z & 6 ? Ee(je, dd) : fd();
      });
    }
    function gd() {
      if (cd === 0) {
        var e = ha;
        e === 0 && ((e = Ge), (Ge <<= 1), !(Ge & 261888) && (Ge = 256)),
          (cd = e);
      }
      return cd;
    }
    function _d(e) {
      return e == null || typeof e == `symbol` || typeof e == `boolean`
        ? null
        : typeof e == `function`
        ? e
        : tn(`` + e);
    }
    function vd(e, t) {
      var n = t.ownerDocument.createElement(`input`);
      return (
        (n.name = t.name),
        (n.value = t.value),
        e.id && n.setAttribute(`form`, e.id),
        t.parentNode.insertBefore(n, t),
        (e = new FormData(e)),
        n.parentNode.removeChild(n),
        e
      );
    }
    function yd(e, t, n, r, i) {
      if (t === `submit` && n && n.stateNode === i) {
        var a = _d((i[dt] || null).action),
          o = r.submitter;
        o &&
          ((t = (t = o[dt] || null)
            ? _d(t.formAction)
            : o.getAttribute(`formAction`)),
          t !== null && ((a = t), (o = null)));
        var s = new wn(`action`, `action`, null, r, i);
        e.push({
          event: s,
          listeners: [
            {
              instance: null,
              listener: function() {
                if (r.defaultPrevented) {
                  if (cd !== 0) {
                    var e = o ? vd(i, o) : new FormData(i);
                    Os(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      null,
                      e
                    );
                  }
                } else
                  typeof a == `function` &&
                    (s.preventDefault(),
                    (e = o ? vd(i, o) : new FormData(i)),
                    Os(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      a,
                      e
                    ));
              },
              currentTarget: i
            }
          ]
        });
      }
    }
    for (var bd = 0; bd < Zr.length; bd++) {
      var xd = Zr[bd];
      Qr(xd.toLowerCase(), `on` + (xd[0].toUpperCase() + xd.slice(1)));
    }
    Qr(Ur, `onAnimationEnd`),
      Qr(Wr, `onAnimationIteration`),
      Qr(Gr, `onAnimationStart`),
      Qr(`dblclick`, `onDoubleClick`),
      Qr(`focusin`, `onFocus`),
      Qr(`focusout`, `onBlur`),
      Qr(Kr, `onTransitionRun`),
      Qr(qr, `onTransitionStart`),
      Qr(Jr, `onTransitionCancel`),
      Qr(Yr, `onTransitionEnd`),
      Dt(`onMouseEnter`, [`mouseout`, `mouseover`]),
      Dt(`onMouseLeave`, [`mouseout`, `mouseover`]),
      Dt(`onPointerEnter`, [`pointerout`, `pointerover`]),
      Dt(`onPointerLeave`, [`pointerout`, `pointerover`]),
      Et(
        `onChange`,
        `change click focusin focusout input keydown keyup selectionchange`.split(
          ` `
        )
      ),
      Et(
        `onSelect`,
        `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(
          ` `
        )
      ),
      Et(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]),
      Et(
        `onCompositionEnd`,
        `compositionend focusout keydown keypress keyup mousedown`.split(` `)
      ),
      Et(
        `onCompositionStart`,
        `compositionstart focusout keydown keypress keyup mousedown`.split(` `)
      ),
      Et(
        `onCompositionUpdate`,
        `compositionupdate focusout keydown keypress keyup mousedown`.split(` `)
      );
    var Sd = `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(
        ` `
      ),
      Cd = new Set(
        `beforetoggle cancel close invalid load scroll scrollend toggle`
          .split(` `)
          .concat(Sd)
      );
    function wd(e, t) {
      t = (t & 4) != 0;
      for (var n = 0; n < e.length; n++) {
        var r = e[n],
          i = r.event;
        r = r.listeners;
        a: {
          var a = void 0;
          if (t)
            for (var o = r.length - 1; 0 <= o; o--) {
              var s = r[o],
                c = s.instance,
                l = s.currentTarget;
              if (((s = s.listener), c !== a && i.isPropagationStopped()))
                break a;
              (a = s), (i.currentTarget = l);
              try {
                a(i);
              } catch (e) {
                $r(e);
              }
              (i.currentTarget = null), (a = c);
            }
          else
            for (o = 0; o < r.length; o++) {
              if (
                ((s = r[o]),
                (c = s.instance),
                (l = s.currentTarget),
                (s = s.listener),
                c !== a && i.isPropagationStopped())
              )
                break a;
              (a = s), (i.currentTarget = l);
              try {
                a(i);
              } catch (e) {
                $r(e);
              }
              (i.currentTarget = null), (a = c);
            }
        }
      }
    }
    function K(e, t) {
      var n = t[pt];
      n === void 0 && (n = t[pt] = new Set());
      var r = e + `__bubble`;
      n.has(r) || (Od(t, e, 2, !1), n.add(r));
    }
    function Td(e, t, n) {
      var r = 0;
      t && (r |= 4), Od(n, e, r, t);
    }
    var Ed =
      `_reactListening` +
      Math.random()
        .toString(36)
        .slice(2);
    function Dd(e) {
      if (!e[Ed]) {
        (e[Ed] = !0),
          wt.forEach(function(t) {
            t !== `selectionchange` &&
              (Cd.has(t) || Td(t, !1, e), Td(t, !0, e));
          });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Ed] || ((t[Ed] = !0), Td(`selectionchange`, !1, t));
      }
    }
    function Od(e, t, n, r) {
      switch (gp(t)) {
        case 2:
          var i = up;
          break;
        case 8:
          i = dp;
          break;
        default:
          i = fp;
      }
      (n = i.bind(null, t, n, e)),
        (i = void 0),
        !pn ||
          (t !== `touchstart` && t !== `touchmove` && t !== `wheel`) ||
          (i = !0),
        r
          ? i === void 0
            ? e.addEventListener(t, n, !0)
            : e.addEventListener(t, n, { capture: !0, passive: i })
          : i === void 0
          ? e.addEventListener(t, n, !1)
          : e.addEventListener(t, n, { passive: i });
    }
    function kd(e, t, n, r, i) {
      var a = r;
      if (!(t & 1) && !(t & 2) && r !== null)
        a: for (;;) {
          if (r === null) return;
          var s = r.tag;
          if (s === 3 || s === 4) {
            var c = r.stateNode.containerInfo;
            if (c === i) break;
            if (s === 4)
              for (s = r.return; s !== null; ) {
                var l = s.tag;
                if ((l === 3 || l === 4) && s.stateNode.containerInfo === i)
                  return;
                s = s.return;
              }
            for (; c !== null; ) {
              if (((s = yt(c)), s === null)) return;
              if (((l = s.tag), l === 5 || l === 6 || l === 26 || l === 27)) {
                r = a = s;
                continue a;
              }
              c = c.parentNode;
            }
          }
          r = r.return;
        }
      un(function() {
        var r = a,
          i = an(n),
          s = [];
        a: {
          var c = Xr.get(e);
          if (c !== void 0) {
            var l = wn,
              u = e;
            switch (e) {
              case `keypress`:
                if (yn(n) === 0) break a;
              case `keydown`:
              case `keyup`:
                l = Hn;
                break;
              case `focusin`:
                (u = `focus`), (l = Nn);
                break;
              case `focusout`:
                (u = `blur`), (l = Nn);
                break;
              case `beforeblur`:
              case `afterblur`:
                l = Nn;
                break;
              case `click`:
                if (n.button === 2) break a;
              case `auxclick`:
              case `dblclick`:
              case `mousedown`:
              case `mousemove`:
              case `mouseup`:
              case `mouseout`:
              case `mouseover`:
              case `contextmenu`:
                l = jn;
                break;
              case `drag`:
              case `dragend`:
              case `dragenter`:
              case `dragexit`:
              case `dragleave`:
              case `dragover`:
              case `dragstart`:
              case `drop`:
                l = Mn;
                break;
              case `touchcancel`:
              case `touchend`:
              case `touchmove`:
              case `touchstart`:
                l = Wn;
                break;
              case Ur:
              case Wr:
              case Gr:
                l = Pn;
                break;
              case Yr:
                l = Gn;
                break;
              case `scroll`:
              case `scrollend`:
                l = En;
                break;
              case `wheel`:
                l = Kn;
                break;
              case `copy`:
              case `cut`:
              case `paste`:
                l = Fn;
                break;
              case `gotpointercapture`:
              case `lostpointercapture`:
              case `pointercancel`:
              case `pointerdown`:
              case `pointermove`:
              case `pointerout`:
              case `pointerover`:
              case `pointerup`:
                l = Un;
                break;
              case `toggle`:
              case `beforetoggle`:
                l = qn;
            }
            var d = (t & 4) != 0,
              f = !d && (e === `scroll` || e === `scrollend`),
              p = d ? (c === null ? null : c + `Capture`) : c;
            d = [];
            for (var m = r, h; m !== null; ) {
              var g = m;
              if (
                ((h = g.stateNode),
                (g = g.tag),
                (g !== 5 && g !== 26 && g !== 27) ||
                  h === null ||
                  p === null ||
                  ((g = dn(m, p)), g != null && d.push(Ad(m, g, h))),
                f)
              )
                break;
              m = m.return;
            }
            0 < d.length &&
              ((c = new l(c, u, null, n, i)),
              s.push({ event: c, listeners: d }));
          }
        }
        if (!(t & 7)) {
          a: {
            if (
              ((c = e === `mouseover` || e === `pointerover`),
              (l = e === `mouseout` || e === `pointerout`),
              c &&
                n !== rn &&
                (u = n.relatedTarget || n.fromElement) &&
                (yt(u) || u[ft]))
            )
              break a;
            if (
              (l || c) &&
              ((c =
                i.window === i
                  ? i
                  : (c = i.ownerDocument)
                  ? c.defaultView || c.parentWindow
                  : window),
              l
                ? ((u = n.relatedTarget || n.toElement),
                  (l = r),
                  (u = u ? yt(u) : null),
                  u !== null &&
                    ((f = o(u)),
                    (d = u.tag),
                    u !== f || (d !== 5 && d !== 27 && d !== 6)) &&
                    (u = null))
                : ((l = null), (u = r)),
              l !== u)
            ) {
              if (
                ((d = jn),
                (g = `onMouseLeave`),
                (p = `onMouseEnter`),
                (m = `mouse`),
                (e === `pointerout` || e === `pointerover`) &&
                  ((d = Un),
                  (g = `onPointerLeave`),
                  (p = `onPointerEnter`),
                  (m = `pointer`)),
                (f = l == null ? c : xt(l)),
                (h = u == null ? c : xt(u)),
                (c = new d(g, m + `leave`, l, n, i)),
                (c.target = f),
                (c.relatedTarget = h),
                (g = null),
                yt(i) === r &&
                  ((d = new d(p, m + `enter`, u, n, i)),
                  (d.target = h),
                  (d.relatedTarget = f),
                  (g = d)),
                (f = g),
                l && u)
              )
                b: {
                  for (d = Md, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
                  g = 0;
                  for (var _ = m; _; _ = d(_)) g++;
                  for (; 0 < h - g; ) (p = d(p)), h--;
                  for (; 0 < g - h; ) (m = d(m)), g--;
                  for (; h--; ) {
                    if (p === m || (m !== null && p === m.alternate)) {
                      d = p;
                      break b;
                    }
                    (p = d(p)), (m = d(m));
                  }
                  d = null;
                }
              else d = null;
              l !== null && Nd(s, c, l, d, !1),
                u !== null && f !== null && Nd(s, f, u, d, !0);
            }
          }
          a: {
            if (
              ((c = r ? xt(r) : window),
              (l = c.nodeName && c.nodeName.toLowerCase()),
              l === `select` || (l === `input` && c.type === `file`))
            )
              var v = pr;
            else if (sr(c))
              if (mr) v = Cr;
              else {
                v = xr;
                var y = br;
              }
            else
              (l = c.nodeName),
                !l ||
                l.toLowerCase() !== `input` ||
                (c.type !== `checkbox` && c.type !== `radio`)
                  ? r && Qt(r.elementType) && (v = pr)
                  : (v = Sr);
            if ((v &&= v(e, r))) {
              cr(s, v, n, i);
              break a;
            }
            y && y(e, c, r),
              e === `focusout` &&
                r &&
                c.type === `number` &&
                r.memoizedProps.value != null &&
                P(c, `number`, c.value);
          }
          switch (((y = r ? xt(r) : window), e)) {
            case `focusin`:
              (sr(y) || y.contentEditable === `true`) &&
                ((Nr = y), (Pr = r), (Fr = null));
              break;
            case `focusout`:
              Fr = Pr = Nr = null;
              break;
            case `mousedown`:
              Ir = !0;
              break;
            case `contextmenu`:
            case `mouseup`:
            case `dragend`:
              (Ir = !1), Lr(s, n, i);
              break;
            case `selectionchange`:
              if (Mr) break;
            case `keydown`:
            case `keyup`:
              Lr(s, n, i);
          }
          var b;
          if (Yn)
            b: {
              switch (e) {
                case `compositionstart`:
                  var x = `onCompositionStart`;
                  break b;
                case `compositionend`:
                  x = `onCompositionEnd`;
                  break b;
                case `compositionupdate`:
                  x = `onCompositionUpdate`;
                  break b;
              }
              x = void 0;
            }
          else
            rr
              ? tr(e, n) && (x = `onCompositionEnd`)
              : e === `keydown` &&
                n.keyCode === 229 &&
                (x = `onCompositionStart`);
          x &&
            (Qn &&
              n.locale !== `ko` &&
              (rr || x !== `onCompositionStart`
                ? x === `onCompositionEnd` && rr && (b = vn())
                : ((hn = i),
                  (gn = `value` in hn ? hn.value : hn.textContent),
                  (rr = !0))),
            (y = jd(r, x)),
            0 < y.length &&
              ((x = new In(x, e, null, n, i)),
              s.push({ event: x, listeners: y }),
              b ? (x.data = b) : ((b = nr(n)), b !== null && (x.data = b)))),
            (b = Zn ? ir(e, n) : ar(e, n)) &&
              ((x = jd(r, `onBeforeInput`)),
              0 < x.length &&
                ((y = new In(`onBeforeInput`, `beforeinput`, null, n, i)),
                s.push({ event: y, listeners: x }),
                (y.data = b))),
            yd(s, e, r, n, i);
        }
        wd(s, t);
      });
    }
    function Ad(e, t, n) {
      return { instance: e, listener: t, currentTarget: n };
    }
    function jd(e, t) {
      for (var n = t + `Capture`, r = []; e !== null; ) {
        var i = e,
          a = i.stateNode;
        if (
          ((i = i.tag),
          (i !== 5 && i !== 26 && i !== 27) ||
            a === null ||
            ((i = dn(e, n)),
            i != null && r.unshift(Ad(e, i, a)),
            (i = dn(e, t)),
            i != null && r.push(Ad(e, i, a))),
          e.tag === 3)
        )
          return r;
        e = e.return;
      }
      return [];
    }
    function Md(e) {
      if (e === null) return null;
      do e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function Nd(e, t, n, r, i) {
      for (var a = t._reactName, o = []; n !== null && n !== r; ) {
        var s = n,
          c = s.alternate,
          l = s.stateNode;
        if (((s = s.tag), c !== null && c === r)) break;
        (s !== 5 && s !== 26 && s !== 27) ||
          l === null ||
          ((c = l),
          i
            ? ((l = dn(n, a)), l != null && o.unshift(Ad(n, l, c)))
            : i || ((l = dn(n, a)), l != null && o.push(Ad(n, l, c)))),
          (n = n.return);
      }
      o.length !== 0 && e.push({ event: t, listeners: o });
    }
    var Pd = /\r\n?/g,
      Fd = /\u0000|\uFFFD/g;
    function Id(e) {
      return (typeof e == `string` ? e : `` + e)
        .replace(
          Pd,
          `
`
        )
        .replace(Fd, ``);
    }
    function Ld(e, t) {
      return (t = Id(t)), Id(e) === t;
    }
    function q(e, t, n, r, a, o) {
      switch (n) {
        case `children`:
          typeof r == `string`
            ? t === `body` || (t === `textarea` && r === ``) || Jt(e, r)
            : (typeof r == `number` || typeof r == `bigint`) &&
              t !== `body` &&
              Jt(e, `` + r);
          break;
        case `className`:
          Mt(e, `class`, r);
          break;
        case `tabIndex`:
          Mt(e, `tabindex`, r);
          break;
        case `dir`:
        case `role`:
        case `viewBox`:
        case `width`:
        case `height`:
          Mt(e, n, r);
          break;
        case `style`:
          Zt(e, r, o);
          break;
        case `data`:
          if (t !== `object`) {
            Mt(e, `data`, r);
            break;
          }
        case `src`:
        case `href`:
          if (r === `` && (t !== `a` || n !== `href`)) {
            e.removeAttribute(n);
            break;
          }
          if (
            r == null ||
            typeof r == `function` ||
            typeof r == `symbol` ||
            typeof r == `boolean`
          ) {
            e.removeAttribute(n);
            break;
          }
          (r = tn(`` + r)), e.setAttribute(n, r);
          break;
        case `action`:
        case `formAction`:
          if (typeof r == `function`) {
            e.setAttribute(
              n,
              `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`
            );
            break;
          } else
            typeof o == `function` &&
              (n === `formAction`
                ? (t !== `input` && q(e, t, `name`, a.name, a, null),
                  q(e, t, `formEncType`, a.formEncType, a, null),
                  q(e, t, `formMethod`, a.formMethod, a, null),
                  q(e, t, `formTarget`, a.formTarget, a, null))
                : (q(e, t, `encType`, a.encType, a, null),
                  q(e, t, `method`, a.method, a, null),
                  q(e, t, `target`, a.target, a, null)));
          if (r == null || typeof r == `symbol` || typeof r == `boolean`) {
            e.removeAttribute(n);
            break;
          }
          (r = tn(`` + r)), e.setAttribute(n, r);
          break;
        case `onClick`:
          r != null && (e.onclick = nn);
          break;
        case `onScroll`:
          r != null && K(`scroll`, e);
          break;
        case `onScrollEnd`:
          r != null && K(`scrollend`, e);
          break;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(i(61));
            if (((n = r.__html), n != null)) {
              if (a.children != null) throw Error(i(60));
              e.innerHTML = n;
            }
          }
          break;
        case `multiple`:
          e.multiple = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `muted`:
          e.muted = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `defaultValue`:
        case `defaultChecked`:
        case `innerHTML`:
        case `ref`:
          break;
        case `autoFocus`:
          break;
        case `xlinkHref`:
          if (
            r == null ||
            typeof r == `function` ||
            typeof r == `boolean` ||
            typeof r == `symbol`
          ) {
            e.removeAttribute(`xlink:href`);
            break;
          }
          (n = tn(`` + r)),
            e.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n);
          break;
        case `contentEditable`:
        case `spellCheck`:
        case `draggable`:
        case `value`:
        case `autoReverse`:
        case `externalResourcesRequired`:
        case `focusable`:
        case `preserveAlpha`:
          r != null && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, `` + r)
            : e.removeAttribute(n);
          break;
        case `inert`:
        case `allowFullScreen`:
        case `async`:
        case `autoPlay`:
        case `controls`:
        case `default`:
        case `defer`:
        case `disabled`:
        case `disablePictureInPicture`:
        case `disableRemotePlayback`:
        case `formNoValidate`:
        case `hidden`:
        case `loop`:
        case `noModule`:
        case `noValidate`:
        case `open`:
        case `playsInline`:
        case `readOnly`:
        case `required`:
        case `reversed`:
        case `scoped`:
        case `seamless`:
        case `itemScope`:
          r && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, ``)
            : e.removeAttribute(n);
          break;
        case `capture`:
        case `download`:
          !0 === r
            ? e.setAttribute(n, ``)
            : !1 !== r &&
              r != null &&
              typeof r != `function` &&
              typeof r != `symbol`
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case `cols`:
        case `rows`:
        case `size`:
        case `span`:
          r != null &&
          typeof r != `function` &&
          typeof r != `symbol` &&
          !isNaN(r) &&
          1 <= r
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case `rowSpan`:
        case `start`:
          r == null ||
          typeof r == `function` ||
          typeof r == `symbol` ||
          isNaN(r)
            ? e.removeAttribute(n)
            : e.setAttribute(n, r);
          break;
        case `popover`:
          K(`beforetoggle`, e), K(`toggle`, e), jt(e, `popover`, r);
          break;
        case `xlinkActuate`:
          N(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
          break;
        case `xlinkArcrole`:
          N(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
          break;
        case `xlinkRole`:
          N(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
          break;
        case `xlinkShow`:
          N(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
          break;
        case `xlinkTitle`:
          N(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
          break;
        case `xlinkType`:
          N(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
          break;
        case `xmlBase`:
          N(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
          break;
        case `xmlLang`:
          N(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
          break;
        case `xmlSpace`:
          N(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
          break;
        case `is`:
          jt(e, `is`, r);
          break;
        case `innerText`:
        case `textContent`:
          break;
        default:
          (!(2 < n.length) ||
            (n[0] !== `o` && n[0] !== `O`) ||
            (n[1] !== `n` && n[1] !== `N`)) &&
            ((n = $t.get(n) || n), jt(e, n, r));
      }
    }
    function Rd(e, t, n, r, a, o) {
      switch (n) {
        case `style`:
          Zt(e, r, o);
          break;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(i(61));
            if (((n = r.__html), n != null)) {
              if (a.children != null) throw Error(i(60));
              e.innerHTML = n;
            }
          }
          break;
        case `children`:
          typeof r == `string`
            ? Jt(e, r)
            : (typeof r == `number` || typeof r == `bigint`) && Jt(e, `` + r);
          break;
        case `onScroll`:
          r != null && K(`scroll`, e);
          break;
        case `onScrollEnd`:
          r != null && K(`scrollend`, e);
          break;
        case `onClick`:
          r != null && (e.onclick = nn);
          break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `innerHTML`:
        case `ref`:
          break;
        case `innerText`:
        case `textContent`:
          break;
        default:
          if (!Tt.hasOwnProperty(n))
            a: {
              if (
                n[0] === `o` &&
                n[1] === `n` &&
                ((a = n.endsWith(`Capture`)),
                (t = n.slice(2, a ? n.length - 7 : void 0)),
                (o = e[dt] || null),
                (o = o == null ? null : o[n]),
                typeof o == `function` && e.removeEventListener(t, o, a),
                typeof r == `function`)
              ) {
                typeof o != `function` &&
                  o !== null &&
                  (n in e
                    ? (e[n] = null)
                    : e.hasAttribute(n) && e.removeAttribute(n)),
                  e.addEventListener(t, r, a);
                break a;
              }
              n in e
                ? (e[n] = r)
                : !0 === r
                ? e.setAttribute(n, ``)
                : jt(e, n, r);
            }
      }
    }
    function zd(e, t, n) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `img`:
          K(`error`, e), K(`load`, e);
          var r = !1,
            a = !1,
            o;
          for (o in n)
            if (n.hasOwnProperty(o)) {
              var s = n[o];
              if (s != null)
                switch (o) {
                  case `src`:
                    r = !0;
                    break;
                  case `srcSet`:
                    a = !0;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    throw Error(i(137, t));
                  default:
                    q(e, t, o, s, n, null);
                }
            }
          a && q(e, t, `srcSet`, n.srcSet, n, null),
            r && q(e, t, `src`, n.src, n, null);
          return;
        case `input`:
          K(`invalid`, e);
          var c = (o = s = a = null),
            l = null,
            u = null;
          for (r in n)
            if (n.hasOwnProperty(r)) {
              var d = n[r];
              if (d != null)
                switch (r) {
                  case `name`:
                    a = d;
                    break;
                  case `type`:
                    s = d;
                    break;
                  case `checked`:
                    l = d;
                    break;
                  case `defaultChecked`:
                    u = d;
                    break;
                  case `value`:
                    o = d;
                    break;
                  case `defaultValue`:
                    c = d;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    if (d != null) throw Error(i(137, t));
                    break;
                  default:
                    q(e, t, r, d, n, null);
                }
            }
          Ht(e, o, c, l, u, s, a, !1);
          return;
        case `select`:
          for (a in (K(`invalid`, e), (r = s = o = null), n))
            if (n.hasOwnProperty(a) && ((c = n[a]), c != null))
              switch (a) {
                case `value`:
                  o = c;
                  break;
                case `defaultValue`:
                  s = c;
                  break;
                case `multiple`:
                  r = c;
                default:
                  q(e, t, a, c, n, null);
              }
          (t = o),
            (n = s),
            (e.multiple = !!r),
            t == null ? n != null && Ut(e, !!r, n, !0) : Ut(e, !!r, t, !1);
          return;
        case `textarea`:
          for (s in (K(`invalid`, e), (o = a = r = null), n))
            if (n.hasOwnProperty(s) && ((c = n[s]), c != null))
              switch (s) {
                case `value`:
                  r = c;
                  break;
                case `defaultValue`:
                  a = c;
                  break;
                case `children`:
                  o = c;
                  break;
                case `dangerouslySetInnerHTML`:
                  if (c != null) throw Error(i(91));
                  break;
                default:
                  q(e, t, s, c, n, null);
              }
          Gt(e, r, a, o);
          return;
        case `option`:
          for (l in n)
            if (n.hasOwnProperty(l) && ((r = n[l]), r != null))
              switch (l) {
                case `selected`:
                  e.selected =
                    r && typeof r != `function` && typeof r != `symbol`;
                  break;
                default:
                  q(e, t, l, r, n, null);
              }
          return;
        case `dialog`:
          K(`beforetoggle`, e), K(`toggle`, e), K(`cancel`, e), K(`close`, e);
          break;
        case `iframe`:
        case `object`:
          K(`load`, e);
          break;
        case `video`:
        case `audio`:
          for (r = 0; r < Sd.length; r++) K(Sd[r], e);
          break;
        case `image`:
          K(`error`, e), K(`load`, e);
          break;
        case `details`:
          K(`toggle`, e);
          break;
        case `embed`:
        case `source`:
        case `link`:
          K(`error`, e), K(`load`, e);
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (u in n)
            if (n.hasOwnProperty(u) && ((r = n[u]), r != null))
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  throw Error(i(137, t));
                default:
                  q(e, t, u, r, n, null);
              }
          return;
        default:
          if (Qt(t)) {
            for (d in n)
              n.hasOwnProperty(d) &&
                ((r = n[d]), r !== void 0 && Rd(e, t, d, r, n, void 0));
            return;
          }
      }
      for (c in n)
        n.hasOwnProperty(c) &&
          ((r = n[c]), r != null && q(e, t, c, r, n, null));
    }
    function Bd(e, t, n, r) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `input`:
          var a = null,
            o = null,
            s = null,
            c = null,
            l = null,
            u = null,
            d = null;
          for (m in n) {
            var f = n[m];
            if (n.hasOwnProperty(m) && f != null)
              switch (m) {
                case `checked`:
                  break;
                case `value`:
                  break;
                case `defaultValue`:
                  l = f;
                default:
                  r.hasOwnProperty(m) || q(e, t, m, null, r, f);
              }
          }
          for (var p in r) {
            var m = r[p];
            if (((f = n[p]), r.hasOwnProperty(p) && (m != null || f != null)))
              switch (p) {
                case `type`:
                  o = m;
                  break;
                case `name`:
                  a = m;
                  break;
                case `checked`:
                  u = m;
                  break;
                case `defaultChecked`:
                  d = m;
                  break;
                case `value`:
                  s = m;
                  break;
                case `defaultValue`:
                  c = m;
                  break;
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (m != null) throw Error(i(137, t));
                  break;
                default:
                  m !== f && q(e, t, p, m, r, f);
              }
          }
          Vt(e, s, c, l, u, d, o, a);
          return;
        case `select`:
          for (o in ((m = s = c = p = null), n))
            if (((l = n[o]), n.hasOwnProperty(o) && l != null))
              switch (o) {
                case `value`:
                  break;
                case `multiple`:
                  m = l;
                default:
                  r.hasOwnProperty(o) || q(e, t, o, null, r, l);
              }
          for (a in r)
            if (
              ((o = r[a]),
              (l = n[a]),
              r.hasOwnProperty(a) && (o != null || l != null))
            )
              switch (a) {
                case `value`:
                  p = o;
                  break;
                case `defaultValue`:
                  c = o;
                  break;
                case `multiple`:
                  s = o;
                default:
                  o !== l && q(e, t, a, o, r, l);
              }
          (t = c),
            (n = s),
            (r = m),
            p == null
              ? !!r != !!n &&
                (t == null ? Ut(e, !!n, n ? [] : ``, !1) : Ut(e, !!n, t, !0))
              : Ut(e, !!n, p, !1);
          return;
        case `textarea`:
          for (c in ((m = p = null), n))
            if (
              ((a = n[c]),
              n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c))
            )
              switch (c) {
                case `value`:
                  break;
                case `children`:
                  break;
                default:
                  q(e, t, c, null, r, a);
              }
          for (s in r)
            if (
              ((a = r[s]),
              (o = n[s]),
              r.hasOwnProperty(s) && (a != null || o != null))
            )
              switch (s) {
                case `value`:
                  p = a;
                  break;
                case `defaultValue`:
                  m = a;
                  break;
                case `children`:
                  break;
                case `dangerouslySetInnerHTML`:
                  if (a != null) throw Error(i(91));
                  break;
                default:
                  a !== o && q(e, t, s, a, r, o);
              }
          Wt(e, p, m);
          return;
        case `option`:
          for (var h in n)
            if (
              ((p = n[h]),
              n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h))
            )
              switch (h) {
                case `selected`:
                  e.selected = !1;
                  break;
                default:
                  q(e, t, h, null, r, p);
              }
          for (l in r)
            if (
              ((p = r[l]),
              (m = n[l]),
              r.hasOwnProperty(l) && p !== m && (p != null || m != null))
            )
              switch (l) {
                case `selected`:
                  e.selected =
                    p && typeof p != `function` && typeof p != `symbol`;
                  break;
                default:
                  q(e, t, l, p, r, m);
              }
          return;
        case `img`:
        case `link`:
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `embed`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `source`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (var g in n)
            (p = n[g]),
              n.hasOwnProperty(g) &&
                p != null &&
                !r.hasOwnProperty(g) &&
                q(e, t, g, null, r, p);
          for (u in r)
            if (
              ((p = r[u]),
              (m = n[u]),
              r.hasOwnProperty(u) && p !== m && (p != null || m != null))
            )
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (p != null) throw Error(i(137, t));
                  break;
                default:
                  q(e, t, u, p, r, m);
              }
          return;
        default:
          if (Qt(t)) {
            for (var _ in n)
              (p = n[_]),
                n.hasOwnProperty(_) &&
                  p !== void 0 &&
                  !r.hasOwnProperty(_) &&
                  Rd(e, t, _, void 0, r, p);
            for (d in r)
              (p = r[d]),
                (m = n[d]),
                !r.hasOwnProperty(d) ||
                  p === m ||
                  (p === void 0 && m === void 0) ||
                  Rd(e, t, d, p, r, m);
            return;
          }
      }
      for (var v in n)
        (p = n[v]),
          n.hasOwnProperty(v) &&
            p != null &&
            !r.hasOwnProperty(v) &&
            q(e, t, v, null, r, p);
      for (f in r)
        (p = r[f]),
          (m = n[f]),
          !r.hasOwnProperty(f) ||
            p === m ||
            (p == null && m == null) ||
            q(e, t, f, p, r, m);
    }
    function Vd(e) {
      switch (e) {
        case `css`:
        case `script`:
        case `font`:
        case `img`:
        case `image`:
        case `input`:
        case `link`:
          return !0;
        default:
          return !1;
      }
    }
    function Hd() {
      if (typeof performance.getEntriesByType == `function`) {
        for (
          var e = 0, t = 0, n = performance.getEntriesByType(`resource`), r = 0;
          r < n.length;
          r++
        ) {
          var i = n[r],
            a = i.transferSize,
            o = i.initiatorType,
            s = i.duration;
          if (a && s && Vd(o)) {
            for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
              var c = n[r],
                l = c.startTime;
              if (l > s) break;
              var u = c.transferSize,
                d = c.initiatorType;
              u &&
                Vd(d) &&
                ((c = c.responseEnd),
                (o += u * (c < s ? 1 : (s - l) / (c - l))));
            }
            if ((--r, (t += (8 * (a + o)) / (i.duration / 1e3)), e++, 10 < e))
              break;
          }
        }
        if (0 < e) return t / e / 1e6;
      }
      return navigator.connection &&
        ((e = navigator.connection.downlink), typeof e == `number`)
        ? e
        : 5;
    }
    var Ud = null,
      Wd = null;
    function Gd(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function Kd(e) {
      switch (e) {
        case `http://www.w3.org/2000/svg`:
          return 1;
        case `http://www.w3.org/1998/Math/MathML`:
          return 2;
        default:
          return 0;
      }
    }
    function qd(e, t) {
      if (e === 0)
        switch (t) {
          case `svg`:
            return 1;
          case `math`:
            return 2;
          default:
            return 0;
        }
      return e === 1 && t === `foreignObject` ? 0 : e;
    }
    function J(e, t) {
      return (
        e === `textarea` ||
        e === `noscript` ||
        typeof t.children == `string` ||
        typeof t.children == `number` ||
        typeof t.children == `bigint` ||
        (typeof t.dangerouslySetInnerHTML == `object` &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var Y = null;
    function Jd() {
      var e = window.event;
      return e && e.type === `popstate`
        ? e === Y
          ? !1
          : ((Y = e), !0)
        : ((Y = null), !1);
    }
    var Yd = typeof setTimeout == `function` ? setTimeout : void 0,
      Xd = typeof clearTimeout == `function` ? clearTimeout : void 0,
      Zd = typeof Promise == `function` ? Promise : void 0,
      Qd =
        typeof queueMicrotask == `function`
          ? queueMicrotask
          : Zd === void 0
          ? Yd
          : function(e) {
              return Zd.resolve(null)
                .then(e)
                .catch($d);
            };
    function $d(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function ef(e) {
      return e === `head`;
    }
    function tf(e, t) {
      var n = t,
        r = 0;
      do {
        var i = n.nextSibling;
        if ((e.removeChild(n), i && i.nodeType === 8))
          if (((n = i.data), n === `/$` || n === `/&`)) {
            if (r === 0) {
              e.removeChild(i), Fp(t);
              return;
            }
            r--;
          } else if (
            n === `$` ||
            n === `$?` ||
            n === `$~` ||
            n === `$!` ||
            n === `&`
          )
            r++;
          else if (n === `html`) hf(e.ownerDocument.documentElement);
          else if (n === `head`) {
            (n = e.ownerDocument.head), hf(n);
            for (var a = n.firstChild; a; ) {
              var o = a.nextSibling,
                s = a.nodeName;
              a[_t] ||
                s === `SCRIPT` ||
                s === `STYLE` ||
                (s === `LINK` && a.rel.toLowerCase() === `stylesheet`) ||
                n.removeChild(a),
                (a = o);
            }
          } else n === `body` && hf(e.ownerDocument.body);
        n = i;
      } while (n);
      Fp(t);
    }
    function nf(e, t) {
      var n = e;
      e = 0;
      do {
        var r = n.nextSibling;
        if (
          (n.nodeType === 1
            ? t
              ? ((n._stashedDisplay = n.style.display),
                (n.style.display = `none`))
              : ((n.style.display = n._stashedDisplay || ``),
                n.getAttribute(`style`) === `` && n.removeAttribute(`style`))
            : n.nodeType === 3 &&
              (t
                ? ((n._stashedText = n.nodeValue), (n.nodeValue = ``))
                : (n.nodeValue = n._stashedText || ``)),
          r && r.nodeType === 8)
        )
          if (((n = r.data), n === `/$`)) {
            if (e === 0) break;
            e--;
          } else (n !== `$` && n !== `$?` && n !== `$~` && n !== `$!`) || e++;
        n = r;
      } while (n);
    }
    function rf(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
        var n = t;
        switch (((t = t.nextSibling), n.nodeName)) {
          case `HTML`:
          case `HEAD`:
          case `BODY`:
            rf(n), vt(n);
            continue;
          case `SCRIPT`:
          case `STYLE`:
            continue;
          case `LINK`:
            if (n.rel.toLowerCase() === `stylesheet`) continue;
        }
        e.removeChild(n);
      }
    }
    function af(e, t, n, r) {
      for (; e.nodeType === 1; ) {
        var i = n;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!r && (e.nodeName !== `INPUT` || e.type !== `hidden`)) break;
        } else if (!r)
          if (t === `input` && e.type === `hidden`) {
            var a = i.name == null ? null : `` + i.name;
            if (i.type === `hidden` && e.getAttribute(`name`) === a) return e;
          } else return e;
        else if (!e[_t])
          switch (t) {
            case `meta`:
              if (!e.hasAttribute(`itemprop`)) break;
              return e;
            case `link`:
              if (
                ((a = e.getAttribute(`rel`)),
                (a === `stylesheet` && e.hasAttribute(`data-precedence`)) ||
                  a !== i.rel ||
                  e.getAttribute(`href`) !==
                    (i.href == null || i.href === `` ? null : i.href) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin) ||
                  e.getAttribute(`title`) !==
                    (i.title == null ? null : i.title))
              )
                break;
              return e;
            case `style`:
              if (e.hasAttribute(`data-precedence`)) break;
              return e;
            case `script`:
              if (
                ((a = e.getAttribute(`src`)),
                (a !== (i.src == null ? null : i.src) ||
                  e.getAttribute(`type`) !== (i.type == null ? null : i.type) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin)) &&
                  a &&
                  e.hasAttribute(`async`) &&
                  !e.hasAttribute(`itemprop`))
              )
                break;
              return e;
            default:
              return e;
          }
        if (((e = X(e.nextSibling)), e === null)) break;
      }
      return null;
    }
    function of(e, t, n) {
      if (t === ``) return null;
      for (; e.nodeType !== 3; )
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !n) ||
          ((e = X(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function sf(e, t) {
      for (; e.nodeType !== 8; )
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !t) ||
          ((e = X(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function cf(e) {
      return e.data === `$?` || e.data === `$~`;
    }
    function lf(e) {
      return (
        e.data === `$!` ||
        (e.data === `$?` && e.ownerDocument.readyState !== `loading`)
      );
    }
    function uf(e, t) {
      var n = e.ownerDocument;
      if (e.data === `$~`) e._reactRetry = t;
      else if (e.data !== `$?` || n.readyState !== `loading`) t();
      else {
        var r = function() {
          t(), n.removeEventListener(`DOMContentLoaded`, r);
        };
        n.addEventListener(`DOMContentLoaded`, r), (e._reactRetry = r);
      }
    }
    function X(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (
            ((t = e.data),
            t === `$` ||
              t === `$!` ||
              t === `$?` ||
              t === `$~` ||
              t === `&` ||
              t === `F!` ||
              t === `F`)
          )
            break;
          if (t === `/$` || t === `/&`) return null;
        }
      }
      return e;
    }
    var df = null;
    function ff(e) {
      e = e.nextSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === `/$` || n === `/&`) {
            if (t === 0) return X(e.nextSibling);
            t--;
          } else
            (n !== `$` &&
              n !== `$!` &&
              n !== `$?` &&
              n !== `$~` &&
              n !== `&`) ||
              t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function pf(e) {
      e = e.previousSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (
            n === `$` ||
            n === `$!` ||
            n === `$?` ||
            n === `$~` ||
            n === `&`
          ) {
            if (t === 0) return e;
            t--;
          } else (n !== `/$` && n !== `/&`) || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function mf(e, t, n) {
      switch (((t = Gd(n)), e)) {
        case `html`:
          if (((e = t.documentElement), !e)) throw Error(i(452));
          return e;
        case `head`:
          if (((e = t.head), !e)) throw Error(i(453));
          return e;
        case `body`:
          if (((e = t.body), !e)) throw Error(i(454));
          return e;
        default:
          throw Error(i(451));
      }
    }
    function hf(e) {
      for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
      vt(e);
    }
    var gf = new Map(),
      _f = new Set();
    function vf(e) {
      return typeof e.getRootNode == `function`
        ? e.getRootNode()
        : e.nodeType === 9
        ? e
        : e.ownerDocument;
    }
    var yf = E.d;
    E.d = { f: bf, r: xf, D: wf, C: Tf, L: Ef, m: Df, X: kf, S: Of, M: Af };
    function bf() {
      var e = yf.f(),
        t = Eu();
      return e || t;
    }
    function xf(e) {
      var t = bt(e);
      t !== null && t.tag === 5 && t.type === `form` ? As(t) : yf.r(e);
    }
    var Sf = typeof document > `u` ? null : document;
    function Cf(e, t, n) {
      var r = Sf;
      if (r && typeof t == `string` && t) {
        var i = Bt(t);
        (i = `link[rel="` + e + `"][href="` + i + `"]`),
          typeof n == `string` && (i += `[crossorigin="` + n + `"]`),
          _f.has(i) ||
            (_f.add(i),
            (e = { rel: e, crossOrigin: n, href: t }),
            r.querySelector(i) === null &&
              ((t = r.createElement(`link`)),
              zd(t, `link`, e),
              Ct(t),
              r.head.appendChild(t)));
      }
    }
    function wf(e) {
      yf.D(e), Cf(`dns-prefetch`, e, null);
    }
    function Tf(e, t) {
      yf.C(e, t), Cf(`preconnect`, e, t);
    }
    function Ef(e, t, n) {
      yf.L(e, t, n);
      var r = Sf;
      if (r && e && t) {
        var i = `link[rel="preload"][as="` + Bt(t) + `"]`;
        t === `image` && n && n.imageSrcSet
          ? ((i += `[imagesrcset="` + Bt(n.imageSrcSet) + `"]`),
            typeof n.imageSizes == `string` &&
              (i += `[imagesizes="` + Bt(n.imageSizes) + `"]`))
          : (i += `[href="` + Bt(e) + `"]`);
        var a = i;
        switch (t) {
          case `style`:
            a = Mf(e);
            break;
          case `script`:
            a = If(e);
        }
        gf.has(a) ||
          ((e = f(
            {
              rel: `preload`,
              href: t === `image` && n && n.imageSrcSet ? void 0 : e,
              as: t
            },
            n
          )),
          gf.set(a, e),
          r.querySelector(i) !== null ||
            (t === `style` && r.querySelector(Nf(a))) ||
            (t === `script` && r.querySelector(Lf(a))) ||
            ((t = r.createElement(`link`)),
            zd(t, `link`, e),
            Ct(t),
            r.head.appendChild(t)));
      }
    }
    function Df(e, t) {
      yf.m(e, t);
      var n = Sf;
      if (n && e) {
        var r = t && typeof t.as == `string` ? t.as : `script`,
          i =
            `link[rel="modulepreload"][as="` +
            Bt(r) +
            `"][href="` +
            Bt(e) +
            `"]`,
          a = i;
        switch (r) {
          case `audioworklet`:
          case `paintworklet`:
          case `serviceworker`:
          case `sharedworker`:
          case `worker`:
          case `script`:
            a = If(e);
        }
        if (
          !gf.has(a) &&
          ((e = f({ rel: `modulepreload`, href: e }, t)),
          gf.set(a, e),
          n.querySelector(i) === null)
        ) {
          switch (r) {
            case `audioworklet`:
            case `paintworklet`:
            case `serviceworker`:
            case `sharedworker`:
            case `worker`:
            case `script`:
              if (n.querySelector(Lf(a))) return;
          }
          (r = n.createElement(`link`)),
            zd(r, `link`, e),
            Ct(r),
            n.head.appendChild(r);
        }
      }
    }
    function Of(e, t, n) {
      yf.S(e, t, n);
      var r = Sf;
      if (r && e) {
        var i = St(r).hoistableStyles,
          a = Mf(e);
        t ||= `default`;
        var o = i.get(a);
        if (!o) {
          var s = { loading: 0, preload: null };
          if ((o = r.querySelector(Nf(a)))) s.loading = 5;
          else {
            (e = f({ rel: `stylesheet`, href: e, "data-precedence": t }, n)),
              (n = gf.get(a)) && Bf(e, n);
            var c = (o = r.createElement(`link`));
            Ct(c),
              zd(c, `link`, e),
              (c._p = new Promise(function(e, t) {
                (c.onload = e), (c.onerror = t);
              })),
              c.addEventListener(`load`, function() {
                s.loading |= 1;
              }),
              c.addEventListener(`error`, function() {
                s.loading |= 2;
              }),
              (s.loading |= 4),
              zf(o, t, r);
          }
          (o = { type: `stylesheet`, instance: o, count: 1, state: s }),
            i.set(a, o);
        }
      }
    }
    function kf(e, t) {
      yf.X(e, t);
      var n = Sf;
      if (n && e) {
        var r = St(n).hoistableScripts,
          i = If(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(Lf(i))),
          a ||
            ((e = f({ src: e, async: !0 }, t)),
            (t = gf.get(i)) && Vf(e, t),
            (a = n.createElement(`script`)),
            Ct(a),
            zd(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function Af(e, t) {
      yf.M(e, t);
      var n = Sf;
      if (n && e) {
        var r = St(n).hoistableScripts,
          i = If(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(Lf(i))),
          a ||
            ((e = f({ src: e, async: !0, type: `module` }, t)),
            (t = gf.get(i)) && Vf(e, t),
            (a = n.createElement(`script`)),
            Ct(a),
            zd(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function jf(e, t, n, r) {
      var a = (a = pe.current) ? vf(a) : null;
      if (!a) throw Error(i(446));
      switch (e) {
        case `meta`:
        case `title`:
          return null;
        case `style`:
          return typeof n.precedence == `string` && typeof n.href == `string`
            ? ((t = Mf(n.href)),
              (n = St(a).hoistableStyles),
              (r = n.get(t)),
              r ||
                ((r = { type: `style`, instance: null, count: 0, state: null }),
                n.set(t, r)),
              r)
            : { type: `void`, instance: null, count: 0, state: null };
        case `link`:
          if (
            n.rel === `stylesheet` &&
            typeof n.href == `string` &&
            typeof n.precedence == `string`
          ) {
            e = Mf(n.href);
            var o = St(a).hoistableStyles,
              s = o.get(e);
            if (
              (s ||
                ((a = a.ownerDocument || a),
                (s = {
                  type: `stylesheet`,
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null }
                }),
                o.set(e, s),
                (o = a.querySelector(Nf(e))) &&
                  !o._p &&
                  ((s.instance = o), (s.state.loading = 5)),
                gf.has(e) ||
                  ((n = {
                    rel: `preload`,
                    as: `style`,
                    href: n.href,
                    crossOrigin: n.crossOrigin,
                    integrity: n.integrity,
                    media: n.media,
                    hrefLang: n.hrefLang,
                    referrerPolicy: n.referrerPolicy
                  }),
                  gf.set(e, n),
                  o || Ff(a, e, n, s.state))),
              t && r === null)
            )
              throw Error(i(528, ``));
            return s;
          }
          if (t && r !== null) throw Error(i(529, ``));
          return null;
        case `script`:
          return (
            (t = n.async),
            (n = n.src),
            typeof n == `string` &&
            t &&
            typeof t != `function` &&
            typeof t != `symbol`
              ? ((t = If(n)),
                (n = St(a).hoistableScripts),
                (r = n.get(t)),
                r ||
                  ((r = {
                    type: `script`,
                    instance: null,
                    count: 0,
                    state: null
                  }),
                  n.set(t, r)),
                r)
              : { type: `void`, instance: null, count: 0, state: null }
          );
        default:
          throw Error(i(444, e));
      }
    }
    function Mf(e) {
      return `href="` + Bt(e) + `"`;
    }
    function Nf(e) {
      return `link[rel="stylesheet"][` + e + `]`;
    }
    function Pf(e) {
      return f({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function Ff(e, t, n, r) {
      e.querySelector(`link[rel="preload"][as="style"][` + t + `]`)
        ? (r.loading = 1)
        : ((t = e.createElement(`link`)),
          (r.preload = t),
          t.addEventListener(`load`, function() {
            return (r.loading |= 1);
          }),
          t.addEventListener(`error`, function() {
            return (r.loading |= 2);
          }),
          zd(t, `link`, n),
          Ct(t),
          e.head.appendChild(t));
    }
    function If(e) {
      return `[src="` + Bt(e) + `"]`;
    }
    function Lf(e) {
      return `script[async]` + e;
    }
    function Rf(e, t, n) {
      if ((t.count++, t.instance === null))
        switch (t.type) {
          case `style`:
            var r = e.querySelector(`style[data-href~="` + Bt(n.href) + `"]`);
            if (r) return (t.instance = r), Ct(r), r;
            var a = f({}, n, {
              "data-href": n.href,
              "data-precedence": n.precedence,
              href: null,
              precedence: null
            });
            return (
              (r = (e.ownerDocument || e).createElement(`style`)),
              Ct(r),
              zd(r, `style`, a),
              zf(r, n.precedence, e),
              (t.instance = r)
            );
          case `stylesheet`:
            a = Mf(n.href);
            var o = e.querySelector(Nf(a));
            if (o) return (t.state.loading |= 4), (t.instance = o), Ct(o), o;
            (r = Pf(n)),
              (a = gf.get(a)) && Bf(r, a),
              (o = (e.ownerDocument || e).createElement(`link`)),
              Ct(o);
            var s = o;
            return (
              (s._p = new Promise(function(e, t) {
                (s.onload = e), (s.onerror = t);
              })),
              zd(o, `link`, r),
              (t.state.loading |= 4),
              zf(o, n.precedence, e),
              (t.instance = o)
            );
          case `script`:
            return (
              (o = If(n.src)),
              (a = e.querySelector(Lf(o)))
                ? ((t.instance = a), Ct(a), a)
                : ((r = n),
                  (a = gf.get(o)) && ((r = f({}, n)), Vf(r, a)),
                  (e = e.ownerDocument || e),
                  (a = e.createElement(`script`)),
                  Ct(a),
                  zd(a, `link`, r),
                  e.head.appendChild(a),
                  (t.instance = a))
            );
          case `void`:
            return null;
          default:
            throw Error(i(443, t.type));
        }
      else
        t.type === `stylesheet` &&
          !(t.state.loading & 4) &&
          ((r = t.instance), (t.state.loading |= 4), zf(r, n.precedence, e));
      return t.instance;
    }
    function zf(e, t, n) {
      for (
        var r = n.querySelectorAll(
            `link[rel="stylesheet"][data-precedence],style[data-precedence]`
          ),
          i = r.length ? r[r.length - 1] : null,
          a = i,
          o = 0;
        o < r.length;
        o++
      ) {
        var s = r[o];
        if (s.dataset.precedence === t) a = s;
        else if (a !== i) break;
      }
      a
        ? a.parentNode.insertBefore(e, a.nextSibling)
        : ((t = n.nodeType === 9 ? n.head : n),
          t.insertBefore(e, t.firstChild));
    }
    function Bf(e, t) {
      (e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.title ??= t.title);
    }
    function Vf(e, t) {
      (e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.integrity ??= t.integrity);
    }
    var Hf = null;
    function Uf(e, t, n) {
      if (Hf === null) {
        var r = new Map(),
          i = (Hf = new Map());
        i.set(n, r);
      } else (i = Hf), (r = i.get(n)), r || ((r = new Map()), i.set(n, r));
      if (r.has(e)) return r;
      for (
        r.set(e, null), n = n.getElementsByTagName(e), i = 0;
        i < n.length;
        i++
      ) {
        var a = n[i];
        if (
          !(
            a[_t] ||
            a[ut] ||
            (e === `link` && a.getAttribute(`rel`) === `stylesheet`)
          ) &&
          a.namespaceURI !== `http://www.w3.org/2000/svg`
        ) {
          var o = a.getAttribute(t) || ``;
          o = e + o;
          var s = r.get(o);
          s ? s.push(a) : r.set(o, [a]);
        }
      }
      return r;
    }
    function Wf(e, t, n) {
      (e = e.ownerDocument || e),
        e.head.insertBefore(
          n,
          t === `title` ? e.querySelector(`head > title`) : null
        );
    }
    function Gf(e, t, n) {
      if (n === 1 || t.itemProp != null) return !1;
      switch (e) {
        case `meta`:
        case `title`:
          return !0;
        case `style`:
          if (
            typeof t.precedence != `string` ||
            typeof t.href != `string` ||
            t.href === ``
          )
            break;
          return !0;
        case `link`:
          if (
            typeof t.rel != `string` ||
            typeof t.href != `string` ||
            t.href === `` ||
            t.onLoad ||
            t.onError
          )
            break;
          switch (t.rel) {
            case `stylesheet`:
              return (
                (e = t.disabled), typeof t.precedence == `string` && e == null
              );
            default:
              return !0;
          }
        case `script`:
          if (
            t.async &&
            typeof t.async != `function` &&
            typeof t.async != `symbol` &&
            !t.onLoad &&
            !t.onError &&
            t.src &&
            typeof t.src == `string`
          )
            return !0;
      }
      return !1;
    }
    function Kf(e) {
      return !(e.type === `stylesheet` && !(e.state.loading & 3));
    }
    function qf(e, t, n, r) {
      if (
        n.type === `stylesheet` &&
        (typeof r.media != `string` || !1 !== matchMedia(r.media).matches) &&
        !(n.state.loading & 4)
      ) {
        if (n.instance === null) {
          var i = Mf(r.href),
            a = t.querySelector(Nf(i));
          if (a) {
            (t = a._p),
              typeof t == `object` &&
                t &&
                typeof t.then == `function` &&
                (e.count++, (e = Xf.bind(e)), t.then(e, e)),
              (n.state.loading |= 4),
              (n.instance = a),
              Ct(a);
            return;
          }
          (a = t.ownerDocument || t),
            (r = Pf(r)),
            (i = gf.get(i)) && Bf(r, i),
            (a = a.createElement(`link`)),
            Ct(a);
          var o = a;
          (o._p = new Promise(function(e, t) {
            (o.onload = e), (o.onerror = t);
          })),
            zd(a, `link`, r),
            (n.instance = a);
        }
        e.stylesheets === null && (e.stylesheets = new Map()),
          e.stylesheets.set(n, t),
          (t = n.state.preload) &&
            !(n.state.loading & 3) &&
            (e.count++,
            (n = Xf.bind(e)),
            t.addEventListener(`load`, n),
            t.addEventListener(`error`, n));
      }
    }
    var Jf = 0;
    function Yf(e, t) {
      return (
        e.stylesheets && e.count === 0 && Qf(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount
          ? function(n) {
              var r = setTimeout(function() {
                if ((e.stylesheets && Qf(e, e.stylesheets), e.unsuspend)) {
                  var t = e.unsuspend;
                  (e.unsuspend = null), t();
                }
              }, 6e4 + t);
              0 < e.imgBytes && Jf === 0 && (Jf = 62500 * Hd());
              var i = setTimeout(function() {
                if (
                  ((e.waitingForImages = !1),
                  e.count === 0 &&
                    (e.stylesheets && Qf(e, e.stylesheets), e.unsuspend))
                ) {
                  var t = e.unsuspend;
                  (e.unsuspend = null), t();
                }
              }, (e.imgBytes > Jf ? 50 : 800) + t);
              return (
                (e.unsuspend = n),
                function() {
                  (e.unsuspend = null), clearTimeout(r), clearTimeout(i);
                }
              );
            }
          : null
      );
    }
    function Xf() {
      if (
        (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
      ) {
        if (this.stylesheets) Qf(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          (this.unsuspend = null), e();
        }
      }
    }
    var Zf = null;
    function Qf(e, t) {
      (e.stylesheets = null),
        e.unsuspend !== null &&
          (e.count++,
          (Zf = new Map()),
          t.forEach($f, e),
          (Zf = null),
          Xf.call(e));
    }
    function $f(e, t) {
      if (!(t.state.loading & 4)) {
        var n = Zf.get(e);
        if (n) var r = n.get(null);
        else {
          (n = new Map()), Zf.set(e, n);
          for (
            var i = e.querySelectorAll(
                `link[data-precedence],style[data-precedence]`
              ),
              a = 0;
            a < i.length;
            a++
          ) {
            var o = i[a];
            (o.nodeName === `LINK` || o.getAttribute(`media`) !== `not all`) &&
              (n.set(o.dataset.precedence, o), (r = o));
          }
          r && n.set(null, r);
        }
        (i = t.instance),
          (o = i.getAttribute(`data-precedence`)),
          (a = n.get(o) || r),
          a === r && n.set(null, i),
          n.set(o, i),
          this.count++,
          (r = Xf.bind(this)),
          i.addEventListener(`load`, r),
          i.addEventListener(`error`, r),
          a
            ? a.parentNode.insertBefore(i, a.nextSibling)
            : ((e = e.nodeType === 9 ? e.head : e),
              e.insertBefore(i, e.firstChild)),
          (t.state.loading |= 4);
      }
    }
    var ep = {
      $$typeof: b,
      Provider: null,
      Consumer: null,
      _currentValue: D,
      _currentValue2: D,
      _threadCount: 0
    };
    function tp(e, t, n, r, i, a, o, s, c) {
      (this.tag = 1),
        (this.containerInfo = e),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null),
        (this.callbackPriority = 0),
        (this.expirationTimes = $e(-1)),
        (this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0),
        (this.entanglements = $e(0)),
        (this.hiddenUpdates = $e(null)),
        (this.identifierPrefix = r),
        (this.onUncaughtError = i),
        (this.onCaughtError = a),
        (this.onRecoverableError = o),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = c),
        (this.incompleteTransitions = new Map());
    }
    function np(e, t, n, r, i, a, o, s, c, l, u, d) {
      return (
        (e = new tp(e, t, n, o, c, l, u, d, s)),
        (t = 1),
        !0 === a && (t |= 24),
        (a = di(3, null, null, t)),
        (e.current = a),
        (a.stateNode = e),
        (t = da()),
        t.refCount++,
        (e.pooledCache = t),
        t.refCount++,
        (a.memoizedState = { element: r, isDehydrated: n, cache: t }),
        Wa(a),
        e
      );
    }
    function rp(e) {
      return e ? ((e = li), e) : li;
    }
    function ip(e, t, n, r, i, a) {
      (i = rp(i)),
        r.context === null ? (r.context = i) : (r.pendingContext = i),
        (r = Ka(t)),
        (r.payload = { element: n }),
        (a = a === void 0 ? null : a),
        a !== null && (r.callback = a),
        (n = qa(e, r, t)),
        n !== null && (xu(n, e, t), Ja(n, e, t));
    }
    function ap(e, t) {
      if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t;
      }
    }
    function op(e, t) {
      ap(e, t), (e = e.alternate) && ap(e, t);
    }
    function sp(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = oi(e, 67108864);
        t !== null && xu(t, e, 67108864), op(e, 67108864);
      }
    }
    function cp(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = yu();
        t = at(t);
        var n = oi(e, t);
        n !== null && xu(n, e, t), op(e, t);
      }
    }
    var lp = !0;
    function up(e, t, n, r) {
      var i = T.T;
      T.T = null;
      var a = E.p;
      try {
        (E.p = 2), fp(e, t, n, r);
      } finally {
        (E.p = a), (T.T = i);
      }
    }
    function dp(e, t, n, r) {
      var i = T.T;
      T.T = null;
      var a = E.p;
      try {
        (E.p = 8), fp(e, t, n, r);
      } finally {
        (E.p = a), (T.T = i);
      }
    }
    function fp(e, t, n, r) {
      if (lp) {
        var i = pp(r);
        if (i === null) kd(e, t, r, mp, n), Tp(e, r);
        else if (Dp(i, e, t, n, r)) r.stopPropagation();
        else if ((Tp(e, r), t & 4 && -1 < wp.indexOf(e))) {
          for (; i !== null; ) {
            var a = bt(i);
            if (a !== null)
              switch (a.tag) {
                case 3:
                  if (
                    ((a = a.stateNode), a.current.memoizedState.isDehydrated)
                  ) {
                    var o = Je(a.pendingLanes);
                    if (o !== 0) {
                      var s = a;
                      for (s.pendingLanes |= 2, s.entangledLanes |= 2; o; ) {
                        var c = 1 << (31 - Ve(o));
                        (s.entanglements[1] |= c), (o &= ~c);
                      }
                      ld(a), !(z & 6) && ((su = ke() + 500), ud(0, !1));
                    }
                  }
                  break;
                case 31:
                case 13:
                  (s = oi(a, 2)), s !== null && xu(s, a, 2), Eu(), op(a, 2);
              }
            if (((a = pp(r)), a === null && kd(e, t, r, mp, n), a === i)) break;
            i = a;
          }
          i !== null && r.stopPropagation();
        } else kd(e, t, r, null, n);
      }
    }
    function pp(e) {
      return (e = an(e)), hp(e);
    }
    var mp = null;
    function hp(e) {
      if (((mp = null), (e = yt(e)), e !== null)) {
        var t = o(e);
        if (t === null) e = null;
        else {
          var n = t.tag;
          if (n === 13) {
            if (((e = s(t)), e !== null)) return e;
            e = null;
          } else if (n === 31) {
            if (((e = c(t)), e !== null)) return e;
            e = null;
          } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return (mp = e), null;
    }
    function gp(e) {
      switch (e) {
        case `beforetoggle`:
        case `cancel`:
        case `click`:
        case `close`:
        case `contextmenu`:
        case `copy`:
        case `cut`:
        case `auxclick`:
        case `dblclick`:
        case `dragend`:
        case `dragstart`:
        case `drop`:
        case `focusin`:
        case `focusout`:
        case `input`:
        case `invalid`:
        case `keydown`:
        case `keypress`:
        case `keyup`:
        case `mousedown`:
        case `mouseup`:
        case `paste`:
        case `pause`:
        case `play`:
        case `pointercancel`:
        case `pointerdown`:
        case `pointerup`:
        case `ratechange`:
        case `reset`:
        case `resize`:
        case `seeked`:
        case `submit`:
        case `toggle`:
        case `touchcancel`:
        case `touchend`:
        case `touchstart`:
        case `volumechange`:
        case `change`:
        case `selectionchange`:
        case `textInput`:
        case `compositionstart`:
        case `compositionend`:
        case `compositionupdate`:
        case `beforeblur`:
        case `afterblur`:
        case `beforeinput`:
        case `blur`:
        case `fullscreenchange`:
        case `focus`:
        case `hashchange`:
        case `popstate`:
        case `select`:
        case `selectstart`:
          return 2;
        case `drag`:
        case `dragenter`:
        case `dragexit`:
        case `dragleave`:
        case `dragover`:
        case `mousemove`:
        case `mouseout`:
        case `mouseover`:
        case `pointermove`:
        case `pointerout`:
        case `pointerover`:
        case `scroll`:
        case `touchmove`:
        case `wheel`:
        case `mouseenter`:
        case `mouseleave`:
        case `pointerenter`:
        case `pointerleave`:
          return 8;
        case `message`:
          switch (Ae()) {
            case je:
              return 2;
            case Me:
              return 8;
            case Ne:
            case Pe:
              return 32;
            case Fe:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var _p = !1,
      vp = null,
      yp = null,
      bp = null,
      xp = new Map(),
      Sp = new Map(),
      Cp = [],
      wp = `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(
        ` `
      );
    function Tp(e, t) {
      switch (e) {
        case `focusin`:
        case `focusout`:
          vp = null;
          break;
        case `dragenter`:
        case `dragleave`:
          yp = null;
          break;
        case `mouseover`:
        case `mouseout`:
          bp = null;
          break;
        case `pointerover`:
        case `pointerout`:
          xp.delete(t.pointerId);
          break;
        case `gotpointercapture`:
        case `lostpointercapture`:
          Sp.delete(t.pointerId);
      }
    }
    function Ep(e, t, n, r, i, a) {
      return e === null || e.nativeEvent !== a
        ? ((e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: a,
            targetContainers: [i]
          }),
          t !== null && ((t = bt(t)), t !== null && sp(t)),
          e)
        : ((e.eventSystemFlags |= r),
          (t = e.targetContainers),
          i !== null && t.indexOf(i) === -1 && t.push(i),
          e);
    }
    function Dp(e, t, n, r, i) {
      switch (t) {
        case `focusin`:
          return (vp = Ep(vp, e, t, n, r, i)), !0;
        case `dragenter`:
          return (yp = Ep(yp, e, t, n, r, i)), !0;
        case `mouseover`:
          return (bp = Ep(bp, e, t, n, r, i)), !0;
        case `pointerover`:
          var a = i.pointerId;
          return xp.set(a, Ep(xp.get(a) || null, e, t, n, r, i)), !0;
        case `gotpointercapture`:
          return (
            (a = i.pointerId),
            Sp.set(a, Ep(Sp.get(a) || null, e, t, n, r, i)),
            !0
          );
      }
      return !1;
    }
    function Op(e) {
      var t = yt(e.target);
      if (t !== null) {
        var n = o(t);
        if (n !== null) {
          if (((t = n.tag), t === 13)) {
            if (((t = s(n)), t !== null)) {
              (e.blockedOn = t),
                ct(e.priority, function() {
                  cp(n);
                });
              return;
            }
          } else if (t === 31) {
            if (((t = c(n)), t !== null)) {
              (e.blockedOn = t),
                ct(e.priority, function() {
                  cp(n);
                });
              return;
            }
          } else if (
            t === 3 &&
            n.stateNode.current.memoizedState.isDehydrated
          ) {
            e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function kp(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length; ) {
        var n = pp(e.nativeEvent);
        if (n === null) {
          n = e.nativeEvent;
          var r = new n.constructor(n.type, n);
          (rn = r), n.target.dispatchEvent(r), (rn = null);
        } else return (t = bt(n)), t !== null && sp(t), (e.blockedOn = n), !1;
        t.shift();
      }
      return !0;
    }
    function Ap(e, t, n) {
      kp(e) && n.delete(t);
    }
    function jp() {
      (_p = !1),
        vp !== null && kp(vp) && (vp = null),
        yp !== null && kp(yp) && (yp = null),
        bp !== null && kp(bp) && (bp = null),
        xp.forEach(Ap),
        Sp.forEach(Ap);
    }
    function Mp(e, n) {
      e.blockedOn === n &&
        ((e.blockedOn = null),
        _p ||
          ((_p = !0),
          t.unstable_scheduleCallback(t.unstable_NormalPriority, jp)));
    }
    var Np = null;
    function Pp(e) {
      Np !== e &&
        ((Np = e),
        t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
          Np === e && (Np = null);
          for (var t = 0; t < e.length; t += 3) {
            var n = e[t],
              r = e[t + 1],
              i = e[t + 2];
            if (typeof r != `function`) {
              if (hp(r || n) === null) continue;
              break;
            }
            var a = bt(n);
            a !== null &&
              (e.splice(t, 3),
              (t -= 3),
              Os(
                a,
                { pending: !0, data: i, method: n.method, action: r },
                r,
                i
              ));
          }
        }));
    }
    function Fp(e) {
      function t(t) {
        return Mp(t, e);
      }
      vp !== null && Mp(vp, e),
        yp !== null && Mp(yp, e),
        bp !== null && Mp(bp, e),
        xp.forEach(t),
        Sp.forEach(t);
      for (var n = 0; n < Cp.length; n++) {
        var r = Cp[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
      for (; 0 < Cp.length && ((n = Cp[0]), n.blockedOn === null); )
        Op(n), n.blockedOn === null && Cp.shift();
      if (((n = (e.ownerDocument || e).$$reactFormReplay), n != null))
        for (r = 0; r < n.length; r += 3) {
          var i = n[r],
            a = n[r + 1],
            o = i[dt] || null;
          if (typeof a == `function`) o || Pp(n);
          else if (o) {
            var s = null;
            if (a && a.hasAttribute(`formAction`)) {
              if (((i = a), (o = a[dt] || null))) s = o.formAction;
              else if (hp(i) !== null) continue;
            } else s = o.action;
            typeof s == `function`
              ? (n[r + 1] = s)
              : (n.splice(r, 3), (r -= 3)),
              Pp(n);
          }
        }
    }
    function Ip() {
      function e(e) {
        e.canIntercept &&
          e.info === `react-transition` &&
          e.intercept({
            handler: function() {
              return new Promise(function(e) {
                return (i = e);
              });
            },
            focusReset: `manual`,
            scroll: `manual`
          });
      }
      function t() {
        i !== null && (i(), (i = null)), r || setTimeout(n, 20);
      }
      function n() {
        if (!r && !navigation.transition) {
          var e = navigation.currentEntry;
          e &&
            e.url != null &&
            navigation.navigate(e.url, {
              state: e.getState(),
              info: `react-transition`,
              history: `replace`
            });
        }
      }
      if (typeof navigation == `object`) {
        var r = !1,
          i = null;
        return (
          navigation.addEventListener(`navigate`, e),
          navigation.addEventListener(`navigatesuccess`, t),
          navigation.addEventListener(`navigateerror`, t),
          setTimeout(n, 100),
          function() {
            (r = !0),
              navigation.removeEventListener(`navigate`, e),
              navigation.removeEventListener(`navigatesuccess`, t),
              navigation.removeEventListener(`navigateerror`, t),
              i !== null && (i(), (i = null));
          }
        );
      }
    }
    function Lp(e) {
      this._internalRoot = e;
    }
    (Rp.prototype.render = Lp.prototype.render = function(e) {
      var t = this._internalRoot;
      if (t === null) throw Error(i(409));
      var n = t.current;
      ip(n, yu(), e, t, null, null);
    }),
      (Rp.prototype.unmount = Lp.prototype.unmount = function() {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          ip(e.current, 2, null, e, null, null), Eu(), (t[ft] = null);
        }
      });
    function Rp(e) {
      this._internalRoot = e;
    }
    Rp.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var t = st();
        e = { blockedOn: null, target: e, priority: t };
        for (var n = 0; n < Cp.length && t !== 0 && t < Cp[n].priority; n++);
        Cp.splice(n, 0, e), n === 0 && Op(e);
      }
    };
    var zp = n.version;
    if (zp !== `19.2.6`) throw Error(i(527, zp, `19.2.6`));
    E.findDOMNode = function(e) {
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == `function`
          ? Error(i(188))
          : ((e = Object.keys(e).join(`,`)), Error(i(268, e)));
      return (
        (e = u(t)),
        (e = e === null ? null : d(e)),
        (e = e === null ? null : e.stateNode),
        e
      );
    };
    var Bp = {
      bundleType: 0,
      version: `19.2.6`,
      rendererPackageName: `react-dom`,
      currentDispatcherRef: T,
      reconcilerVersion: `19.2.6`
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
      var Vp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!Vp.isDisabled && Vp.supportsFiber)
        try {
          (Re = Vp.inject(Bp)), (ze = Vp);
        } catch {}
    }
    e.hydrateRoot = function(e, t, n) {
      if (!a(e)) throw Error(i(299));
      var r = !1,
        o = ``,
        s = Zs,
        c = Qs,
        l = $s,
        u = null;
      return (
        n != null &&
          (!0 === n.unstable_strictMode && (r = !0),
          n.identifierPrefix !== void 0 && (o = n.identifierPrefix),
          n.onUncaughtError !== void 0 && (s = n.onUncaughtError),
          n.onCaughtError !== void 0 && (c = n.onCaughtError),
          n.onRecoverableError !== void 0 && (l = n.onRecoverableError),
          n.formState !== void 0 && (u = n.formState)),
        (t = np(e, 1, !0, t, n ?? null, r, o, u, s, c, l, Ip)),
        (t.context = rp(null)),
        (n = t.current),
        (r = yu()),
        (r = at(r)),
        (o = Ka(r)),
        (o.callback = null),
        qa(n, o, r),
        (n = r),
        (t.current.lanes = n),
        et(t, n),
        ld(t),
        (e[ft] = t.current),
        Dd(e),
        new Rp(t)
      );
    };
  }),
  T_ = t((e, t) => {
    function n() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    n(), (t.exports = w_());
  }),
  E_ = t(e => {
    Object.defineProperty(e, `__esModule`, { value: !0 });
  }),
  D_ = T_(),
  O_ = e(Kt(), 1);
E_(), [...on], new TextEncoder(), O_.Component;
function k_(e) {
  if (!e) return null;
  let t = Object.entries(e),
    n = {};
  for (let [e, r] of t)
    if (r && r.__type === `RouteErrorResponse`)
      n[e] = new cn(r.status, r.statusText, r.data, r.internal === !0);
    else if (r && r.__type === `Error`) {
      if (r.__subType) {
        let t = window[r.__subType];
        if (typeof t == `function`)
          try {
            let i = new t(r.message);
            (i.stack = r.stack), (n[e] = i);
          } catch {}
      }
      if (n[e] == null) {
        let t = Error(r.message);
        (t.stack = r.stack), (n[e] = t);
      }
    } else n[e] = r;
  return n;
}
function A_({
  state: e,
  routes: t,
  getRouteInfo: n,
  location: r,
  basename: i,
  isSpaMode: a
}) {
  let o = { ...e, loaderData: { ...e.loaderData } },
    s = Zt(t, r, i);
  if (s)
    for (let e of s) {
      let t = e.route.id,
        r = n(t);
      Yt(t, r.clientLoader, r.hasLoader, a) &&
      (r.hasHydrateFallback || !r.hasLoader)
        ? delete o.loaderData[t]
        : r.hasLoader || (o.loaderData[t] = null);
    }
  return o;
}
var j_ = e(qt(), 1);
function M_(e) {
  return O_.createElement(ln, { flushSync: j_.flushSync, ...e });
}
var $ = null,
  N_ = null;
function P_() {
  if (
    !$ &&
    window.__reactRouterContext &&
    window.__reactRouterManifest &&
    window.__reactRouterRouteModules
  ) {
    if (window.__reactRouterManifest.sri === !0) {
      let e = document.querySelector(`script[rr-importmap]`);
      if (e?.textContent)
        try {
          window.__reactRouterManifest.sri = JSON.parse(
            e.textContent
          ).integrity;
        } catch (e) {
          console.error(`Failed to parse import map`, e);
        }
    }
    $ = {
      context: window.__reactRouterContext,
      manifest: window.__reactRouterManifest,
      routeModules: window.__reactRouterRouteModules,
      stateDecodingPromise: void 0,
      router: void 0,
      routerInitialized: !1
    };
  }
}
function F_({ getContext: e, instrumentations: t }) {
  if ((P_(), !$))
    throw Error(
      "You must be using the SSR features of React Router in order to skip passing a `router` prop to `<RouterProvider>`"
    );
  let n = $;
  if (!$.stateDecodingPromise) {
    let e = $.context.stream;
    Xt(e, `No stream found for single fetch decoding`),
      ($.context.stream = void 0),
      ($.stateDecodingPromise = un(e, window)
        .then(e => {
          ($.context.state = e.value), (n.stateDecodingPromise.value = !0);
        })
        .catch(e => {
          n.stateDecodingPromise.error = e;
        }));
  }
  if ($.stateDecodingPromise.error) throw $.stateDecodingPromise.error;
  if (!$.stateDecodingPromise.value) throw $.stateDecodingPromise;
  let r = rn(
      $.manifest.routes,
      $.routeModules,
      $.context.state,
      $.context.ssr,
      $.context.isSpaMode
    ),
    i;
  if ($.context.isSpaMode) {
    let { loaderData: e } = $.context.state;
    $.manifest.routes.root?.hasLoader &&
      e &&
      `root` in e &&
      (i = { loaderData: { root: e.root } });
  } else
    (i = A_({
      state: $.context.state,
      routes: r,
      getRouteInfo: e => ({
        clientLoader: $.routeModules[e]?.clientLoader,
        hasLoader: $.manifest.routes[e]?.hasLoader === !0,
        hasHydrateFallback: $.routeModules[e]?.HydrateFallback != null
      }),
      location: window.location,
      basename: window.__reactRouterContext?.basename,
      isSpaMode: $.context.isSpaMode
    })),
      i && i.errors && (i.errors = k_(i.errors));
  window.history.state &&
    window.history.state.masked &&
    window.history.replaceState(
      { ...window.history.state, masked: void 0 },
      ``
    );
  let a = Qt({
    routes: r,
    history: sn(),
    basename: $.context.basename,
    getContext: e,
    hydrationData: i,
    hydrationRouteProperties: fn,
    instrumentations: t,
    mapRouteProperties: dn,
    future: { v8_passThroughRequests: $.context.future.v8_passThroughRequests },
    dataStrategy: $t(
      () => a,
      $.manifest,
      $.routeModules,
      $.context.ssr,
      $.context.basename,
      $.context.future.unstable_trailingSlashAwareDataRequests
    ),
    patchRoutesOnNavigation: pn(
      () => a,
      $.manifest,
      $.routeModules,
      $.context.ssr,
      $.context.routeDiscovery,
      $.context.isSpaMode,
      $.context.basename
    )
  });
  return (
    ($.router = a),
    a.state.initialized && (($.routerInitialized = !0), a.initialize()),
    (a.createRoutesForHMR = tn),
    (window.__reactRouterDataRouter = a),
    a
  );
}
function I_(e) {
  N_ ||= F_({ getContext: e.getContext, instrumentations: e.instrumentations });
  let [t, n] = O_.useState(void 0);
  O_.useEffect(() => {}, []), O_.useEffect(() => {}, [t]);
  let [r, i] = O_.useState(N_.state.location);
  return (
    O_.useLayoutEffect(() => {
      $ &&
        $.router &&
        !$.routerInitialized &&
        (($.routerInitialized = !0), $.router.initialize());
    }, []),
    O_.useLayoutEffect(() => {
      if ($ && $.router)
        return $.router.subscribe(e => {
          e.location !== r && i(e.location);
        });
    }, [r]),
    Xt($, `ssrInfo unavailable for HydratedRouter`),
    Jt(
      N_,
      $.manifest,
      $.routeModules,
      $.context.ssr,
      $.context.routeDiscovery,
      $.context.isSpaMode
    ),
    O_.createElement(
      O_.Fragment,
      null,
      O_.createElement(
        an.Provider,
        {
          value: {
            manifest: $.manifest,
            routeModules: $.routeModules,
            future: $.context.future,
            criticalCss: t,
            ssr: $.context.ssr,
            isSpaMode: $.context.isSpaMode,
            routeDiscovery: $.context.routeDiscovery
          }
        },
        O_.createElement(
          nn,
          { location: r },
          O_.createElement(M_, {
            router: N_,
            useTransitions: e.useTransitions,
            onError: e.onError
          })
        )
      ),
      O_.createElement(O_.Fragment, null)
    )
  );
}
en();
function L_() {
  if (typeof window > `u`) return;
  let e = 60 * 1e3;
  return (
    30 * e,
    setInterval(async () => {
      let e = await Sn();
      e && (e.expires_at - Date.now() > 18e5 || (await kn(e)));
    }, e),
    new Promise(e => {
      Cn(() => wn.session.get(0)).subscribe(async t => {
        await R_(t), e();
      });
    })
  );
}
async function R_(e) {
  if (!e) {
    An.setState(() => ({ ...jn }));
    return;
  }
  An.setState(() => ({
    accessToken: e.access_token,
    refreshToken: e.refresh_token,
    expiresAt: e.expires_at,
    subject: e.subject,
    clientId: e.clientId,
    scope: e.scope
  })),
    On(e) || (await kn(e));
}
function z_() {
  return new Set([String.prototype.replaceAll === void 0]).has(!0);
}
function B_() {
  alert(
    {
      "ja-JP": [
        `表示中にエラーが発生しました。`,
        `再度ページを開くか、ページを更新してください。`
      ],
      "en-US": [
        `An error occurred while loading the page.`,
        `Please try again or reload this page.`
      ],
      "zh-TW": [`載入頁面期間發生錯誤。`, `請再試一次或重新整理本頁。`]
    }[bn].join(`
`)
  );
}
function V_(e) {
  return (
    e.category === `navigation` &&
      e.data?.from &&
      (e.data.from = gn(e.data.from)),
    e
  );
}
function H_() {
  Qg({
    dsn: `https://e56b29a636d14192b26bec3b06a32c1b@o26148.ingest.sentry.io/5276490`,
    integrations: [x_(), ug()],
    enableLogs: !0,
    tracesSampleRate: 0.02,
    replaysSessionSampleRate: 0,
    replaysOnErrorSampleRate: 0.5,
    environment: _n,
    release: vn,
    beforeBreadcrumb(e) {
      return V_(e);
    },
    ignoreErrors: [`The operation is insecure.`],
    beforeSend(e, t) {
      if (z_()) return null;
      if (t) {
        let e = t.originalException;
        if (Nn(e)) return B_(), null;
        if (
          Mn(e) ||
          Dn(e) ||
          (e instanceof DOMException &&
            (e.name === `AbortError` || e.name === `NotFoundError`))
        )
          return null;
        if (e instanceof xn.UnknownError || e instanceof xn.DatabaseClosedError)
          return (
            mn(`indexed_db_failure`, {
              error_name: e.name,
              error_message: e.message
            }),
            null
          );
        if (
          En(e) &&
          (e.status === 422 ||
            e.status === 409 ||
            e.status === 404 ||
            e.status === 403 ||
            e.status === 401 ||
            e.status === 400)
        )
          return null;
      }
      return e.exception?.values?.some(e => Mn(e)) ? null : e;
    }
  });
}
var U_ = Tn();
async function W_() {
  H_(),
    hn(),
    await L_(),
    await Pn(navigator.language),
    await yn(),
    (0, O_.startTransition)(() => {
      (0, D_.hydrateRoot)(document, (0, U_.jsx)(I_, {}), {
        onRecoverableError(e) {
          Mn(e) || vt(e);
        }
      });
    });
}
W_().catch(e => {
  console.error(e), vt(e);
  let t = e?.toString(),
    n = e instanceof Error ? e.stack : void 0;
  document.body.innerHTML = `<div>
	<h1>Fatal Error: Failed to initialize the application</h1>
	<p>${t}</p>
	<pre><code>${n}</code></pre>
</div>`;
});
//# sourceMappingURL=entry.client-D1U-iMtZ.js.map
