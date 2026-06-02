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
      (e._sentryDebugIds[t] = `56b26a85-7591-4dc1-a623-8107f625782e`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-56b26a85-7591-4dc1-a623-8107f625782e`));
  } catch {}
})();
var e = {
    44: (e, t) => {
      var n = /(\w+)[-_].*/;
      function r(e, t) {
        if (t[e]) return t[e];
        var r = e.match(n);
        if (!r) throw Error(`Can't find lang or lcale with code ` + e);
        return t[r[1]];
      }
      function i(e) {
        return e > 1;
      }
      function a(e) {
        return e !== 1;
      }
      function o(e) {
        return 0;
      }
      var s = {
          ach: { n: 2, f: i },
          af: { n: 2, f: a },
          ak: { n: 2, f: i },
          am: { n: 2, f: i },
          an: { n: 2, f: a },
          ar: {
            n: 6,
            f: function(e) {
              return e === 0
                ? 0
                : e === 1
                ? 1
                : e === 2
                ? 2
                : e % 100 >= 3 && e % 100 <= 10
                ? 3
                : e % 100 >= 11
                ? 4
                : 5;
            }
          },
          arn: { n: 2, f: i },
          ast: { n: 2, f: a },
          ay: { n: 1, f: o },
          az: { n: 2, f: a },
          be: {
            n: 3,
            f: function(e) {
              return e % 10 == 1 && e % 100 != 11
                ? 0
                : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 10 || e % 100 >= 20)
                ? 1
                : 2;
            }
          },
          bg: { n: 2, f: a },
          bn: { n: 2, f: a },
          bo: { n: 1, f: o },
          br: { n: 2, f: i },
          brx: { n: 2, f: a },
          bs: {
            n: 3,
            f: function(e) {
              return e % 10 == 1 && e % 100 != 11
                ? 0
                : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 10 || e % 100 >= 20)
                ? 1
                : 2;
            }
          },
          ca: { n: 2, f: a },
          cgg: { n: 1, f: o },
          cs: {
            n: 3,
            f: function(e) {
              return e === 1 ? 0 : e >= 2 && e <= 4 ? 1 : 2;
            }
          },
          csb: {
            n: 3,
            f: function(e) {
              return e === 1
                ? 0
                : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 10 || e % 100 >= 20)
                ? 1
                : 2;
            }
          },
          cy: {
            n: 4,
            f: function(e) {
              return e === 1 ? 0 : e === 2 ? 1 : e !== 8 && e !== 11 ? 2 : 3;
            }
          },
          da: { n: 2, f: a },
          de: { n: 2, f: a },
          doi: { n: 2, f: a },
          dz: { n: 1, f: o },
          el: { n: 2, f: a },
          en: { n: 2, f: a },
          eo: { n: 2, f: a },
          es: { n: 2, f: a },
          et: { n: 2, f: a },
          eu: { n: 2, f: a },
          fa: { n: 1, f: o },
          ff: { n: 2, f: a },
          fi: { n: 2, f: a },
          fil: { n: 2, f: i },
          fo: { n: 2, f: a },
          fr: {
            n: 2,
            f: function(e) {
              return e <= -2 || e >= 2;
            }
          },
          fur: { n: 2, f: a },
          fy: { n: 2, f: a },
          ga: {
            n: 5,
            f: function(e) {
              return e === 1 ? 0 : e === 2 ? 1 : e < 7 ? 2 : e < 11 ? 3 : 4;
            }
          },
          gd: {
            n: 4,
            f: function(e) {
              return e === 1 || e === 11
                ? 0
                : e === 2 || e === 12
                ? 1
                : e > 2 && e < 20
                ? 2
                : 3;
            }
          },
          gl: { n: 2, f: a },
          gu: { n: 2, f: a },
          gun: { n: 2, f: i },
          ha: { n: 2, f: a },
          he: { n: 2, f: a },
          hi: { n: 2, f: a },
          hne: { n: 2, f: a },
          hr: {
            n: 3,
            f: function(e) {
              return e % 10 == 1 && e % 100 != 11
                ? 0
                : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 10 || e % 100 >= 20)
                ? 1
                : 2;
            }
          },
          hu: { n: 2, f: a },
          hy: { n: 2, f: a },
          id: { n: 1, f: o },
          is: {
            n: 2,
            f: function(e) {
              return e % 10 != 1 || e % 100 == 11;
            }
          },
          it: { n: 2, f: a },
          ja: { n: 1, f: o },
          jbo: { n: 1, f: o },
          jv: {
            n: 2,
            f: function(e) {
              return e !== 0;
            }
          },
          ka: { n: 1, f: o },
          kab: { n: 2, f: a },
          kk: { n: 2, f: a },
          km: { n: 1, f: o },
          kn: { n: 2, f: a },
          ko: { n: 1, f: o },
          ku: { n: 2, f: a },
          kw: {
            n: 4,
            f: function(e) {
              return e === 1 ? 0 : e === 2 ? 1 : e === 3 ? 2 : 3;
            }
          },
          ky: { n: 1, f: o },
          lb: { n: 2, f: a },
          ln: { n: 2, f: i },
          lo: { n: 1, f: o },
          lt: {
            n: 3,
            f: function(e) {
              return e % 10 == 1 && e % 100 != 11
                ? 0
                : e % 10 >= 2 && (e % 100 < 10 || e % 100 >= 20)
                ? 1
                : 2;
            }
          },
          lv: {
            n: 3,
            f: function(e) {
              return e % 10 == 1 && e % 100 != 11 ? 0 : e === 0 ? 2 : 1;
            }
          },
          mai: { n: 2, f: a },
          mfe: { n: 2, f: i },
          mg: { n: 2, f: i },
          mi: { n: 2, f: i },
          mk: {
            n: 2,
            f: function(e) {
              return e === 1 || e % 10 == 1 ? 0 : 1;
            }
          },
          ml: { n: 2, f: a },
          mn: { n: 2, f: a },
          mni: { n: 2, f: a },
          mnk: {
            n: 3,
            f: function(e) {
              return e === 0 ? 0 : e === 1 ? 1 : 2;
            }
          },
          mr: { n: 2, f: a },
          ms: { n: 1, f: o },
          mt: {
            n: 4,
            f: function(e) {
              return e === 1
                ? 0
                : e === 0 || (e % 100 > 1 && e % 100 < 11)
                ? 1
                : e % 100 > 10 && e % 100 < 20
                ? 2
                : 3;
            }
          },
          my: { n: 1, f: o },
          nah: { n: 2, f: a },
          nap: { n: 2, f: a },
          nb: { n: 2, f: a },
          ne: { n: 2, f: a },
          nl: { n: 2, f: a },
          nn: { n: 2, f: a },
          no: { n: 2, f: a },
          nso: { n: 2, f: a },
          oc: { n: 2, f: i },
          or: { n: 2, f: a },
          pa: { n: 2, f: a },
          pap: { n: 2, f: a },
          pl: {
            n: 3,
            f: function(e) {
              return e === 1
                ? 0
                : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 10 || e % 100 >= 20)
                ? 1
                : 2;
            }
          },
          pms: { n: 2, f: a },
          ps: { n: 2, f: a },
          pt: { n: 2, f: a },
          rm: { n: 2, f: a },
          ro: {
            n: 3,
            f: function(e) {
              return e === 1
                ? 0
                : e === 0 || (e % 100 > 0 && e % 100 < 20)
                ? 1
                : 2;
            }
          },
          ru: {
            n: 3,
            f: function(e) {
              return e % 10 == 1 && e % 100 != 11
                ? 0
                : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 10 || e % 100 >= 20)
                ? 1
                : 2;
            }
          },
          rw: { n: 2, f: a },
          sah: { n: 1, f: o },
          sat: { n: 2, f: a },
          sco: { n: 2, f: a },
          sd: { n: 2, f: a },
          se: { n: 2, f: a },
          si: { n: 2, f: a },
          sk: {
            n: 3,
            f: function(e) {
              return e === 1 ? 0 : e >= 2 && e <= 4 ? 1 : 2;
            }
          },
          sl: {
            n: 4,
            f: function(e) {
              return e % 100 == 1
                ? 1
                : e % 100 == 2
                ? 2
                : e % 100 == 3 || e % 100 == 4
                ? 3
                : 0;
            }
          },
          so: { n: 2, f: a },
          son: { n: 2, f: a },
          sq: { n: 2, f: a },
          sr: {
            n: 3,
            f: function(e) {
              return e % 10 == 1 && e % 100 != 11
                ? 0
                : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 10 || e % 100 >= 20)
                ? 1
                : 2;
            }
          },
          su: { n: 1, f: o },
          sv: { n: 2, f: a },
          sw: { n: 2, f: a },
          ta: { n: 2, f: a },
          te: { n: 2, f: a },
          tg: { n: 2, f: i },
          th: { n: 1, f: o },
          ti: { n: 2, f: i },
          tk: { n: 2, f: a },
          tr: { n: 2, f: i },
          tt: { n: 1, f: o },
          ug: { n: 1, f: o },
          uk: {
            n: 3,
            f: function(e) {
              return e % 10 == 1 && e % 100 != 11
                ? 0
                : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 10 || e % 100 >= 20)
                ? 1
                : 2;
            }
          },
          ur: { n: 2, f: a },
          uz: { n: 2, f: i },
          vi: { n: 1, f: o },
          wa: { n: 2, f: i },
          wo: { n: 1, f: o },
          yo: { n: 2, f: a },
          zh: { n: 1, f: o }
        },
        c = {};
      (t.getNPlurals = function(e) {
        return r(e, s).n;
      }),
        (t.getPluralFunc = function(e) {
          if (c[e]) return c[e];
          var t = r(e, s),
            n = function(e, n) {
              return n[+t.f(e)];
            };
          return (c[e] = n), n;
        });
    },
    429: (e, t, n) => {
      e.exports = n(44);
    }
  },
  t = {};
