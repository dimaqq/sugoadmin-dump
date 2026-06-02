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
      (e._sentryDebugIds[t] = `341bc59d-d8c3-4e5b-a1c7-68626d2bdede`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-341bc59d-d8c3-4e5b-a1c7-68626d2bdede`));
  } catch {}
})();
import {
  Cn as e,
  Dt as t,
  Kt as n,
  Lt as r,
  Qt as i,
  Rt as a,
  Xt as o,
  Yt as s,
  at as c,
  ot as l,
  r as u
} from "./exports-CoxejEB1.js";
function d(e) {
  let t = e.protocol ? `${e.protocol}:` : ``,
    n = e.port ? `:${e.port}` : ``;
  return `${t}//${e.host}${n}${e.path ? `/${e.path}` : ``}/api/`;
}
function f(e) {
  return `${d(e)}${e.projectId}/envelope/`;
}
function p(e, t) {
  let n = { sentry_version: `7` };
  return (
    e.publicKey && (n.sentry_key = e.publicKey),
    t && (n.sentry_client = `${t.name}/${t.version}`),
    new URLSearchParams(n).toString()
  );
}
function m(e, t, n) {
  return t || `${f(e)}?${p(e, n)}`;
}
function h(e, t) {
  let n = l(e);
  if (!n) return ``;
  let r = `${d(n)}embed/error-page/`,
    i = `dsn=${c(n)}`;
  for (let e in t)
    if (e !== `dsn` && e !== `onClose`)
      if (e === `user`) {
        let e = t.user;
        if (!e) continue;
        e.name && (i += `&name=${encodeURIComponent(e.name)}`),
          e.email && (i += `&email=${encodeURIComponent(e.email)}`);
      } else i += `&${encodeURIComponent(e)}=${encodeURIComponent(t[e])}`;
  return `${r}?${i}`;
}
var g = e,
  _ = 0;
function v() {
  return _ > 0;
}
function y() {
  _++,
    setTimeout(() => {
      _--;
    });
}
function b(e, i = {}) {
  function c(e) {
    return typeof e == `function`;
  }
  if (!c(e)) return e;
  try {
    let t = e.__sentry_wrapped__;
    if (t) return typeof t == `function` ? t : e;
    if (s(e)) return e;
  } catch {
    return e;
  }
  let l = function(...n) {
    try {
      let t = n.map(e => b(e, i));
      return e.apply(this, t);
    } catch (e) {
      throw (y(),
      t(t => {
        t.addEventProcessor(
          e => (
            i.mechanism && (a(e, void 0, void 0), r(e, i.mechanism)),
            (e.extra = { ...e.extra, arguments: n }),
            e
          )
        ),
          u(e);
      }),
      e);
    }
  };
  try {
    for (let t in e)
      Object.prototype.hasOwnProperty.call(e, t) && (l[t] = e[t]);
  } catch {}
  o(l, e), n(e, `__sentry_wrapped__`, l);
  try {
    Object.getOwnPropertyDescriptor(l, `name`).configurable &&
      Object.defineProperty(l, `name`, {
        get() {
          return e.name;
        }
      });
  } catch {}
  return l;
}
function x() {
  let e = i(),
    { referrer: t } = g.document || {},
    { userAgent: n } = g.navigator || {};
  return {
    url: e,
    headers: { ...(t && { Referer: t }), ...(n && { "User-Agent": n }) }
  };
}
var S = typeof __SENTRY_DEBUG__ > `u` || __SENTRY_DEBUG__;
export { b as a, v as i, g as n, m as o, x as r, h as s, S as t };
//# sourceMappingURL=debug-build-PgEoS_PE.js.map
