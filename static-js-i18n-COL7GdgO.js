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
      (e._sentryDebugIds[t] = `586179fd-ec38-4bc0-8cbc-3fa07cd69955`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-586179fd-ec38-4bc0-8cbc-3fa07cd69955`));
  } catch {}
})();
import { t as e } from "./i18next-DcwcU1eN.js";
import { t } from "./initReactI18next-BcCjDLaH.js";
var n = [];
n.forEach, n.slice;
var r = [`__proto__`, `constructor`, `prototype`];
function i(e) {
  return !(
    typeof e != `string` ||
    e.length === 0 ||
    e.length > 128 ||
    r.indexOf(e) > -1 ||
    e.indexOf(`..`) > -1 ||
    e.indexOf(`\\`) > -1 ||
    /[?#%\s@]/.test(e) ||
    /[\x00-\x1F\x7F]/.test(e)
  );
}
function a(e) {
  return !(!i(e) || e.indexOf(`/`) > -1);
}
function o(e) {
  return i(e);
}
var s = { lng: a, ns: o };
function c(e) {
  return typeof e == `string` ? e.replace(/[\r\n\x00-\x1F\x7F]/g, ` `) : e;
}
function l(e) {
  if (typeof e != `string` || e.length === 0) return e;
  try {
    let t = new URL(e);
    return t.username || t.password
      ? ((t.username = ``), (t.password = ``), t.toString())
      : e;
  } catch {
    return e.replace(/(\/\/)[^/@\s]+@/g, `$1`);
  }
}
function u() {
  return (
    typeof XMLHttpRequest == `function` || typeof XMLHttpRequest == `object`
  );
}
function d(e) {
  return !!e && typeof e.then == `function`;
}
function f(e) {
  return d(e) ? e : Promise.resolve(e);
}
var p = /\{\{(.+?)\}\}/g;
function m(e, t) {
  let n = !1,
    i = e.replace(p, (e, i) => {
      let o = i.trim();
      if (r.indexOf(o) > -1) return e;
      let c = t[o];
      if (c == null) return e;
      let l = s[o] || a,
        u = String(c).split(`+`);
      for (let t of u) if (!l(t)) return (n = !0), e;
      return u.join(`+`);
    });
  return n ? null : i;
}
var h =
    typeof globalThis < `u`
      ? globalThis
      : typeof global < `u`
      ? global
      : typeof window < `u`
      ? window
      : void 0,
  g;
typeof fetch == `function`
  ? (g = fetch)
  : h && typeof h.fetch == `function` && (g = h.fetch);
var _ = u() && h ? h.XMLHttpRequest : void 0,
  v = typeof ActiveXObject == `function` && h ? h.ActiveXObject : void 0,
  y = [`__proto__`, `constructor`, `prototype`],
  b = (e, t) => {
    if (t && typeof t == `object`) {
      let n = ``;
      for (let e of Object.keys(t))
        y.indexOf(e) > -1 ||
          (n += `&` + encodeURIComponent(e) + `=` + encodeURIComponent(t[e]));
      if (!n) return e;
      e = e + (e.indexOf(`?`) === -1 ? `?` : `&`) + n.slice(1);
    }
    return e;
  },
  x = (e, t, n, r) => {
    let i = e => {
      if (!e.ok) return n(e.statusText || `Error`, { status: e.status });
      e.text()
        .then(t => {
          n(null, { status: e.status, data: t });
        })
        .catch(n);
    };
    if (r) {
      let a = r(e, t);
      if (a instanceof Promise) {
        a.then(i).catch(n);
        return;
      }
    }
    typeof fetch == `function`
      ? fetch(e, t)
          .then(i)
          .catch(n)
      : g(e, t)
          .then(i)
          .catch(n);
  },
  S = (e, t, n, r) => {
    e.queryStringParams && (t = b(t, e.queryStringParams));
    let i = {
      ...(typeof e.customHeaders == `function`
        ? e.customHeaders()
        : e.customHeaders)
    };
    typeof window > `u` &&
      typeof global < `u` &&
      global.process !== void 0 &&
      global.process.versions &&
      global.process.versions.node &&
      (i[
        `User-Agent`
      ] = `i18next-http-backend (node/${global.process.version}; ${global.process.platform} ${global.process.arch})`),
      n && (i[`Content-Type`] = `application/json`);
    let a =
        typeof e.requestOptions == `function`
          ? e.requestOptions(n)
          : e.requestOptions,
      o = {
        method: n ? `POST` : `GET`,
        body: n ? e.stringify(n) : void 0,
        headers: i,
        ...(e._omitFetchOptions ? {} : a)
      },
      s =
        typeof e.alternateFetch == `function` && e.alternateFetch.length >= 1
          ? e.alternateFetch
          : void 0;
    try {
      x(t, o, r, s);
    } catch (n) {
      if (
        !a ||
        Object.keys(a).length === 0 ||
        !n.message ||
        n.message.indexOf(`not implemented`) < 0
      )
        return r(n);
      try {
        Object.keys(a).forEach(e => {
          delete o[e];
        }),
          x(t, o, r, s),
          (e._omitFetchOptions = !0);
      } catch (e) {
        r(e);
      }
    }
  },
  C = (e, t, n, r) => {
    n && typeof n == `object` && (n = b(``, n).slice(1)),
      e.queryStringParams && (t = b(t, e.queryStringParams));
    try {
      let i = _ ? new _() : new v(`MSXML2.XMLHTTP.3.0`);
      i.open(n ? `POST` : `GET`, t, 1),
        e.crossDomain ||
          i.setRequestHeader(`X-Requested-With`, `XMLHttpRequest`),
        (i.withCredentials = !!e.withCredentials),
        n &&
          i.setRequestHeader(
            `Content-Type`,
            `application/x-www-form-urlencoded`
          ),
        i.overrideMimeType && i.overrideMimeType(`application/json`);
      let a = e.customHeaders;
      if (((a = typeof a == `function` ? a() : a), a))
        for (let e of Object.keys(a))
          y.indexOf(e) > -1 || i.setRequestHeader(e, a[e]);
      (i.onreadystatechange = () => {
        i.readyState > 3 &&
          r(i.status >= 400 ? i.statusText : null, {
            status: i.status,
            data: i.responseText
          });
      }),
        i.send(n);
    } catch (e) {
      console && console.log(e);
    }
  },
  w = (e, t, n, r) => {
    if (
      (typeof n == `function` && ((r = n), (n = void 0)),
      (r ||= () => {}),
      g && t.indexOf(`file:`) !== 0)
    )
      return S(e, t, n, r);
    if (u() || typeof ActiveXObject == `function`) return C(e, t, n, r);
    r(Error(`No fetch and no xhr implementation found!`));
  },
  T = () => ({
    loadPath: `/locales/{{lng}}/{{ns}}.json`,
    addPath: `/locales/add/{{lng}}/{{ns}}`,
    parse: e => JSON.parse(e),
    stringify: JSON.stringify,
    parsePayload: (e, t, n) => ({ [t]: n || `` }),
    parseLoadPayload: (e, t) => void 0,
    request: w,
    reloadInterval: typeof window < `u` ? !1 : 3600 * 1e3,
    customHeaders: {},
    queryStringParams: {},
    crossDomain: !1,
    withCredentials: !1,
    overrideMimeType: !1,
    requestOptions: {
      mode: `cors`,
      credentials: `same-origin`,
      cache: `default`
    }
  }),
  E = class {
    constructor(e, t = {}, n = {}) {
      (this.services = e),
        (this.options = t),
        (this.allOptions = n),
        (this.type = `backend`),
        this.init(e, t, n);
    }
    init(e, t = {}, n = {}) {
      if (
        ((this.services = e),
        (this.options = { ...T(), ...(this.options || {}), ...t }),
        (this.allOptions = n),
        this.services && this.options.reloadInterval)
      ) {
        let e = setInterval(() => this.reload(), this.options.reloadInterval);
        typeof e == `object` && typeof e.unref == `function` && e.unref();
      }
    }
    readMulti(e, t, n) {
      this._readAny(e, e, t, t, n);
    }
    read(e, t, n) {
      this._readAny([e], e, [t], t, n);
    }
    _readAny(e, t, n, r, i) {
      let a = this.options.loadPath;
      typeof this.options.loadPath == `function` &&
        (a = this.options.loadPath(e, n)),
        (a = f(a)),
        a.then(a => {
          if (!a) return i(null, {});
          let o = m(a, { lng: e.join(`+`), ns: n.join(`+`) });
          if (o == null) {
            let t = e.map(c).join(`, `),
              r = n.map(c).join(`, `);
            return i(
              Error(
                `i18next-http-backend: unsafe lng/ns value — refusing to build request URL for languages=[` +
                  t +
                  `] namespaces=[` +
                  r +
                  `]`
              ),
              !1
            );
          }
          this.loadUrl(o, i, t, r);
        });
    }
    loadUrl(e, t, n, r) {
      let i = typeof n == `string` ? [n] : n,
        a = typeof r == `string` ? [r] : r,
        o = this.options.parseLoadPayload(i, a),
        s = c(l(e));
      this.options.request(this.options, e, o, (e, i) => {
        if (i && ((i.status >= 500 && i.status < 600) || !i.status))
          return t(`failed loading ` + s + `; status code: ` + i.status, !0);
        if (i && i.status >= 400 && i.status < 500)
          return t(`failed loading ` + s + `; status code: ` + i.status, !1);
        if (!i && e && e.message) {
          let n = e.message.toLowerCase();
          if (
            [`failed`, `fetch`, `network`, `load`].find(e => n.indexOf(e) > -1)
          )
            return t(`failed loading ` + s + `: ` + c(e.message), !0);
        }
        if (e) return t(e, !1);
        let a, o;
        try {
          a =
            typeof i.data == `string`
              ? this.options.parse(i.data, n, r)
              : i.data;
        } catch {
          o = `failed parsing ` + s + ` to json`;
        }
        if (o) return t(o, !1);
        t(null, a);
      });
    }
    create(e, t, n, r, i) {
      if (!this.options.addPath) return;
      typeof e == `string` && (e = [e]);
      let a = this.options.parsePayload(t, n, r),
        o = 0,
        s = [],
        c = [];
      e.forEach(n => {
        let r = this.options.addPath;
        typeof this.options.addPath == `function` &&
          (r = this.options.addPath(n, t));
        let l = m(r, { lng: n, ns: t });
        if (l == null) {
          (o += 1), i && o === e.length && i(s, c);
          return;
        }
        this.options.request(this.options, l, a, (t, n) => {
          (o += 1),
            s.push(t),
            c.push(n),
            o === e.length && typeof i == `function` && i(s, c);
        });
      });
    }
    reload() {
      let { backendConnector: e, languageUtils: t, logger: n } = this.services,
        r = e.language;
      if (r && r.toLowerCase() === `cimode`) return;
      let i = [],
        a = e => {
          t.toResolveHierarchy(e).forEach(e => {
            i.indexOf(e) < 0 && i.push(e);
          });
        };
      a(r),
        this.allOptions.preload && this.allOptions.preload.forEach(e => a(e)),
        i.forEach(t => {
          this.allOptions.ns.forEach(r => {
            e.read(t, r, `read`, null, null, (i, a) => {
              i && n.warn(`loading namespace ${r} for language ${t} failed`, i),
                !i && a && n.log(`loaded namespace ${r} for language ${t}`, a),
                e.loaded(`${t}|${r}`, i, a);
            });
          });
        });
    }
  };
E.type = `backend`;
function D() {
  return typeof window > `u`
    ? `http://localhost:3000/locales/{{lng}}/{{ns}}.json`
    : `/locales/{{lng}}/{{ns}}.json`;
}
async function O(n) {
  return await e
    .use(E)
    .use(t)
    .init({
      lng: n,
      fallbackLng: `en`,
      supportedLngs: [`en`, `ja-JP`, `zh-Hant-TW`],
      interpolation: { escapeValue: !1 },
      keySeparator: !1,
      nsSeparator: `|`,
      defaultNS: `translation`,
      backend: { loadPath: D() },
      returnEmptyString: !1,
      react: { transKeepBasicHtmlNodesFor: [`wbr`, `br`, `strong`, `em`] }
    });
}
function k(e, t) {
  return e;
}
export { k as n, O as t };
//# sourceMappingURL=i18n-COL7GdgO.js.map