function n(r) {
  var i = t[r];
  if (i !== void 0) return i.exports;
  var a = (t[r] = { exports: {} });
  return e[r](a, a.exports, n), a.exports;
}
(n.d = (e, t) => {
  for (var r in t)
    n.o(t, r) &&
      !n.o(e, r) &&
      Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
}),
  (n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t));
var r = {};
(() => {
  function e(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var r = Object.getOwnPropertySymbols(e);
      t &&
        (r = r.filter(function(t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        })),
        n.push.apply(n, r);
    }
    return n;
  }
  function t(t) {
    for (var n = 1; n < arguments.length; n++) {
      var r = arguments[n] == null ? {} : arguments[n];
      n % 2
        ? e(Object(r), !0).forEach(function(e) {
            i(t, e, r[e]);
          })
        : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r))
        : e(Object(r)).forEach(function(e) {
            Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e));
          });
    }
    return t;
  }
  function i(e, t, n) {
    return (
      (t = (function(e) {
        var t = (function(e, t) {
          if (typeof e != `object` || !e) return e;
          var n = e[Symbol.toPrimitive];
          if (n !== void 0) {
            var r = n.call(e, `string`);
            if (typeof r != `object`) return r;
            throw TypeError(`@@toPrimitive must return a primitive value.`);
          }
          return String(e);
        })(e);
        return typeof t == `symbol` ? t : String(t);
      })(t)) in e
        ? Object.defineProperty(e, t, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
          })
        : (e[t] = n),
      e
    );
  }
  n.d(r, {
    _y: () => T,
    Fi: () => A,
    _: () => N,
    b4: () => P,
    c: () => M,
    ih: () => F,
    jt: () => I,
    Ps: () => k,
    qP: () => L,
    Sp: () => R,
    GO: () => z,
    t: () => B,
    bU: () => V,
    nt: () => H
  });
  let a = (function e(n) {
    return (r.withOptions = r => e(t(t({}, n), r))), r;
    function r(e, ...t) {
      let r = typeof e == `string` ? [e] : e.raw,
        { escapeSpecialCharacters: i = Array.isArray(e) } = n,
        a = ``;
      for (let e = 0; e < r.length; e++) {
        let n = r[e];
        i &&
          (n = n
            .replace(/\\\n[ \t]*/g, ``)
            .replace(/\\`/g, "`")
            .replace(/\\\$/g, `$`)
            .replace(/\\{/g, `{`)),
          (a += n),
          e < t.length && (a += t[e]);
      }
      let o = a.split(`
`),
        s = null;
      for (let e of o) {
        let t = e.match(/^(\s+)\S+/);
        if (t) {
          let e = t[1].length;
          s = s ? Math.min(s, e) : e;
        }
      }
      if (s !== null) {
        let e = s;
        a = o.map(t => (t[0] === ` ` || t[0] === `	` ? t.slice(e) : t)).join(`
`);
      }
      return a.trim().replace(
        /\\n/g,
        `
`
      );
    }
  })({});
  var o,
    s = n(429),
    c = (e, t) => {
      for (var n = [], r = t.length, i = e.length, a = 0; a < i; a++) {
        var o = a < r ? `\${${a}}` : ``;
        n.push(e[a] + o);
      }
      return n.join(``);
    },
    l = () => ({
      values: [],
      index: -1,
      toString() {
        return (
          (this.index = (this.index + 1) % this.values.length),
          this.values[this.index].toString()
        );
      }
    }),
    u = e => e.replace(/\s/g, ``),
    d = {},
    f =
      ((o = e => RegExp(`\\\$\\{(?:[\\s]+?|\\s?)${e}(?:[\\s]+?|\\s?)}`)),
      e => (d[e] || (d[e] = o(e)), d[e])),
    p = (e, t) => t.reduce((e, t, n) => e.replace(f(String(n)), String(t)), e),
    m = (e, t) => {
      var n = t.length - 1;
      return e.reduce((e, r, i) => e + r + (i <= n ? t[i] : ``), ``);
    },
    h = {},
    g = /\splural ?=?([\s\S]*);?/,
    _ = /\$\{\s*([.\w+\[\]])*\s*\}/g;
  function v(e) {
    var t = [];
    for (var [n] of Object.entries(e)) e.hasOwnProperty(n) && t.push(n);
    return t;
  }
  function y(e, t) {
    return e.replace(_, e => `\${${t[u(e)]}}`);
  }
  function b(e) {
    var t = {},
      n = e.match(_);
    if (!n) return null;
    for (var r = 0; r < n.length; r++) {
      var i = u(n[r]);
      (t[i] = t[i] || l()), t[i].values.push(r);
    }
    return t;
  }
  function x(e) {
    var t = b(e.msgid);
    if (!t) return e;
    var n = { msgid: y(e.msgid, t), msgstr: [] };
    e.msgid_plural && (n.msgid_plural = y(e.msgid_plural, t));
    for (var r = e.msgstr, i = 0; i < r.length; i++) n.msgstr.push(y(r[i], t));
    return (n.comments = e.comments), n;
  }
  function S(e, t) {
    var n = b(e);
    return n ? [y(e, n), t.map(e => y(e, n))] : [e, t];
  }
  class C {
    constructor() {
      var e = this,
        t,
        n = {
          locales: {},
          currentLocales: [],
          currentLocale: `en`,
          dedent: !0,
          defaultLang: `en`
        };
      (t = (function(e) {
        var t = (function(e, t) {
          if (typeof e != `object` || !e) return e;
          var n = e[Symbol.toPrimitive];
          if (n !== void 0) {
            var r = n.call(e, `string`);
            if (typeof r != `object`) return r;
            throw TypeError(`@@toPrimitive must return a primitive value.`);
          }
          return String(e);
        })(e);
        return typeof t == `symbol` ? t : String(t);
      })((t = `config`))) in e
        ? Object.defineProperty(e, t, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
          })
        : (e[t] = n);
    }
    addLocale(e, t) {
      var n;
      if (`translations` in t)
        n = (function(e) {
          for (var t = {}, n = v(e.translations), r = 0; r < n.length; r++) {
            for (
              var i = n[r], a = e.translations[i], o = {}, s = v(a), c = 0;
              c < s.length;
              c++
            ) {
              var l = x(a[s[c]]);
              o[l.msgid] = l;
            }
            t[i] = o;
          }
          return (e.translations = t), e;
        })(t);
      else {
        if (!t.contexts) throw Error(`Invalid locale data format`);
        n = (function(e) {
          for (var t = {}, n = v(e.contexts), r = 0; r < n.length; r++) {
            for (
              var i = n[r], a = {}, o = v(e.contexts[i]), s = 0;
              s < o.length;
              s++
            ) {
              var c = o[s],
                l = e.contexts[i][c],
                [u, d] = S(c, l);
              a[u] = d;
            }
            t[i] = a;
          }
          return (e.contexts = t), e;
        })(t);
      }
      this.config.locales[e] = n;
    }
    setCurrentLocale(e) {
      this.config.currentLocale = e;
    }
    setDedent(e) {
      this.config.dedent = e;
    }
    setCurrentLocales(e) {
      this.config.currentLocales = e;
    }
    getAvailLocales() {
      return this.config.locales;
    }
    getCurrentLocales() {
      return this.config.currentLocales.map(e =>
        typeof e == `string` ? e : e()
      );
    }
    getCurrentLocale() {
      return typeof this.config.currentLocale == `string`
        ? this.config.currentLocale
        : this.config.currentLocale();
    }
    isDedent() {
      return this.config.dedent;
    }
    setDefaultLang(e) {
      this.config.defaultLang = e;
    }
    getDefaultPluralFn() {
      return (0, s.getPluralFunc)(this.config.defaultLang);
    }
    getDefaultPluralFormsCount() {
      return (0, s.getNPlurals)(this.config.defaultLang);
    }
    getCurrentLocaleHeaders() {
      var e = this.getCurrentLocale();
      return this.config.locales[e].headers;
    }
  }
  function w(e, t, n) {
    return (
      (t = (function(e) {
        var t = (function(e, t) {
          if (typeof e != `object` || !e) return e;
          var n = e[Symbol.toPrimitive];
          if (n !== void 0) {
            var r = n.call(e, `string`);
            if (typeof r != `object`) return r;
            throw TypeError(`@@toPrimitive must return a primitive value.`);
          }
          return String(e);
        })(e);
        return typeof t == `symbol` ? t : String(t);
      })(t)) in e
        ? Object.defineProperty(e, t, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
          })
        : (e[t] = n),
      e
    );
  }
  class T {
    constructor(e) {
      (this.context = e), (this.getContext = this.getContext);
    }
    getContext() {
      return this.context;
    }
  }
  function E(e) {
    if (!e) return !1;
    for (var t = 0; t < e.length; t++) if (!e[t].length) return !1;
    return !0;
  }
  var D = /(\${\s*\d+\s*})/g,
    O = /\${\s*(\d+)\s*}/;
  function k(e) {
    if (e && `reduce` in e) {
      var t = [...arguments].slice(1),
        n = new String(m(e, t));
      return (n._strs = e), (n._exprs = t), n;
    }
    return e;
  }
  class A {
    constructor() {
      var e = this,
        { config: t, context: n } =
          arguments.length > 0 && arguments[0] !== void 0
            ? arguments[0]
            : { config: new C(), context: new T(``) };
      w(this, `maybeDedent`, e => {
        return this.conf.isDedent()
          ? typeof (t = e) != `string` ||
            t.indexOf(`
`) === -1
            ? t
            : a(t)
          : e;
        var t;
      }),
        w(this, `findTransObj`, (e, t, n) => {
          var r,
            i = this.conf.getAvailLocales()[e];
          if (!i) return null;
          if (`translations` in i) {
            var a = i.translations[n] || i.translations[``],
              o = a && a[t];
            if (
              o &&
              (!(r = o) || !r.comments || r.comments.flag !== `fuzzy`) &&
              E(o.msgstr)
            )
              return o.msgstr;
          }
          if (`contexts` in i) {
            var s = i.contexts[n] || i.contexts[``],
              c = s && s[t];
            if (c && E(c)) return c;
          }
          return null;
        }),
        w(this, `findTranslation`, (e, t) => {
          var n = this.conf.getCurrentLocales();
          if (n.length)
            for (var r = 0; r < n.length; r++) {
              var i = this.findTransObj(n[r], e, t);
              if (i) return this.conf.setCurrentLocale(n[r]), i;
            }
          return this.findTransObj(this.conf.getCurrentLocale(), e, t);
        }),
        w(this, `setDefaultLang`, e => {
          this.conf.setDefaultLang(e);
        }),
        w(this, `useLocales`, e => {
          this.conf.setCurrentLocales(e);
        }),
        w(this, `setDedent`, e => {
          this.conf.setDedent(!!e);
        }),
        w(this, `useLocale`, e => {
          this.conf.setCurrentLocale(e);
        }),
        w(this, `addLocale`, (e, t) => {
          this.conf.addLocale(e, t);
        }),
        w(this, `t`, function(t) {
          var n = t;
          if (t && `reduce` in t) {
            var r = [...arguments].slice(1),
              i = e.maybeDedent(c(t, r)),
              a = e.ctx.getContext(),
              o = e.findTranslation(i, a);
            n = o ? p(o[0], r) : m(t, r);
          }
          return n;
        }),
        w(this, `jt`, function(t) {
          var n = [...arguments].slice(1);
          if (t && `reduce` in t) {
            var r = e.maybeDedent(c(t, n)),
              i = e.ctx.getContext(),
              a = e.findTranslation(r, i);
            return a
              ? a[0].split(D).map(e => {
                  var t = e.match(O);
                  return t ? n[+t[1]] : e;
                })
              : ((e, t) =>
                  e.reduce(
                    (e, n, r) =>
                      t[r] === void 0 ? e.concat(n) : e.concat(n, t[r]),
                    []
                  ))(t, n);
          }
          return t;
        }),
        w(this, `ngettext`, function() {
          var t = [...arguments],
            n = e.maybeDedent(c(t[0]._strs, t[0]._exprs)),
            r = t[t.length - 1],
            i = t.slice(1, -1);
          i.unshift(t[0].toString());
          var a = e.findTranslation(n, e.ctx.getContext());
          return a
            ? p(
                (function(e) {
                  var t = e.getCurrentLocaleHeaders(),
                    n = t.language || t.Language;
                  return n
                    ? (0, s.getPluralFunc)(n)
                    : (function(e) {
                        var t = h[e];
                        return (
                          t ||
                            ((t = Function(
                              `n`,
                              `args`,
                              (function(e) {
                                return `return args[+ (${e})];`;
                              })(e)
                            )),
                            (h[e] = t)),
                          t
                        );
                      })(
                        (function(e) {
                          var t = e[`plural-forms`] || e[`Plural-Forms`];
                          if (!t)
                            throw Error(
                              `po. data should include "language" or "plural-form" header for ngettext`
                            );
                          var n = g.exec(t)?.[1] || [];
                          return (
                            n[n.length - 1] === `;` && (n = n.slice(0, -1)), n
                          );
                        })(t)
                      );
                })(e.conf)(r, a) || ``,
                t[0]._exprs
              )
            : e.conf.getDefaultPluralFn()(r, i);
        }),
        w(this, `gettext`, e => {
          var t = this.ctx.getContext(),
            n = this.findTranslation(e, t);
          return n ? n[0] : e;
        }),
        w(this, `_`, this.gettext),
        w(
          this,
          `copyWithNewContext`,
          e => new A({ config: this.conf, context: new T(e) })
        ),
        w(this, `c`, e => {
          var t = this.copyWithNewContext(e);
          return { t: t.t, jt: t.jt, gettext: t.gettext, ngettext: t.ngettext };
        }),
        (this.conf = t),
        (this.ctx = n || new T(``));
    }
  }
  var j = new A(),
    M = j.c,
    N = j._,
    P = j.addLocale,
    F = j.gettext,
    I = j.jt,
    L = j.ngettext,
    R = j.setDedent,
    z = j.setDefaultLang,
    B = j.t,
    V = j.useLocale,
    H = j.useLocales;
})(),
  r._y,
  r.Fi,
  r._;
var i = r.b4,
  a = r.c;
r.ih;
var o = r.jt,
  s = r.Ps,
  c = r.qP;
r.Sp, r.GO;
var l = r.t,
  u = r.bU;
r.nt;
export { s as a, c as i, o as n, u as o, l as r, a as s, i as t };
//# sourceMappingURL=ttag.esm.min-D4iy0mRP.js.map
