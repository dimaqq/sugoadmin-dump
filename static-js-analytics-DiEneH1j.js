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
      (e._sentryDebugIds[t] = `3d90b272-99c6-4ffb-94d3-ad953718f2af`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-3d90b272-99c6-4ffb-94d3-ad953718f2af`));
  } catch {}
})();
import { a as e, d as t, o as n, s as r } from "./const-CEI1nPIs.js";
var i = typeof window < `u` ? window : void 0,
  a = typeof globalThis < `u` ? globalThis : i;
typeof self > `u` && (a.self = a),
  typeof File > `u` && (a.File = function() {});
var o = a?.navigator,
  s = a?.document,
  c = a?.location,
  l = a?.fetch,
  u =
    a != null && a.XMLHttpRequest && `withCredentials` in new a.XMLHttpRequest()
      ? a.XMLHttpRequest
      : void 0,
  d = a?.AbortController,
  f = a?.CompressionStream,
  p = o?.userAgent,
  m = i ?? {},
  h = `1.373.5`,
  g = { DEBUG: !1, LIB_VERSION: h, LIB_NAME: `web`, JS_SDK_VERSION: h };
function _(e, t, n, r, i, a, o) {
  try {
    var s = e[a](o),
      c = s.value;
  } catch (e) {
    n(e);
    return;
  }
  s.done ? t(c) : Promise.resolve(c).then(r, i);
}
function v(e) {
  return function() {
    var t = this,
      n = arguments;
    return new Promise(function(r, i) {
      var a = e.apply(t, n);
      function o(e) {
        _(a, r, i, o, s, `next`, e);
      }
      function s(e) {
        _(a, r, i, o, s, `throw`, e);
      }
      o(void 0);
    });
  };
}
function y() {
  return (
    (y = Object.assign
      ? Object.assign.bind()
      : function(e) {
          for (var t = 1; arguments.length > t; t++) {
            var n = arguments[t];
            for (var r in n) ({}.hasOwnProperty.call(n, r) && (e[r] = n[r]));
          }
          return e;
        }),
    y.apply(null, arguments)
  );
}
function b(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var x,
  S = (function(e) {
    return (e.GZipJS = `gzip-js`), (e.Base64 = `base64`), e;
  })({}),
  C = [
    `$snapshot`,
    `$pageview`,
    `$pageleave`,
    `$set`,
    `survey dismissed`,
    `survey sent`,
    `survey shown`,
    `$identify`,
    `$groupidentify`,
    `$create_alias`,
    `$$client_ingestion_warning`,
    `$web_experiment_applied`,
    `$feature_enrollment_update`,
    `$feature_flag_called`
  ],
  w = `NativeGzipValidationError`,
  ee = e => e.length >= 2 && e[0] === 31 && e[1] === 139,
  T = e =>
    !(!e || typeof e != `object`) &&
    (`name` in e ? String(e.name) : ``) === `NotReadableError`,
  te = e => {
    var t = Error(`Native gzip produced invalid output: ` + e);
    throw ((t.name = w), t);
  },
  E = (function() {
    var e = v(function*(e, t) {
      18 > e.size && te(`too-short`);
      var n = new Uint8Array(yield e.slice(0, 10).arrayBuffer());
      (ee(n) && n[2] === 8) || te(`invalid-header`);
      var r = new DataView(yield e.slice(e.size - 8).arrayBuffer());
      r.getUint32(0, !0) !==
        (e => {
          for (
            var t = (() => {
                if (x) return x;
                x = [];
                for (var e = 0; 256 > e; e++) {
                  for (var t = e, n = 0; 8 > n; n++)
                    t = 1 & t ? 3988292384 ^ (t >>> 1) : t >>> 1;
                  x[e] = t >>> 0;
                }
                return x;
              })(),
              n = 4294967295,
              r = 0;
            e.length > r;
            r++
          )
            n = t[255 & (n ^ e[r])] ^ (n >>> 8);
          return (4294967295 ^ n) >>> 0;
        })(t) && te(`invalid-crc`);
      var i = t.length >>> 0;
      r.getUint32(4, !0) !== i && te(`invalid-size`);
    });
    return function(t, n) {
      return e.apply(this, arguments);
    };
  })();
function ne() {
  return (
    (ne = v(function*(e, t, n) {
      t === void 0 && (t = !0);
      try {
        var r = new TextEncoder().encode(e),
          i = new CompressionStream(`gzip`),
          a = i.writable.getWriter(),
          o = a
            .write(r)
            .then(() => a.close())
            .catch(
              (function() {
                var e = v(function*(e) {
                  try {
                    yield a.abort(e);
                  } catch {}
                  throw e;
                });
                return function(t) {
                  return e.apply(this, arguments);
                };
              })()
            ),
          s = new Response(i.readable).blob(),
          [c] = yield Promise.all([s, o]);
        return yield E(c, r), c;
      } catch (e) {
        if (n != null && n.rethrow) throw e;
        return t && console.error(`Failed to gzip compress data`, e), null;
      }
    })),
    ne.apply(this, arguments)
  );
}
var D = `amazonbot,amazonproductbot,app.hypefactors.com,applebot,archive.org_bot,awariobot,backlinksextendedbot,baiduspider,bingbot,bingpreview,chrome-lighthouse,dataforseobot,deepscan,duckduckbot,facebookexternal,facebookcatalog,http://yandex.com/bots,hubspot,ia_archiver,leikibot,linkedinbot,meta-externalagent,mj12bot,msnbot,nessus,petalbot,pinterest,prerender,rogerbot,screaming frog,sebot-wa,sitebulb,slackbot,slurp,trendictionbot,turnitin,twitterbot,vercel-screenshot,vercelbot,yahoo! slurp,yandexbot,zoombot,bot.htm,bot.php,(bot;,bot/,crawler,ahrefsbot,ahrefssiteaudit,semrushbot,siteauditbot,splitsignalbot,gptbot,oai-searchbot,chatgpt-user,perplexitybot,better uptime bot,sentryuptimebot,uptimerobot,headlesschrome,cypress,google-hoteladsverifier,adsbot-google,apis-google,duplexweb-google,feedfetcher-google,google favicon,google web preview,google-read-aloud,googlebot,googleother,google-cloudvertexbot,googleweblight,mediapartners-google,storebot-google,google-inspectiontool,bytespider`.split(
    `,`
  ),
  re = function(e, t) {
    if ((t === void 0 && (t = []), !e)) return !1;
    var n = e.toLowerCase();
    return D.concat(t).some(e => {
      var t = e.toLowerCase();
      return n.indexOf(t) !== -1;
    });
  };
function O(e, t) {
  return e.indexOf(t) !== -1;
}
var k = function(e) {
    return e.trim();
  },
  A = function(e) {
    return e.replace(/^\$/, ``);
  },
  ie = Object.prototype,
  ae = ie.hasOwnProperty,
  j = ie.toString,
  M =
    Array.isArray ||
    function(e) {
      return j.call(e) === `[object Array]`;
    },
  N = e => typeof e == `function`,
  P = e => e === Object(e) && !M(e),
  F = e => {
    if (P(e)) {
      for (var t in e) if (ae.call(e, t)) return !1;
      return !0;
    }
    return !1;
  },
  I = e => e === void 0,
  L = e => j.call(e) == `[object String]`,
  oe = e => L(e) && e.trim().length === 0,
  se = e => e === null,
  R = e => I(e) || se(e),
  z = e => j.call(e) == `[object Number]` && e == e,
  ce = e => z(e) && e > 0,
  le = e => j.call(e) === `[object Boolean]`,
  ue = e => e instanceof FormData,
  de = e => O(C, e);
function fe(e) {
  return typeof e != `object` || !e;
}
function pe(e, t) {
  return {}.toString.call(e) === `[object ` + t + `]`;
}
function me(e) {
  return (
    typeof Event < `u` &&
    (function(e, t) {
      try {
        return e instanceof t;
      } catch {
        return !1;
      }
    })(e, Event)
  );
}
var he = [!0, `true`, 1, `1`, `yes`],
  ge = e => O(he, e),
  _e = [!1, `false`, 0, `0`, `no`];
function ve(e, t, n, r, i) {
  return (
    t > n && (r.warn(`min cannot be greater than max.`), (t = n)),
    z(e)
      ? e > n
        ? (r.warn(
            ` cannot be  greater than max: ` + n + `. Using max value instead.`
          ),
          n)
        : t > e
        ? (r.warn(
            ` cannot be less than min: ` + t + `. Using min value instead.`
          ),
          t)
        : e
      : (r.warn(
          ` must be a number. using max or fallback. max: ` +
            n +
            `, fallback: ` +
            i
        ),
        ve(i || n, t, n, r))
  );
}
var ye = class {
    constructor(e) {
      (this.$t = {}),
        (this.zt = e.zt),
        (this.Zt = ve(e.bucketSize, 0, 100, e.Gt)),
        (this.Qt = ve(e.refillRate, 0, this.Zt, e.Gt)),
        (this.Jt = ve(e.refillInterval, 0, 864e5, e.Gt));
    }
    Kt(e, t) {
      var n = Math.floor((t - e.lastAccess) / this.Jt);
      n > 0 &&
        ((e.tokens = Math.min(e.tokens + n * this.Qt, this.Zt)),
        (e.lastAccess += n * this.Jt));
    }
    consumeRateLimit(e) {
      var t,
        n = Date.now(),
        r = String(e),
        i = this.$t[r];
      return (
        i
          ? this.Kt(i, n)
          : (this.$t[r] = i = { tokens: this.Zt, lastAccess: n }),
        i.tokens === 0 ||
          (i.tokens--,
          i.tokens === 0 && ((t = this.zt) == null || t.call(this, e)),
          i.tokens === 0)
      );
    }
    stop() {
      this.$t = {};
    }
  },
  be,
  xe,
  Se,
  B = `Mobile`,
  Ce = `iOS`,
  we = `Android`,
  Te = `Tablet`,
  Ee = we + ` ` + Te,
  De = `iPad`,
  Oe = `Apple`,
  ke = Oe + ` Watch`,
  Ae = `Safari`,
  je = `BlackBerry`,
  Me = `Samsung`,
  Ne = Me + `Browser`,
  Pe = Me + ` Internet`,
  Fe = `Chrome`,
  Ie = Fe + ` OS`,
  Le = Fe + ` ` + Ce,
  Re = `Internet Explorer`,
  ze = Re + ` ` + B,
  Be = `Opera`,
  Ve = Be + ` Mini`,
  He = `Edge`,
  Ue = `Microsoft ` + He,
  We = `Firefox`,
  Ge = We + ` ` + Ce,
  Ke = `Nintendo`,
  qe = `PlayStation`,
  Je = `Xbox`,
  Ye = we + ` ` + B,
  Xe = B + ` ` + Ae,
  Ze = `Windows`,
  Qe = Ze + ` Phone`,
  $e = `Nokia`,
  et = `Ouya`,
  tt = `Generic`,
  nt = tt + ` ` + B.toLowerCase(),
  rt = tt + ` ` + Te.toLowerCase(),
  it = `Konqueror`,
  V = `(\\d+(\\.\\d+)?)`,
  at = RegExp(`Version/` + V),
  ot = new RegExp(Je, `i`),
  st = RegExp(qe + ` \\w+`, `i`),
  ct = RegExp(Ke + ` \\w+`, `i`),
  lt = RegExp(je + `|PlayBook|BB10`, `i`),
  ut = {
    "NT3.51": `NT 3.11`,
    "NT4.0": `NT 4.0`,
    "5.0": `2000`,
    5.1: `XP`,
    5.2: `XP`,
    "6.0": `Vista`,
    6.1: `7`,
    6.2: `8`,
    6.3: `8.1`,
    6.4: `10`,
    "10.0": `10`
  },
  dt = function(e, t) {
    return (
      (t ||= ``),
      O(e, ` OPR/`) && O(e, `Mini`)
        ? Ve
        : O(e, ` OPR/`)
        ? Be
        : lt.test(e)
        ? je
        : O(e, `IE` + B) || O(e, `WPDesktop`)
        ? ze
        : O(e, Ne)
        ? Pe
        : O(e, He) || O(e, `Edg/`)
        ? Ue
        : O(e, `FBIOS`)
        ? `Facebook ` + B
        : O(e, `UCWEB`) || O(e, `UCBrowser`)
        ? `UC Browser`
        : O(e, `CriOS`)
        ? Le
        : O(e, `CrMo`) || O(e, Fe)
        ? Fe
        : O(e, we) && O(e, Ae)
        ? Ye
        : O(e, `FxiOS`)
        ? Ge
        : O(e.toLowerCase(), it.toLowerCase())
        ? it
        : ((e, t) =>
            (t && O(t, Oe)) ||
            (function(e) {
              return O(e, Ae) && !O(e, Fe) && !O(e, we);
            })(e))(e, t)
        ? O(e, B)
          ? Xe
          : Ae
        : O(e, We)
        ? We
        : O(e, `MSIE`) || O(e, `Trident/`)
        ? Re
        : O(e, `Gecko`)
        ? We
        : ``
    );
  },
  ft = {
    [ze]: [RegExp(`rv:` + V)],
    [Ue]: [RegExp(He + `?\\/` + V)],
    [Fe]: [RegExp(`(` + Fe + `|CrMo)\\/` + V)],
    [Le]: [RegExp(`CriOS\\/` + V)],
    "UC Browser": [RegExp(`(UCBrowser|UCWEB)\\/` + V)],
    [Ae]: [at],
    [Xe]: [at],
    [Be]: [RegExp(`(Opera|OPR)\\/` + V)],
    [We]: [RegExp(We + `\\/` + V)],
    [Ge]: [RegExp(`FxiOS\\/` + V)],
    [it]: [RegExp(`Konqueror[:/]?` + V, `i`)],
    [je]: [RegExp(je + ` ` + V), at],
    [Ye]: [RegExp(`android\\s` + V, `i`)],
    [Pe]: [RegExp(Ne + `\\/` + V)],
    [Re]: [RegExp(`(rv:|MSIE )` + V)],
    Mozilla: [RegExp(`rv:` + V)]
  },
  pt = function(e, t) {
    var n = ft[dt(e, t)];
    if (I(n)) return null;
    for (var r = 0; n.length > r; r++) {
      var i = e.match(n[r]);
      if (i) return parseFloat(i[i.length - 2]);
    }
    return null;
  },
  mt = [
    [RegExp(Je + `; ` + Je + ` (.*?)[);]`, `i`), e => [Je, (e && e[1]) || ``]],
    [new RegExp(Ke, `i`), [Ke, ``]],
    [new RegExp(qe, `i`), [qe, ``]],
    [lt, [je, ``]],
    [
      new RegExp(Ze, `i`),
      (e, t) => {
        if (/Phone/.test(t) || /WPDesktop/.test(t)) return [Qe, ``];
        if (new RegExp(B).test(t) && !/IEMobile\b/.test(t))
          return [Ze + ` ` + B, ``];
        var n = /Windows NT ([0-9.]+)/i.exec(t);
        if (n && n[1]) {
          var r = ut[n[1]] || ``;
          return /arm/i.test(t) && (r = `RT`), [Ze, r];
        }
        return [Ze, ``];
      }
    ],
    [
      /((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/,
      e => (e && e[3] ? [Ce, [e[3], e[4], e[5] || `0`].join(`.`)] : [Ce, ``])
    ],
    [
      /(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i,
      e => {
        var t = ``;
        return (
          e && e.length >= 3 && (t = I(e[2]) ? e[3] : e[2]), [`watchOS`, t]
        );
      }
    ],
    [
      RegExp(`(` + we + ` (\\d+)\\.(\\d+)\\.?(\\d+)?|` + we + `)`, `i`),
      e => (e && e[2] ? [we, [e[2], e[3], e[4] || `0`].join(`.`)] : [we, ``])
    ],
    [
      /Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i,
      e => {
        var t = [`Mac OS X`, ``];
        return e && e[1] && (t[1] = [e[1], e[2], e[3] || `0`].join(`.`)), t;
      }
    ],
    [/Mac/i, [`Mac OS X`, ``]],
    [/CrOS/, [Ie, ``]],
    [/Linux|debian/i, [`Linux`, ``]]
  ],
  ht = function(e) {
    return ct.test(e)
      ? Ke
      : st.test(e)
      ? qe
      : ot.test(e)
      ? Je
      : new RegExp(et, `i`).test(e)
      ? et
      : RegExp(`(` + Qe + `|WPDesktop)`, `i`).test(e)
      ? Qe
      : /iPad/.test(e)
      ? De
      : /iPod/.test(e)
      ? `iPod Touch`
      : /iPhone/.test(e)
      ? `iPhone`
      : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(e)
      ? ke
      : lt.test(e)
      ? je
      : /(kobo)\s(ereader|touch)/i.test(e)
      ? `Kobo`
      : new RegExp($e, `i`).test(e)
      ? $e
      : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(e) ||
        /(kf[a-z]+)( bui|\)).+silk\//i.test(e)
      ? `Kindle Fire`
      : /(Android|ZTE)/i.test(e)
      ? (new RegExp(B).test(e) &&
          !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(
            e
          )) ||
        (/pixel[\daxl ]{1,6}/i.test(e) && !/pixel c/i.test(e)) ||
        /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(e) ||
        (/lmy47v/i.test(e) && !/QTAQZ3/i.test(e))
        ? we
        : Ee
      : RegExp(`(pda|` + B + `)`, `i`).test(e)
      ? nt
      : new RegExp(Te, `i`).test(e) && !RegExp(Te + ` pc`, `i`).test(e)
      ? rt
      : ``;
  },
  gt = e => e instanceof Error,
  _t = {
    trace: { text: `TRACE`, number: 1 },
    debug: { text: `DEBUG`, number: 5 },
    info: { text: `INFO`, number: 9 },
    warn: { text: `WARN`, number: 13 },
    error: { text: `ERROR`, number: 17 },
    fatal: { text: `FATAL`, number: 21 }
  },
  vt = _t.info;
function yt(e) {
  if (le(e)) return { boolValue: e };
  if (typeof e == `number`)
    return Number.isFinite(e)
      ? Number.isInteger(e)
        ? { intValue: e }
        : { doubleValue: e }
      : { stringValue: String(e) };
  if (typeof e == `string`) return { stringValue: e };
  if (M(e)) return { arrayValue: { values: e.map(e => yt(e)) } };
  try {
    return { stringValue: JSON.stringify(e) };
  } catch {
    return { stringValue: String(e) };
  }
}
function bt(e) {
  var t = [];
  for (var n in e) {
    var r = e[n];
    se(r) || I(r) || t.push({ key: n, value: yt(r) });
  }
  return t;
}
function xt(e) {
  var t = globalThis._posthogChunkIds;
  if (t) {
    var n = Object.keys(t);
    return (
      (Se && n.length === xe) ||
        ((xe = n.length),
        (Se = n.reduce((n, r) => {
          be ||= {};
          var i = be[r];
          if (i) n[i[0]] = i[1];
          else
            for (var a = e(r), o = a.length - 1; o >= 0; o--) {
              var s = a[o]?.filename,
                c = t[r];
              if (s && c) {
                (n[s] = c), (be[r] = [s, c]);
                break;
              }
            }
          return n;
        }, {}))),
      Se
    );
  }
}
var St = class {
    constructor(e, t, n) {
      n === void 0 && (n = []),
        (this.coercers = e),
        (this.stackParser = t),
        (this.modifiers = n);
    }
    buildFromUnknown(e, t) {
      t === void 0 && (t = {});
      var n = (t && t.mechanism) || { handled: !0, type: `generic` },
        r = this.buildCoercingContext(n, t, 0).apply(e),
        i = this.buildParsingContext(t),
        a = this.parseStacktrace(r, i);
      return {
        $exception_list: this.convertToExceptionList(a, n),
        $exception_level: `error`
      };
    }
    modifyFrames(e) {
      var t = this;
      return v(function*() {
        for (var n of e)
          n.stacktrace &&
            n.stacktrace.frames &&
            M(n.stacktrace.frames) &&
            (n.stacktrace.frames = yield t.applyModifiers(n.stacktrace.frames));
        return e;
      })();
    }
    coerceFallback(e) {
      return {
        type: `Error`,
        value: `Unknown error`,
        stack: e.syntheticException?.stack,
        synthetic: !0
      };
    }
    parseStacktrace(e, t) {
      var n, r;
      return (
        e.cause != null && (n = this.parseStacktrace(e.cause, t)),
        e.stack != `` &&
          e.stack != null &&
          (r = this.applyChunkIds(
            this.stackParser(e.stack, e.synthetic ? t.skipFirstLines : 0),
            t.chunkIdMap
          )),
        y({}, e, { cause: n, stack: r })
      );
    }
    applyChunkIds(e, t) {
      return e.map(e => (e.filename && t && (e.chunk_id = t[e.filename]), e));
    }
    applyCoercers(e, t) {
      for (var n of this.coercers) if (n.match(e)) return n.coerce(e, t);
      return this.coerceFallback(t);
    }
    applyModifiers(e) {
      var t = this;
      return v(function*() {
        var n = e;
        for (var r of t.modifiers) n = yield r(n);
        return n;
      })();
    }
    convertToExceptionList(e, t) {
      var n,
        r,
        i = {
          type: e.type,
          value: e.value,
          mechanism: {
            type: t.type ?? `generic`,
            handled: (n = t.handled) == null || n,
            synthetic: (r = e.synthetic) != null && r
          }
        };
      e.stack && (i.stacktrace = { type: `raw`, frames: e.stack });
      var a = [i];
      return (
        e.cause != null &&
          a.push(
            ...this.convertToExceptionList(e.cause, y({}, t, { handled: !0 }))
          ),
        a
      );
    }
    buildParsingContext(e) {
      return {
        chunkIdMap: xt(this.stackParser),
        skipFirstLines: e.skipFirstLines ?? 1
      };
    }
    buildCoercingContext(e, t, n) {
      n === void 0 && (n = 0);
      var r = (n, r) => {
        if (4 >= r) {
          var i = this.buildCoercingContext(e, t, r);
          return this.applyCoercers(n, i);
        }
      };
      return y({}, t, {
        syntheticException: n == 0 ? t.syntheticException : void 0,
        mechanism: e,
        apply: e => r(e, n),
        next: e => r(e, n + 1)
      });
    }
  },
  Ct = `?`;
function wt(e, t, n, r, i) {
  var a = {
    platform: e,
    filename: t,
    function: n === `<anonymous>` ? Ct : n,
    in_app: !0
  };
  return I(r) || (a.lineno = r), I(i) || (a.colno = i), a;
}
var Tt = (e, t) => {
    var n = e.indexOf(`safari-extension`) !== -1,
      r = e.indexOf(`safari-web-extension`) !== -1;
    return n || r
      ? [
          e.indexOf(`@`) === -1 ? Ct : e.split(`@`)[0],
          n ? `safari-extension:` + t : `safari-web-extension:` + t
        ]
      : [e, t];
  },
  Et = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
  Dt = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
  Ot = /\((\S*)(?::(\d+))(?::(\d+))\)/,
  kt = (e, t) => {
    var n = Et.exec(e);
    if (n) {
      var [, r, i, a] = n;
      return wt(t, r, Ct, +i, +a);
    }
    var o = Dt.exec(e);
    if (o) {
      if (o[2] && o[2].indexOf(`eval`) === 0) {
        var s = Ot.exec(o[2]);
        s && ((o[2] = s[1]), (o[3] = s[2]), (o[4] = s[3]));
      }
      var [c, l] = Tt(o[1] || Ct, o[2]);
      return wt(t, l, c, o[3] ? +o[3] : void 0, o[4] ? +o[4] : void 0);
    }
  },
  At = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
  jt = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
  Mt = (e, t) => {
    var n = At.exec(e);
    if (n) {
      if (n[3] && n[3].indexOf(` > eval`) > -1) {
        var r = jt.exec(n[3]);
        r &&
          ((n[1] = n[1] || `eval`), (n[3] = r[1]), (n[4] = r[2]), (n[5] = ``));
      }
      var i = n[3],
        a = n[1] || Ct;
      return (
        ([a, i] = Tt(a, i)),
        wt(t, i, a, n[4] ? +n[4] : void 0, n[5] ? +n[5] : void 0)
      );
    }
  },
  Nt = /\(error: (.*)\)/,
  Pt = class {
    match(e) {
      return this.isDOMException(e) || this.isDOMError(e);
    }
    coerce(e, t) {
      var n = L(e.stack);
      return {
        type: this.getType(e),
        value: this.getValue(e),
        stack: n ? e.stack : void 0,
        cause: e.cause ? t.next(e.cause) : void 0,
        synthetic: !1
      };
    }
    getType(e) {
      return this.isDOMError(e) ? `DOMError` : `DOMException`;
    }
    getValue(e) {
      var t = e.name || (this.isDOMError(e) ? `DOMError` : `DOMException`);
      return e.message ? t + `: ` + e.message : t;
    }
    isDOMException(e) {
      return pe(e, `DOMException`);
    }
    isDOMError(e) {
      return pe(e, `DOMError`);
    }
  },
  Ft = class {
    match(e) {
      return (e => e instanceof Error)(e);
    }
    coerce(e, t) {
      return {
        type: this.getType(e),
        value: this.getMessage(e, t),
        stack: this.getStack(e),
        cause: e.cause ? t.next(e.cause) : void 0,
        synthetic: !1
      };
    }
    getType(e) {
      return e.name || e.constructor.name;
    }
    getMessage(e, t) {
      var n = e.message;
      return String(
        n.error && typeof n.error.message == `string` ? n.error.message : n
      );
    }
    getStack(e) {
      return e.stacktrace || e.stack || void 0;
    }
  },
  It = class {
    constructor() {}
    match(e) {
      return pe(e, `ErrorEvent`) && e.error != null;
    }
    coerce(e, t) {
      return (
        t.apply(e.error) || {
          type: `ErrorEvent`,
          value: e.message,
          stack: t.syntheticException?.stack,
          synthetic: !0
        }
      );
    }
  },
  Lt = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
  Rt = class {
    match(e) {
      return typeof e == `string`;
    }
    coerce(e, t) {
      var [n, r] = this.getInfos(e);
      return {
        type: n ?? `Error`,
        value: r ?? e,
        stack: t.syntheticException?.stack,
        synthetic: !0
      };
    }
    getInfos(e) {
      var t = `Error`,
        n = e,
        r = e.match(Lt);
      return r && ((t = r[1]), (n = r[2])), [t, n];
    }
  },
  zt = [`fatal`, `error`, `warning`, `log`, `info`, `debug`];
function Bt(e, t) {
  t === void 0 && (t = 40);
  var n = Object.keys(e);
  if ((n.sort(), !n.length)) return `[object has no keys]`;
  for (var r = n.length; r > 0; r--) {
    var i = n.slice(0, r).join(`, `);
    if (t >= i.length)
      return r === n.length ? i : i.length > t ? i.slice(0, t) + `...` : i;
  }
  return ``;
}
var Vt = class {
    match(e) {
      return typeof e == `object` && !!e;
    }
    coerce(e, t) {
      var n = this.getErrorPropertyFromObject(e);
      return n
        ? t.apply(n)
        : {
            type: this.getType(e),
            value: this.getValue(e),
            stack: t.syntheticException?.stack,
            level: this.isSeverityLevel(e.level) ? e.level : `error`,
            synthetic: !0
          };
    }
    getType(e) {
      return me(e) ? e.constructor.name : `Error`;
    }
    getValue(e) {
      if (`name` in e && typeof e.name == `string`) {
        var t = `'` + e.name + `' captured as exception`;
        return (
          `message` in e &&
            typeof e.message == `string` &&
            (t += ` with message: '` + e.message + `'`),
          t
        );
      }
      if (`message` in e && typeof e.message == `string`) return e.message;
      var n = this.getObjectClassName(e);
      return (
        (n && n !== `Object` ? `'` + n + `'` : `Object`) +
        ` captured as exception with keys: ` +
        Bt(e)
      );
    }
    isSeverityLevel(e) {
      return L(e) && !oe(e) && zt.indexOf(e) >= 0;
    }
    getErrorPropertyFromObject(e) {
      for (var t in e)
        if ({}.hasOwnProperty.call(e, t)) {
          var n = e[t];
          if (gt(n)) return n;
        }
    }
    getObjectClassName(e) {
      try {
        var t = Object.getPrototypeOf(e);
        return t ? t.constructor.name : void 0;
      } catch {
        return;
      }
    }
  },
  Ht = class {
    match(e) {
      return me(e);
    }
    coerce(e, t) {
      var n = e.constructor.name;
      return {
        type: n,
        value: n + ` captured as exception with keys: ` + Bt(e),
        stack: t.syntheticException?.stack,
        synthetic: !0
      };
    }
  },
  Ut = class {
    match(e) {
      return fe(e);
    }
    coerce(e, t) {
      return {
        type: `Error`,
        value: `Primitive value captured as exception: ` + String(e),
        stack: t.syntheticException?.stack,
        synthetic: !0
      };
    }
  },
  Wt = class {
    match(e) {
      return (
        pe(e, `PromiseRejectionEvent`) || this.isCustomEventWrappingRejection(e)
      );
    }
    isCustomEventWrappingRejection(e) {
      if (!me(e)) return !1;
      try {
        var t = e.detail;
        return typeof t == `object` && !!t && `reason` in t;
      } catch {
        return !1;
      }
    }
    coerce(e, t) {
      var n = this.getUnhandledRejectionReason(e);
      return fe(n)
        ? {
            type: `UnhandledRejection`,
            value:
              `Non-Error promise rejection captured with value: ` + String(n),
            stack: t.syntheticException?.stack,
            synthetic: !0
          }
        : t.apply(n);
    }
    getUnhandledRejectionReason(e) {
      try {
        if (`reason` in e) return e.reason;
        if (
          `detail` in e &&
          e.detail != null &&
          typeof e.detail == `object` &&
          `reason` in e.detail
        )
          return e.detail.reason;
      } catch {}
      return e;
    }
  },
  Gt = `$message`,
  Kt = `$timestamp`,
  qt = new Set([Gt, Kt]),
  Jt = { enabled: !0, max_bytes: 32768 };
function Yt(e) {
  return e
    ? {
        enabled: e.enabled ?? Jt.enabled,
        max_bytes: Zt(e.max_bytes, Jt.max_bytes)
      }
    : y({}, Jt);
}
var Xt = class {
  constructor(e) {
    (this.Yt = []), (this.Xt = 0), (this.qt = Yt(e));
  }
  setConfig(e) {
    (this.qt = Yt(e)), this.er();
  }
  add(e) {
    var t = (function(e) {
      var t = (function(e) {
        var t = new WeakSet();
        try {
          return JSON.stringify(e, (e, n) => {
            if (typeof n == `bigint`) return n.toString();
            if (typeof n != `function` && typeof n != `symbol`) {
              if (n instanceof Date) return n.toISOString();
              if (n instanceof Error)
                return { name: n.name, message: n.message, stack: n.stack };
              if (n && typeof n == `object`) {
                if (t.has(n)) return `[Circular]`;
                t.add(n);
              }
              return n;
            }
          });
        } catch {
          return;
        }
      })(e);
      if (t)
        try {
          var n = JSON.parse(t);
          if (!P(n)) return;
          var r = n,
            i = r[Gt],
            a = r[Kt];
          return !L(i) || i.trim().length === 0 || (!L(a) && !z(a))
            ? void 0
            : { step: r, json: t };
        } catch {
          return;
        }
    })(e);
    if (t) {
      var n = (function(e) {
        if (typeof TextEncoder < `u`) return new TextEncoder().encode(e).length;
        for (var t = encodeURIComponent(e), n = 0, r = 0; t.length > r; r++)
          t[r] === `%` ? ((n += 1), (r += 2)) : (n += 1);
        return n;
      })(t.json);
      n > this.qt.max_bytes ||
        (this.Yt.push({ step: t.step, bytes: n }), (this.Xt += n), this.er());
    }
  }
  getAttachable() {
    return this.Yt.map(e => e.step);
  }
  clear() {
    (this.Yt = []), (this.Xt = 0);
  }
  size() {
    return this.Yt.length;
  }
  er() {
    for (; this.Xt > this.qt.max_bytes && this.Yt.length > 0; ) {
      var e = this.Yt.shift();
      e && (this.Xt -= e.bytes);
    }
  }
};
function Zt(e, t) {
  if (!z(e) || e === 1 / 0 || e === -1 / 0) return t;
  var n = Math.floor(e);
  return 0 > n ? t : n;
}
var Qt = function(e, t) {
    var { debugEnabled: n } = t === void 0 ? {} : t,
      r = {
        k(t) {
          if (
            i &&
            (g.DEBUG || m.POSTHOG_DEBUG || n) &&
            !I(i.console) &&
            i.console
          ) {
            for (
              var r =
                  (`__rrweb_original__` in i.console[t])
                    ? i.console[t].__rrweb_original__
                    : i.console[t],
                a = arguments.length,
                o = Array(a > 1 ? a - 1 : 0),
                s = 1;
              a > s;
              s++
            )
              o[s - 1] = arguments[s];
            r(e, ...o);
          }
        },
        debug() {
          for (var e = arguments.length, t = Array(e), n = 0; e > n; n++)
            t[n] = arguments[n];
          r.k(`debug`, ...t);
        },
        info() {
          for (var e = arguments.length, t = Array(e), n = 0; e > n; n++)
            t[n] = arguments[n];
          r.k(`log`, ...t);
        },
        warn() {
          for (var e = arguments.length, t = Array(e), n = 0; e > n; n++)
            t[n] = arguments[n];
          r.k(`warn`, ...t);
        },
        error() {
          for (var e = arguments.length, t = Array(e), n = 0; e > n; n++)
            t[n] = arguments[n];
          r.k(`error`, ...t);
        },
        critical() {
          for (var t = arguments.length, n = Array(t), r = 0; t > r; r++)
            n[r] = arguments[r];
          console.error(e, ...n);
        },
        uninitializedWarning(e) {
          r.error(`You must initialize PostHog before calling ` + e);
        },
        createLogger: (t, n) => Qt(e + ` ` + t, n)
      };
    return r;
  },
  H = Qt(`[PostHog.js]`),
  U = H.createLogger,
  $t = U(`[ExternalScriptsLoader]`),
  en = (e, t, n) => {
    if (e.config.disable_external_dependency_loading)
      return (
        $t.warn(
          t + ` was requested but loading of external scripts is disabled.`
        ),
        n(`Loading of external scripts is disabled`)
      );
    var r = s?.querySelectorAll(`script`);
    if (r) {
      for (
        var i,
          a = function() {
            if (r[o].src === t) {
              var e = r[o];
              return e.__posthog_loading_callback_fired
                ? { v: n() }
                : (e.addEventListener(`load`, t => {
                    (e.__posthog_loading_callback_fired = !0), n(void 0, t);
                  }),
                  (e.onerror = e => n(e)),
                  { v: void 0 });
            }
          },
          o = 0;
        r.length > o;
        o++
      )
        if ((i = a())) return i.v;
    }
    var c = () => {
      if (!s) return n(`document not found`);
      var r = s.createElement(`script`);
      if (
        ((r.type = `text/javascript`),
        (r.crossOrigin = `anonymous`),
        (r.src = t),
        (r.onload = e => {
          (r.__posthog_loading_callback_fired = !0), n(void 0, e);
        }),
        (r.onerror = e => n(e)),
        e.config.prepare_external_dependency_script &&
          (r = e.config.prepare_external_dependency_script(r)),
        !r)
      )
        return n(`prepare_external_dependency_script returned null`);
      if (e.config.external_scripts_inject_target === `head`)
        s.head.appendChild(r);
      else {
        var i,
          a = s.querySelectorAll(`body > script`);
        a.length > 0
          ? (i = a[0].parentNode) == null || i.insertBefore(r, a[0])
          : s.body.appendChild(r);
      }
    };
    s != null && s.body ? c() : s?.addEventListener(`DOMContentLoaded`, c);
  };
(m.__PosthogExtensions__ = m.__PosthogExtensions__ || {}),
  (m.__PosthogExtensions__.loadExternalDependency = (e, t, n) => {
    if (t !== `remote-config`) {
      var r;
      if (e.config.__preview_external_dependency_versioned_paths)
        r = e.requestRouter.endpointFor(
          `assets`,
          `/static/` + e.version + `/` + t + `.js`
        );
      else {
        var i = `/static/` + t + `.js?v=` + e.version;
        if (t === `toolbar`) {
          var a = 3e5;
          i = i + `&t=` + Math.floor(Date.now() / a) * a;
        }
        r = e.requestRouter.endpointFor(`assets`, i);
      }
      en(e, r, n);
    } else
      en(
        e,
        e.requestRouter.endpointFor(
          `assets`,
          `/array/` + e.config.token + `/config.js`
        ),
        n
      );
  }),
  (m.__PosthogExtensions__.loadSiteApp = (e, t, n) => {
    en(e, e.requestRouter.endpointFor(`api`, t), n);
  });
var tn = `$people_distinct_id`,
  nn = `$device_id`,
  rn = `__alias`,
  an = `__timers`,
  on = `$autocapture_disabled_server_side`,
  sn = `$heatmaps_enabled_server_side`,
  cn = `$exception_capture_enabled_server_side`,
  ln = `$error_tracking_suppression_rules`,
  un = `$error_tracking_capture_extension_exceptions`,
  dn = `$web_vitals_enabled_server_side`,
  fn = `$dead_clicks_enabled_server_side`,
  pn = `$product_tours_enabled_server_side`,
  mn = `$web_vitals_allowed_metrics`,
  hn = `$session_recording_remote_config`,
  gn = `$replay_override_sampling`,
  _n = `$replay_override_linked_flag`,
  vn = `$replay_override_url_trigger`,
  yn = `$replay_override_event_trigger`,
  bn = `$sesid`,
  xn = `$session_is_sampled`,
  Sn = `$enabled_feature_flags`,
  Cn = `$active_feature_flags`,
  wn = `$early_access_features`,
  Tn = `$feature_flag_details`,
  En = `$feature_flag_payloads`,
  Dn = `$feature_flag_request_id`,
  On = `$override_feature_flags`,
  kn = `$override_feature_flag_payloads`,
  An = `$stored_person_properties`,
  jn = `$stored_group_properties`,
  Mn = `$surveys`,
  Nn = `$surveys_activated`,
  Pn = `ph_product_tours`,
  Fn = `$flag_call_reported`,
  In = `$flag_call_reported_session_id`,
  Ln = `$feature_flag_errors`,
  Rn = `$feature_flag_evaluated_at`,
  zn = `$user_state`,
  Bn = `$client_session_props`,
  Vn = `$capture_rate_limit`,
  Hn = `$initial_campaign_params`,
  Un = `$initial_referrer_info`,
  Wn = `$initial_person_info`,
  Gn = `$epp`,
  Kn = `__POSTHOG_TOOLBAR__`,
  qn = `$posthog_cookieless`,
  Jn = `$sdk_debug_extensions_init_method`,
  Yn = `$sdk_debug_extensions_init_time_ms`,
  Xn = `$sdk_debug_recording_script_not_loaded`,
  Zn = `PostHog loadExternalDependency extension not found.`,
  Qn = `on_reject`,
  $n = `always`,
  er = `anonymous`,
  tr = `identified`,
  nr = `identified_only`,
  rr = `visibilitychange`,
  ir = `beforeunload`,
  ar = `$pageview`,
  or = `$pageleave`,
  sr = `$identify`,
  cr = `$groupidentify`;
function lr(e, t) {
  M(e) && e.forEach(t);
}
function W(e, t) {
  if (!R(e))
    if (M(e)) e.forEach(t);
    else if (ue(e)) e.forEach((e, n) => t(e, n));
    else for (var n in e) ae.call(e, n) && t(e[n], n);
}
var G = function(e) {
  for (
    var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1;
    t > r;
    r++
  )
    n[r - 1] = arguments[r];
  for (var i of n) for (var a in i) i[a] !== void 0 && (e[a] = i[a]);
  return e;
};
function ur(e) {
  for (var t = Object.keys(e), n = t.length, r = Array(n); n--; )
    r[n] = [t[n], e[t[n]]];
  return r;
}
var dr = function(e) {
    try {
      return e();
    } catch {
      return;
    }
  },
  fr = function(e) {
    return function() {
      try {
        for (var t = arguments.length, n = Array(t), r = 0; t > r; r++)
          n[r] = arguments[r];
        return e.apply(this, n);
      } catch (e) {
        H.critical(
          `Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A.`
        ),
          H.critical(e);
      }
    };
  },
  pr = function(e) {
    var t = {};
    return (
      W(e, function(e, n) {
        ((L(e) && e.length > 0) || z(e)) && (t[n] = e);
      }),
      t
    );
  },
  mr = [`herokuapp.com`, `vercel.app`, `netlify.app`];
function hr(e) {
  var t = e?.hostname;
  if (!L(t)) return !1;
  var n = t
    .split(`.`)
    .slice(-2)
    .join(`.`);
  for (var r of mr) if (n === r) return !1;
  return !0;
}
function K(e, t, n, r) {
  var { capture: i = !1, passive: a = !0 } = r ?? {};
  e?.addEventListener(t, n, { capture: i, passive: a });
}
function gr(e) {
  return e.name === `ph_toolbar_internal`;
}
Math.trunc ||
  (Math.trunc = function(e) {
    return 0 > e ? Math.ceil(e) : Math.floor(e);
  }),
  Number.isInteger ||
    (Number.isInteger = function(e) {
      return z(e) && isFinite(e) && Math.floor(e) === e;
    });
var _r = class e {
    constructor(e) {
      if (((this.bytes = e), e.length !== 16))
        throw TypeError(`not 128-bit length`);
    }
    static fromFieldsV7(t, n, r, i) {
      if (
        !Number.isInteger(t) ||
        !Number.isInteger(n) ||
        !Number.isInteger(r) ||
        !Number.isInteger(i) ||
        0 > t ||
        0 > n ||
        0 > r ||
        0 > i ||
        t > 0xffffffffffff ||
        n > 4095 ||
        r > 1073741823 ||
        i > 4294967295
      )
        throw RangeError(`invalid field value`);
      var a = new Uint8Array(16);
      return (
        (a[0] = t / 2 ** 40),
        (a[1] = t / 2 ** 32),
        (a[2] = t / 2 ** 24),
        (a[3] = t / 2 ** 16),
        (a[4] = t / 2 ** 8),
        (a[5] = t),
        (a[6] = 112 | (n >>> 8)),
        (a[7] = n),
        (a[8] = 128 | (r >>> 24)),
        (a[9] = r >>> 16),
        (a[10] = r >>> 8),
        (a[11] = r),
        (a[12] = i >>> 24),
        (a[13] = i >>> 16),
        (a[14] = i >>> 8),
        (a[15] = i),
        new e(a)
      );
    }
    toString() {
      for (var e = ``, t = 0; this.bytes.length > t; t++)
        (e =
          e +
          (this.bytes[t] >>> 4).toString(16) +
          (15 & this.bytes[t]).toString(16)),
          (t !== 3 && t !== 5 && t !== 7 && t !== 9) || (e += `-`);
      if (e.length !== 36) throw Error(`Invalid UUIDv7 was generated`);
      return e;
    }
    clone() {
      return new e(this.bytes.slice(0));
    }
    equals(e) {
      return this.compareTo(e) === 0;
    }
    compareTo(e) {
      for (var t = 0; 16 > t; t++) {
        var n = this.bytes[t] - e.bytes[t];
        if (n !== 0) return Math.sign(n);
      }
      return 0;
    }
  },
  vr = class {
    constructor() {
      (this.S = 0), (this.C = 0), (this.I = new xr());
    }
    generate() {
      var e = this.generateOrAbort();
      if (I(e)) {
        this.S = 0;
        var t = this.generateOrAbort();
        if (I(t)) throw Error(`Could not generate UUID after timestamp reset`);
        return t;
      }
      return e;
    }
    generateOrAbort() {
      var e = Date.now();
      if (e > this.S) (this.S = e), this.T();
      else {
        if (this.S >= e + 1e4) return;
        this.C++, this.C > 4398046511103 && (this.S++, this.T());
      }
      return _r.fromFieldsV7(
        this.S,
        Math.trunc(this.C / 2 ** 30),
        this.C & (2 ** 30 - 1),
        this.I.nextUint32()
      );
    }
    T() {
      this.C = 1024 * this.I.nextUint32() + (1023 & this.I.nextUint32());
    }
  },
  yr,
  br = e => {
    if (typeof UUIDV7_DENY_WEAK_RNG < `u` && UUIDV7_DENY_WEAK_RNG)
      throw Error(`no cryptographically strong RNG available`);
    for (var t = 0; e.length > t; t++)
      e[t] =
        65536 * Math.trunc(65536 * Math.random()) +
        Math.trunc(65536 * Math.random());
    return e;
  };
i &&
  !I(i.crypto) &&
  crypto.getRandomValues &&
  (br = e => crypto.getRandomValues(e));
var xr = class {
    constructor() {
      (this.M = new Uint32Array(8)), (this.O = 1 / 0);
    }
    nextUint32() {
      return (
        this.M.length > this.O || (br(this.M), (this.O = 0)), this.M[this.O++]
      );
    }
  },
  Sr = () => Cr().toString(),
  Cr = () => (yr ||= new vr()).generate(),
  wr = ``,
  Tr = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i,
  Er = {
    R: () => !!s,
    D(e) {
      H.error(`cookieStore error: ` + e);
    },
    A(e) {
      if (s) {
        try {
          for (
            var t = e + `=`,
              n = s.cookie.split(`;`).filter(e => e.length),
              r = 0;
            n.length > r;
            r++
          ) {
            for (var i = n[r]; i.charAt(0) == ` `; )
              i = i.substring(1, i.length);
            if (i.indexOf(t) === 0)
              return decodeURIComponent(i.substring(t.length, i.length));
          }
        } catch {}
        return null;
      }
    },
    F(e) {
      var t;
      try {
        t = JSON.parse(Er.A(e)) || {};
      } catch {}
      return t;
    },
    N(e, t, n, r, i) {
      if (s)
        try {
          var a = ``,
            o = ``,
            c = (function(e, t) {
              if (t) {
                var n = (function(e, t) {
                  if ((t === void 0 && (t = s), wr)) return wr;
                  if (!t || [`localhost`, `127.0.0.1`].includes(e)) return ``;
                  for (
                    var n = e.split(`.`),
                      r = Math.min(n.length, 8),
                      i = `dmn_chk_` + Sr();
                    !wr && r--;

                  ) {
                    var a = n.slice(r).join(`.`),
                      o = i + `=1;domain=.` + a + `;path=/`;
                    (t.cookie = o + `;max-age=3`),
                      t.cookie.includes(i) &&
                        ((t.cookie = o + `;max-age=0`), (wr = a));
                  }
                  return wr;
                })(e);
                if (!n) {
                  var r = (e => {
                    var t = e.match(Tr);
                    return t ? t[0] : ``;
                  })(e);
                  r !== n &&
                    H.info(
                      `Warning: cookie subdomain discovery mismatch`,
                      r,
                      n
                    ),
                    (n = r);
                }
                return n ? `; domain=.` + n : ``;
              }
              return ``;
            })(s.location.hostname, r);
          if (n) {
            var l = new Date();
            l.setTime(l.getTime() + 864e5 * n),
              (a = `; expires=` + l.toUTCString());
          }
          i && (o = `; secure`);
          var u =
            e +
            `=` +
            encodeURIComponent(JSON.stringify(t)) +
            a +
            `; SameSite=Lax; path=/` +
            c +
            o;
          return (
            u.length > 3686.4 &&
              H.warn(`cookieStore warning: large cookie, len=` + u.length),
            (s.cookie = u),
            u
          );
        } catch {
          return;
        }
    },
    q(e, t) {
      if (s != null && s.cookie)
        try {
          Er.N(e, ``, -1, t);
        } catch {
          return;
        }
    }
  },
  Dr = null,
  q = {
    R() {
      if (!se(Dr)) return Dr;
      var e = !0;
      if (I(i)) e = !1;
      else
        try {
          var t = `__mplssupport__`;
          q.N(t, `xyz`), q.A(t) !== `"xyz"` && (e = !1), q.q(t);
        } catch {
          e = !1;
        }
      return (
        e || H.error(`localStorage unsupported; falling back to cookie store`),
        (Dr = e),
        e
      );
    },
    D(e) {
      H.error(`localStorage error: ` + e);
    },
    A(e) {
      try {
        return i?.localStorage.getItem(e);
      } catch (e) {
        q.D(e);
      }
      return null;
    },
    F(e) {
      try {
        return JSON.parse(q.A(e)) || {};
      } catch {}
      return null;
    },
    N(e, t) {
      try {
        i?.localStorage.setItem(e, JSON.stringify(t));
      } catch (e) {
        q.D(e);
      }
    },
    q(e) {
      try {
        i?.localStorage.removeItem(e);
      } catch (e) {
        q.D(e);
      }
    }
  },
  Or = [nn, `distinct_id`, bn, xn, Gn, Wn, zn],
  kr = {},
  Ar = {
    R: () => !0,
    D(e) {
      H.error(`memoryStorage error: ` + e);
    },
    A: e => kr[e] || null,
    F: e => kr[e] || null,
    N(e, t) {
      kr[e] = t;
    },
    q(e) {
      delete kr[e];
    }
  },
  jr = null,
  J = {
    R() {
      if (!se(jr)) return jr;
      if (((jr = !0), I(i))) jr = !1;
      else
        try {
          var e = `__support__`;
          J.N(e, `xyz`), J.A(e) !== `"xyz"` && (jr = !1), J.q(e);
        } catch {
          jr = !1;
        }
      return jr;
    },
    D(e) {
      H.error(`sessionStorage error: `, e);
    },
    A(e) {
      try {
        return i?.sessionStorage.getItem(e);
      } catch (e) {
        J.D(e);
      }
      return null;
    },
    F(e) {
      try {
        return JSON.parse(J.A(e)) || null;
      } catch {}
      return null;
    },
    N(e, t) {
      try {
        i?.sessionStorage.setItem(e, JSON.stringify(t));
      } catch (e) {
        J.D(e);
      }
    },
    q(e) {
      try {
        i?.sessionStorage.removeItem(e);
      } catch (e) {
        J.D(e);
      }
    }
  },
  Mr = class {
    constructor(e) {
      this._instance = e;
    }
    get qt() {
      return this._instance.config;
    }
    get consent() {
      return this.rr() ? 0 : this.ir;
    }
    isOptedOut() {
      return (
        this.qt.cookieless_mode === $n ||
        this.isRejected() ||
        (this.consent === -1 && this.qt.cookieless_mode === Qn)
      );
    }
    isOptedIn() {
      return !this.isOptedOut();
    }
    isExplicitlyOptedOut() {
      return this.consent === 0;
    }
    isRejected() {
      return (
        this.consent === 0 ||
        (this.consent === -1 && this.qt.opt_out_capturing_by_default)
      );
    }
    optInOut(e) {
      this.nr.N(
        this.sr,
        +!!e,
        this.qt.cookie_expiration,
        this.qt.cross_subdomain_cookie,
        this.qt.secure_cookie
      );
    }
    reset() {
      this.nr.q(this.sr, this.qt.cross_subdomain_cookie);
    }
    get sr() {
      var {
        token: e,
        opt_out_capturing_cookie_prefix: t,
        consent_persistence_name: n
      } = this._instance.config;
      return n || (t ? t + e : `__ph_opt_in_out_` + e);
    }
    get ir() {
      var e = this.nr.A(this.sr);
      return ge(e) ? 1 : O(_e, e) ? 0 : -1;
    }
    get nr() {
      var e = this.qt.opt_out_capturing_persistence_type,
        t = e === `localStorage` ? q : Er;
      if (!this.ar || this.ar !== t) {
        this.ar = t;
        var n = e === `localStorage` ? Er : q;
        n.A(this.sr) &&
          (this.ar.A(this.sr) || this.optInOut(ge(n.A(this.sr))),
          n.q(this.sr, this.qt.cross_subdomain_cookie));
      }
      return this.ar;
    }
    rr() {
      return (
        !!this.qt.respect_dnt &&
        [o?.doNotTrack, o?.msDoNotTrack, m.doNotTrack].some(e => ge(e))
      );
    }
  },
  Nr = U(`[Dead Clicks]`),
  Pr = () => !0,
  Fr = e => {
    var t,
      n = !((t = e.instance.persistence) == null || !t.get_property(fn)),
      r = e.instance.config.capture_dead_clicks;
    return le(r) ? r : !!P(r) || n;
  },
  Ir = class {
    get lazyLoadedDeadClicksAutocapture() {
      return this.ur;
    }
    constructor(e, t, n) {
      (this.instance = e),
        (this.isEnabled = t),
        (this.onCapture = n),
        this.startIfEnabledOrStop();
    }
    onRemoteConfig(e) {
      `captureDeadClicks` in e &&
        (this.instance.persistence &&
          this.instance.persistence.register({ [fn]: e.captureDeadClicks }),
        this.startIfEnabledOrStop());
    }
    startIfEnabledOrStop() {
      this.isEnabled(this)
        ? this.lr(() => {
            this.hr();
          })
        : this.stop();
    }
    lr(e) {
      var t, n;
      (t = m.__PosthogExtensions__) != null &&
        t.initDeadClicksAutocapture &&
        e(),
        (n = m.__PosthogExtensions__) == null ||
          n.loadExternalDependency == null ||
          n.loadExternalDependency(
            this.instance,
            `dead-clicks-autocapture`,
            t => {
              t ? Nr.error(`failed to load script`, t) : e();
            }
          );
    }
    hr() {
      var e;
      if (s) {
        if (
          !this.ur &&
          (e = m.__PosthogExtensions__) != null &&
          e.initDeadClicksAutocapture
        ) {
          var t = P(this.instance.config.capture_dead_clicks)
            ? this.instance.config.capture_dead_clicks
            : {};
          (t.__onCapture = this.onCapture),
            (this.ur = m.__PosthogExtensions__.initDeadClicksAutocapture(
              this.instance,
              t
            )),
            this.ur.start(s),
            Nr.info(`starting...`);
        }
      } else Nr.error("`document` not found. Cannot start.");
    }
    stop() {
      this.ur && (this.ur.stop(), (this.ur = void 0), Nr.info(`stopping...`));
    }
  },
  Lr = U(`[SegmentIntegration]`),
  Rr = `posthog-js`;
function zr(e, t) {
  var {
    organization: n,
    projectId: r,
    prefix: i,
    severityAllowList: a = [`error`],
    sendExceptionsToPostHog: o = !0
  } = t === void 0 ? {} : t;
  return t => {
    if ((a !== `*` && !a.includes(t.level)) || !e.__loaded) return t;
    t.tags ||= {};
    var s = e.requestRouter.endpointFor(
      `ui`,
      `/project/` + e.config.token + `/person/` + e.get_distinct_id()
    );
    (t.tags[`PostHog Person URL`] = s),
      e.sessionRecordingStarted() &&
        (t.tags[`PostHog Recording URL`] = e.get_session_replay_url({
          withTimestamp: !0
        }));
    var c,
      l = t.exception?.values || [],
      u = l.map(e =>
        y({}, e, {
          stacktrace: e.stacktrace
            ? y({}, e.stacktrace, {
                type: `raw`,
                frames: (e.stacktrace.frames || []).map(e =>
                  y({}, e, { platform: `web:javascript` })
                )
              })
            : void 0
        })
      ),
      d = {
        $exception_message: l[0]?.value || t.message,
        $exception_type: l[0]?.type,
        $exception_level: t.level,
        $exception_list: u,
        $sentry_event_id: t.event_id,
        $sentry_exception: t.exception,
        $sentry_exception_message: l[0]?.value || t.message,
        $sentry_exception_type: l[0]?.type,
        $sentry_tags: t.tags
      };
    return (
      n &&
        r &&
        (d.$sentry_url =
          (i || `https://sentry.io/organizations/`) +
          n +
          `/issues/?project=` +
          r +
          `&query=` +
          t.event_id),
      o && ((c = e.exceptions) == null || c.sendExceptionEvent(d)),
      t
    );
  };
}
var Br = class {
    constructor(e, t, n, r, i, a) {
      (this.name = Rr),
        (this.setupOnce = function(o) {
          o(
            zr(e, {
              organization: t,
              projectId: n,
              prefix: r,
              severityAllowList: i,
              sendExceptionsToPostHog: a == null || a
            })
          );
        });
    }
  },
  Vr = class {
    constructor(e) {
      (this.cr = (e, t, n) => {
        n &&
          (n.noSessionId || n.activityTimeout || n.sessionPastMaximumLength) &&
          (H.info(
            `[PageViewManager] Session rotated, clearing pageview state`,
            { sessionId: e, changeReason: n }
          ),
          (this.dr = void 0),
          this._instance.scrollManager.resetContext());
      }),
        (this._instance = e),
        this.vr();
    }
    vr() {
      this.pr = this._instance.sessionManager?.onSessionId(this.cr);
    }
    destroy() {
      var e;
      (e = this.pr) == null || e.call(this), (this.pr = void 0);
    }
    doPageView(e, t) {
      var n = this.gr(e, t);
      return (
        (this.dr = {
          pathname: i?.location.pathname ?? ``,
          pageViewId: t,
          timestamp: e
        }),
        this._instance.scrollManager.resetContext(),
        n
      );
    }
    doPageLeave(e) {
      return this.gr(e, this.dr?.pageViewId);
    }
    doEvent() {
      return { $pageview_id: this.dr?.pageViewId };
    }
    gr(e, t) {
      var n = this.dr;
      if (!n) return { $pageview_id: t };
      var r = { $pageview_id: t, $prev_pageview_id: n.pageViewId },
        i = this._instance.scrollManager.getContext();
      if (i && !this._instance.config.disable_scroll_properties) {
        var {
          maxScrollHeight: a,
          lastScrollY: o,
          maxScrollY: s,
          maxContentHeight: c,
          lastContentY: l,
          maxContentY: u
        } = i;
        if (!(I(a) || I(o) || I(s) || I(c) || I(l) || I(u))) {
          (a = Math.ceil(a)),
            (o = Math.ceil(o)),
            (s = Math.ceil(s)),
            (c = Math.ceil(c)),
            (l = Math.ceil(l)),
            (u = Math.ceil(u));
          var d = a > 1 ? ve(o / a, 0, 1, H) : 1,
            f = a > 1 ? ve(s / a, 0, 1, H) : 1,
            p = c > 1 ? ve(l / c, 0, 1, H) : 1,
            m = c > 1 ? ve(u / c, 0, 1, H) : 1;
          r = G(r, {
            $prev_pageview_last_scroll: o,
            $prev_pageview_last_scroll_percentage: d,
            $prev_pageview_max_scroll: s,
            $prev_pageview_max_scroll_percentage: f,
            $prev_pageview_last_content: l,
            $prev_pageview_last_content_percentage: p,
            $prev_pageview_max_content: u,
            $prev_pageview_max_content_percentage: m
          });
        }
      }
      return (
        n.pathname && (r.$prev_pageview_pathname = n.pathname),
        n.timestamp &&
          (r.$prev_pageview_duration =
            (e.getTime() - n.timestamp.getTime()) / 1e3),
        r
      );
    }
  },
  Hr = {
    [tn]: { exposure: `hidden` },
    [rn]: { exposure: `hidden` },
    __cmpns: { exposure: `hidden` },
    [an]: { exposure: `hidden` },
    [on]: { exposure: `event` },
    [sn]: { exposure: `hidden` },
    [cn]: { exposure: `event` },
    [ln]: { exposure: `hidden` },
    [un]: { exposure: `event` },
    [dn]: { exposure: `event` },
    [fn]: { exposure: `event` },
    [pn]: { exposure: `hidden` },
    [mn]: { exposure: `event` },
    [hn]: { exposure: `hidden` },
    $session_recording_enabled_server_side: { exposure: `hidden` },
    [bn]: { exposure: `hidden` },
    [xn]: { exposure: `event` },
    $session_past_minimum_duration: { exposure: `event` },
    $session_recording_url_trigger_activated_session: { exposure: `event` },
    $session_recording_event_trigger_activated_session: { exposure: `event` },
    $debug_first_full_snapshot_timestamp: { exposure: `event` },
    [Sn]: {
      exposure: `derived`,
      shouldSkipFromEventProperties: (e, t) => t(),
      transformToEventProperties(e) {
        if (!P(e)) return {};
        for (var t = {}, n = Object.keys(e), r = 0; n.length > r; r++)
          t[`$feature/` + n[r]] = e[n[r]];
        return t;
      }
    },
    [Cn]: { exposure: `event` },
    [wn]: { exposure: `hidden` },
    [Tn]: { exposure: `hidden` },
    [En]: { exposure: `event` },
    [Dn]: { exposure: `event` },
    [On]: { exposure: `event` },
    [kn]: { exposure: `hidden` },
    [An]: { exposure: `hidden` },
    [jn]: { exposure: `hidden` },
    [Mn]: { exposure: `hidden` },
    [Nn]: { exposure: `event` },
    [Pn]: { exposure: `hidden` },
    $product_tours_activated: { exposure: `hidden` },
    $conversations_widget_session_id: { exposure: `event` },
    $conversations_ticket_id: { exposure: `event` },
    $conversations_widget_state: { exposure: `event` },
    $conversations_user_traits: { exposure: `event` },
    [Fn]: { exposure: `hidden` },
    [In]: { exposure: `hidden` },
    [Ln]: { exposure: `hidden` },
    [Rn]: { exposure: `hidden` },
    [zn]: { exposure: `hidden` },
    [Bn]: { exposure: `hidden` },
    [Vn]: { exposure: `hidden` },
    [Hn]: { exposure: `hidden` },
    [Un]: { exposure: `hidden` },
    [Wn]: { exposure: `hidden` },
    [Gn]: { exposure: `hidden` },
    [gn]: { exposure: `event` },
    [_n]: { exposure: `event` },
    [vn]: { exposure: `event` },
    [yn]: { exposure: `event` },
    [Jn]: { exposure: `event` },
    [Yn]: { exposure: `event` },
    [Xn]: { exposure: `event` },
    $sdk_debug_replay_event_trigger_status: { exposure: `event` },
    $sdk_debug_replay_linked_flag_trigger_status: { exposure: `event` },
    $sdk_debug_replay_matched_recording_trigger_groups: { exposure: `event` },
    $sdk_debug_replay_remote_trigger_matching_config: { exposure: `event` },
    $sdk_debug_replay_trigger_groups_count: { exposure: `event` },
    $sdk_debug_replay_url_trigger_status: { exposure: `event` },
    $session_recording_start_reason: { exposure: `event` }
  },
  Ur = [
    [`$posthog_sr_group_event_trigger_`, { exposure: `hidden` }],
    [`$posthog_sr_group_url_trigger_`, { exposure: `hidden` }],
    [`$posthog_sr_group_sampling_`, { exposure: `hidden` }]
  ],
  Wr = e => {
    var t = s?.createElement(`a`);
    return I(t) ? null : ((t.href = e), t);
  },
  Gr = function(e, t) {
    for (
      var n,
        r = ((e.split(`#`)[0] || ``).split(/\?(.*)/)[1] || ``)
          .replace(/^\?+/g, ``)
          .split(`&`),
        i = 0;
      r.length > i;
      i++
    ) {
      var a = r[i].split(`=`);
      if (a[0] === t) {
        n = a;
        break;
      }
    }
    if (!M(n) || 2 > n.length) return ``;
    var o = n[1];
    try {
      o = decodeURIComponent(o);
    } catch {
      H.error(`Skipping decoding for malformed query param: ` + o);
    }
    return o.replace(/\+/g, ` `);
  },
  Kr = function(e, t, n) {
    if (!e || !t || !t.length) return e;
    for (
      var r = e.split(`#`),
        i = r[1],
        a = (r[0] || ``).split(`?`),
        o = a[1],
        s = a[0],
        c = (o || ``).split(`&`),
        l = [],
        u = 0;
      c.length > u;
      u++
    ) {
      var d = c[u].split(`=`);
      M(d) && (t.includes(d[0]) ? l.push(d[0] + `=` + n) : l.push(c[u]));
    }
    var f = s;
    return (
      o != null && (f += `?` + l.join(`&`)), i != null && (f += `#` + i), f
    );
  },
  qr = function(e, t) {
    var n = e.match(RegExp(t + `=([^&]*)`));
    return n ? n[1] : null;
  },
  Jr = `https?://(.*)`,
  Yr = [
    `gclid`,
    `gclsrc`,
    `dclid`,
    `gbraid`,
    `wbraid`,
    `fbclid`,
    `msclkid`,
    `twclid`,
    `li_fat_id`,
    `igshid`,
    `ttclid`,
    `rdt_cid`,
    `epik`,
    `qclid`,
    `sccid`,
    `irclid`,
    `_kx`
  ],
  Xr = [
    `utm_source`,
    `utm_medium`,
    `utm_campaign`,
    `utm_content`,
    `utm_term`,
    `gad_source`,
    `mc_cid`,
    ...Yr
  ],
  Zr = `<masked>`,
  Qr = [`li_fat_id`];
function $r(e, t, n) {
  if (!s) return {};
  var r,
    i = t ? [...Yr, ...(n || [])] : [],
    a = ei(Kr(s.URL, i, Zr), e);
  return G(
    ((r = {}),
    W(Qr, function(e) {
      var t = Er.A(e);
      r[e] = t || null;
    }),
    r),
    a
  );
}
function ei(e, t) {
  var n = Xr.concat(t || []),
    r = {};
  return (
    W(n, function(t) {
      r[t] = Gr(e, t) || null;
    }),
    r
  );
}
function ti(e) {
  var t = (function(e) {
      return e
        ? e.search(Jr + `google.([^/?]*)`) === 0
          ? `google`
          : e.search(Jr + `bing.com`) === 0
          ? `bing`
          : e.search(Jr + `yahoo.com`) === 0
          ? `yahoo`
          : e.search(Jr + `duckduckgo.com`) === 0
          ? `duckduckgo`
          : null
        : null;
    })(e),
    n = t == `yahoo` ? `p` : `q`,
    r = {};
  if (!se(t)) {
    r.$search_engine = t;
    var i = s ? Gr(s.referrer, n) : ``;
    i.length && (r.ph_keyword = i);
  }
  return r;
}
function ni() {
  return navigator.language || navigator.userLanguage;
}
var ri = `$direct`;
function ii() {
  return s?.referrer || ri;
}
function ai(e, t) {
  var n = e ? [...Yr, ...(t || [])] : [],
    r = c?.href.substring(0, 1e3);
  return { r: ii().substring(0, 1e3), u: r ? Kr(r, n, Zr) : void 0 };
}
function oi(e) {
  var { r: t, u: n } = e,
    r = {
      $referrer: t,
      $referring_domain: t == null ? void 0 : t == ri ? ri : Wr(t)?.host
    };
  if (n) {
    r.$current_url = n;
    var i = Wr(n);
    (r.$host = i?.host), (r.$pathname = i?.pathname), G(r, ei(n));
  }
  return t && G(r, ti(t)), r;
}
function si() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return;
  }
}
function ci() {
  try {
    return new Date().getTimezoneOffset();
  } catch {
    return;
  }
}
var li = [
    `cookie`,
    `localstorage`,
    `localstorage+cookie`,
    `sessionstorage`,
    `memory`
  ],
  ui = class {
    constructor(e, t) {
      (this.qt = e),
        (this.props = {}),
        (this.mr = !1),
        (this.yr = (e => {
          var t = ``;
          return (
            e.token &&
              (t = e.token
                .replace(/\+/g, `PL`)
                .replace(/\//g, `SL`)
                .replace(/=/g, `EQ`)),
            e.persistence_name
              ? `ph_` + e.persistence_name
              : `ph_` + t + `_posthog`
          );
        })(e)),
        (this.nr = this.br(e)),
        this.load(),
        e.debug &&
          H.info(`Persistence loaded`, e.persistence, y({}, this.props)),
        this.update_config(e, e, t),
        this.save();
    }
    isDisabled() {
      return !!this._r;
    }
    br(e) {
      li.indexOf(e.persistence.toLowerCase()) === -1 &&
        (H.critical(
          `Unknown persistence type ` +
            e.persistence +
            `; falling back to localStorage+cookie`
        ),
        (e.persistence = `localStorage+cookie`));
      var t = (function(e) {
          e === void 0 && (e = []);
          var t = [...Or, ...e];
          return y({}, q, {
            F(e) {
              try {
                var t = {};
                try {
                  t = Er.F(e) || {};
                } catch {}
                var n = G(t, JSON.parse(q.A(e) || `{}`));
                return q.N(e, n), n;
              } catch {}
              return null;
            },
            N(e, n, r, i, a, o) {
              try {
                q.N(e, n, void 0, void 0, o);
                var s = {};
                t.forEach(e => {
                  n[e] && (s[e] = n[e]);
                }),
                  Object.keys(s).length && Er.N(e, s, r, i, a, o);
              } catch (e) {
                q.D(e);
              }
            },
            q(e, t) {
              try {
                i?.localStorage.removeItem(e), Er.q(e, t);
              } catch (e) {
                q.D(e);
              }
            }
          });
        })(e.cookie_persisted_properties || []),
        n = e.persistence.toLowerCase();
      return n === `localstorage` && q.R()
        ? q
        : n === `localstorage+cookie` && t.R()
        ? t
        : n === `sessionstorage` && J.R()
        ? J
        : n === `memory`
        ? Ar
        : n === `cookie`
        ? Er
        : t.R()
        ? t
        : Er;
    }
    wr(e) {
      var t = e ?? this.qt.feature_flag_cache_ttl_ms;
      if (!t || 0 >= t) return !1;
      var n = this.props[Rn];
      return !n || typeof n != `number` || Date.now() - n > t;
    }
    properties() {
      var e = {};
      return (
        W(this.props, (t, n) => {
          var r = (e => {
            var t = Hr[e];
            if (t) return t;
            for (var [n, r] of Ur) if (e.indexOf(n) === 0) return r;
          })(n);
          if (r?.exposure === `derived`) {
            if (
              r.shouldSkipFromEventProperties != null &&
              r.shouldSkipFromEventProperties(
                t,
                n === Sn ? () => this.wr() : () => !1
              )
            )
              return;
            r.transformToEventProperties &&
              G(e, r.transformToEventProperties(t));
          } else (r && r.exposure !== `event`) || (e[n] = t);
        }),
        e
      );
    }
    load() {
      if (!this._r) {
        var e = this.nr.F(this.yr);
        e && (this.props = G({}, e));
      }
    }
    save() {
      this._r ||
        this.nr.N(
          this.yr,
          this.props,
          this.Sr,
          this.kr,
          this.Cr,
          this.qt.debug
        );
    }
    remove() {
      this.nr.q(this.yr, !1), this.nr.q(this.yr, !0);
    }
    clear() {
      this.remove(), (this.props = {});
    }
    register_once(e, t, n) {
      if (P(e)) {
        I(t) && (t = `None`), (this.Sr = I(n) ? this.Ir : n);
        var r = !1;
        if (
          (W(e, (e, n) => {
            (this.props.hasOwnProperty(n) && this.props[n] !== t) ||
              (this.Tr(n, e), (r = !0));
          }),
          r)
        )
          return this.save(), !0;
      }
      return !1;
    }
    register(e, t) {
      if (P(e)) {
        this.Sr = I(t) ? this.Ir : t;
        var n = !1;
        if (
          (W(e, (t, r) => {
            e.hasOwnProperty(r) &&
              this.props[r] !== t &&
              (this.Tr(r, t), (n = !0));
          }),
          n)
        )
          return this.save(), !0;
      }
      return !1;
    }
    unregister(e) {
      e in this.props && (this.Er(e), this.save());
    }
    update_campaign_params() {
      if (!this.mr) {
        var e = $r(
          this.qt.custom_campaign_params,
          this.qt.mask_personal_data_properties,
          this.qt.custom_personal_data_properties
        );
        F(pr(e)) || this.register(e), (this.mr = !0);
      }
    }
    update_search_keyword() {
      var e;
      this.register((e = s?.referrer) ? ti(e) : {});
    }
    update_referrer_info() {
      this.register_once(
        {
          $referrer: ii(),
          $referring_domain:
            (s != null && s.referrer && Wr(s.referrer)?.host) || ri
        },
        void 0
      );
    }
    set_initial_person_info() {
      this.props[Hn] ||
        this.props[Un] ||
        this.register_once(
          {
            [Wn]: ai(
              this.qt.mask_personal_data_properties,
              this.qt.custom_personal_data_properties
            )
          },
          void 0
        );
    }
    get_initial_props() {
      var e = {};
      W([Un, Hn], t => {
        var n = this.props[t];
        n &&
          W(n, function(t, n) {
            e[`$initial_` + A(n)] = t;
          });
      });
      var t,
        n,
        r = this.props[Wn];
      return (
        r &&
          G(
            e,
            ((t = oi(r)),
            (n = {}),
            W(t, function(e, t) {
              n[`$initial_` + A(t)] = e;
            }),
            n)
          ),
        e
      );
    }
    safe_merge(e) {
      return (
        W(this.props, function(t, n) {
          n in e || (e[n] = t);
        }),
        e
      );
    }
    update_config(e, t, n) {
      if (
        ((this.Ir = this.Sr = e.cookie_expiration),
        this.set_disabled(e.disable_persistence || !!n),
        this.set_cross_subdomain(e.cross_subdomain_cookie),
        this.set_secure(e.secure_cookie),
        e.persistence !== t.persistence ||
          !((e, t) => {
            if (e.length !== t.length) return !1;
            var n = [...e].sort(),
              r = [...t].sort();
            return n.every((e, t) => e === r[t]);
          })(
            e.cookie_persisted_properties || [],
            t.cookie_persisted_properties || []
          ))
      ) {
        var r = this.br(e),
          i = this.props;
        this.clear(), (this.nr = r), (this.props = i), this.save();
      }
    }
    set_disabled(e) {
      (this._r = e), this._r ? this.remove() : this.save();
    }
    set_cross_subdomain(e) {
      e !== this.kr && ((this.kr = e), this.remove(), this.save());
    }
    set_secure(e) {
      e !== this.Cr && ((this.Cr = e), this.remove(), this.save());
    }
    set_event_timer(e, t) {
      var n = this.props[an] || {};
      (n[e] = t), this.Tr(an, n), this.save();
    }
    remove_event_timer(e) {
      var t = this.props[an] || {},
        n = t[e];
      return I(n) || (delete t[e], this.Tr(an, t), this.save()), n;
    }
    get_property(e) {
      return this.props[e];
    }
    set_property(e, t) {
      this.Tr(e, t), this.save();
    }
    Tr(e, t) {
      this.props[e] = t;
    }
    Er(e) {
      delete this.props[e];
    }
  },
  di = { Activation: `events`, Cancellation: `cancelEvents` },
  fi = {
    Popover: `popover`,
    API: `api`,
    Widget: `widget`,
    ExternalSurvey: `external_survey`
  },
  pi = {
    SHOWN: `survey shown`,
    DISMISSED: `survey dismissed`,
    SENT: `survey sent`,
    ABANDONED: `survey abandoned`
  },
  mi = {
    SURVEY_ID: `$survey_id`,
    SURVEY_NAME: `$survey_name`,
    SURVEY_RESPONSE: `$survey_response`,
    SURVEY_ITERATION: `$survey_iteration`,
    SURVEY_ITERATION_START_DATE: `$survey_iteration_start_date`,
    SURVEY_PARTIALLY_COMPLETED: `$survey_partially_completed`,
    SURVEY_SUBMISSION_ID: `$survey_submission_id`,
    SURVEY_QUESTIONS: `$survey_questions`,
    SURVEY_COMPLETED: `$survey_completed`,
    PRODUCT_TOUR_ID: `$product_tour_id`,
    SURVEY_LAST_SEEN_DATE: `$survey_last_seen_date`,
    SURVEY_LANGUAGE: `$survey_language`
  },
  hi = { Popover: `popover`, Inline: `inline` },
  gi = {
    SHOWN: `product tour shown`,
    DISMISSED: `product tour dismissed`,
    COMPLETED: `product tour completed`,
    STEP_SHOWN: `product tour step shown`,
    STEP_COMPLETED: `product tour step completed`,
    BUTTON_CLICKED: `product tour button clicked`,
    STEP_SELECTOR_FAILED: `product tour step selector failed`,
    BANNER_CONTAINER_SELECTOR_FAILED: `product tour banner container selector failed`,
    BANNER_ACTION_CLICKED: `product tour banner action clicked`
  },
  _i = {
    TOUR_ID: `$product_tour_id`,
    TOUR_NAME: `$product_tour_name`,
    TOUR_ITERATION: `$product_tour_iteration`,
    TOUR_RENDER_REASON: `$product_tour_render_reason`,
    TOUR_STEP_ID: `$product_tour_step_id`,
    TOUR_STEP_ORDER: `$product_tour_step_order`,
    TOUR_STEP_TYPE: `$product_tour_step_type`,
    TOUR_DISMISS_REASON: `$product_tour_dismiss_reason`,
    TOUR_BUTTON_TEXT: `$product_tour_button_text`,
    TOUR_BUTTON_ACTION: `$product_tour_button_action`,
    TOUR_BUTTON_LINK: `$product_tour_button_link`,
    TOUR_BUTTON_TOUR_ID: `$product_tour_button_tour_id`,
    TOUR_STEPS_COUNT: `$product_tour_steps_count`,
    TOUR_STEP_SELECTOR: `$product_tour_step_selector`,
    TOUR_STEP_SELECTOR_FOUND: `$product_tour_step_selector_found`,
    TOUR_STEP_ELEMENT_TAG: `$product_tour_step_element_tag`,
    TOUR_STEP_ELEMENT_ID: `$product_tour_step_element_id`,
    TOUR_STEP_ELEMENT_CLASSES: `$product_tour_step_element_classes`,
    TOUR_STEP_ELEMENT_TEXT: `$product_tour_step_element_text`,
    TOUR_ERROR: `$product_tour_error`,
    TOUR_MATCHES_COUNT: `$product_tour_matches_count`,
    TOUR_FAILURE_PHASE: `$product_tour_failure_phase`,
    TOUR_WAITED_FOR_ELEMENT: `$product_tour_waited_for_element`,
    TOUR_WAIT_DURATION_MS: `$product_tour_wait_duration_ms`,
    TOUR_BANNER_SELECTOR: `$product_tour_banner_selector`,
    TOUR_LINKED_SURVEY_ID: `$product_tour_linked_survey_id`,
    USE_MANUAL_SELECTOR: `$use_manual_selector`,
    INFERENCE_DATA_PRESENT: `$inference_data_present`,
    TOUR_LAST_SEEN_DATE: `$product_tour_last_seen_date`,
    TOUR_TYPE: `$product_tour_type`
  },
  vi = U(`[RateLimiter]`),
  yi = class {
    constructor(e) {
      (this.serverLimits = {}),
        (this.lastEventRateLimited = !1),
        (this.checkForLimiting = e => {
          var t = e.text;
          if (t && t.length)
            try {
              (JSON.parse(t).quota_limited || []).forEach(e => {
                vi.info((e || `events`) + ` is quota limited.`),
                  (this.serverLimits[e] = new Date().getTime() + 6e4);
              });
            } catch (e) {
              vi.warn(
                `could not rate limit - continuing. Error: "` +
                  e?.message +
                  `"`,
                { text: t }
              );
              return;
            }
        }),
        (this.instance = e),
        (this.lastEventRateLimited = this.clientRateLimitContext(
          !0
        ).isRateLimited);
    }
    get captureEventsPerSecond() {
      return this.instance.config.rate_limiting?.events_per_second || 10;
    }
    get captureEventsBurstLimit() {
      return Math.max(
        this.instance.config.rate_limiting?.events_burst_limit ||
          10 * this.captureEventsPerSecond,
        this.captureEventsPerSecond
      );
    }
    clientRateLimitContext(e) {
      var t;
      e === void 0 && (e = !1);
      var { captureEventsBurstLimit: n, captureEventsPerSecond: r } = this,
        i = new Date().getTime(),
        a = this.instance.persistence?.get_property(Vn) ?? {
          tokens: n,
          last: i
        };
      (a.tokens += ((i - a.last) / 1e3) * r),
        (a.last = i),
        a.tokens > n && (a.tokens = n);
      var o = 1 > a.tokens;
      return (
        o || e || (a.tokens = Math.max(0, a.tokens - 1)),
        !o ||
          this.lastEventRateLimited ||
          e ||
          this.instance.capture(
            `$$client_ingestion_warning`,
            {
              $$client_ingestion_warning_message:
                `posthog-js client rate limited. Config is set to ` +
                r +
                ` events per second and ` +
                n +
                ` events burst limit.`
            },
            { skip_client_rate_limiting: !0 }
          ),
        (this.lastEventRateLimited = o),
        (t = this.instance.persistence) == null || t.set_property(Vn, a),
        { isRateLimited: o, remainingTokens: a.tokens }
      );
    }
    isServerRateLimited(e) {
      var t = this.serverLimits[e || `events`] || !1;
      return !1 !== t && new Date().getTime() < t;
    }
  },
  bi = U(`[RemoteConfig]`),
  xi = class {
    constructor(e) {
      this._instance = e;
    }
    get remoteConfig() {
      var e;
      return (e = m._POSTHOG_REMOTE_CONFIG) == null ||
        (e = e[this._instance.config.token]) == null
        ? void 0
        : e.config;
    }
    Mr(e) {
      var t, n;
      (t = m.__PosthogExtensions__) != null && t.loadExternalDependency
        ? (n = m.__PosthogExtensions__) == null ||
          n.loadExternalDependency == null ||
          n.loadExternalDependency(this._instance, `remote-config`, () =>
            e(this.remoteConfig)
          )
        : e();
    }
    Pr(e) {
      this._instance._send_request({
        method: `GET`,
        url: this._instance.requestRouter.endpointFor(
          `assets`,
          `/array/` + this._instance.config.token + `/config`
        ),
        callback(t) {
          e(t.json);
        }
      });
    }
    load() {
      try {
        if (this.remoteConfig)
          return (
            bi.info(`Using preloaded remote config`, this.remoteConfig),
            this.Rr(this.remoteConfig),
            void this.Or()
          );
        if (this._instance.Lr())
          return void bi.warn(
            `Remote config is disabled. Falling back to local config.`
          );
        this.Mr(e => {
          if (!e)
            return (
              bi.info(
                `No config found after loading remote JS config. Falling back to JSON.`
              ),
              void this.Pr(e => {
                this.Rr(e), this.Or();
              })
            );
          this.Rr(e), this.Or();
        });
      } catch (e) {
        bi.error(`Error loading remote config`, e);
      }
    }
    stop() {
      this.Fr &&= (clearInterval(this.Fr), void 0);
    }
    refresh() {
      !this._instance.Lr() &&
        s &&
        s.visibilityState !== `hidden` &&
        this._instance.reloadFeatureFlags();
    }
    Or() {
      if (!this.Fr) {
        var e = this._instance.config.remote_config_refresh_interval_ms ?? 3e5;
        e !== 0 &&
          (this.Fr = setInterval(() => {
            this.refresh();
          }, e));
      }
    }
    Rr(e) {
      var t;
      e || bi.error(`Failed to fetch remote config from PostHog.`),
        this._instance.Rr(e ?? {}),
        !1 !== e?.hasFeatureFlags &&
          (this._instance.config.advanced_disable_feature_flags_on_first_load ||
            (t = this._instance.featureFlags) == null ||
            t.ensureFlagsLoaded());
    }
  },
  Si = { GZipJS: `gzip-js`, Base64: `base64` },
  Y = Uint8Array,
  X = Uint16Array,
  Ci = Uint32Array,
  wi = new Y([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    4,
    4,
    4,
    4,
    5,
    5,
    5,
    5,
    0,
    0,
    0,
    0
  ]),
  Ti = new Y([
    0,
    0,
    0,
    0,
    1,
    1,
    2,
    2,
    3,
    3,
    4,
    4,
    5,
    5,
    6,
    6,
    7,
    7,
    8,
    8,
    9,
    9,
    10,
    10,
    11,
    11,
    12,
    12,
    13,
    13,
    0,
    0
  ]),
  Ei = new Y([
    16,
    17,
    18,
    0,
    8,
    7,
    9,
    6,
    10,
    5,
    11,
    4,
    12,
    3,
    13,
    2,
    14,
    1,
    15
  ]),
  Di = function(e, t) {
    for (var n = new X(31), r = 0; 31 > r; ++r) n[r] = t += 1 << e[r - 1];
    var i = new Ci(n[30]);
    for (r = 1; 30 > r; ++r)
      for (var a = n[r]; n[r + 1] > a; ++a) i[a] = ((a - n[r]) << 5) | r;
    return [n, i];
  },
  Oi = Di(wi, 2),
  ki = Oi[1];
(Oi[0][28] = 258), (ki[258] = 28);
for (var Ai = Di(Ti, 0)[1], ji = new X(32768), Z = 0; 32768 > Z; ++Z) {
  var Mi = ((43690 & Z) >>> 1) | ((21845 & Z) << 1);
  ji[Z] =
    (((65280 &
      (Mi =
        ((61680 & (Mi = ((52428 & Mi) >>> 2) | ((13107 & Mi) << 2))) >>> 4) |
        ((3855 & Mi) << 4))) >>>
      8) |
      ((255 & Mi) << 8)) >>>
    1;
}
var Ni = function(e, t, n) {
    for (var r = e.length, i = 0, a = new X(t); r > i; ++i) ++a[e[i] - 1];
    var o,
      s = new X(t);
    for (i = 0; t > i; ++i) s[i] = (s[i - 1] + a[i - 1]) << 1;
    if (n) {
      o = new X(1 << t);
      var c = 15 - t;
      for (i = 0; r > i; ++i)
        if (e[i])
          for (
            var l = (i << 4) | e[i],
              u = t - e[i],
              d = s[e[i] - 1]++ << u,
              f = d | ((1 << u) - 1);
            f >= d;
            ++d
          )
            o[ji[d] >>> c] = l;
    } else
      for (o = new X(r), i = 0; r > i; ++i)
        o[i] = ji[s[e[i] - 1]++] >>> (15 - e[i]);
    return o;
  },
  Pi = new Y(288);
for (Z = 0; 144 > Z; ++Z) Pi[Z] = 8;
for (Z = 144; 256 > Z; ++Z) Pi[Z] = 9;
for (Z = 256; 280 > Z; ++Z) Pi[Z] = 7;
for (Z = 280; 288 > Z; ++Z) Pi[Z] = 8;
var Fi = new Y(32);
for (Z = 0; 32 > Z; ++Z) Fi[Z] = 5;
var Ii = Ni(Pi, 9, 0),
  Li = Ni(Fi, 5, 0),
  Ri = function(e) {
    return ((e / 8) >> 0) + (7 & e && 1);
  },
  zi = function(e, t, n) {
    (n == null || n > e.length) && (n = e.length);
    var r = new (e instanceof X ? X : e instanceof Ci ? Ci : Y)(n - t);
    return r.set(e.subarray(t, n)), r;
  },
  Bi = function(e, t, n) {
    var r = (t / 8) >> 0;
    (e[r] |= n <<= 7 & t), (e[r + 1] |= n >>> 8);
  },
  Vi = function(e, t, n) {
    var r = (t / 8) >> 0;
    (e[r] |= n <<= 7 & t), (e[r + 1] |= n >>> 8), (e[r + 2] |= n >>> 16);
  },
  Hi = function(e, t) {
    for (var n = [], r = 0; e.length > r; ++r)
      e[r] && n.push({ s: r, f: e[r] });
    var i = n.length,
      a = n.slice();
    if (!i) return [new Y(0), 0];
    if (i == 1) {
      var o = new Y(n[0].s + 1);
      return (o[n[0].s] = 1), [o, 1];
    }
    n.sort(function(e, t) {
      return e.f - t.f;
    }),
      n.push({ s: -1, f: 25001 });
    var s = n[0],
      c = n[1],
      l = 0,
      u = 1,
      d = 2;
    for (n[0] = { s: -1, f: s.f + c.f, l: s, r: c }; u != i - 1; )
      (s = n[n[d].f > n[l].f ? l++ : d++]),
        (c = n[l != u && n[d].f > n[l].f ? l++ : d++]),
        (n[u++] = { s: -1, f: s.f + c.f, l: s, r: c });
    var f = a[0].s;
    for (r = 1; i > r; ++r) a[r].s > f && (f = a[r].s);
    var p = new X(f + 1),
      m = Ui(n[u - 1], p, 0);
    if (m > t) {
      r = 0;
      var h = 0,
        g = m - t,
        _ = 1 << g;
      for (
        a.sort(function(e, t) {
          return p[t.s] - p[e.s] || e.f - t.f;
        });
        i > r;
        ++r
      ) {
        var v = a[r].s;
        if (t >= p[v]) break;
        (h += _ - (1 << (m - p[v]))), (p[v] = t);
      }
      for (h >>>= g; h > 0; ) {
        var y = a[r].s;
        t > p[y] ? (h -= 1 << (t - p[y]++ - 1)) : ++r;
      }
      for (; r >= 0 && h; --r) {
        var b = a[r].s;
        p[b] == t && (--p[b], ++h);
      }
      m = t;
    }
    return [new Y(p), m];
  },
  Ui = function(e, t, n) {
    return e.s == -1
      ? Math.max(Ui(e.l, t, n + 1), Ui(e.r, t, n + 1))
      : (t[e.s] = n);
  },
  Wi = function(e) {
    for (var t = e.length; t && !e[--t]; );
    for (
      var n = new X(++t),
        r = 0,
        i = e[0],
        a = 1,
        o = function(e) {
          n[r++] = e;
        },
        s = 1;
      t >= s;
      ++s
    )
      if (e[s] == i && s != t) ++a;
      else {
        if (!i && a > 2) {
          for (; a > 138; a -= 138) o(32754);
          a > 2 &&
            (o(a > 10 ? ((a - 11) << 5) | 28690 : ((a - 3) << 5) | 12305),
            (a = 0));
        } else if (a > 3) {
          for (o(i), --a; a > 6; a -= 6) o(8304);
          a > 2 && (o(((a - 3) << 5) | 8208), (a = 0));
        }
        for (; a--; ) o(i);
        (a = 1), (i = e[s]);
      }
    return [n.subarray(0, r), t];
  },
  Gi = function(e, t) {
    for (var n = 0, r = 0; t.length > r; ++r) n += e[r] * t[r];
    return n;
  },
  Ki = function(e, t, n) {
    var r = n.length,
      i = Ri(t + 2);
    (e[i] = 255 & r),
      (e[i + 1] = r >>> 8),
      (e[i + 2] = 255 ^ e[i]),
      (e[i + 3] = 255 ^ e[i + 1]);
    for (var a = 0; r > a; ++a) e[i + a + 4] = n[a];
    return 8 * (i + 4 + r);
  },
  qi = function(e, t, n, r, i, a, o, s, c, l, u) {
    Bi(t, u++, n), ++i[256];
    for (
      var d = Hi(i, 15),
        f = d[0],
        p = d[1],
        m = Hi(a, 15),
        h = m[0],
        g = m[1],
        _ = Wi(f),
        v = _[0],
        y = _[1],
        b = Wi(h),
        x = b[0],
        S = b[1],
        C = new X(19),
        w = 0;
      v.length > w;
      ++w
    )
      C[31 & v[w]]++;
    for (w = 0; x.length > w; ++w) C[31 & x[w]]++;
    for (
      var ee = Hi(C, 7), T = ee[0], te = ee[1], E = 19;
      E > 4 && !T[Ei[E - 1]];
      --E
    );
    var ne,
      D,
      re,
      O,
      k = (l + 5) << 3,
      A = Gi(i, Pi) + Gi(a, Fi) + o,
      ie =
        Gi(i, f) +
        Gi(a, h) +
        o +
        14 +
        3 * E +
        Gi(C, T) +
        (2 * C[16] + 3 * C[17] + 7 * C[18]);
    if (A >= k && ie >= k) return Ki(t, u, e.subarray(c, c + l));
    if ((Bi(t, u, 1 + (A > ie)), (u += 2), A > ie)) {
      (ne = Ni(f, p, 0)), (D = f), (re = Ni(h, g, 0)), (O = h);
      var ae = Ni(T, te, 0);
      for (
        Bi(t, u, y - 257),
          Bi(t, u + 5, S - 1),
          Bi(t, u + 10, E - 4),
          u += 14,
          w = 0;
        E > w;
        ++w
      )
        Bi(t, u + 3 * w, T[Ei[w]]);
      u += 3 * E;
      for (var j = [v, x], M = 0; 2 > M; ++M) {
        var N = j[M];
        for (w = 0; N.length > w; ++w)
          Bi(t, u, ae[(P = 31 & N[w])]),
            (u += T[P]),
            P > 15 && (Bi(t, u, (N[w] >>> 5) & 127), (u += N[w] >>> 12));
      }
    } else (ne = Ii), (D = Pi), (re = Li), (O = Fi);
    for (w = 0; s > w; ++w)
      if (r[w] > 255) {
        var P;
        Vi(t, u, ne[257 + (P = (r[w] >>> 18) & 31)]),
          (u += D[P + 257]),
          P > 7 && (Bi(t, u, (r[w] >>> 23) & 31), (u += wi[P]));
        var F = 31 & r[w];
        Vi(t, u, re[F]),
          (u += O[F]),
          F > 3 && (Vi(t, u, (r[w] >>> 5) & 8191), (u += Ti[F]));
      } else Vi(t, u, ne[r[w]]), (u += D[r[w]]);
    return Vi(t, u, ne[256]), u + D[256];
  },
  Ji = new Ci([
    65540,
    131080,
    131088,
    131104,
    262176,
    1048704,
    1048832,
    2114560,
    2117632
  ]),
  Yi = (function() {
    for (var e = new Ci(256), t = 0; 256 > t; ++t) {
      for (var n = t, r = 9; --r; ) n = (1 & n && 3988292384) ^ (n >>> 1);
      e[t] = n;
    }
    return e;
  })(),
  Xi = function(e, t, n) {
    for (; n; ++t) (e[t] = n), (n >>>= 8);
  };
function Zi(e, t) {
  t === void 0 && (t = {});
  var n = (function() {
      var e = 4294967295;
      return {
        p(t) {
          for (var n = e, r = 0; t.length > r; ++r)
            n = Yi[(255 & n) ^ t[r]] ^ (n >>> 8);
          e = n;
        },
        d() {
          return 4294967295 ^ e;
        }
      };
    })(),
    r = e.length;
  n.p(e);
  var i,
    a,
    o,
    s,
    c,
    l =
      ((s = 10 + (((i = t).filename && i.filename.length + 1) || 0)),
      (c = 8),
      (function(e, t, n, r, i, a) {
        var o = e.length,
          s = new Y(r + o + 5 * (1 + Math.floor(o / 7e3)) + i),
          c = s.subarray(r, s.length - i),
          l = 0;
        if (!t || 8 > o)
          for (var u = 0; o >= u; u += 65535) {
            var d = u + 65535;
            o > d
              ? (l = Ki(c, l, e.subarray(u, d)))
              : ((c[u] = !0), (l = Ki(c, l, e.subarray(u, o))));
          }
        else {
          for (
            var f = Ji[t - 1],
              p = f >>> 13,
              m = 8191 & f,
              h = (1 << n) - 1,
              g = new X(32768),
              _ = new X(h + 1),
              v = Math.ceil(n / 3),
              y = 2 * v,
              b = function(t) {
                return (e[t] ^ (e[t + 1] << v) ^ (e[t + 2] << y)) & h;
              },
              x = new Ci(25e3),
              S = new X(288),
              C = new X(32),
              w = 0,
              ee = 0,
              T = ((u = 0), 0),
              te = 0,
              E = 0;
            o > u;
            ++u
          ) {
            var ne = b(u),
              D = 32767 & u,
              re = _[ne];
            if (((g[D] = re), (_[ne] = D), u >= te)) {
              var O = o - u;
              if ((w > 7e3 || T > 24576) && O > 423) {
                (l = qi(e, c, 0, x, S, C, ee, T, E, u - E, l)),
                  (T = w = ee = 0),
                  (E = u);
                for (var k = 0; 286 > k; ++k) S[k] = 0;
                for (k = 0; 30 > k; ++k) C[k] = 0;
              }
              var A = 2,
                ie = 0,
                ae = m,
                j = (D - re) & 32767;
              if (O > 2 && ne == b(u - j))
                for (
                  var M = Math.min(p, O) - 1,
                    N = Math.min(32767, u),
                    P = Math.min(258, O);
                  N >= j && --ae && D != re;

                ) {
                  if (e[u + A] == e[u + A - j]) {
                    for (var F = 0; P > F && e[u + F] == e[u + F - j]; ++F);
                    if (F > A) {
                      if (((A = F), (ie = j), F > M)) break;
                      var I = Math.min(j, F - 2),
                        L = 0;
                      for (k = 0; I > k; ++k) {
                        var oe = (u - j + k + 32768) & 32767,
                          se = (oe - g[oe] + 32768) & 32767;
                        se > L && ((L = se), (re = oe));
                      }
                    }
                  }
                  j += ((D = re) - (re = g[D]) + 32768) & 32767;
                }
              if (ie) {
                x[T++] = 268435456 | (ki[A] << 18) | Ai[ie];
                var R = 31 & ki[A],
                  z = 31 & Ai[ie];
                (ee += wi[R] + Ti[z]), ++S[257 + R], ++C[z], (te = u + A), ++w;
              } else (x[T++] = e[u]), ++S[e[u]];
            }
          }
          l = qi(e, c, !0, x, S, C, ee, T, E, u - E, l);
        }
        return zi(s, 0, r + Ri(l) + i);
      })(
        (a = e),
        (o = t).level == null ? 6 : o.level,
        o.mem == null
          ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(a.length))))
          : 12 + o.mem,
        s,
        c
      )),
    u = l.length;
  return (
    (function(e, t) {
      var n = t.filename;
      if (
        ((e[0] = 31),
        (e[1] = 139),
        (e[2] = 8),
        (e[8] = 2 > t.level ? 4 : t.level == 9 ? 2 : 0),
        (e[9] = 3),
        t.mtime != 0 &&
          Xi(e, 4, Math.floor(new Date(t.mtime || Date.now()) / 1e3)),
        n)
      ) {
        e[3] = 8;
        for (var r = 0; n.length >= r; ++r) e[r + 10] = n.charCodeAt(r);
      }
    })(l, t),
    Xi(l, u - 8, n.d()),
    Xi(l, u - 4, r),
    l
  );
}
var Qi = !!u || !!l,
  $i = `text/plain`,
  ea = !1,
  ta = (e, t) => {
    var [n, r] = e.split(`#`),
      [i, a] = n.split(`?`);
    if (!a) return e;
    var o = a
      .split(`&`)
      .filter(e => e.split(`=`)[0] !== t)
      .join(`&`);
    return i + (o ? `?` + o : ``) + (r ? `#` + r : ``);
  },
  na = function(e, t, n) {
    n === void 0 && (n = !0);
    var [r, i] = e.split(`?`),
      a = y({}, t),
      o =
        i?.split(`&`).map(e => {
          var t,
            [r, i] = e.split(`=`),
            o = n && (t = a[r]) != null ? t : i;
          return delete a[r], r + `=` + o;
        }) ?? [],
      s = (function(e, t) {
        var n, r;
        t === void 0 && (t = `&`);
        var i = [];
        return (
          W(e, function(e, t) {
            I(e) ||
              I(t) ||
              t === `undefined` ||
              ((n = encodeURIComponent(
                (e => e instanceof File)(e) ? e.name : e.toString()
              )),
              (r = encodeURIComponent(t)),
              (i[i.length] = r + `=` + n));
          }),
          i.join(t)
        );
      })(a);
    return s && o.push(s), r + `?` + o.join(`&`);
  },
  ra = (e, t) =>
    JSON.stringify(e, (e, t) => (typeof t == `bigint` ? t.toString() : t), t),
  ia = e => {
    if (e.tr) return e.tr;
    var { data: t, compression: n } = e;
    if (t) {
      if (n === Si.GZipJS) {
        var r = Zi(
          (function(e, t) {
            var n = e.length;
            if (typeof TextEncoder < `u`) return new TextEncoder().encode(e);
            for (
              var r = new Y(e.length + (e.length >>> 1)),
                i = 0,
                a = function(e) {
                  r[i++] = e;
                },
                o = 0;
              n > o;
              ++o
            ) {
              if (i + 5 > r.length) {
                var s = new Y(i + 8 + ((n - o) << 1));
                s.set(r), (r = s);
              }
              var c = e.charCodeAt(o);
              128 > c
                ? a(c)
                : 2048 > c
                ? (a(192 | (c >>> 6)), a(128 | (63 & c)))
                : c > 55295 && 57344 > c
                ? (a(
                    240 |
                      ((c =
                        (65536 + (1047552 & c)) |
                        (1023 & e.charCodeAt(++o))) >>>
                        18)
                  ),
                  a(128 | ((c >>> 12) & 63)),
                  a(128 | ((c >>> 6) & 63)),
                  a(128 | (63 & c)))
                : (a(224 | (c >>> 12)),
                  a(128 | ((c >>> 6) & 63)),
                  a(128 | (63 & c)));
            }
            return zi(r, 0, i);
          })(ra(t)),
          { mtime: 0 }
        );
        return {
          contentType: $i,
          body: r.buffer.slice(r.byteOffset, r.byteOffset + r.byteLength),
          estimatedSize: r.byteLength
        };
      }
      if (n === Si.Base64) {
        var i = (e =>
          `data=` + encodeURIComponent(typeof e == `string` ? e : ra(e)))(
          (function(e) {
            return (
              e &&
              btoa(
                encodeURIComponent(e).replace(/%([0-9A-F]{2})/g, (e, t) =>
                  String.fromCharCode(parseInt(t, 16))
                )
              )
            );
          })(ra(t))
        );
        return {
          contentType: `application/x-www-form-urlencoded`,
          body: i,
          estimatedSize: new Blob([i]).size
        };
      }
      var a = ra(t);
      return {
        contentType: `application/json`,
        body: a,
        estimatedSize: new Blob([a]).size
      };
    }
  },
  aa = e => {
    var t,
      n,
      r,
      i = ia(e);
    return !i ||
      ((n = e.compression),
      (r = Gr(e.url, `compression`)),
      n !== S.GZipJS && r !== S.GZipJS && r !== `gzip`) ||
      ((t = i.body) instanceof ArrayBuffer
        ? ee(new Uint8Array(t))
        : ArrayBuffer.isView(t) &&
          ee(new Uint8Array(t.buffer, t.byteOffset, t.byteLength)))
      ? { url: e.url, encodedBody: i }
      : ((ea = !0),
        {
          url: ta(e.url, `compression`),
          encodedBody: ia(y({}, e, { compression: void 0, tr: void 0 }))
        });
  },
  oa = (function() {
    var e = v(function*(e) {
      var t = yield (function(e, t, n) {
        return ne.apply(this, arguments);
      })(ra(e.data), g.DEBUG, { rethrow: !0 });
      if (!t) return e;
      var n = yield t.arrayBuffer();
      return y({}, e, {
        tr: { contentType: $i, body: n, estimatedSize: n.byteLength }
      });
    });
    return function(t) {
      return e.apply(this, arguments);
    };
  })(),
  sa = (e, t) =>
    na(e, {
      _: new Date().getTime().toString(),
      ver: g.JS_SDK_VERSION,
      compression: t
    }),
  ca = [];
l &&
  ca.push({
    transport: `fetch`,
    method(e) {
      var { url: t, encodedBody: n } = aa(e),
        { contentType: r, body: i, estimatedSize: a } = n ?? {},
        o = new Headers();
      W(e.headers, function(e, t) {
        o.append(t, e);
      }),
        r && o.append(`Content-Type`, r);
      var s = null;
      if (d) {
        var c = new d();
        s = {
          signal: c.signal,
          timeout: setTimeout(() => c.abort(), e.timeout)
        };
      }
      l(
        t,
        y(
          {
            method: e?.method || `GET`,
            headers: o,
            keepalive: e.method === `POST` && 52428.8 > (a || 0),
            body: i,
            signal: s?.signal
          },
          e.fetchOptions
        )
      )
        .then(t =>
          t.text().then(n => {
            var r = { statusCode: t.status, text: n };
            if (t.status === 200)
              try {
                r.json = JSON.parse(n);
              } catch (e) {
                H.error(e);
              }
            e.callback == null || e.callback(r);
          })
        )
        .catch(t => {
          H.error(t),
            e.callback == null || e.callback({ statusCode: 0, error: t });
        })
        .finally(() => (s ? clearTimeout(s.timeout) : null));
    }
  }),
  u &&
    ca.push({
      transport: `XHR`,
      method(e) {
        var t = new u(),
          { url: n, encodedBody: r } = aa(e);
        t.open(e.method || `GET`, n, !0);
        var { contentType: i, body: a } = r ?? {};
        W(e.headers, function(e, n) {
          t.setRequestHeader(n, e);
        }),
          i && t.setRequestHeader(`Content-Type`, i),
          e.timeout && (t.timeout = e.timeout),
          e.disableXHRCredentials || (t.withCredentials = !0),
          (t.onreadystatechange = () => {
            if (t.readyState === 4) {
              var n = { statusCode: t.status, text: t.responseText };
              if (t.status === 200)
                try {
                  n.json = JSON.parse(t.responseText);
                } catch {}
              e.callback == null || e.callback(n);
            }
          }),
          t.send(a);
      }
    }),
  o != null &&
    o.sendBeacon &&
    ca.push({
      transport: `sendBeacon`,
      method(e) {
        try {
          var { url: t, encodedBody: n } = aa(e),
            r = na(t, { beacon: `1` }),
            { contentType: i, body: a } = n ?? {};
          if (!a) return;
          var s = a instanceof Blob ? a : new Blob([a], { type: i });
          o.sendBeacon(r, s);
        } catch {}
      }
    });
var la = 3e3,
  ua = class {
    constructor(e, t) {
      (this.Ar = !0),
        (this.Nr = []),
        (this.$r = ve(
          t?.flush_interval_ms || la,
          250,
          5e3,
          H.createLogger(`flush interval`),
          la
        )),
        (this.Dr = e);
    }
    enqueue(e) {
      this.Nr.push(e), this.qr || this.jr();
    }
    unload() {
      this.Hr();
      var e = this.Nr.length > 0 ? this.Ur() : {},
        t = Object.values(e);
      [
        ...t.filter(e => e.url.indexOf(`/e`) === 0),
        ...t.filter(e => e.url.indexOf(`/e`) !== 0)
      ].map(e => {
        this.Dr(y({}, e, { transport: `sendBeacon` }));
      });
    }
    enable() {
      (this.Ar = !1), this.jr();
    }
    jr() {
      var e = this;
      this.Ar ||
        (this.qr = setTimeout(() => {
          if ((this.Hr(), this.Nr.length > 0)) {
            var t = this.Ur(),
              n = function() {
                var n = t[r],
                  i = new Date().getTime();
                n.data &&
                  M(n.data) &&
                  W(n.data, e => {
                    (e.offset = Math.abs(e.timestamp - i)), delete e.timestamp;
                  }),
                  e.Dr(n);
              };
            for (var r in t) n();
          }
        }, this.$r));
    }
    Hr() {
      clearTimeout(this.qr), (this.qr = void 0);
    }
    Ur() {
      var e = {};
      return (
        W(this.Nr, t => {
          var n,
            r = t,
            i = (r ? r.batchKey : null) || r.url;
          I(e[i]) && (e[i] = y({}, r, { data: [] })),
            (n = e[i].data) == null || n.push(r.data);
        }),
        (this.Nr = []),
        e
      );
    }
  },
  da = [`retriesPerformedSoFar`],
  fa = class {
    constructor(e) {
      (this.Br = !1),
        (this.zr = 3e3),
        (this.Nr = []),
        (this._instance = e),
        (this.Nr = []),
        (this.Vr = !0),
        !I(i) &&
          `onLine` in i.navigator &&
          ((this.Vr = i.navigator.onLine),
          (this.Wr = () => {
            (this.Vr = !0), this.Zr();
          }),
          (this.Gr = () => {
            this.Vr = !1;
          }),
          K(i, `online`, this.Wr),
          K(i, `offline`, this.Gr));
    }
    get length() {
      return this.Nr.length;
    }
    retriableRequest(e) {
      var { retriesPerformedSoFar: t } = e,
        n = b(e, da);
      ce(t) && (n.url = na(n.url, { retry_count: t })),
        this._instance._send_request(
          y({}, n, {
            callback: e => {
              e.statusCode === 200 ||
              (e.statusCode >= 400 && 500 > e.statusCode) ||
              (t ?? 0) >= 10
                ? n.callback == null || n.callback(e)
                : this.Qr(y({ retriesPerformedSoFar: t }, n));
            }
          })
        );
    }
    Qr(e) {
      var t = e.retriesPerformedSoFar || 0;
      e.retriesPerformedSoFar = t + 1;
      var n = (function(e) {
          var t = 3e3 * 2 ** e,
            n = t / 2,
            r = Math.min(18e5, t),
            i = Math.random() - 0.5;
          return Math.ceil(r + i * (r - n));
        })(t),
        r = Date.now() + n;
      this.Nr.push({ retryAt: r, requestOptions: e });
      var i = `Enqueued failed request for retry in ` + n;
      navigator.onLine || (i += ` (Browser is offline)`),
        H.warn(i),
        this.Br || ((this.Br = !0), this.Jr());
    }
    Jr() {
      if ((this.Kr && clearTimeout(this.Kr), this.Nr.length === 0))
        return (this.Br = !1), void (this.Kr = void 0);
      this.Kr = setTimeout(() => {
        this.Vr && this.Nr.length > 0 && this.Zr(), this.Jr();
      }, this.zr);
    }
    Zr() {
      var e = Date.now(),
        t = [],
        n = this.Nr.filter(n => e > n.retryAt || (t.push(n), !1));
      if (((this.Nr = t), n.length > 0))
        for (var { requestOptions: r } of n) this.retriableRequest(r);
    }
    unload() {
      for (var { requestOptions: e } of ((this.Kr &&=
        (clearTimeout(this.Kr), void 0)),
      (this.Br = !1),
      I(i) ||
        ((this.Wr &&= (i.removeEventListener(`online`, this.Wr), void 0)),
        (this.Gr &&= (i.removeEventListener(`offline`, this.Gr), void 0))),
      this.Nr))
        try {
          this._instance._send_request(y({}, e, { transport: `sendBeacon` }));
        } catch (e) {
          H.error(e);
        }
      this.Nr = [];
    }
  },
  pa = class {
    constructor(e) {
      (this.Yr = () => {
        this.Xr ||= {};
        var e = this.scrollElement(),
          t = this.scrollY(),
          n = e ? Math.max(0, e.scrollHeight - e.clientHeight) : 0,
          r = t + (e?.clientHeight || 0),
          i = e?.scrollHeight || 0;
        (this.Xr.lastScrollY = Math.ceil(t)),
          (this.Xr.maxScrollY = Math.max(t, this.Xr.maxScrollY ?? 0)),
          (this.Xr.maxScrollHeight = Math.max(n, this.Xr.maxScrollHeight ?? 0)),
          (this.Xr.lastContentY = r),
          (this.Xr.maxContentY = Math.max(r, this.Xr.maxContentY ?? 0)),
          (this.Xr.maxContentHeight = Math.max(
            i,
            this.Xr.maxContentHeight ?? 0
          ));
      }),
        (this._instance = e);
    }
    get ei() {
      return this._instance.config.scroll_root_selector;
    }
    getContext() {
      return this.Xr;
    }
    resetContext() {
      var e = this.Xr;
      return setTimeout(this.Yr, 0), e;
    }
    startMeasuringScrollPosition() {
      K(i, `scroll`, this.Yr, { capture: !0 }),
        K(i, `scrollend`, this.Yr, { capture: !0 }),
        K(i, `resize`, this.Yr);
    }
    scrollElement() {
      if (!this.ei) return i?.document.documentElement;
      for (var e of M(this.ei) ? this.ei : [this.ei]) {
        var t = i?.document.querySelector(e);
        if (t) return t;
      }
    }
    scrollY() {
      if (this.ei) {
        var e = this.scrollElement();
        return (e && e.scrollTop) || 0;
      }
      return (
        (i &&
          (i.scrollY ||
            i.pageYOffset ||
            i.document.documentElement.scrollTop)) ||
        0
      );
    }
    scrollX() {
      if (this.ei) {
        var e = this.scrollElement();
        return (e && e.scrollLeft) || 0;
      }
      return (
        (i &&
          (i.scrollX ||
            i.pageXOffset ||
            i.document.documentElement.scrollLeft)) ||
        0
      );
    }
  },
  ma = e =>
    ai(
      e?.config.mask_personal_data_properties,
      e?.config.custom_personal_data_properties
    ),
  ha = class {
    constructor(e, t, n, r) {
      (this.ti = e => {
        var t = this.ri();
        if (!t || t.sessionId !== e) {
          var n = { sessionId: e, props: this.ii(this._instance) };
          this.ni.register({ [Bn]: n });
        }
      }),
        (this._instance = e),
        (this.si = t),
        (this.ni = n),
        (this.ii = r || ma),
        this.si.onSessionId(this.ti);
    }
    ri() {
      return this.ni.props[Bn];
    }
    getSetOnceProps() {
      var e = this.ri()?.props;
      return e
        ? `r` in e
          ? oi(e)
          : {
              $referring_domain: e.referringDomain,
              $pathname: e.initialPathName,
              utm_source: e.utm_source,
              utm_campaign: e.utm_campaign,
              utm_medium: e.utm_medium,
              utm_content: e.utm_content,
              utm_term: e.utm_term
            }
        : {};
    }
    getSessionProps() {
      var e = {};
      return (
        W(pr(this.getSetOnceProps()), (t, n) => {
          n === `$current_url` && (n = `url`),
            (e[`$session_entry_` + A(n)] = t);
        }),
        e
      );
    }
  },
  ga = class {
    constructor() {
      this.oi = {};
    }
    on(e, t) {
      return (
        this.oi[e] || (this.oi[e] = []),
        this.oi[e].push(t),
        () => {
          this.oi[e] = this.oi[e].filter(e => e !== t);
        }
      );
    }
    emit(e, t) {
      for (var n of this.oi[e] || []) n(t);
      for (var r of this.oi[`*`] || []) r(e, t);
    }
  },
  _a = U(`[SessionId]`),
  va = class {
    on(e, t) {
      return this.ai.on(e, t);
    }
    constructor(e, t, n) {
      var r;
      if (
        ((this.ui = []),
        (this.li = void 0),
        (this.ai = new ga()),
        (this.hi = (e, t) =>
          !(!ce(e) || !ce(t)) && Math.abs(e - t) > this.sessionTimeoutMs),
        !e.persistence)
      )
        throw Error(`SessionIdManager requires a PostHogPersistence instance`);
      if (e.config.cookieless_mode === $n)
        throw Error(
          `SessionIdManager cannot be used with cookieless_mode="always"`
        );
      (this.qt = e.config),
        (this.ni = e.persistence),
        (this.ci = void 0),
        (this.di = void 0),
        (this._sessionStartTimestamp = null),
        (this._sessionActivityTimestamp = null),
        (this.vi = t || Sr),
        (this.fi = n || Sr);
      var i = this.qt.persistence_name || this.qt.token;
      if (
        ((this._sessionTimeoutMs =
          1e3 *
          ve(
            this.qt.session_idle_timeout_seconds || 1800,
            60,
            36e3,
            _a.createLogger(`session_idle_timeout_seconds`),
            1800
          )),
        e.register({ $configured_session_timeout_ms: this._sessionTimeoutMs }),
        this.pi(),
        (this.gi = `ph_` + i + `_window_id`),
        (this.mi = `ph_` + i + `_primary_window_exists`),
        this.yi())
      ) {
        var a = J.F(this.gi),
          o = J.F(this.mi);
        a && !o ? (this.ci = a) : J.q(this.gi), J.N(this.mi, !0);
      }
      if ((r = this.qt.bootstrap) != null && r.sessionID)
        try {
          var s = (e => {
            var t = this.qt.bootstrap.sessionID.replace(/-/g, ``);
            if (t.length !== 32) throw Error(`Not a valid UUID`);
            if (t[12] !== `7`) throw Error(`Not a UUIDv7`);
            return parseInt(t.substring(0, 12), 16);
          })();
          this.bi(this.qt.bootstrap.sessionID, new Date().getTime(), s);
        } catch (e) {
          _a.error(`Invalid sessionID in bootstrap`, e);
        }
      this.wi();
    }
    get sessionTimeoutMs() {
      return this._sessionTimeoutMs;
    }
    onSessionId(e) {
      return (
        I(this.ui) && (this.ui = []),
        this.ui.push(e),
        this.di && e(this.di, this.ci),
        () => {
          this.ui = this.ui.filter(t => t !== e);
        }
      );
    }
    yi() {
      return this.qt.persistence !== `memory` && !this.ni._r && J.R();
    }
    xi(e) {
      e !== this.ci && ((this.ci = e), this.yi() && J.N(this.gi, e));
    }
    Si() {
      return this.ci ? this.ci : this.yi() ? J.F(this.gi) : null;
    }
    bi(e, t, n) {
      (e === this.di &&
        t === this._sessionActivityTimestamp &&
        n === this._sessionStartTimestamp) ||
        ((this._sessionStartTimestamp = n),
        (this._sessionActivityTimestamp = t),
        (this.di = e),
        this.ni.register({ [bn]: [t, e, n] }));
    }
    ki() {
      var e = this.ni.props[bn];
      return M(e) && e.length === 2 && e.push(e[0]), e || [0, null, 0];
    }
    resetSessionId() {
      this.bi(null, null, null);
    }
    destroy() {
      clearTimeout(this.Ci),
        (this.Ci = void 0),
        this.li &&
          i &&
          (i.removeEventListener(ir, this.li, { capture: !1 }),
          (this.li = void 0)),
        (this.ui = []);
    }
    wi() {
      (this.li = () => {
        this.yi() && J.q(this.mi);
      }),
        K(i, ir, this.li, { capture: !1 });
    }
    checkAndGetSessionAndWindowId(e, t) {
      if (
        (e === void 0 && (e = !1),
        t === void 0 && (t = null),
        this.qt.cookieless_mode === $n)
      )
        throw Error(
          `checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"`
        );
      var n = t || new Date().getTime(),
        [r, i, a] = this.ki(),
        o = this.Si(),
        s = ce(a) && Math.abs(n - a) > 864e5,
        c = !1,
        l = !i,
        u = !l && !e && this.hi(n, r);
      l || u || s
        ? ((i = this.vi()),
          (o = this.fi()),
          _a.info(`new session ID generated`, {
            sessionId: i,
            windowId: o,
            changeReason: {
              noSessionId: l,
              activityTimeout: u,
              sessionPastMaximumLength: s
            }
          }),
          (a = n),
          (c = !0))
        : o || ((o = this.fi()), (c = !0));
      var d = ce(r) && e && !s ? r : n,
        f = ce(a) ? a : new Date().getTime();
      return (
        this.xi(o),
        this.bi(i, d, f),
        e || this.pi(),
        c &&
          this.ui.forEach(e =>
            e(
              i,
              o,
              c
                ? {
                    noSessionId: l,
                    activityTimeout: u,
                    sessionPastMaximumLength: s
                  }
                : void 0
            )
          ),
        {
          sessionId: i,
          windowId: o,
          sessionStartTimestamp: f,
          changeReason: c
            ? {
                noSessionId: l,
                activityTimeout: u,
                sessionPastMaximumLength: s
              }
            : void 0,
          lastActivityTimestamp: r
        }
      );
    }
    pi() {
      clearTimeout(this.Ci),
        (this.Ci = setTimeout(() => {
          var [e] = this.ki();
          if (this.hi(new Date().getTime(), e)) {
            var t = this.di;
            this.resetSessionId(),
              this.ai.emit(`forcedIdleReset`, { idleSessionId: t });
          }
        }, 1.1 * this.sessionTimeoutMs));
    }
  },
  ya = function(e, t) {
    if (!e) return !1;
    var n = e.userAgent;
    if (n && re(n, t)) return !0;
    try {
      var r = e?.userAgentData;
      if (r != null && r.brands && r.brands.some(e => re(e?.brand, t)))
        return !0;
    } catch {}
    return !!e.webdriver;
  },
  ba = function(e, t) {
    if (
      !(function(e) {
        try {
          new RegExp(e);
        } catch {
          return !1;
        }
        return !0;
      })(t)
    )
      return !1;
    try {
      return new RegExp(t).test(e);
    } catch {
      return !1;
    }
  };
function xa(e, t, n) {
  return ra({
    distinct_id: e,
    userPropertiesToSet: t,
    userPropertiesToSetOnce: n
  });
}
var Sa = {
    exact: (e, t) => t.some(t => e.some(e => t === e)),
    is_not: (e, t) => t.every(t => e.every(e => t !== e)),
    regex: (e, t) => t.some(t => e.some(e => ba(t, e))),
    not_regex: (e, t) => t.every(t => e.every(e => !ba(t, e))),
    icontains: (e, t) =>
      t.map(Ca).some(t => e.map(Ca).some(e => t.includes(e))),
    not_icontains: (e, t) =>
      t.map(Ca).every(t => e.map(Ca).every(e => !t.includes(e))),
    gt: (e, t) =>
      t.some(t => {
        var n = parseFloat(t);
        return !isNaN(n) && e.some(e => n > parseFloat(e));
      }),
    lt: (e, t) =>
      t.some(t => {
        var n = parseFloat(t);
        return !isNaN(n) && e.some(e => n < parseFloat(e));
      })
  },
  Ca = e => e.toLowerCase();
function wa(e, t) {
  return (
    !e ||
    Object.entries(e).every(e => {
      var [n, r] = e,
        i = t?.[n];
      if (I(i) || se(i)) return !1;
      var a = [String(i)],
        o = Sa[r.operator];
      return !!o && o(r.values, a);
    })
  );
}
var Ta = `custom`,
  Ea = `i.posthog.com`,
  Da = /^\/static\//,
  Oa = class {
    constructor(e) {
      (this.Ii = {}), (this.instance = e);
    }
    get apiHost() {
      var e = this.instance.config.api_host.trim().replace(/\/$/, ``);
      return e === `https://app.posthog.com` ? `https://us.i.posthog.com` : e;
    }
    get flagsApiHost() {
      var e = this.instance.config.flags_api_host;
      return e ? e.trim().replace(/\/$/, ``) : this.apiHost;
    }
    get uiHost() {
      var e = this.instance.config.ui_host?.replace(/\/$/, ``);
      return (
        (e ||= this.apiHost.replace(`.` + Ea, `.posthog.com`)),
        e === `https://app.posthog.com` ? `https://us.posthog.com` : e
      );
    }
    get region() {
      return (
        this.Ii[this.apiHost] ||
          (this.Ii[
            this.apiHost
          ] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(
            this.apiHost
          )
            ? `us`
            : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost)
            ? `eu`
            : Ta),
        this.Ii[this.apiHost]
      );
    }
    Ti(e) {
      var t = this.instance.config
        .__preview_external_dependency_versioned_paths;
      if (typeof t == `string` && Da.test(e))
        return t.trim().replace(/\/$/, ``) || void 0;
    }
    endpointFor(e, t) {
      if (
        (t === void 0 && (t = ``),
        (t &&= t[0] === `/` ? t : `/` + t),
        e === `ui`)
      )
        return this.uiHost + t;
      if (e === `flags`) return this.flagsApiHost + t;
      if (e === `assets`) {
        var n = this.Ti(t);
        if (n) return `` + n + t;
      }
      if (this.region === Ta) return this.apiHost + t;
      var r = Ea + t;
      switch (e) {
        case `assets`:
          return `https://` + this.region + `-assets.` + r;
        case `api`:
          return `https://` + this.region + `.` + r;
      }
    }
  },
  Q = U(`[Surveys]`),
  ka = `seenSurvey_`,
  Aa = [fi.Popover, fi.Widget, fi.API],
  ja = { ignoreConditions: !1, ignoreDelay: !1, displayType: hi.Popover },
  Ma = U(`[PostHog ExternalIntegrations]`),
  Na = {
    intercom: `intercom-integration`,
    crispChat: `crisp-chat-integration`
  },
  Pa = class {
    constructor(e) {
      this._instance = e;
    }
    lr(e, t) {
      var n;
      (n = m.__PosthogExtensions__) == null ||
        n.loadExternalDependency == null ||
        n.loadExternalDependency(this._instance, e, e => {
          if (e) return Ma.error(`failed to load script`, e);
          t();
        });
    }
    startIfEnabledOrStop() {
      var e = this,
        t = function(t) {
          var n, i, a;
          !r ||
            ((n = m.__PosthogExtensions__) != null &&
              (n = n.integrations) != null &&
              n[t]) ||
            e.lr(Na[t], () => {
              var n;
              (n = m.__PosthogExtensions__) == null ||
                (n = n.integrations) == null ||
                (n = n[t]) == null ||
                n.start(e._instance);
            }),
            !r &&
              (i = m.__PosthogExtensions__) != null &&
              (i = i.integrations) != null &&
              i[t] &&
              ((a = m.__PosthogExtensions__) == null ||
                (a = a.integrations) == null ||
                (a = a[t]) == null ||
                a.stop());
        };
      for (var [n, r] of Object.entries(
        (i = this._instance.config.integrations) ?? {}
      )) {
        var i;
        t(n);
      }
    }
  },
  Fa,
  Ia = {},
  La = 0,
  Ra = () => {},
  za = `Consent opt in/out is not valid with cookieless_mode="always" and will be ignored`,
  Ba = `Surveys module not available`,
  Va = `sanitize_properties is deprecated. Use before_send instead`,
  Ha = `Invalid value for property_denylist config: `,
  Ua = `posthog`,
  Wa = !Qi && p?.indexOf(`MSIE`) === -1 && p?.indexOf(`Mozilla`) === -1,
  Ga = e => {
    var t;
    return y(
      {
        api_host: `https://us.i.posthog.com`,
        flags_api_host: null,
        ui_host: null,
        token: ``,
        autocapture: !0,
        cross_subdomain_cookie: hr(s?.location),
        persistence: `localStorage+cookie`,
        persistence_name: ``,
        cookie_persisted_properties: [],
        loaded: Ra,
        save_campaign_params: !0,
        custom_campaign_params: [],
        custom_blocked_useragents: [],
        save_referrer: !0,
        capture_pageleave: `if_capture_pageview`,
        defaults: e ?? `unset`,
        __preview_deferred_init_extensions: !1,
        __preview_external_dependency_versioned_paths: !1,
        debug:
          (c &&
            L(c?.search) &&
            c.search.indexOf(`__posthog_debug=true`) !== -1) ||
          !1,
        cookie_expiration: 365,
        upgrade: !1,
        disable_session_recording: !1,
        disable_persistence: !1,
        disable_web_experiments: !0,
        disable_surveys: !1,
        disable_surveys_automatic_display: !1,
        disable_conversations: !1,
        disable_product_tours: !1,
        disable_external_dependency_loading: !1,
        enable_recording_console_log: void 0,
        secure_cookie:
          (i == null || (t = i.location) == null ? void 0 : t.protocol) ===
          `https:`,
        ip: !1,
        opt_out_capturing_by_default: !1,
        opt_out_persistence_by_default: !1,
        opt_out_useragent_filter: !1,
        opt_out_capturing_persistence_type: `localStorage`,
        consent_persistence_name: null,
        opt_out_capturing_cookie_prefix: null,
        opt_in_site_apps: !1,
        property_denylist: [],
        respect_dnt: !1,
        sanitize_properties: null,
        request_headers: {},
        request_batching: !0,
        properties_string_max_length: 65535,
        mask_all_element_attributes: !1,
        mask_all_text: !1,
        mask_personal_data_properties: !1,
        custom_personal_data_properties: [],
        advanced_disable_flags: !1,
        advanced_disable_decide: !1,
        advanced_disable_feature_flags: !1,
        advanced_disable_feature_flags_on_first_load: !1,
        advanced_only_evaluate_survey_feature_flags: !1,
        advanced_feature_flags_dedup_per_session: !1,
        advanced_enable_surveys: !1,
        advanced_disable_toolbar_metrics: !1,
        feature_flag_request_timeout_ms: 3e3,
        surveys_request_timeout_ms: 1e4,
        on_request_error(e) {
          H.error(`Bad HTTP status: ` + e.statusCode + ` ` + e.text);
        },
        get_device_id: e => e,
        capture_performance: void 0,
        name: `posthog`,
        bootstrap: {},
        disable_compression: !1,
        session_idle_timeout_seconds: 1800,
        person_profiles: nr,
        before_send: void 0,
        request_queue_config: { flush_interval_ms: la },
        error_tracking: {},
        _onCapture: Ra,
        __preview_eager_load_replay: !1
      },
      (e => ({
        rageclick: !e || `2025-11-30` > e || { content_ignorelist: !0 },
        capture_pageview: !e || `2025-05-24` > e || `history_change`,
        session_recording:
          e && e >= `2025-11-30` ? { strictMinimumDuration: !0 } : {},
        external_scripts_inject_target:
          e && e >= `2026-01-30` ? `head` : `body`,
        internal_or_test_user_hostname:
          e && e >= `2026-01-30` ? /^(localhost|127\.0\.0\.1)$/ : void 0
      }))(e)
    );
  },
  Ka = [
    [`process_person`, `person_profiles`],
    [`xhr_headers`, `request_headers`],
    [`cookie_name`, `persistence_name`],
    [`disable_cookie`, `disable_persistence`],
    [`store_google`, `save_campaign_params`],
    [`verbose`, `debug`]
  ],
  qa = e => {
    var t = {};
    for (var [n, r] of Ka) I(e[n]) || (t[r] = e[n]);
    var i = G({}, t, e);
    return (
      M(e.property_blacklist) &&
        (I(e.property_denylist)
          ? (i.property_denylist = e.property_blacklist)
          : M(e.property_denylist)
          ? (i.property_denylist = [
              ...e.property_blacklist,
              ...e.property_denylist
            ])
          : H.error(Ha + e.property_denylist)),
      i
    );
  },
  Ja = class {
    constructor() {
      this.__forceAllowLocalhost = !1;
    }
    get Ei() {
      return this.__forceAllowLocalhost;
    }
    set Ei(e) {
      H.error(
        "WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"
      ),
        (this.__forceAllowLocalhost = e);
    }
  },
  Ya = class e {
    Mi(e, t) {
      if (e) {
        var n = this.Pi.indexOf(e);
        n !== -1 && this.Pi.splice(n, 1);
      }
      return this.Pi.push(t), t.initialize == null || t.initialize(), t;
    }
    Ri() {
      return (
        this.config.cookieless_mode === $n ||
        (this.config.cookieless_mode === Qn && this.consent.isRejected())
      );
    }
    get decideEndpointWasHit() {
      var e;
      return (e = this.featureFlags?.hasLoadedFlags) != null && e;
    }
    get flagsEndpointWasHit() {
      var e;
      return (e = this.featureFlags?.hasLoadedFlags) != null && e;
    }
    constructor() {
      (this.webPerformance = new Ja()),
        (this.Oi = !1),
        (this.version = g.LIB_VERSION),
        (this.Li = new ga()),
        (this.Pi = []),
        (this._calculate_event_properties = this.calculateEventProperties.bind(
          this
        )),
        (this.config = Ga()),
        (this.SentryIntegration = Br),
        (this.sentryIntegration = e =>
          (function(e, t) {
            var n = zr(e, t);
            return { name: Rr, processEvent: e => n(e) };
          })(this, e)),
        (this.__request_queue = []),
        (this.__loaded = !1),
        (this.analyticsDefaultEndpoint = `/e/`),
        (this.Fi = !1),
        (this.Ai = null),
        (this.Ni = null),
        (this.$i = null),
        (this.scrollManager = new pa(this)),
        (this.pageViewManager = new Vr(this)),
        (this.rateLimiter = new yi(this)),
        (this.requestRouter = new Oa(this)),
        (this.consent = new Mr(this)),
        (this.externalIntegrations = new Pa(this));
      var t = e.__defaultExtensionClasses ?? {};
      (this.featureFlags = t.featureFlags && new t.featureFlags(this)),
        (this.toolbar = t.toolbar && new t.toolbar(this)),
        (this.surveys = t.surveys && new t.surveys(this)),
        (this.conversations = t.conversations && new t.conversations(this)),
        (this.logs = t.logs && new t.logs(this)),
        (this.experiments = t.experiments && new t.experiments(this)),
        (this.exceptions = t.exceptions && new t.exceptions(this)),
        (this.people = {
          set: (e, t, n) => {
            var r = L(e) ? { [e]: t } : e;
            this.setPersonProperties(r), n?.({});
          },
          set_once: (e, t, n) => {
            var r = L(e) ? { [e]: t } : e;
            this.setPersonProperties(void 0, r), n?.({});
          }
        }),
        this.on(`eventCaptured`, e => H.info(`send "` + e?.event + `"`, e));
    }
    init(t, n, r) {
      if (r && r !== Ua) {
        var i = Ia[r] ?? new e();
        return i._init(t, n, r), (Ia[r] = i), (Ia[Ua][r] = i), i;
      }
      return this._init(t, n, r);
    }
    _init(e, t, n) {
      var r;
      if ((t === void 0 && (t = {}), I(e) || oe(e)))
        return (
          H.critical(
            `PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()`
          ),
          this
        );
      if (this.__loaded)
        return (
          console.warn(
            `[PostHog.js]`,
            `You have already initialized PostHog! Re-initializing is a no-op`
          ),
          this
        );
      (this.__loaded = !0),
        (this.config = {}),
        (t.debug = this.Di(t.debug)),
        (this.qi = t),
        (this.ji = []),
        t.person_profiles
          ? (this.Ni = t.person_profiles)
          : t.process_person && (this.Ni = t.process_person),
        this.set_config(G({}, Ga(t.defaults), qa(t), { name: n, token: e })),
        this.config.on_xhr_error &&
          H.error(`on_xhr_error is deprecated. Use on_request_error instead`),
        (this.compression = t.disable_compression ? void 0 : Si.GZipJS);
      var a = this.Hi();
      (this.persistence = new ui(this.config, a)),
        (this.sessionPersistence =
          this.config.persistence === `sessionStorage` ||
          this.config.persistence === `memory`
            ? this.persistence
            : new ui(y({}, this.config, { persistence: `sessionStorage` }), a));
      var o = y({}, this.persistence.props),
        s = y({}, this.sessionPersistence.props);
      this.register({ $initialization_time: new Date().toISOString() }),
        (this.Ui = new ua(e => this.Bi(e), this.config.request_queue_config)),
        (this.zi = new fa(this)),
        (this.__request_queue = []);
      var c = this.Ri();
      if (
        (c ||
          ((this.sessionManager = new va(this)),
          (this.sessionPropsManager = new ha(
            this,
            this.sessionManager,
            this.persistence
          ))),
        this.config.__preview_deferred_init_extensions
          ? (H.info(
              `Deferring extension initialization to improve startup performance`
            ),
            setTimeout(() => {
              this.Vi(c);
            }, 0))
          : (H.info(`Initializing extensions synchronously`), this.Vi(c)),
        (g.DEBUG = g.DEBUG || this.config.debug),
        g.DEBUG &&
          H.info(`Starting in debug mode`, {
            this: this,
            config: t,
            thisC: y({}, this.config),
            p: o,
            s
          }),
        !this.config.identity_distinct_id ||
          ((r = t.bootstrap) != null && r.distinctID) ||
          (t.bootstrap = y({}, t.bootstrap, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          })),
        t.bootstrap?.distinctID !== void 0)
      ) {
        var l = t.bootstrap.distinctID,
          u = this.get_distinct_id(),
          d = this.persistence.get_property(zn);
        if (t.bootstrap.isIdentifiedID && u != null && u !== l && d === er)
          this.identify(l);
        else if (t.bootstrap.isIdentifiedID && u != null && u !== l && d === tr)
          H.warn(
            `Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.`
          );
        else {
          var f = this.config.get_device_id(Sr()),
            p = t.bootstrap.isIdentifiedID ? f : l;
          this.persistence.set_property(
            zn,
            t.bootstrap.isIdentifiedID ? tr : er
          ),
            this.register({ distinct_id: l, $device_id: p });
        }
      }
      if (c) this.register_once({ distinct_id: qn, $device_id: null }, ``);
      else if (!this.get_distinct_id()) {
        var m = this.config.get_device_id(Sr());
        this.register_once({ distinct_id: m, $device_id: m }, ``),
          this.persistence.set_property(zn, er);
      }
      return (
        K(
          i,
          `onpagehide` in self ? `pagehide` : `unload`,
          this._handle_unload.bind(this),
          { passive: !1 }
        ),
        t.segment
          ? (function(e, t) {
              var n = e.config.segment;
              if (!n) return t();
              (function(e, t) {
                var n = e.config.segment;
                if (!n) return t();
                var r = n => {
                    var r = () => n.anonymousId() || Sr();
                    (e.config.get_device_id = r),
                      n.id() &&
                        (e.register({ distinct_id: n.id(), $device_id: r() }),
                        e.persistence.set_property(zn, tr)),
                      t();
                  },
                  i = n.user();
                `then` in i && N(i.then) ? i.then(r) : r(i);
              })(e, () => {
                n.register(
                  (e => {
                    (Promise && Promise.resolve) ||
                      Lr.warn(
                        `This browser does not have Promise support, and can not use the segment integration`
                      );
                    var t = (t, n) => {
                      if (!n) return t;
                      t.event.userId ||
                        t.event.anonymousId === e.get_distinct_id() ||
                        (Lr.info(`No userId set, resetting PostHog`),
                        e.reset()),
                        t.event.userId &&
                          t.event.userId !== e.get_distinct_id() &&
                          (Lr.info(`UserId set, identifying with PostHog`),
                          e.identify(t.event.userId));
                      var r = e.calculateEventProperties(n, t.event.properties);
                      return (
                        (t.event.properties = Object.assign(
                          {},
                          r,
                          t.event.properties
                        )),
                        t
                      );
                    };
                    return {
                      name: `PostHog JS`,
                      type: `enrichment`,
                      version: `1.0.0`,
                      isLoaded: () => !0,
                      load: () => Promise.resolve(),
                      track: e => t(e, e.event.event),
                      page: e => t(e, ar),
                      identify: e => t(e, sr),
                      screen: e => t(e, `$screen`)
                    };
                  })(e)
                ).then(() => {
                  t();
                });
              });
            })(this, () => this.Wi())
          : this.Wi(),
        N(this.config._onCapture) &&
          this.config._onCapture !== Ra &&
          (H.warn("onCapture is deprecated. Please use `before_send` instead"),
          this.on(`eventCaptured`, e => this.config._onCapture(e.event, e))),
        this.config.ip &&
          H.warn(
            'The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'
          ),
        this
      );
    }
    Vi(t) {
      var n = performance.now(),
        r = y({}, e.__defaultExtensionClasses, this.config.__extensionClasses),
        i = [];
      r.featureFlags &&
        this.Pi.push(
          (this.featureFlags = this.featureFlags ?? new r.featureFlags(this))
        ),
        r.exceptions &&
          this.Pi.push(
            (this.exceptions = this.exceptions ?? new r.exceptions(this))
          ),
        r.historyAutocapture &&
          this.Pi.push(
            (this.historyAutocapture = new r.historyAutocapture(this))
          ),
        r.tracingHeaders && this.Pi.push(new r.tracingHeaders(this)),
        r.siteApps && this.Pi.push((this.siteApps = new r.siteApps(this))),
        r.sessionRecording &&
          !t &&
          this.Pi.push((this.sessionRecording = new r.sessionRecording(this))),
        this.config.disable_scroll_properties ||
          i.push(() => {
            this.scrollManager.startMeasuringScrollPosition();
          }),
        r.autocapture &&
          this.Pi.push((this.autocapture = new r.autocapture(this))),
        r.surveys &&
          this.Pi.push((this.surveys = this.surveys ?? new r.surveys(this))),
        r.logs && this.Pi.push((this.logs = this.logs ?? new r.logs(this))),
        r.conversations &&
          this.Pi.push(
            (this.conversations =
              this.conversations ?? new r.conversations(this))
          ),
        r.productTours &&
          this.Pi.push((this.productTours = new r.productTours(this))),
        r.heatmaps && this.Pi.push((this.heatmaps = new r.heatmaps(this))),
        r.webVitalsAutocapture &&
          this.Pi.push(
            (this.webVitalsAutocapture = new r.webVitalsAutocapture(this))
          ),
        r.exceptionObserver &&
          this.Pi.push(
            (this.exceptionObserver = new r.exceptionObserver(this))
          ),
        r.deadClicksAutocapture &&
          this.Pi.push(
            (this.deadClicksAutocapture = new r.deadClicksAutocapture(this, Fr))
          ),
        r.toolbar &&
          this.Pi.push((this.toolbar = this.toolbar ?? new r.toolbar(this))),
        r.experiments &&
          this.Pi.push(
            (this.experiments = this.experiments ?? new r.experiments(this))
          ),
        this.Pi.forEach(e => {
          e.initialize &&
            i.push(() => {
              e.initialize == null || e.initialize();
            });
        }),
        i.push(() => {
          if (this.Zi) {
            var e = this.Zi;
            (this.Zi = void 0), this.Rr(e);
          }
        }),
        this.Gi(i, n);
    }
    Gi(e, t) {
      for (; e.length > 0; ) {
        if (
          this.config.__preview_deferred_init_extensions &&
          performance.now() - t >= 30 &&
          e.length > 0
        )
          return void setTimeout(() => {
            this.Gi(e, t);
          }, 0);
        var n = e.shift();
        if (n)
          try {
            n();
          } catch (e) {
            H.error(`Error initializing extension:`, e);
          }
      }
      var r = Math.round(performance.now() - t);
      this.register_for_session({
        [Jn]: this.config.__preview_deferred_init_extensions
          ? `deferred`
          : `synchronous`,
        [Yn]: r
      }),
        this.config.__preview_deferred_init_extensions &&
          H.info(`PostHog extensions initialized (` + r + `ms)`);
    }
    Rr(e) {
      var t;
      if (!s || !s.body)
        return (
          H.info(`document not ready yet, trying again in 500 milliseconds...`),
          void setTimeout(() => {
            this.Rr(e);
          }, 500)
        );
      this.config.__preview_deferred_init_extensions && (this.Zi = e),
        (this.Qi = e),
        (this.compression = void 0),
        e.supportedCompression &&
          !this.config.disable_compression &&
          (this.compression = O(e.supportedCompression, Si.GZipJS)
            ? Si.GZipJS
            : O(e.supportedCompression, Si.Base64)
            ? Si.Base64
            : void 0),
        (t = e.analytics) != null &&
          t.endpoint &&
          (this.analyticsDefaultEndpoint = e.analytics.endpoint),
        this.set_config({ person_profiles: this.Ni ? this.Ni : nr }),
        this.Pi.forEach(t =>
          t.onRemoteConfig == null ? void 0 : t.onRemoteConfig(e)
        );
    }
    Wi() {
      try {
        this.config.loaded(this);
      } catch (e) {
        H.critical("`loaded` function failed", e);
      }
      if (
        (this.Ji(),
        this.config.internal_or_test_user_hostname && c != null && c.hostname)
      ) {
        var e = c.hostname,
          t = this.config.internal_or_test_user_hostname;
        (typeof t == `string` ? e === t : t.test(e)) &&
          this.setInternalOrTestUser();
      }
      this.config.capture_pageview &&
        setTimeout(() => {
          (this.consent.isOptedIn() || this.Ri()) && this.Ki();
        }, 1),
        (this.Yi = new xi(this)),
        this.Yi.load();
    }
    Ji() {
      var e;
      this.is_capturing() &&
        this.config.request_batching &&
        ((e = this.Ui) == null || e.enable());
    }
    _dom_loaded() {
      this.is_capturing() && lr(this.__request_queue, e => this.Bi(e)),
        (this.__request_queue = []),
        this.Ji();
    }
    _handle_unload() {
      var e, t, n, r;
      (e = this.surveys) == null || e.handlePageUnload(),
        this.config.request_batching
          ? (this.Xi() && this.capture(or),
            (t = this.logs) == null || t.flushLogs(`sendBeacon`),
            (n = this.Ui) == null || n.unload(),
            (r = this.zi) == null || r.unload())
          : this.Xi() && this.capture(or, null, { transport: `sendBeacon` });
    }
    _send_request(e) {
      this.__loaded &&
        (Wa
          ? this.__request_queue.push(e)
          : this.rateLimiter.isServerRateLimited(e.batchKey) ||
            ((e.transport = e.transport || this.config.api_transport),
            (e.url = na(e.url, { ip: +!!this.config.ip })),
            (e.headers = y({}, this.config.request_headers, e.headers)),
            (e.compression =
              e.compression === `best-available`
                ? this.compression
                : e.compression),
            (e.disableXHRCredentials = this.config.__preview_disable_xhr_credentials),
            this.config.__preview_disable_beacon &&
              (e.disableTransport = [`sendBeacon`]),
            (e.fetchOptions = e.fetchOptions || this.config.fetch_options),
            (e => {
              var t = y({}, e);
              (t.timeout = t.timeout || 6e4),
                (t.url = sa(t.url, t.compression));
              var n = t.transport ?? `fetch`,
                r = ca.filter(
                  e =>
                    !t.disableTransport ||
                    !e.transport ||
                    !t.disableTransport.includes(e.transport)
                ),
                i =
                  (function(e, t) {
                    for (var r = 0; e.length > r; r++)
                      if (e[r].transport === n) return e[r];
                  })(r)?.method ?? r[0].method;
              if (!i) throw Error(`No available transport method`);
              n !== `sendBeacon` &&
              t.data &&
              t.compression === Si.GZipJS &&
              f &&
              !ea
                ? oa(t)
                    .then(e => {
                      i(e);
                    })
                    .catch(n => {
                      if (T(n))
                        return (
                          (ea = !0),
                          void i(
                            y({}, t, {
                              compression: void 0,
                              url: sa(e.url, void 0)
                            })
                          )
                        );
                      (e => {
                        if (!e || typeof e != `object`) return !1;
                        var t = `name` in e ? String(e.name) : ``;
                        return T(e) || t === w;
                      })(n) && (ea = !0),
                        i(t);
                    })
                : i(t);
            })(
              y({}, e, {
                callback: t => {
                  var n, r;
                  this.rateLimiter.checkForLimiting(t),
                    400 > t.statusCode ||
                      (n = (r = this.config).on_request_error) == null ||
                      n.call(r, t),
                    e.callback == null || e.callback(t);
                }
              })
            )));
    }
    Bi(e) {
      this.zi ? this.zi.retriableRequest(e) : this._send_request(e);
    }
    _execute_array(e) {
      La++;
      try {
        var t,
          n = [],
          r = [],
          i = [];
        lr(e, e => {
          if (e)
            if (M((t = e[0]))) i.push(e);
            else if (N(e))
              try {
                e.call(this);
              } catch (t) {
                H.error(`Error executing queued PostHog call`, e, t);
              }
            else
              M(e) && t === `alias`
                ? n.push(e)
                : M(e) && t.indexOf(`capture`) !== -1 && N(this[t])
                ? i.push(e)
                : r.push(e);
        });
        var a = function(e, t) {
          lr(e, function(e) {
            try {
              if (M(e[0])) {
                var n = t;
                W(e, function(e) {
                  n = n[e[0]].apply(n, e.slice(1));
                });
              } else t[e[0]].apply(t, e.slice(1));
            } catch (t) {
              H.error(`Error executing queued PostHog call`, e, t);
            }
          });
        };
        a(n, this), a(r, this), a(i, this);
      } finally {
        La--;
      }
    }
    push(t) {
      if (La > 0 && M(t) && L(t[0])) {
        var n = e.prototype[t[0]];
        N(n) && n.apply(this, t.slice(1));
      } else this._execute_array([t]);
    }
    capture(e, t, n) {
      var r, i, a, o;
      if (
        this.__loaded &&
        this.persistence &&
        this.sessionPersistence &&
        this.Ui
      ) {
        if (this.is_capturing())
          if (!I(e) && L(e)) {
            var s = !this.config.opt_out_useragent_filter && this._is_bot();
            if (!s || this.config.__preview_capture_bot_pageviews) {
              var c =
                n != null && n.skip_client_rate_limiting
                  ? void 0
                  : this.rateLimiter.clientRateLimitContext();
              if (c == null || !c.isRateLimited) {
                t != null &&
                  t.$current_url &&
                  !L(t?.$current_url) &&
                  (H.error(
                    "Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."
                  ),
                  t == null || delete t.$current_url),
                  e !== `$exception` ||
                    (n != null && n.en) ||
                    H.warn(
                      "Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."
                    ),
                  this.sessionPersistence.update_search_keyword(),
                  this.config.save_campaign_params &&
                    this.sessionPersistence.update_campaign_params(),
                  this.config.save_referrer &&
                    this.sessionPersistence.update_referrer_info(),
                  (this.config.save_campaign_params ||
                    this.config.save_referrer) &&
                    this.persistence.set_initial_person_info();
                var l = new Date(),
                  u = n?.timestamp || l,
                  d = n?.uuid || Sr(),
                  f = {
                    uuid: d,
                    event: e,
                    properties: this.calculateEventProperties(e, t || {}, u, d)
                  };
                e === ar &&
                  this.config.__preview_capture_bot_pageviews &&
                  s &&
                  ((f.event = `$bot_pageview`),
                  (f.properties.$browser_type = `bot`)),
                  c &&
                    (f.properties.$lib_rate_limit_remaining_tokens =
                      c.remainingTokens),
                  n != null && n.$set && (f.$set = n?.$set);
                var p,
                  m,
                  h,
                  g = this.tn(n?.$set_once, e !== cr, e === sr);
                if (
                  (g && (f.$set_once = g),
                  (n != null && n._noTruncate) ||
                    ((r = this.config.properties_string_max_length),
                    (i = f),
                    (a = e => (L(e) ? e.slice(0, r) : e)),
                    (o = new Set()),
                    (f = (function e(t, n) {
                      return t === Object(t)
                        ? o.has(t)
                          ? void 0
                          : (o.add(t),
                            M(t)
                              ? ((r = []),
                                lr(t, t => {
                                  r.push(e(t));
                                }))
                              : ((r = {}),
                                W(t, (t, n) => {
                                  o.has(t) || (r[n] = e(t, n));
                                })),
                            r)
                        : a
                        ? a(t)
                        : t;
                      var r;
                    })(i))),
                  (f.timestamp = u),
                  I(n?.timestamp) ||
                    ((f.properties.$event_time_override_provided = !0),
                    (f.properties.$event_time_override_system_time = l)),
                  e === pi.DISMISSED || e === pi.SENT)
                ) {
                  var _ = t?.[mi.SURVEY_ID],
                    v = t?.[mi.SURVEY_ITERATION];
                  (e => {
                    try {
                      var t = (e =>
                        ((e, t) => {
                          var n = `` + ka + t.id;
                          return (
                            t.current_iteration &&
                              t.current_iteration > 0 &&
                              (n = `` + ka + t.id + `_` + t.current_iteration),
                            n
                          );
                        })(0, e))(e);
                      if (localStorage.getItem(t)) return;
                      localStorage.setItem(t, `true`);
                    } catch (e) {
                      Q.error(`Failed to persist survey seen state`, e);
                    }
                  })({ id: _, current_iteration: v }),
                    (f.$set = y({}, f.$set, {
                      [((p = { id: _, current_iteration: v }),
                      (m = e === pi.SENT ? `responded` : `dismissed`),
                      (h = `$survey_` + m + `/` + p.id),
                      p.current_iteration &&
                        p.current_iteration > 0 &&
                        (h =
                          `$survey_` +
                          m +
                          `/` +
                          p.id +
                          `/` +
                          p.current_iteration),
                      h)]: !0
                    }));
                } else
                  e === pi.SHOWN &&
                    (f.$set = y({}, f.$set, {
                      [mi.SURVEY_LAST_SEEN_DATE]: new Date().toISOString()
                    }));
                if (e === gi.SHOWN) {
                  var b = t?.[_i.TOUR_TYPE];
                  b &&
                    (f.$set = y({}, f.$set, {
                      [_i.TOUR_LAST_SEEN_DATE +
                      `/` +
                      b]: new Date().toISOString()
                    }));
                }
                var x = y({}, f.properties.$set, f.$set);
                if (
                  (F(x) || this.setPersonPropertiesForFlags(x),
                  !R(this.config.before_send))
                ) {
                  var S = this.rn(f);
                  if (!S) return;
                  f = S;
                }
                this.Li.emit(`eventCaptured`, f);
                var C = {
                  method: `POST`,
                  url:
                    n?._url ??
                    this.requestRouter.endpointFor(
                      `api`,
                      this.analyticsDefaultEndpoint
                    ),
                  data: f,
                  compression: `best-available`,
                  batchKey: n?._batchKey
                };
                return (
                  !this.config.request_batching ||
                  (n && (n == null || !n._batchKey)) ||
                  (n != null && n.send_instantly)
                    ? this.Bi(C)
                    : this.Ui.enqueue(C),
                  f
                );
              }
              H.critical(
                `This capture call is ignored due to client rate limiting.`
              );
            }
          } else H.error(`No event name provided to posthog.capture`);
      } else H.uninitializedWarning(`posthog.capture`);
    }
    _addCaptureHook(e) {
      return this.on(`eventCaptured`, t => e(t.event, t));
    }
    calculateEventProperties(e, t, n, r, a) {
      if (((n ||= new Date()), !this.persistence || !this.sessionPersistence))
        return t;
      var o = a ? void 0 : this.persistence.remove_event_timer(e),
        l = y({}, t);
      if (
        ((l.token = this.config.token),
        (l.$config_defaults = this.config.defaults),
        this.Ri() && (l.$cookieless_mode = !0),
        e === `$snapshot`)
      ) {
        var u = y(
          {},
          this.persistence.properties(),
          this.sessionPersistence.properties()
        );
        return (
          (l.distinct_id = u.distinct_id),
          ((!L(l.distinct_id) && !z(l.distinct_id)) || oe(l.distinct_id)) &&
            H.error(
              `Invalid distinct_id for replay event. This indicates a bug in your implementation`
            ),
          l
        );
      }
      var d,
        f = (function(e, t) {
          var n, r, a;
          if (!p) return {};
          var o,
            s,
            l,
            u,
            d = e ? [...Yr, ...(t || [])] : [],
            [f, m] = (function(e) {
              for (var t = 0; mt.length > t; t++) {
                var [n, r] = mt[t],
                  i = n.exec(e),
                  a = i && (N(r) ? r(i, e) : r);
                if (a) return a;
              }
              return [``, ``];
            })(p);
          return G(
            pr({
              $os: f,
              $os_version: m,
              $browser: dt(p, navigator.vendor),
              $device: ht(p),
              $device_type:
                ((s = p),
                (l = {
                  userAgentDataPlatform:
                    (n = navigator) == null || (n = n.userAgentData) == null
                      ? void 0
                      : n.platform,
                  maxTouchPoints: navigator?.maxTouchPoints,
                  screenWidth:
                    i == null || (r = i.screen) == null ? void 0 : r.width,
                  screenHeight:
                    i == null || (a = i.screen) == null ? void 0 : a.height,
                  devicePixelRatio: i?.devicePixelRatio
                }),
                (u = ht(s)),
                u === De ||
                u === Ee ||
                u === `Kobo` ||
                u === `Kindle Fire` ||
                u === rt
                  ? Te
                  : u === Ke || u === Je || u === qe || u === et
                  ? `Console`
                  : u === ke
                  ? `Wearable`
                  : u
                  ? B
                  : l?.userAgentDataPlatform === `Android` &&
                    (l?.maxTouchPoints ?? 0) > 0
                  ? 600 >
                    Math.min(l?.screenWidth ?? 0, l?.screenHeight ?? 0) /
                      (l?.devicePixelRatio ?? 1)
                    ? B
                    : Te
                  : `Desktop`),
              $timezone: si(),
              $timezone_offset: ci()
            }),
            {
              $current_url: Kr(c?.href, d, Zr),
              $host: c?.host,
              $pathname: c?.pathname,
              $raw_user_agent: p.length > 1e3 ? p.substring(0, 997) + `...` : p,
              $browser_version: pt(p, navigator.vendor),
              $browser_language: ni(),
              $browser_language_prefix:
                ((o = ni()), typeof o == `string` ? o.split(`-`)[0] : void 0),
              $screen_height: i?.screen.height,
              $screen_width: i?.screen.width,
              $viewport_height: i?.innerHeight,
              $viewport_width: i?.innerWidth,
              $lib: g.LIB_NAME,
              $lib_version: g.LIB_VERSION,
              $insert_id:
                Math.random()
                  .toString(36)
                  .substring(2, 10) +
                Math.random()
                  .toString(36)
                  .substring(2, 10),
              $time: Date.now() / 1e3
            }
          );
        })(
          this.config.mask_personal_data_properties,
          this.config.custom_personal_data_properties
        );
      if (this.sessionManager) {
        var {
          sessionId: m,
          windowId: h
        } = this.sessionManager.checkAndGetSessionAndWindowId(a, n.getTime());
        (l.$session_id = m), (l.$window_id = h);
      }
      this.sessionPropsManager &&
        G(l, this.sessionPropsManager.getSessionProps());
      try {
        this.sessionRecording && G(l, this.sessionRecording.sdkDebugProperties),
          (l.$sdk_debug_retry_queue_size = this.zi?.length);
      } catch (e) {
        l.$sdk_debug_error_capturing_properties = String(e);
      }
      if (
        (this.requestRouter.region === Ta &&
          (l.$lib_custom_api_host = this.config.api_host),
        (d =
          e !== ar || a
            ? e !== or || a
              ? this.pageViewManager.doEvent()
              : this.pageViewManager.doPageLeave(n)
            : this.pageViewManager.doPageView(n, r)),
        (l = G(l, d)),
        e === ar && s && (l.title = s.title),
        !I(o))
      ) {
        var _ = n.getTime() - o;
        l.$duration = parseFloat((_ / 1e3).toFixed(3));
      }
      p &&
        this.config.opt_out_useragent_filter &&
        (l.$browser_type = this._is_bot() ? `bot` : `browser`),
        ((l = G(
          {},
          f,
          this.persistence.properties(),
          this.sessionPersistence.properties(),
          l
        )).$is_identified = this._isIdentified()),
        M(this.config.property_denylist)
          ? W(this.config.property_denylist, function(e) {
              delete l[e];
            })
          : H.error(
              Ha +
                this.config.property_denylist +
                ` or property_blacklist config: ` +
                this.config.property_blacklist
            );
      var v = this.config.sanitize_properties;
      v && (H.error(Va), (l = v(l, e)));
      var b = this.nn();
      return (
        (l.$process_person_profile = b),
        b && !a && this.sn(`_calculate_event_properties`),
        l
      );
    }
    tn(e, t, n) {
      if (
        (t === void 0 && (t = !0),
        n === void 0 && (n = !1),
        !this.persistence || !this.nn() || (this.Oi && !n))
      )
        return e;
      var r = G(
          {},
          this.persistence.get_initial_props(),
          this.sessionPropsManager?.getSetOnceProps() || {},
          e || {}
        ),
        i = this.config.sanitize_properties;
      return (
        i && (H.error(Va), (r = i(r, `$set_once`))),
        t && (this.Oi = !0),
        F(r) ? void 0 : r
      );
    }
    register(e, t) {
      var n;
      (n = this.persistence) == null || n.register(e, t);
    }
    register_once(e, t, n) {
      var r;
      (r = this.persistence) == null || r.register_once(e, t, n);
    }
    register_for_session(e) {
      var t;
      (t = this.sessionPersistence) == null || t.register(e);
    }
    unregister(e) {
      var t;
      (t = this.persistence) == null || t.unregister(e);
    }
    unregister_for_session(e) {
      var t;
      (t = this.sessionPersistence) == null || t.unregister(e);
    }
    an(e, t) {
      this.register({ [e]: t });
    }
    getFeatureFlag(e, t) {
      return this.featureFlags?.getFeatureFlag(e, t);
    }
    getFeatureFlagPayload(e) {
      return this.featureFlags?.getFeatureFlagPayload(e);
    }
    getFeatureFlagResult(e, t) {
      return this.featureFlags?.getFeatureFlagResult(e, t);
    }
    isFeatureEnabled(e, t) {
      return this.featureFlags?.isFeatureEnabled(e, t);
    }
    reloadFeatureFlags() {
      var e;
      (e = this.featureFlags) == null || e.reloadFeatureFlags();
    }
    updateFlags(e, t, n) {
      var r;
      (r = this.featureFlags) == null || r.updateFlags(e, t, n);
    }
    updateEarlyAccessFeatureEnrollment(e, t, n) {
      var r;
      (r = this.featureFlags) == null ||
        r.updateEarlyAccessFeatureEnrollment(e, t, n);
    }
    getEarlyAccessFeatures(e, t, n) {
      return (
        t === void 0 && (t = !1),
        this.featureFlags?.getEarlyAccessFeatures(e, t, n)
      );
    }
    on(e, t) {
      return this.Li.on(e, t);
    }
    onFeatureFlags(e) {
      return this.featureFlags
        ? this.featureFlags.onFeatureFlags(e)
        : (e([], {}, { errorsLoading: !0 }), () => {});
    }
    onSurveysLoaded(e) {
      return this.surveys
        ? this.surveys.onSurveysLoaded(e)
        : (e([], { isLoaded: !1, error: Ba }), () => {});
    }
    onSessionId(e) {
      return this.sessionManager?.onSessionId(e) ?? (() => {});
    }
    getSurveys(e, t) {
      t === void 0 && (t = !1),
        this.surveys
          ? this.surveys.getSurveys(e, t)
          : e([], { isLoaded: !1, error: Ba });
    }
    getActiveMatchingSurveys(e, t) {
      t === void 0 && (t = !1),
        this.surveys
          ? this.surveys.getActiveMatchingSurveys(e, t)
          : e([], { isLoaded: !1, error: Ba });
    }
    renderSurvey(e, t) {
      var n;
      (n = this.surveys) == null || n.renderSurvey(e, t);
    }
    displaySurvey(e, t) {
      var n;
      t === void 0 && (t = ja),
        (n = this.surveys) == null || n.displaySurvey(e, t);
    }
    cancelPendingSurvey(e) {
      var t;
      (t = this.surveys) == null || t.cancelPendingSurvey(e);
    }
    canRenderSurvey(e) {
      return (
        this.surveys?.canRenderSurvey(e) ?? { visible: !1, disabledReason: Ba }
      );
    }
    canRenderSurveyAsync(e, t) {
      return (
        t === void 0 && (t = !1),
        this.surveys?.canRenderSurveyAsync(e, t) ??
          Promise.resolve({ visible: !1, disabledReason: Ba })
      );
    }
    un(e) {
      return !e || oe(e)
        ? (H.critical(`Unique user id has not been set in posthog.identify`),
          !1)
        : e === qn
        ? (H.critical(
            `The string "` +
              e +
              `" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`
          ),
          !1)
        : (![`distinct_id`, `distinctid`].includes(e.toLowerCase()) &&
            ![`undefined`, `null`].includes(e.toLowerCase())) ||
          (H.critical(
            `The string "` +
              e +
              `" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`
          ),
          !1);
    }
    identify(e, t, n) {
      if (!this.__loaded || !this.persistence)
        return H.uninitializedWarning(`posthog.identify`);
      if (
        (z(e) &&
          ((e = e.toString()),
          H.warn(
            `The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.`
          )),
        this.un(e) && this.sn(`posthog.identify`))
      ) {
        var r = this.get_distinct_id();
        this.register({ $user_id: e }),
          this.get_property(nn) ||
            this.register_once(
              { $had_persisted_distinct_id: !0, $device_id: r },
              ``
            ),
          e !== r &&
            e !== this.get_property(rn) &&
            (this.unregister(rn), this.register({ distinct_id: e }));
        var i,
          a = (this.persistence.get_property(zn) || er) === er;
        e !== r && a
          ? (this.persistence.set_property(zn, tr),
            this.setPersonPropertiesForFlags(
              { $set: t || {}, $set_once: n || {} },
              !1
            ),
            this.capture(
              sr,
              { distinct_id: e, $anon_distinct_id: r },
              { $set: t || {}, $set_once: n || {} }
            ),
            (this.$i = xa(e, t, n)),
            (i = this.featureFlags) == null || i.setAnonymousDistinctId(r))
          : (t || n) && this.setPersonProperties(t, n),
          e !== r && (this.reloadFeatureFlags(), this.unregister(Fn));
      }
    }
    setPersonProperties(e, t) {
      if ((e || t) && this.sn(`posthog.setPersonProperties`)) {
        var n = xa(this.get_distinct_id(), e, t);
        this.$i === n
          ? H.info(
              `A duplicate setPersonProperties call was made with the same properties. It has been ignored.`
            )
          : (this.setPersonPropertiesForFlags(
              { $set: e || {}, $set_once: t || {} },
              !0
            ),
            this.capture(`$set`, { $set: e || {}, $set_once: t || {} }),
            (this.$i = n));
      }
    }
    group(e, t, n) {
      if (e && t) {
        var r = this.getGroups(),
          i = r[e] !== t;
        if (
          (i && this.resetGroupPropertiesForFlags(e),
          this.register({ $groups: y({}, r, { [e]: t }) }),
          i || n)
        ) {
          var a = { $group_type: e, $group_key: t };
          n && (a.$group_set = n), this.capture(cr, a);
        }
        n && this.setGroupPropertiesForFlags({ [e]: n }),
          i && !n && this.reloadFeatureFlags();
      } else H.error(`posthog.group requires a group type and group key`);
    }
    resetGroups() {
      this.register({ $groups: {} }),
        this.resetGroupPropertiesForFlags(),
        this.reloadFeatureFlags();
    }
    setPersonPropertiesForFlags(e, t) {
      var n;
      t === void 0 && (t = !0),
        (n = this.featureFlags) == null || n.setPersonPropertiesForFlags(e, t);
    }
    resetPersonPropertiesForFlags() {
      var e;
      (e = this.featureFlags) == null || e.resetPersonPropertiesForFlags();
    }
    setGroupPropertiesForFlags(e, t) {
      var n;
      t === void 0 && (t = !0),
        this.sn(`posthog.setGroupPropertiesForFlags`) &&
          ((n = this.featureFlags) == null ||
            n.setGroupPropertiesForFlags(e, t));
    }
    resetGroupPropertiesForFlags(e) {
      var t;
      (t = this.featureFlags) == null || t.resetGroupPropertiesForFlags(e);
    }
    reset(e) {
      var t, n, r, i, a, o, s, c;
      if ((H.info(`reset`), !this.__loaded))
        return H.uninitializedWarning(`posthog.reset`);
      var l = this.get_property(nn);
      if (
        (this.consent.reset(),
        (t = this.persistence) == null || t.clear(),
        (n = this.sessionPersistence) == null || n.clear(),
        (r = this.surveys) == null || r.reset(),
        (i = this.Yi) == null || i.stop(),
        (a = this.featureFlags) == null || a.reset(),
        (o = this.conversations) == null || o.reset(),
        (s = this.persistence) == null || s.set_property(zn, er),
        (c = this.sessionManager) == null || c.resetSessionId(),
        (this.$i = null),
        this.config.cookieless_mode === $n)
      )
        this.register_once({ distinct_id: qn, $device_id: null }, ``);
      else {
        var u = this.config.get_device_id(Sr());
        this.register_once({ distinct_id: u, $device_id: e ? u : l }, ``);
      }
      this.register({ $last_posthog_reset: new Date().toISOString() }, 1),
        delete this.config.identity_distinct_id,
        delete this.config.identity_hash,
        this.reloadFeatureFlags();
    }
    setIdentity(e, t) {
      var n;
      (this.config.identity_distinct_id = e),
        (this.config.identity_hash = t),
        this.alias(e),
        (n = this.conversations) == null || n.ln();
    }
    clearIdentity() {
      var e;
      delete this.config.identity_distinct_id,
        delete this.config.identity_hash,
        (e = this.conversations) == null || e.hn();
    }
    get_distinct_id() {
      return this.get_property(`distinct_id`);
    }
    getGroups() {
      return this.get_property(`$groups`) || {};
    }
    get_session_id() {
      return (
        this.sessionManager?.checkAndGetSessionAndWindowId(!0).sessionId ?? ``
      );
    }
    get_session_replay_url(e) {
      if (!this.sessionManager) return ``;
      var {
          sessionId: t,
          sessionStartTimestamp: n
        } = this.sessionManager.checkAndGetSessionAndWindowId(!0),
        r = this.requestRouter.endpointFor(
          `ui`,
          `/project/` + this.config.token + `/replay/` + t
        );
      if (e != null && e.withTimestamp && n) {
        var i = e.timestampLookBack ?? 10;
        if (!n) return r;
        r +=
          `?t=` + Math.max(Math.floor((new Date().getTime() - n) / 1e3) - i, 0);
      }
      return r;
    }
    alias(e, t) {
      return e === this.get_property(tn)
        ? (H.critical(
            `Attempting to create alias for existing People user - aborting.`
          ),
          -2)
        : this.sn(`posthog.alias`)
        ? (I(t) && (t = this.get_distinct_id()),
          e === t
            ? (H.warn(`alias matches current distinct_id - skipping api call.`),
              this.identify(e),
              -1)
            : (this.an(rn, e),
              this.capture(`$create_alias`, { alias: e, distinct_id: t })))
        : void 0;
    }
    set_config(e) {
      var t = y({}, this.config);
      if (P(e)) {
        var n, r, i, a, o, s, c, l, u, d;
        G(this.config, qa(e));
        var f = this.Hi();
        (n = this.persistence) == null || n.update_config(this.config, t, f),
          (this.sessionPersistence =
            this.config.persistence === `sessionStorage` ||
            this.config.persistence === `memory`
              ? this.persistence
              : new ui(
                  y({}, this.config, { persistence: `sessionStorage` }),
                  f
                ));
        var p = this.Di(this.config.debug);
        le(p) && (this.config.debug = p),
          le(this.config.debug) &&
            (this.config.debug
              ? ((g.DEBUG = !0),
                q.R() && q.N(`ph_debug`, !0),
                H.info(`set_config`, {
                  config: e,
                  oldConfig: t,
                  newConfig: y({}, this.config)
                }))
              : ((g.DEBUG = !1), q.R() && q.q(`ph_debug`))),
          (r = this.exceptionObserver) == null || r.onConfigChange(),
          (i = this.exceptions) == null || i.onConfigChange(),
          (a = this.sessionRecording) == null || a.startIfEnabledOrStop(),
          (o = this.autocapture) == null || o.startIfEnabled(),
          (s = this.heatmaps) == null || s.startIfEnabled(),
          (c = this.exceptionObserver) == null || c.startIfEnabledOrStop(),
          (l = this.deadClicksAutocapture) == null || l.startIfEnabledOrStop(),
          (u = this.surveys) == null || u.loadIfEnabled(),
          this.cn(),
          (d = this.externalIntegrations) == null || d.startIfEnabledOrStop();
      }
    }
    _overrideSDKInfo(e, t) {
      (g.LIB_NAME = e), (g.LIB_VERSION = t);
    }
    startSessionRecording(e) {
      var t,
        n,
        r,
        i,
        a,
        o = !0 === e,
        s = {
          sampling: o || !(e == null || !e.sampling),
          linked_flag: o || !(e == null || !e.linked_flag),
          url_trigger: o || !(e == null || !e.url_trigger),
          event_trigger: o || !(e == null || !e.event_trigger)
        };
      Object.values(s).some(Boolean) &&
        ((t = this.sessionManager) == null || t.checkAndGetSessionAndWindowId(),
        s.sampling &&
          ((n = this.sessionRecording) == null || n.overrideSampling()),
        s.linked_flag &&
          ((r = this.sessionRecording) == null || r.overrideLinkedFlag()),
        s.url_trigger &&
          ((i = this.sessionRecording) == null || i.overrideTrigger(`url`)),
        s.event_trigger &&
          ((a = this.sessionRecording) == null || a.overrideTrigger(`event`))),
        this.set_config({ disable_session_recording: !1 });
    }
    stopSessionRecording() {
      this.set_config({ disable_session_recording: !0 });
    }
    sessionRecordingStarted() {
      var e;
      return !((e = this.sessionRecording) == null || !e.started);
    }
    captureException(e, t) {
      if (this.exceptions) {
        var n = Error(`PostHog syntheticException`),
          r = this.exceptions.buildProperties(e, {
            handled: !0,
            syntheticException: n
          });
        return this.exceptions.sendExceptionEvent(y({}, r, t));
      }
    }
    addExceptionStep(e, t) {
      var n;
      (n = this.exceptions) == null || n.addExceptionStep(e, t);
    }
    captureLog(e) {
      var t;
      (t = this.logs) == null || t.captureLog(e);
    }
    get logger() {
      return this.logs?.logger ?? e.dn;
    }
    startExceptionAutocapture(e) {
      this.set_config({ capture_exceptions: e == null || e });
    }
    stopExceptionAutocapture() {
      this.set_config({ capture_exceptions: !1 });
    }
    loadToolbar(e) {
      var t;
      return (t = this.toolbar?.loadToolbar(e)) != null && t;
    }
    get_property(e) {
      return this.persistence?.props[e];
    }
    getSessionProperty(e) {
      return this.sessionPersistence?.props[e];
    }
    toString() {
      var e = this.config.name ?? Ua;
      return e !== Ua && (e = Ua + `.` + e), e;
    }
    _isIdentified() {
      return (
        this.persistence?.get_property(zn) === tr ||
        this.sessionPersistence?.get_property(zn) === tr
      );
    }
    nn() {
      var e, t;
      return !(
        this.config.person_profiles === `never` ||
        (this.config.person_profiles === nr &&
          !this._isIdentified() &&
          F(this.getGroups()) &&
          ((e = this.persistence) == null || (e = e.props) == null || !e[rn]) &&
          ((t = this.persistence) == null || (t = t.props) == null || !t[Gn]))
      );
    }
    Xi() {
      return (
        !0 === this.config.capture_pageleave ||
        (this.config.capture_pageleave === `if_capture_pageview` &&
          (!0 === this.config.capture_pageview ||
            this.config.capture_pageview === `history_change`))
      );
    }
    createPersonProfile() {
      this.nn() ||
        (this.sn(`posthog.createPersonProfile`) &&
          this.setPersonProperties({}, {}));
    }
    setInternalOrTestUser() {
      this.sn(`posthog.setInternalOrTestUser`) &&
        this.setPersonProperties({ $internal_or_test_user: !0 });
    }
    sn(e) {
      return this.config.person_profiles === `never`
        ? (H.error(
            e +
              ` was called, but process_person is set to "never". This call will be ignored.`
          ),
          !1)
        : (this.an(Gn, !0), !0);
    }
    Hi() {
      if (this.config.cookieless_mode === `always`) return !0;
      var e = this.consent.isOptedOut();
      return (
        this.config.disable_persistence ||
        (e &&
          !(
            !this.config.opt_out_persistence_by_default &&
            this.config.cookieless_mode !== Qn
          ))
      );
    }
    cn() {
      var e,
        t,
        n = this.Hi();
      return (
        this.persistence?._r !== n &&
          ((e = this.persistence) == null || e.set_disabled(n)),
        this.sessionPersistence?._r !== n &&
          ((t = this.sessionPersistence) == null || t.set_disabled(n)),
        n
      );
    }
    opt_in_capturing(t) {
      var n;
      if (this.config.cookieless_mode !== $n) {
        if (this.Ri()) {
          var r, i;
          this.reset(!0),
            (r = this.sessionManager) == null || r.destroy(),
            (i = this.pageViewManager) == null || i.destroy(),
            (this.sessionManager = new va(this)),
            (this.pageViewManager = new Vr(this)),
            this.persistence &&
              (this.sessionPropsManager = new ha(
                this,
                this.sessionManager,
                this.persistence
              ));
          var a,
            o =
              this.config.__extensionClasses?.sessionRecording ??
              e.__defaultExtensionClasses?.sessionRecording;
          o &&
            ((this.sessionRecording = this.Mi(
              this.sessionRecording,
              new o(this)
            )),
            this.Qi &&
              ((a = this.sessionRecording) == null ||
                a.onRemoteConfig == null ||
                a.onRemoteConfig(this.Qi)));
        }
        var s;
        this.consent.optInOut(!0),
          this.cn(),
          this.Ji(),
          (n = this.sessionRecording) == null || n.startIfEnabledOrStop(),
          this.config.cookieless_mode == Qn &&
            ((s = this.surveys) == null || s.loadIfEnabled()),
          (I(t?.captureEventName) || (t != null && t.captureEventName)) &&
            this.capture(
              t?.captureEventName ?? `$opt_in`,
              t?.captureProperties,
              { send_instantly: !0 }
            ),
          this.config.capture_pageview && this.Ki();
      } else H.warn(za);
    }
    opt_out_capturing() {
      var e, t, n;
      this.config.cookieless_mode === $n
        ? H.warn(za)
        : (this.config.cookieless_mode === Qn &&
            this.consent.isOptedIn() &&
            this.reset(!0),
          this.consent.optInOut(!1),
          this.cn(),
          this.config.cookieless_mode === Qn &&
            (this.register({ distinct_id: qn, $device_id: null }),
            (e = this.sessionRecording) == null || e.stopRecording(),
            (this.sessionRecording = void 0),
            (t = this.sessionManager) == null || t.destroy(),
            (n = this.pageViewManager) == null || n.destroy(),
            (this.sessionManager = void 0),
            (this.sessionPropsManager = void 0),
            this.Ki()));
    }
    has_opted_in_capturing() {
      return this.consent.isOptedIn();
    }
    has_opted_out_capturing() {
      return this.consent.isOptedOut();
    }
    get_explicit_consent_status() {
      var e = this.consent.consent;
      return e === 1 ? `granted` : e === 0 ? `denied` : `pending`;
    }
    is_capturing() {
      return (
        this.config.cookieless_mode === $n ||
        (this.config.cookieless_mode === Qn
          ? this.consent.isRejected() || this.consent.isOptedIn()
          : !this.has_opted_out_capturing())
      );
    }
    clear_opt_in_out_capturing() {
      this.consent.reset(), this.cn();
    }
    _is_bot() {
      return o ? ya(o, this.config.custom_blocked_useragents) : void 0;
    }
    Ki() {
      s &&
        (s.visibilityState === `visible`
          ? this.Fi ||
            ((this.Fi = !0),
            this.capture(ar, { title: s.title }, { send_instantly: !0 }),
            (this.Ai &&= (s.removeEventListener(rr, this.Ai), null)))
          : this.Ai || ((this.Ai = this.Ki.bind(this)), K(s, rr, this.Ai)));
    }
    debug(e) {
      !1 === e
        ? (i?.console.log(`You've disabled debug mode.`),
          this.set_config({ debug: !1 }))
        : (i?.console.log(
            "You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."
          ),
          this.set_config({ debug: !0 }));
    }
    Lr() {
      var e,
        t,
        n,
        r,
        i,
        a,
        o = this.qi || {};
      return `advanced_disable_flags` in o
        ? !!o.advanced_disable_flags
        : !1 === this.config.advanced_disable_flags
        ? !0 === this.config.advanced_disable_decide
          ? (H.warn(
              `Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version.`
            ),
            !0)
          : ((n = `advanced_disable_decide`),
            (r = H),
            (i = (t = `advanced_disable_flags`) in (e = o) && !R(e[t])),
            (a = n in e && !R(e[n])),
            i
              ? e[t]
              : !!a &&
                (r &&
                  r.warn(
                    `Config field '` +
                      n +
                      `' is deprecated. Please use '` +
                      t +
                      `' instead. The old field will be removed in a future major version.`
                  ),
                e[n]))
        : !!this.config.advanced_disable_flags;
    }
    rn(e) {
      if (R(this.config.before_send)) return e;
      var t = M(this.config.before_send)
          ? this.config.before_send
          : [this.config.before_send],
        n = e;
      for (var r of t) {
        if (((n = r(n)), R(n))) {
          var i = `Event '` + e.event + `' was rejected in beforeSend function`;
          return (
            de(e.event)
              ? H.warn(i + `. This can cause unexpected behavior.`)
              : H.info(i),
            null
          );
        }
        (n.properties && !F(n.properties)) ||
          H.warn(
            `Event '` +
              e.event +
              `' has no properties after beforeSend function, this is likely an error.`
          );
      }
      return n;
    }
    getPageViewId() {
      return this.pageViewManager.dr?.pageViewId;
    }
    captureTraceFeedback(e, t) {
      this.capture(`$ai_feedback`, {
        $ai_trace_id: String(e),
        $ai_feedback_text: t
      });
    }
    captureTraceMetric(e, t, n) {
      this.capture(`$ai_metric`, {
        $ai_trace_id: String(e),
        $ai_metric_name: t,
        $ai_metric_value: String(n)
      });
    }
    Di(e) {
      var t = le(e) && !e,
        n = q.R() && q.A(`ph_debug`) === `true`;
      return !t && (!!n || e);
    }
  };
(Ya.__defaultExtensionClasses = {}),
  (Ya.dn = {
    trace: (Fa = () => {}),
    debug: Fa,
    info: Fa,
    warn: Fa,
    error: Fa,
    fatal: Fa
  }),
  (function(e, t) {
    for (var n = 0; t.length > n; n++)
      e.prototype[t[n]] = fr(e.prototype[t[n]]);
  })(Ya, [`identify`]);
var Xa = 1,
  Za = 3,
  Qa = 11;
function $a(e) {
  return (
    e instanceof Element &&
    (e.id === Kn ||
      !(e.closest == null || !e.closest(`.toolbar-global-fade-container`)))
  );
}
function eo(e) {
  return !!e && e.nodeType === Xa;
}
function to(e, t) {
  return !!e && !!e.tagName && e.tagName.toLowerCase() === t.toLowerCase();
}
function no(e) {
  return !!e && e.nodeType === Za;
}
function ro(e) {
  return !!e && e.nodeType === Qa && eo(e.host);
}
function io(e) {
  return e ? k(e).split(/\s+/) : [];
}
function ao(e) {
  var t = i?.location.href;
  return !!(t && e && e.some(e => t.match(e)));
}
function oo(e) {
  var t = ``;
  switch (typeof e.className) {
    case `string`:
      t = e.className;
      break;
    case `object`:
      t =
        (e.className && `baseVal` in e.className
          ? e.className.baseVal
          : null) ||
        e.getAttribute(`class`) ||
        ``;
      break;
    default:
      t = ``;
  }
  return io(t);
}
function so(e) {
  return R(e)
    ? null
    : k(e)
        .split(/(\s+)/)
        .filter(e => Eo(e))
        .join(``)
        .replace(/[\r\n]/g, ` `)
        .replace(/[ ]+/g, ` `)
        .substring(0, 255);
}
function co(e) {
  var t = ``;
  return (
    vo(e) &&
      !yo(e) &&
      e.childNodes &&
      e.childNodes.length &&
      W(e.childNodes, function(e) {
        no(e) && e.textContent && (t += so(e.textContent) ?? ``);
      }),
    k(t)
  );
}
function lo(e) {
  return I(e.target)
    ? e.srcElement || null
    : (t = e.target) != null && t.shadowRoot
    ? e.composedPath()[0] || null
    : e.target || null;
  var t;
}
var uo = [`a`, `button`, `form`, `input`, `select`, `textarea`, `label`];
function fo(e, t) {
  if (I(t)) return !0;
  var n,
    r = function(e) {
      if (t.some(t => e.matches(t))) return { v: !0 };
    };
  for (var i of e) if ((n = r(i))) return n.v;
  return !1;
}
function po(e) {
  var t = e.parentNode;
  return !(!t || !eo(t)) && t;
}
var mo = [`next`, `previous`, `prev`, `>`, `<`],
  ho = [`.ph-no-rageclick`, `.ph-no-capture`],
  go = e => !e || to(e, `html`) || !eo(e),
  _o = (e, t) => {
    if (!i || go(e))
      return { parentIsUsefulElement: !1, targetElementList: [] };
    for (var n = !1, r = [e], a = e; a.parentNode && !to(a, `body`); )
      if (ro(a.parentNode)) r.push(a.parentNode.host), (a = a.parentNode.host);
      else {
        var o = po(a);
        if (!o) break;
        if (t || uo.indexOf(o.tagName.toLowerCase()) > -1) n = !0;
        else {
          var s = i.getComputedStyle(o);
          s && s.getPropertyValue(`cursor`) === `pointer` && (n = !0);
        }
        r.push(o), (a = o);
      }
    return { parentIsUsefulElement: n, targetElementList: r };
  };
function vo(e) {
  for (var t = e; t.parentNode && !to(t, `body`); t = t.parentNode) {
    var n = oo(t);
    if (O(n, `ph-sensitive`) || O(n, `ph-no-capture`)) return !1;
  }
  if (O(oo(e), `ph-include`)) return !0;
  var r = e.type || ``;
  if (L(r))
    switch (r.toLowerCase()) {
      case `hidden`:
      case `password`:
        return !1;
    }
  var i = e.name || e.id || ``;
  return (
    !L(i) ||
    !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(
      i.replace(/[^a-zA-Z0-9]/g, ``)
    )
  );
}
function yo(e) {
  return !!(
    (to(e, `input`) &&
      ![`button`, `checkbox`, `submit`, `reset`].includes(e.type)) ||
    to(e, `select`) ||
    to(e, `textarea`) ||
    e.getAttribute(`contenteditable`) === `true`
  );
}
var bo = `(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11})`,
  xo = RegExp(`^(?:` + bo + `)$`),
  So = new RegExp(bo),
  Co = `\\d{3}-?\\d{2}-?\\d{4}`,
  wo = RegExp(`^(` + Co + `)$`),
  To = RegExp(`(` + Co + `)`);
function Eo(e, t) {
  return (
    t === void 0 && (t = !0),
    !(
      R(e) ||
      (L(e) &&
        ((e = k(e)),
        (t ? xo : So).test((e || ``).replace(/[- ]/g, ``)) ||
          (t ? wo : To).test(e)))
    )
  );
}
function Do(e) {
  var t = co(e);
  return Eo((t = (t + ` ` + Oo(e)).trim())) ? t : ``;
}
function Oo(e) {
  var t = ``;
  return (
    e &&
      e.childNodes &&
      e.childNodes.length &&
      W(e.childNodes, function(e) {
        if (e && e.tagName?.toLowerCase() === `span`)
          try {
            var n = co(e);
            (t = (t + ` ` + n).trim()),
              e.childNodes &&
                e.childNodes.length &&
                (t = (t + ` ` + Oo(e)).trim());
          } catch (e) {
            H.error(`[AutoCapture]`, e);
          }
      }),
    t
  );
}
function ko(e) {
  return e.replace(/"|\\"/g, `\\"`);
}
function Ao(e) {
  var t = e.attr__class;
  return t ? (M(t) ? t : io(t)) : void 0;
}
var jo = class {
    constructor(e) {
      this.disabled = !1 === e;
      var t = P(e) ? e : {};
      (this.thresholdPx = t.threshold_px || 30),
        (this.timeoutMs = t.timeout_ms || 1e3),
        (this.clickCount = t.click_count || 3),
        (this.clicks = []);
    }
    isRageClick(e, t, n) {
      if (this.disabled) return !1;
      var r = this.clicks[this.clicks.length - 1];
      if (
        r &&
        Math.abs(e - r.x) + Math.abs(t - r.y) < this.thresholdPx &&
        this.timeoutMs > n - r.timestamp
      ) {
        if (
          (this.clicks.push({ x: e, y: t, timestamp: n }),
          this.clicks.length === this.clickCount)
        )
          return !0;
      } else this.clicks = [{ x: e, y: t, timestamp: n }];
      return !1;
    }
  },
  Mo = `$copy_autocapture`,
  No = U(`[AutoCapture]`);
function Po(e, t) {
  return t.length > e ? t.slice(0, e) + `...` : t;
}
function Fo(e) {
  if (e.previousElementSibling) return e.previousElementSibling;
  var t = e;
  do t = t.previousSibling;
  while (t && !eo(t));
  return t;
}
function Io(e, t) {
  var n,
    {
      e: r,
      maskAllElementAttributes: a,
      maskAllText: o,
      elementAttributeIgnoreList: s,
      elementsChainAsString: c
    } = t;
  if (!eo(e)) return { props: {} };
  for (var l = [e], u = e; u.parentNode && !to(u, `body`); )
    if (ro(u.parentNode)) l.push(u.parentNode.host), (u = u.parentNode.host);
    else {
      if (!eo(u.parentNode)) break;
      l.push(u.parentNode), (u = u.parentNode);
    }
  var d,
    f,
    p = [],
    m = {},
    h = !1,
    g = !1;
  if (
    (W(l, e => {
      var t = vo(e);
      if (to(e, `a`)) {
        var n = e.getAttribute(`href`);
        h = t && !!n && Eo(n) && n;
      }
      O(oo(e), `ph-no-capture`) && (g = !0),
        p.push(
          (function(e, t, n, r) {
            var i = e.tagName.toLowerCase(),
              a = { tag_name: i };
            uo.indexOf(i) > -1 &&
              !n &&
              (a.$el_text =
                i.toLowerCase() === `a` || i.toLowerCase() === `button`
                  ? Po(1024, Do(e))
                  : Po(1024, co(e)));
            var o = oo(e);
            o.length > 0 &&
              (a.classes = o.filter(function(e) {
                return e !== ``;
              })),
              W(e.attributes, function(n) {
                var i;
                if (
                  (!yo(e) ||
                    [`name`, `id`, `class`, `aria-label`].indexOf(n.name) !==
                      -1) &&
                  (r == null || !r.includes(n.name)) &&
                  !t &&
                  Eo(n.value) &&
                  (!L((i = n.name)) ||
                    (i.substring(0, 10) !== `_ngcontent` &&
                      i.substring(0, 7) !== `_nghost`))
                ) {
                  var o = n.value;
                  n.name === `class` && (o = io(o).join(` `)),
                    (a[`attr__` + n.name] = Po(1024, o));
                }
              });
            for (var s = 1, c = 1, l = e; (l = Fo(l)); )
              s++, l.tagName === e.tagName && c++;
            return (a.nth_child = s), (a.nth_of_type = c), a;
          })(e, a, o, s)
        ),
        G(
          m,
          (function(e) {
            if (!vo(e)) return {};
            var t = {};
            return (
              W(e.attributes, function(e) {
                if (
                  e.name &&
                  e.name.indexOf(`data-ph-capture-attribute`) === 0
                ) {
                  var n = e.name.replace(`data-ph-capture-attribute-`, ``),
                    r = e.value;
                  n && r && Eo(r) && (t[n] = r);
                }
              }),
              t
            );
          })(e)
        );
    }),
    g)
  )
    return { props: {}, explicitNoCapture: g };
  if (
    (o || (p[0].$el_text = to(e, `a`) || to(e, `button`) ? Do(e) : co(e)), h)
  ) {
    var _;
    p[0].attr__href = h;
    var v = Wr(h)?.host,
      b = i == null || (_ = i.location) == null ? void 0 : _.host;
    v && b && v !== b && (d = h);
  }
  return {
    props: G(
      { $event_type: r.type, $ce_version: 1 },
      c ? {} : { $elements: p },
      {
        $elements_chain:
          ((f = p),
          (function(e) {
            return e
              .map(e => {
                var t = ``;
                if ((e.tag_name && (t += e.tag_name), e.attr_class))
                  for (var n of (e.attr_class.sort(), e.attr_class))
                    t += `.` + n.replace(/"/g, ``);
                var r = y(
                    {},
                    e.text ? { text: e.text } : {},
                    {
                      "nth-child": e.nth_child ?? 0,
                      "nth-of-type": e.nth_of_type ?? 0
                    },
                    e.href ? { href: e.href } : {},
                    e.attr_id ? { attr_id: e.attr_id } : {},
                    e.attributes
                  ),
                  i = {};
                return (
                  ur(r)
                    .sort((e, t) => {
                      var [n] = e,
                        [r] = t;
                      return n.localeCompare(r);
                    })
                    .forEach(e => {
                      var [t, n] = e;
                      return (i[ko(t.toString())] = ko(n.toString()));
                    }),
                  (t += `:`) +
                    ur(i)
                      .map(e => {
                        var [t, n] = e;
                        return t + `="` + n + `"`;
                      })
                      .join(``)
                );
              })
              .join(`;`);
          })(
            (function(e) {
              return e.map(e => {
                var t = {
                  text: e.$el_text?.slice(0, 400),
                  tag_name: e.tag_name,
                  href: e.attr__href?.slice(0, 2048),
                  attr_class: Ao(e),
                  attr_id: e.attr__id,
                  nth_child: e.nth_child,
                  nth_of_type: e.nth_of_type,
                  attributes: {}
                };
                return (
                  ur(e)
                    .filter(e => {
                      var [t] = e;
                      return t.indexOf(`attr__`) === 0;
                    })
                    .forEach(e => {
                      var [n, r] = e;
                      return (t.attributes[n] = r);
                    }),
                  t
                );
              });
            })(f)
          ))
      },
      (n = p[0]) != null && n.$el_text ? { $el_text: p[0]?.$el_text } : {},
      d && r.type === `click` ? { $external_click_url: d } : {},
      m
    )
  };
}
var Lo = U(`[ExceptionAutocapture]`);
function Ro(e, t, n) {
  try {
    if (!(t in e)) return () => {};
    var r = e[t],
      i = n(r);
    return (
      N(i) &&
        ((i.prototype = i.prototype || {}),
        Object.defineProperties(i, {
          __posthog_wrapped__: { enumerable: !1, value: !0 }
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
var zo = U(`[TracingHeaders]`),
  Bo = U(`[Web Vitals]`),
  Vo = 9e5,
  Ho = `disabled`,
  Uo = `lazy_loading`,
  Wo = `awaiting_config`,
  Go = `missing_config`;
U(`[SessionRecording]`), U(`[SessionRecording]`);
var Ko = `[SessionRecording]`,
  qo = U(Ko),
  Jo = U(`[Heatmaps]`);
function Yo(e) {
  return (
    P(e) && `clientX` in e && `clientY` in e && z(e.clientX) && z(e.clientY)
  );
}
var Xo = U(`[Product Tours]`),
  Zo = [`$set_once`, `$set`],
  Qo = U(`[SiteApps]`),
  $o = `Error while initializing PostHog app with config id `;
function es(e, t, n) {
  if (R(e)) return !1;
  switch (n) {
    case `exact`:
      return e === t;
    case `contains`:
      var r = t
        .replace(/[.*+?^${}()|[\]\\]/g, `\\$&`)
        .replace(/_/g, `.`)
        .replace(/%/g, `.*`);
      return new RegExp(r, `i`).test(e);
    case `regex`:
      try {
        return new RegExp(t).test(e);
      } catch {
        return !1;
      }
    default:
      return !1;
  }
}
var ts = class {
    constructor(e) {
      (this.vn = new ga()),
        (this.fn = (e, t) =>
          this.pn(e, t) && this.gn(e, t) && this.mn(e, t) && this.yn(e, t)),
        (this.pn = (e, t) => t == null || !t.event || e?.event === t?.event),
        (this._instance = e),
        (this.bn = new Set()),
        (this._n = new Set());
    }
    init() {
      var e;
      I(this._instance?._addCaptureHook) ||
        (e = this._instance) == null ||
        e._addCaptureHook((e, t) => {
          this.on(e, t);
        });
    }
    register(e) {
      var t;
      if (
        !I(this._instance?._addCaptureHook) &&
        (e.forEach(e => {
          var t, n;
          (t = this._n) == null || t.add(e),
            (n = e.steps) == null ||
              n.forEach(e => {
                var t;
                (t = this.bn) == null || t.add(e?.event || ``);
              });
        }),
        (t = this._instance) != null && t.autocapture)
      ) {
        var n,
          r = new Set();
        e.forEach(e => {
          var t;
          (t = e.steps) == null ||
            t.forEach(e => {
              e != null && e.selector && r.add(e?.selector);
            });
        }),
          (n = this._instance) == null || n.autocapture.setElementSelectors(r);
      }
    }
    on(e, t) {
      t != null &&
        e.length != 0 &&
        (this.bn.has(e) || this.bn.has(t?.event)) &&
        this._n &&
        this._n?.size > 0 &&
        this._n.forEach(e => {
          this.wn(t, e) && this.vn.emit(`actionCaptured`, e.name);
        });
    }
    xn(e) {
      this.onAction(`actionCaptured`, t => e(t));
    }
    wn(e, t) {
      if (t?.steps == null) return !1;
      for (var n of t.steps) if (this.fn(e, n)) return !0;
      return !1;
    }
    onAction(e, t) {
      return this.vn.on(e, t);
    }
    gn(e, t) {
      if (t != null && t.url) {
        var n,
          r = e == null || (n = e.properties) == null ? void 0 : n.$current_url;
        if (
          !r ||
          typeof r != `string` ||
          !es(r, t.url, t.url_matching || `contains`)
        )
          return !1;
      }
      return !0;
    }
    mn(e, t) {
      return !!this.Sn(e, t) && !!this.kn(e, t) && !!this.Cn(e, t);
    }
    Sn(e, t) {
      var n;
      if (t == null || !t.href) return !0;
      var r = this.In(e);
      if (r.length > 0)
        return r.some(e => es(e.href, t.href, t.href_matching || `exact`));
      var i,
        a =
          (e == null || (n = e.properties) == null
            ? void 0
            : n.$elements_chain) || ``;
      return (
        !!a &&
        es(
          (i = a.match(/(?::|")href="(.*?)"/)) ? i[1] : ``,
          t.href,
          t.href_matching || `exact`
        )
      );
    }
    kn(e, t) {
      var n;
      if (t == null || !t.text) return !0;
      var r = this.In(e);
      if (r.length > 0)
        return r.some(
          e =>
            es(e.text, t.text, t.text_matching || `exact`) ||
            es(e.$el_text, t.text, t.text_matching || `exact`)
        );
      var i,
        a,
        o,
        s =
          (e == null || (n = e.properties) == null
            ? void 0
            : n.$elements_chain) || ``;
      return (
        !!s &&
        ((i = (function(e) {
          for (var t, n = [], r = /(?::|")text="(.*?)"/g; !R((t = r.exec(e))); )
            n.includes(t[1]) || n.push(t[1]);
          return n;
        })(s)),
        (a = t.text),
        (o = t.text_matching || `exact`),
        i.some(e => es(e, a, o)))
      );
    }
    Cn(e, t) {
      var n, r;
      if (t == null || !t.selector) return !0;
      var i =
        e == null || (n = e.properties) == null ? void 0 : n.$element_selectors;
      if (i != null && i.includes(t.selector)) return !0;
      var a =
        (e == null || (r = e.properties) == null
          ? void 0
          : r.$elements_chain) || ``;
      if (t.selector_regex && a)
        try {
          return new RegExp(t.selector_regex).test(a);
        } catch {
          return !1;
        }
      return !1;
    }
    In(e) {
      var t;
      return (e == null || (t = e.properties) == null ? void 0 : t.$elements) ==
        null
        ? []
        : e?.properties.$elements;
    }
    yn(e, t) {
      return (
        t == null ||
        !t.properties ||
        t.properties.length === 0 ||
        wa(
          t.properties.reduce((e, t) => {
            var n = M(t.value)
              ? t.value.map(String)
              : t.value == null
              ? []
              : [String(t.value)];
            return (
              (e[t.key] = { values: n, operator: t.operator || `exact` }), e
            );
          }, {}),
          e?.properties
        )
      );
    }
  },
  ns = class {
    constructor(e) {
      (this._instance = e),
        (this.Tn = new Map()),
        (this.En = new Map()),
        (this.Mn = new Map());
    }
    Pn(e, t) {
      return !!e && wa(e.propertyFilters, t?.properties);
    }
    Rn(e, t) {
      var n = new Map();
      return (
        e.forEach(e => {
          var r;
          (r = e.conditions) == null ||
            (r = r[t]) == null ||
            (r = r.values) == null ||
            r.forEach(t => {
              if (t != null && t.name) {
                var r = n.get(t.name) || [];
                r.push(e.id), n.set(t.name, r);
              }
            });
        }),
        n
      );
    }
    On(e, t, n) {
      var r = (n === di.Activation ? this.Tn : this.En).get(e),
        i = [];
      return (
        this.Ln(e => {
          i = e.filter(e => r?.includes(e.id));
        }),
        i.filter(r => {
          var i,
            a =
              (i = r.conditions) == null ||
              (i = i[n]) == null ||
              (i = i.values) == null
                ? void 0
                : i.find(t => t.name === e);
          return this.Pn(a, t);
        })
      );
    }
    register(e) {
      I(this._instance?._addCaptureHook) || (this.Fn(e), this.An(e));
    }
    An(e) {
      var t = e.filter(e => {
        var t;
        return (
          e.conditions?.actions &&
          ((t = e.conditions) == null ||
          (t = t.actions) == null ||
          (t = t.values) == null
            ? void 0
            : t.length) > 0
        );
      });
      t.length !== 0 &&
        (this.Nn ??
          ((this.Nn = new ts(this._instance)),
          this.Nn.init(),
          this.Nn.xn(e => {
            this.onAction(e);
          })),
        t.forEach(e => {
          var t, n, r, i, a;
          e.conditions &&
            (t = e.conditions) != null &&
            t.actions &&
            (n = e.conditions) != null &&
            (n = n.actions) != null &&
            n.values &&
            ((r = e.conditions) == null ||
            (r = r.actions) == null ||
            (r = r.values) == null
              ? void 0
              : r.length) > 0 &&
            ((i = this.Nn) == null || i.register(e.conditions.actions.values),
            (a = e.conditions) == null ||
              (a = a.actions) == null ||
              (a = a.values) == null ||
              a.forEach(t => {
                if (t && t.name) {
                  var n = this.Mn.get(t.name);
                  n && n.push(e.id), this.Mn.set(t.name, n || [e.id]);
                }
              }));
        }));
    }
    Fn(e) {
      var t,
        n = e.filter(e => {
          var t;
          return (
            e.conditions?.events &&
            ((t = e.conditions) == null ||
            (t = t.events) == null ||
            (t = t.values) == null
              ? void 0
              : t.length) > 0
          );
        }),
        r = e.filter(e => {
          var t;
          return (
            e.conditions?.cancelEvents &&
            ((t = e.conditions) == null ||
            (t = t.cancelEvents) == null ||
            (t = t.values) == null
              ? void 0
              : t.length) > 0
          );
        });
      (n.length === 0 && r.length === 0) ||
        ((t = this._instance) == null ||
          t._addCaptureHook((e, t) => {
            this.onEvent(e, t);
          }),
        (this.Tn = this.Rn(e, di.Activation)),
        (this.En = this.Rn(e, di.Cancellation)));
    }
    onEvent(e, t) {
      var n,
        r = this.le(),
        i = this.$n(),
        a = this.Dn(),
        o =
          ((n = this._instance) == null || (n = n.persistence) == null
            ? void 0
            : n.props[i]) || [];
      if (a === e && t && o.length > 0) {
        var s, c;
        r.info(`event matched, removing item from activated items`, {
          event: e,
          eventPayload: t,
          existingActivatedItems: o
        });
        var l =
          (t == null || (s = t.properties) == null ? void 0 : s.$survey_id) ||
          (t == null || (c = t.properties) == null
            ? void 0
            : c.$product_tour_id);
        if (l) {
          var u = o.indexOf(l);
          0 > u || (o.splice(u, 1), this.qn(o));
        }
      } else {
        if (this.En.has(e)) {
          var d = this.On(e, t, di.Cancellation);
          d.length > 0 &&
            (r.info(`cancel event matched, cancelling items`, {
              event: e,
              itemsToCancel: d.map(e => e.id)
            }),
            d.forEach(e => {
              var t = o.indexOf(e.id);
              0 > t || o.splice(t, 1), this.jn(e.id);
            }),
            this.qn(o));
        }
        if (this.Tn.has(e)) {
          r.info(`event name matched`, {
            event: e,
            eventPayload: t,
            items: this.Tn.get(e)
          });
          var f = this.On(e, t, di.Activation);
          this.qn(o.concat(f.map(e => e.id) || []));
        }
      }
    }
    onAction(e) {
      var t,
        n = this.$n(),
        r =
          ((t = this._instance) == null || (t = t.persistence) == null
            ? void 0
            : t.props[n]) || [];
      this.Mn.has(e) && this.qn(r.concat(this.Mn.get(e) || []));
    }
    qn(e) {
      var t = this.le(),
        n = [...new Set(e)].filter(e => !this.Hn(e));
      t.info(`updating activated items`, { activatedItems: n }), this.Un(n);
    }
    getActivatedIds() {
      var e,
        t = this.$n();
      return (
        ((e = this._instance) == null || (e = e.persistence) == null
          ? void 0
          : e.props[t]) || []
      );
    }
    getEventToItemsMap() {
      return this.Tn;
    }
    Bn() {
      return this.Nn;
    }
  },
  rs = class extends ns {
    constructor(e) {
      super(e);
    }
    $n() {
      return Nn;
    }
    Dn() {
      return pi.SHOWN;
    }
    Ln(e) {
      var t;
      (t = this._instance) == null || t.getSurveys(e);
    }
    jn(e) {
      var t;
      (t = this._instance) == null || t.cancelPendingSurvey(e);
    }
    le() {
      return Q;
    }
    Un(e) {
      var t;
      (t = this._instance) == null ||
        (t = t.persistence) == null ||
        t.register({ [Nn]: e });
    }
    Hn() {
      return !1;
    }
    getSurveys() {
      return this.getActivatedIds();
    }
    getEventToSurveys() {
      return this.getEventToItemsMap();
    }
  },
  is = `SDK is not enabled or survey functionality is not yet loaded`,
  as = `Disabled. Not loading surveys.`,
  os =
    i != null && i.location
      ? qr(i.location.hash, `__posthog`) || qr(location.hash, `state`)
      : null,
  ss = `_postHogToolbarParams`,
  cs = U(`[Toolbar]`),
  $ = U(`[FeatureFlags]`),
  ls = U(`[FeatureFlags]`, { debugEnabled: !0 }),
  us = `" failed. Feature flags didn't load in time.`,
  ds = e => {
    for (var t = {}, n = 0; e.length > n; n++) t[e[n]] = !0;
    return t;
  },
  fs = e => {
    var t = {};
    for (var [n, r] of ur(e || {})) r && (t[n] = r);
    return t;
  },
  ps = U(`[Error tracking]`),
  ms = `Refusing to render web experiment since the viewer is a likely bot`,
  hs = {
    icontains: (e, t) =>
      !!i && t.href.toLowerCase().indexOf(e.toLowerCase()) > -1,
    not_icontains: (e, t) =>
      !!i && t.href.toLowerCase().indexOf(e.toLowerCase()) === -1,
    regex: (e, t) => !!i && ba(t.href, e),
    not_regex: (e, t) => !!i && !ba(t.href, e),
    exact: (e, t) => t.href === e,
    is_not: (e, t) => t.href !== e
  },
  gs = class e {
    get qt() {
      return this._instance.config;
    }
    constructor(t) {
      var n = this;
      (this.getWebExperimentsAndEvaluateDisplayLogic = function(t) {
        t === void 0 && (t = !1),
          n.getWebExperiments(t => {
            e.zn(`retrieved web experiments from the server`),
              (n.Vn = new Map()),
              t.forEach(t => {
                if (t.feature_flag_key) {
                  var r;
                  n.Vn &&
                    (e.zn(
                      `setting flag key `,
                      t.feature_flag_key,
                      ` to web experiment `,
                      t
                    ),
                    (r = n.Vn) == null || r.set(t.feature_flag_key, t));
                  var i = n._instance.getFeatureFlag(t.feature_flag_key);
                  L(i) &&
                    t.variants[i] &&
                    n.Wn(t.name, i, t.variants[i].transforms);
                } else if (t.variants)
                  for (var a in t.variants) {
                    var o = t.variants[a];
                    e.Zn(o) && n.Wn(t.name, a, o.transforms);
                  }
              });
          }, t);
      }),
        (this._instance = t),
        this._instance.onFeatureFlags(e => {
          this.onFeatureFlags(e);
        });
    }
    initialize() {}
    onFeatureFlags(t) {
      if (this._is_bot()) e.zn(ms);
      else if (!this.qt.disable_web_experiments) {
        if (R(this.Vn))
          return (
            (this.Vn = new Map()),
            this.loadIfEnabled(),
            void this.previewWebExperiment()
          );
        e.zn(`applying feature flags`, t),
          t.forEach(e => {
            var t;
            if (this.Vn && (t = this.Vn) != null && t.has(e)) {
              var n = this._instance.getFeatureFlag(e),
                r = this.Vn?.get(e);
              n &&
                r != null &&
                r.variants[n] &&
                this.Wn(r.name, n, r.variants[n].transforms);
            }
          });
      }
    }
    previewWebExperiment() {
      var t = e.getWindowLocation();
      if (t != null && t.search) {
        var n = Gr(t?.search, `__experiment_id`),
          r = Gr(t?.search, `__experiment_variant`);
        n &&
          r &&
          (e.zn(`previewing web experiments ` + n + ` && ` + r),
          this.getWebExperiments(
            e => {
              this.Gn(parseInt(n), r, e);
            },
            !1,
            !0
          ));
      }
    }
    loadIfEnabled() {
      this.qt.disable_web_experiments ||
        this.getWebExperimentsAndEvaluateDisplayLogic();
    }
    getWebExperiments(e, t, n) {
      if (this.qt.disable_web_experiments && !n) return e([]);
      var r = this._instance.get_property(`$web_experiments`);
      if (r && !t) return e(r);
      this._instance._send_request({
        url: this._instance.requestRouter.endpointFor(
          `api`,
          `/api/web_experiments/?token=` + this.qt.token
        ),
        method: `GET`,
        callback: t =>
          e((t.statusCode === 200 && t.json && t.json.experiments) || [])
      });
    }
    Gn(t, n, r) {
      var i = r.filter(e => e.id === t);
      i &&
        i.length > 0 &&
        (e.zn(
          `Previewing web experiment [` +
            i[0].name +
            `] with variant [` +
            n +
            `]`
        ),
        this.Wn(i[0].name, n, i[0].variants[n].transforms));
    }
    static Zn(t) {
      return !R(t.conditions) && e.Qn(t) && e.Jn(t);
    }
    static Qn(t) {
      if (R(t.conditions) || R(t.conditions?.url)) return !0;
      var n,
        r = e.getWindowLocation();
      return (
        !!r &&
        ((n = t.conditions) == null ||
          !n.url ||
          hs[t.conditions?.urlMatchType ?? `icontains`](t.conditions.url, r))
      );
    }
    static getWindowLocation() {
      return i?.location;
    }
    static Jn(e) {
      if (R(e.conditions) || R(e.conditions?.utm)) return !0;
      var t = $r();
      if (t.utm_source) {
        var n,
          r,
          i,
          a,
          o,
          s,
          c,
          l,
          u =
            (n = e.conditions) == null ||
            (n = n.utm) == null ||
            !n.utm_campaign ||
            ((r = e.conditions) == null || (r = r.utm) == null
              ? void 0
              : r.utm_campaign) == t.utm_campaign,
          d =
            (i = e.conditions) == null ||
            (i = i.utm) == null ||
            !i.utm_source ||
            ((a = e.conditions) == null || (a = a.utm) == null
              ? void 0
              : a.utm_source) == t.utm_source,
          f =
            (o = e.conditions) == null ||
            (o = o.utm) == null ||
            !o.utm_medium ||
            ((s = e.conditions) == null || (s = s.utm) == null
              ? void 0
              : s.utm_medium) == t.utm_medium,
          p =
            (c = e.conditions) == null ||
            (c = c.utm) == null ||
            !c.utm_term ||
            ((l = e.conditions) == null || (l = l.utm) == null
              ? void 0
              : l.utm_term) == t.utm_term;
        return u && f && p && d;
      }
      return !1;
    }
    static zn(e) {
      for (
        var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1;
        t > r;
        r++
      )
        n[r - 1] = arguments[r];
      H.info(`[WebExperiments] ` + e, n);
    }
    Wn(t, n, r) {
      this._is_bot()
        ? e.zn(ms)
        : n === `control`
        ? e.zn(`Control variants leave the page unmodified.`)
        : r.forEach(r => {
            r.selector &&
              (e.zn(
                `applying transform of variant ` +
                  n +
                  ` for experiment ` +
                  t +
                  ` `,
                r
              ),
              document?.querySelectorAll(r.selector)?.forEach(e => {
                var t = e;
                r.html && (t.innerHTML = r.html),
                  r.css && t.setAttribute(`style`, r.css);
              }));
          });
    }
    _is_bot() {
      return o && this._instance
        ? ya(o, this.qt.custom_blocked_useragents)
        : void 0;
    }
  },
  _s = U(`[Conversations]`),
  vs = `Conversations not available yet.`,
  ys = {
    featureFlags: class {
      constructor(e) {
        (this.Kn = !1),
          (this.Yn = !1),
          (this.Xn = !1),
          (this.es = !1),
          (this.ts = !1),
          (this.rs = !1),
          (this.ns = !1),
          (this.ss = !1),
          (this._instance = e),
          (this.featureFlagEventHandlers = []);
      }
      get qt() {
        return this._instance.config;
      }
      get ni() {
        return this._instance.persistence;
      }
      os(e) {
        return this._instance.get_property(e);
      }
      us() {
        var e;
        return (
          (e = this.ni?.wr(this.qt.feature_flag_cache_ttl_ms)) != null && e
        );
      }
      ls() {
        return (
          !!this.us() &&
          (this.ss ||
            this.Xn ||
            ((this.ss = !0),
            $.warn(`Feature flag cache is stale, triggering refresh...`),
            this.reloadFeatureFlags()),
          !0)
        );
      }
      hs() {
        var e = this.qt.evaluation_contexts ?? this.qt.evaluation_environments;
        return (
          !this.qt.evaluation_environments ||
            this.qt.evaluation_contexts ||
            this.ns ||
            ($.warn(
              `evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version.`
            ),
            (this.ns = !0)),
          e != null && e.length
            ? e.filter(e => {
                var t = e && typeof e == `string` && e.trim().length > 0;
                return (
                  t ||
                    $.error(
                      `Invalid evaluation context found:`,
                      e,
                      `Expected non-empty string`
                    ),
                  t
                );
              })
            : []
        );
      }
      cs() {
        return this.hs().length > 0;
      }
      initialize() {
        var { config: e } = this._instance,
          t = e.bootstrap?.featureFlags ?? {};
        if (Object.keys(t).length) {
          var n = e.bootstrap?.featureFlagPayloads ?? {},
            r = Object.keys(t)
              .filter(e => !!t[e])
              .reduce((e, n) => ((e[n] = t[n] || !1), e), {}),
            i = Object.keys(n)
              .filter(e => r[e])
              .reduce((e, t) => (n[t] && (e[t] = n[t]), e), {});
          this.receivedFeatureFlags({
            featureFlags: r,
            featureFlagPayloads: i
          });
        }
      }
      updateFlags(e, t, n) {
        var r = n != null && n.merge ? this.getFlagVariants() : {},
          i = n != null && n.merge ? this.getFlagPayloads() : {},
          a = y({}, r, e),
          o = y({}, i, t),
          s = {};
        for (var [c, l] of Object.entries(a)) {
          var u = typeof l == `string`;
          s[c] = {
            key: c,
            enabled: !!u || !!l,
            variant: u ? l : void 0,
            reason: void 0,
            metadata: I(o?.[c])
              ? void 0
              : { id: 0, version: void 0, description: void 0, payload: o[c] }
          };
        }
        this.receivedFeatureFlags({ flags: s });
      }
      get hasLoadedFlags() {
        return this.Yn;
      }
      getFlags() {
        return Object.keys(this.getFlagVariants());
      }
      getFlagsWithDetails() {
        var e = this.os(Tn),
          t = this.os(On),
          n = this.os(kn);
        if (!n && !t) return e || {};
        var r = G({}, e || {});
        for (var i of [
          ...new Set([...Object.keys(n || {}), ...Object.keys(t || {})])
        ]) {
          var a,
            o,
            s = r[i],
            c = t?.[i],
            l = I(c) ? (a = s?.enabled) != null && a : !!c,
            u = I(c) ? s.variant : typeof c == `string` ? c : void 0,
            d = n?.[i],
            f = y({}, s, { enabled: l, variant: l ? u ?? s?.variant : void 0 });
          l !== s?.enabled && (f.original_enabled = s?.enabled),
            u !== s?.variant && (f.original_variant = s?.variant),
            d &&
              (f.metadata = y({}, s?.metadata, {
                payload: d,
                original_payload:
                  s == null || (o = s.metadata) == null ? void 0 : o.payload
              })),
            (r[i] = f);
        }
        return (
          (this.Kn ||=
            ($.warn(` Overriding feature flag details!`, {
              flagDetails: e,
              overriddenPayloads: n,
              finalDetails: r
            }),
            !0)),
          r
        );
      }
      getFlagVariants() {
        var e = this.os(Sn),
          t = this.os(On);
        if (!t) return e || {};
        for (var n = G({}, e), r = Object.keys(t), i = 0; r.length > i; i++)
          n[r[i]] = t[r[i]];
        return (
          (this.Kn ||=
            ($.warn(` Overriding feature flags!`, {
              enabledFlags: e,
              overriddenFlags: t,
              finalFlags: n
            }),
            !0)),
          n
        );
      }
      getFlagPayloads() {
        var e = this.os(En),
          t = this.os(kn);
        if (!t) return e || {};
        for (
          var n = G({}, e || {}), r = Object.keys(t), i = 0;
          r.length > i;
          i++
        )
          n[r[i]] = t[r[i]];
        return (
          (this.Kn ||=
            ($.warn(` Overriding feature flag payloads!`, {
              flagPayloads: e,
              overriddenPayloads: t,
              finalPayloads: n
            }),
            !0)),
          n
        );
      }
      reloadFeatureFlags() {
        this.es ||
          this.qt.advanced_disable_feature_flags ||
          this.ds ||
          (this._instance.Li.emit(`featureFlagsReloading`, !0),
          (this.ds = setTimeout(() => {
            this.vs();
          }, 5)));
      }
      fs() {
        clearTimeout(this.ds), (this.ds = void 0);
      }
      ensureFlagsLoaded() {
        this.Yn || this.Xn || this.ds || this.reloadFeatureFlags();
      }
      setAnonymousDistinctId(e) {
        this.$anon_distinct_id = e;
      }
      setReloadingPaused(e) {
        this.es = e;
      }
      vs(e) {
        if ((this.fs(), !this._instance.Lr()))
          if (this.Xn) this.ts = !0;
          else {
            var t = this.qt.token,
              n = this.os(nn),
              r = {
                token: t,
                distinct_id: this._instance.get_distinct_id(),
                groups: this._instance.getGroups(),
                $anon_distinct_id: this.$anon_distinct_id,
                person_properties: y(
                  {},
                  this.ni?.get_initial_props() || {},
                  this.os(An) || {}
                ),
                group_properties: this.os(jn),
                timezone: si()
              };
            se(n) || I(n) || (r.$device_id = n),
              ((e != null && e.disableFlags) ||
                this.qt.advanced_disable_feature_flags) &&
                (r.disable_flags = !0),
              this.cs() && (r.evaluation_contexts = this.hs());
            var i = this._instance.requestRouter.endpointFor(
              `flags`,
              `/flags/?v=2` +
                (this.qt.advanced_only_evaluate_survey_feature_flags
                  ? `&only_evaluate_survey_feature_flags=true`
                  : ``)
            );
            (this.Xn = !0),
              this._instance._send_request({
                method: `POST`,
                url: i,
                data: r,
                compression: this.qt.disable_compression ? void 0 : Si.Base64,
                timeout: this.qt.feature_flag_request_timeout_ms,
                callback: e => {
                  var t,
                    n,
                    i,
                    a = !0;
                  if (
                    (e.statusCode === 200 &&
                      (this.ts || (this.$anon_distinct_id = void 0), (a = !1)),
                    (this.Xn = !1),
                    !r.disable_flags || this.ts)
                  ) {
                    this.rs = !a;
                    var o = [];
                    e.error
                      ? e.error instanceof Error
                        ? o.push(
                            e.error.name === `AbortError`
                              ? `timeout`
                              : `connection_error`
                          )
                        : o.push(`unknown_error`)
                      : e.statusCode !== 200 &&
                        o.push(`api_error_` + e.statusCode),
                      (t = e.json) != null &&
                        t.errorsWhileComputingFlags &&
                        o.push(`errors_while_computing_flags`);
                    var s = !(
                      (n = e.json) == null ||
                      (n = n.quotaLimited) == null ||
                      !n.includes(`feature_flags`)
                    );
                    s && o.push(`quota_limited`),
                      (i = this.ni) == null || i.register({ [Ln]: o }),
                      s
                        ? $.warn(
                            `You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.`
                          )
                        : (r.disable_flags ||
                            this.receivedFeatureFlags(e.json ?? {}, a, {
                              partialResponse: !!this.qt
                                .advanced_only_evaluate_survey_feature_flags
                            }),
                          this.ts && ((this.ts = !1), this.vs()));
                  }
                }
              });
          }
      }
      getFeatureFlag(e, t) {
        if ((t === void 0 && (t = {}), !t.fresh || this.rs))
          if (this.Yn || (this.getFlags() && this.getFlags().length > 0)) {
            if (!this.ls()) {
              var n = this.getFeatureFlagResult(e, t);
              return n?.variant ?? n?.enabled;
            }
          } else $.warn(`getFeatureFlag for key "` + e + us);
      }
      getFeatureFlagDetails(e) {
        return this.getFlagsWithDetails()[e];
      }
      getFeatureFlagPayload(e) {
        return this.getFeatureFlagResult(e, { send_event: !1 })?.payload;
      }
      getFeatureFlagResult(e, t) {
        if ((t === void 0 && (t = {}), !t.fresh || this.rs))
          if (this.Yn || (this.getFlags() && this.getFlags().length > 0)) {
            if (!this.ls()) {
              var n = this.getFlagVariants(),
                r = e in n,
                i = n[e],
                a = this.getFlagPayloads()[e],
                o = String(i),
                s = this.os(Dn) || void 0,
                c = this.os(Rn) || void 0,
                l = this.os(Fn) || {};
              if (this.qt.advanced_feature_flags_dedup_per_session) {
                var u,
                  d = this._instance.get_session_id(),
                  f = this.os(In);
                d &&
                  d !== f &&
                  ((l = {}),
                  (u = this.ni) == null || u.register({ [Fn]: l, [In]: d }));
              }
              if (
                (t.send_event || !(`send_event` in t)) &&
                (!(e in l) || !l[e].includes(o))
              ) {
                var p, m, h, g, _, v, y, b;
                M(l[e]) ? l[e].push(o) : (l[e] = [o]),
                  (p = this.ni) == null || p.register({ [Fn]: l });
                var x = this.getFeatureFlagDetails(e),
                  S = [...(this.os(Ln) ?? [])];
                I(i) && S.push(`flag_missing`);
                var C = {
                  $feature_flag: e,
                  $feature_flag_response: i,
                  $feature_flag_payload: a || null,
                  $feature_flag_request_id: s,
                  $feature_flag_evaluated_at: c,
                  $feature_flag_bootstrapped_response:
                    ((m = this.qt.bootstrap) == null ||
                    (m = m.featureFlags) == null
                      ? void 0
                      : m[e]) || null,
                  $feature_flag_bootstrapped_payload:
                    ((h = this.qt.bootstrap) == null ||
                    (h = h.featureFlagPayloads) == null
                      ? void 0
                      : h[e]) || null,
                  $used_bootstrap_value: !this.rs
                };
                I(x == null || (g = x.metadata) == null ? void 0 : g.version) ||
                  (C.$feature_flag_version = x.metadata.version);
                var w,
                  ee =
                    (x == null || (_ = x.reason) == null
                      ? void 0
                      : _.description) ??
                    (x == null || (v = x.reason) == null ? void 0 : v.code);
                ee && (C.$feature_flag_reason = ee),
                  x != null &&
                    (y = x.metadata) != null &&
                    y.id &&
                    (C.$feature_flag_id = x.metadata.id),
                  (I(x?.original_variant) && I(x?.original_enabled)) ||
                    (C.$feature_flag_original_response = I(x.original_variant)
                      ? x.original_enabled
                      : x.original_variant),
                  x != null &&
                    (b = x.metadata) != null &&
                    b.original_payload &&
                    (C.$feature_flag_original_payload =
                      x == null || (w = x.metadata) == null
                        ? void 0
                        : w.original_payload),
                  S.length && (C.$feature_flag_error = S.join(`,`)),
                  this._instance.capture(`$feature_flag_called`, C);
              }
              if (r) {
                var T = a;
                if (!I(a))
                  try {
                    T = JSON.parse(a);
                  } catch {}
                return {
                  key: e,
                  enabled: !!i,
                  variant: typeof i == `string` ? i : void 0,
                  payload: T
                };
              }
            }
          } else $.warn(`getFeatureFlagResult for key "` + e + us);
      }
      getRemoteConfigPayload(e, t) {
        var n = this.qt.token,
          r = { distinct_id: this._instance.get_distinct_id(), token: n };
        this.cs() && (r.evaluation_contexts = this.hs()),
          this._instance._send_request({
            method: `POST`,
            url: this._instance.requestRouter.endpointFor(
              `flags`,
              `/flags/?v=2`
            ),
            data: r,
            compression: this.qt.disable_compression ? void 0 : Si.Base64,
            timeout: this.qt.feature_flag_request_timeout_ms,
            callback(n) {
              var r = n.json?.featureFlagPayloads;
              t(r?.[e] || void 0);
            }
          });
      }
      isFeatureEnabled(e, t) {
        if ((t === void 0 && (t = {}), !t.fresh || this.rs)) {
          if (this.Yn || (this.getFlags() && this.getFlags().length > 0)) {
            var n = this.getFeatureFlag(e, t);
            return I(n) ? void 0 : !!n;
          }
          $.warn(`isFeatureEnabled for key "` + e + us);
        }
      }
      addFeatureFlagsHandler(e) {
        this.featureFlagEventHandlers.push(e);
      }
      removeFeatureFlagsHandler(e) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter(
          t => t !== e
        );
      }
      receivedFeatureFlags(e, t, n) {
        if (this.ni) {
          this.Yn = !0;
          var r = this.getFlagVariants(),
            i = this.getFlagPayloads(),
            a = this.getFlagsWithDetails();
          (function(e, t, n, r, i, a) {
            n === void 0 && (n = {}),
              r === void 0 && (r = {}),
              i === void 0 && (i = {});
            var o = (e => {
                var t = e.flags;
                return (
                  t
                    ? ((e.featureFlags = Object.fromEntries(
                        Object.keys(t).map(e => [
                          e,
                          t[e].variant ?? t[e].enabled
                        ])
                      )),
                      (e.featureFlagPayloads = Object.fromEntries(
                        Object.keys(t)
                          .filter(e => t[e].enabled)
                          .filter(e => t[e].metadata?.payload)
                          .map(e => [e, t[e].metadata?.payload])
                      )))
                    : $.warn(
                        `Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version`
                      ),
                  e
                );
              })(e),
              s = o.flags,
              c = o.featureFlags,
              l = o.featureFlagPayloads;
            if (c) {
              var u = e.requestId,
                d = e.evaluatedAt;
              if (M(c)) {
                $.warn(
                  `v1 of the feature flags endpoint is deprecated. Please use the latest version.`
                );
                var f = {};
                if (c) for (var p = 0; c.length > p; p++) f[c[p]] = !0;
                t && t.register({ [Cn]: c, [Sn]: f });
              } else {
                var m = c,
                  h = l,
                  g = s;
                if (a != null && a.partialResponse)
                  (m = y({}, n, m)), (h = y({}, r, h)), (g = y({}, i, g));
                else if (e.errorsWhileComputingFlags)
                  if (s) {
                    var _ = new Set(
                      Object.keys(s).filter(e => {
                        var t;
                        return !((t = s[e]) != null && t.failed);
                      })
                    );
                    (m = y(
                      {},
                      n,
                      Object.fromEntries(
                        Object.entries(m).filter(e => {
                          var [t] = e;
                          return _.has(t);
                        })
                      )
                    )),
                      (h = y(
                        {},
                        r,
                        Object.fromEntries(
                          Object.entries(h || {}).filter(e => {
                            var [t] = e;
                            return _.has(t);
                          })
                        )
                      )),
                      (g = y(
                        {},
                        i,
                        Object.fromEntries(
                          Object.entries(g || {}).filter(e => {
                            var [t] = e;
                            return _.has(t);
                          })
                        )
                      ));
                  } else
                    (m = y({}, n, m)), (h = y({}, r, h)), (g = y({}, i, g));
                t &&
                  t.register(
                    y(
                      {
                        [Cn]: Object.keys(fs(m)),
                        [Sn]: m || {},
                        [En]: h || {},
                        [Tn]: g || {}
                      },
                      u ? { [Dn]: u } : {},
                      d ? { [Rn]: d } : {}
                    )
                  );
              }
            }
          })(e, this.ni, r, i, a, n),
            t || (this.ss = !1),
            this.ps(t);
        }
      }
      override(e, t) {
        t === void 0 && (t = !1),
          $.warn(
            `override is deprecated. Please use overrideFeatureFlags instead.`
          ),
          this.overrideFeatureFlags({ flags: e, suppressWarning: t });
      }
      overrideFeatureFlags(e) {
        if (!this._instance.__loaded || !this.ni)
          return $.uninitializedWarning(
            `posthog.featureFlags.overrideFeatureFlags`
          );
        if (!1 === e)
          return (
            this.ni.unregister(On),
            this.ni.unregister(kn),
            this.ps(),
            ls.info(`All overrides cleared`)
          );
        if (M(e)) {
          var t = ds(e);
          return (
            this.ni.register({ [On]: t }),
            this.ps(),
            ls.info(`Flag overrides set`, { flags: e })
          );
        }
        if (e && typeof e == `object` && (`flags` in e || `payloads` in e)) {
          var n,
            r = e;
          if (
            ((this.Kn = !!((n = r.suppressWarning) != null && n)), `flags` in r)
          ) {
            if (!1 === r.flags)
              this.ni.unregister(On), ls.info(`Flag overrides cleared`);
            else if (r.flags) {
              if (M(r.flags)) {
                var i = ds(r.flags);
                this.ni.register({ [On]: i });
              } else this.ni.register({ [On]: r.flags });
              ls.info(`Flag overrides set`, { flags: r.flags });
            }
          }
          `payloads` in r &&
            (!1 === r.payloads
              ? (this.ni.unregister(kn), ls.info(`Payload overrides cleared`))
              : r.payloads &&
                (this.ni.register({ [kn]: r.payloads }),
                ls.info(`Payload overrides set`, { payloads: r.payloads }))),
            this.ps();
          return;
        }
        if (e && typeof e == `object`)
          return (
            this.ni.register({ [On]: e }),
            this.ps(),
            ls.info(`Flag overrides set`, { flags: e })
          );
        $.warn(`Invalid overrideOptions provided to overrideFeatureFlags`, {
          overrideOptions: e
        });
      }
      onFeatureFlags(e) {
        if ((this.addFeatureFlagsHandler(e), this.Yn)) {
          var { flags: t, flagVariants: n } = this.gs();
          e(t, n);
        }
        return () => this.removeFeatureFlagsHandler(e);
      }
      updateEarlyAccessFeatureEnrollment(e, t, n) {
        var r,
          i = (this.os(wn) || []).find(t => t.flagKey === e),
          a = { [`$feature_enrollment/` + e]: t },
          o = { $feature_flag: e, $feature_enrollment: t, $set: a };
        i && (o.$early_access_feature_name = i.name),
          n && (o.$feature_enrollment_stage = n),
          this._instance.capture(`$feature_enrollment_update`, o),
          this.setPersonPropertiesForFlags(a, !1);
        var s = y({}, this.getFlagVariants(), { [e]: t });
        (r = this.ni) == null ||
          r.register({ [Cn]: Object.keys(fs(s)), [Sn]: s }),
          this.ps();
      }
      getEarlyAccessFeatures(e, t, n) {
        t === void 0 && (t = !1);
        var r = this.os(wn),
          i = n ? `&` + n.map(e => `stage=` + e).join(`&`) : ``;
        if (r && !t) return e(r);
        this._instance._send_request({
          url: this._instance.requestRouter.endpointFor(
            `api`,
            `/api/early_access_features/?token=` + this.qt.token + i
          ),
          method: `GET`,
          callback: t => {
            var n, r;
            if (t.json) {
              var i = t.json.earlyAccessFeatures;
              return (
                (n = this.ni) == null || n.unregister(wn),
                (r = this.ni) == null || r.register({ [wn]: i }),
                e(i)
              );
            }
          }
        });
      }
      gs() {
        var e = this.getFlags(),
          t = this.getFlagVariants();
        return {
          flags: e.filter(e => t[e]),
          flagVariants: Object.keys(t)
            .filter(e => t[e])
            .reduce((e, n) => ((e[n] = t[n]), e), {})
        };
      }
      ps(e) {
        var { flags: t, flagVariants: n } = this.gs();
        this.featureFlagEventHandlers.forEach(r =>
          r(t, n, { errorsLoading: e })
        );
      }
      setPersonPropertiesForFlags(e, t) {
        t === void 0 && (t = !0);
        var n = this.os(An) || {},
          r = e?.$set || (e != null && e.$set_once ? {} : e),
          i = e?.$set_once,
          a = {};
        if (i)
          for (var o in i)
            ({}.hasOwnProperty.call(i, o) && (o in n || (a[o] = i[o])));
        this._instance.register({ [An]: y({}, n, a, r) }),
          t && this._instance.reloadFeatureFlags();
      }
      resetPersonPropertiesForFlags() {
        this._instance.unregister(An);
      }
      setGroupPropertiesForFlags(e, t) {
        t === void 0 && (t = !0);
        var n = this.os(jn) || {};
        Object.keys(n).length !== 0 &&
          Object.keys(n).forEach(t => {
            (n[t] = y({}, n[t], e[t])), delete e[t];
          }),
          this._instance.register({ [jn]: y({}, n, e) }),
          t && this._instance.reloadFeatureFlags();
      }
      resetGroupPropertiesForFlags(e) {
        if (e) {
          var t = this.os(jn) || {};
          this._instance.register({ [jn]: y({}, t, { [e]: {} }) });
        } else this._instance.unregister(jn);
      }
      reset() {
        (this.Yn = !1),
          (this.Xn = !1),
          (this.es = !1),
          (this.ts = !1),
          (this.rs = !1),
          (this.$anon_distinct_id = void 0),
          this.fs(),
          (this.Kn = !1);
      }
    }
  },
  bs = {
    sessionRecording: class {
      get qt() {
        return this._instance.config;
      }
      get ni() {
        return this._instance.persistence;
      }
      get started() {
        var e;
        return !((e = this.ys) == null || !e.isStarted);
      }
      get status() {
        return this.bs === Wo || this.bs === Go
          ? this.bs
          : this.ys?.status ?? this.bs;
      }
      constructor(e) {
        if (
          ((this._forceAllowLocalhostNetworkCapture = !1),
          (this.bs = Ho),
          (this._s = void 0),
          (this._instance = e),
          !this._instance.sessionManager)
        )
          throw (qo.error(`started without valid sessionManager`),
          Error(Ko + ` started without valid sessionManager. This is a bug.`));
        if (this.qt.cookieless_mode === $n)
          throw Error(Ko + ` cannot be used with cookieless_mode="always"`);
      }
      initialize() {
        this.startIfEnabledOrStop();
      }
      get ws() {
        var e,
          t = !((e = this._instance.get_property(hn)) == null || !e.enabled),
          n = !this.qt.disable_session_recording,
          r =
            this.qt.disable_session_recording ||
            this._instance.consent.isOptedOut();
        return i && t && n && !r;
      }
      startIfEnabledOrStop(e) {
        var t;
        if (!this.ws || (t = this.ys) == null || !t.isStarted) {
          var n = !I(Object.assign) && !I(Array.from);
          this.ws && n
            ? (this.xs(e), qo.info(`starting`))
            : ((this.bs = Ho), this.stopRecording());
        }
      }
      xs(e) {
        var t, n, r;
        this.ws &&
          (this.bs !== Wo && this.bs !== Go && (this.bs = Uo),
          m != null &&
          (t = m.__PosthogExtensions__) != null &&
          (t = t.rrweb) != null &&
          t.record &&
          (n = m.__PosthogExtensions__) != null &&
          n.initSessionRecording
            ? this.Ss(e)
            : (r = m.__PosthogExtensions__) == null ||
              r.loadExternalDependency == null ||
              r.loadExternalDependency(this._instance, this.ks, t => {
                if (t) return qo.error(`could not load recorder`, t);
                this.Ss(e);
              }));
      }
      stopRecording() {
        var e, t;
        (e = this._s) == null || e.call(this),
          (this._s = void 0),
          (t = this.ys) == null || t.stop();
      }
      Cs() {
        var e, t;
        (e = this._s) == null || e.call(this),
          (this._s = void 0),
          (t = this.ys) == null || t.discard();
      }
      Is() {
        var e;
        (e = this.ni) == null || e.unregister(xn);
      }
      Ts(e, t) {
        if (R(e)) return null;
        var n,
          r = z(e) ? e : parseFloat(e);
        return typeof (n = r) != `number` ||
          !Number.isFinite(n) ||
          0 > n ||
          n > 1
          ? (qo.warn(
              t + ` must be between 0 and 1. Ignoring invalid value:`,
              e
            ),
            null)
          : r;
      }
      Es(e) {
        if (this.ni) {
          var t,
            n = this.ni,
            r = () => {
              var t = !1 === e.sessionRecording ? void 0 : e.sessionRecording,
                r = this.Ts(
                  this.qt.session_recording?.sampleRate,
                  `session_recording.sampleRate`
                ),
                i = this.Ts(t?.sampleRate, `remote config sampleRate`),
                a = r ?? i;
              R(a) && this.Is();
              var o = t?.minimumDurationMilliseconds;
              n.register({
                [hn]: y({ cache_timestamp: Date.now(), enabled: !!t }, t, {
                  networkPayloadCapture: y(
                    { capturePerformance: e.capturePerformance },
                    t?.networkPayloadCapture
                  ),
                  canvasRecording: {
                    enabled: t?.recordCanvas,
                    fps: t?.canvasFps,
                    quality: t?.canvasQuality
                  },
                  sampleRate: a,
                  minimumDurationMilliseconds: I(o) ? null : o,
                  endpoint: t?.endpoint,
                  triggerMatchType: t?.triggerMatchType,
                  masking: t?.masking,
                  urlTriggers: t?.urlTriggers,
                  version: t?.version,
                  triggerGroups: t?.triggerGroups
                })
              });
            };
          r(),
            (t = this._s) == null || t.call(this),
            (this._s = this._instance.sessionManager?.onSessionId(r));
        }
      }
      onRemoteConfig(e) {
        `sessionRecording` in e
          ? !1 === e.sessionRecording
            ? (this.Es(e), this.Cs())
            : (this.Es(e), this.startIfEnabledOrStop())
          : (this.bs === Wo &&
              ((this.bs = Go),
              qo.warn(
                `config refresh failed, recording will not start until page reload`
              )),
            this.startIfEnabledOrStop());
      }
      log(e, t) {
        var n;
        t === void 0 && (t = `log`),
          (n = this.ys) != null && n.log
            ? this.ys.log(e, t)
            : qo.warn(`log called before recorder was ready`);
      }
      get ks() {
        var e,
          t,
          n =
            (e = this._instance) == null || (e = e.persistence) == null
              ? void 0
              : e.get_property(hn);
        return (
          (n == null || (t = n.scriptConfig) == null ? void 0 : t.script) ||
          `lazy-recorder`
        );
      }
      Ms() {
        var e,
          t = this._instance.get_property(hn);
        if (!t) return !1;
        try {
          e = typeof t == `object` ? t : JSON.parse(t);
        } catch (e) {
          return (
            qo.warn(
              `persisted remote config for session recording is invalid and will be ignored`,
              e
            ),
            !1
          );
        }
        var n = e.cache_timestamp ?? Date.now();
        return 36e5 >= Date.now() - n;
      }
      Ss(e) {
        var t;
        if ((t = m.__PosthogExtensions__) == null || !t.initSessionRecording)
          return (
            qo.warn(
              `Called on script loaded before session recording is available. This can be caused by adblockers.`
            ),
            void this._instance.register_for_session({ [Xn]: !0 })
          );
        if (
          (this.ys ||
            ((this.ys = m.__PosthogExtensions__?.initSessionRecording(
              this._instance
            )),
            (this.ys._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture)),
          !this.Ms())
        ) {
          if (this.bs === Go || this.bs === Wo) return;
          (this.bs = Wo),
            qo.info(
              `persisted remote config is stale, requesting fresh config before starting`
            ),
            new xi(this._instance).load();
          return;
        }
        (this.bs = Uo), this.ys.start(e);
      }
      onRRwebEmit(e) {
        var t;
        (t = this.ys) == null || t.onRRwebEmit == null || t.onRRwebEmit(e);
      }
      overrideLinkedFlag() {
        var e, t;
        this.ys || (t = this.ni) == null || t.register({ [_n]: !0 }),
          (e = this.ys) == null || e.overrideLinkedFlag();
      }
      overrideSampling() {
        var e, t;
        this.ys || (t = this.ni) == null || t.register({ [gn]: !0 }),
          (e = this.ys) == null || e.overrideSampling();
      }
      overrideTrigger(e) {
        var t, n;
        this.ys ||
          (n = this.ni) == null ||
          n.register({ [e === `url` ? vn : yn]: !0 }),
          (t = this.ys) == null || t.overrideTrigger(e);
      }
      get sdkDebugProperties() {
        return (
          this.ys?.sdkDebugProperties || { $recording_status: this.status }
        );
      }
      tryAddCustomEvent(e, t) {
        var n;
        return !((n = this.ys) == null || !n.tryAddCustomEvent(e, t));
      }
    }
  },
  xs = {
    autocapture: class {
      constructor(e) {
        (this.Ps = !1),
          (this.Rs = null),
          (this.Os = !1),
          (this.instance = e),
          (this.rageclicks = new jo(e.config.rageclick)),
          (this.Ls = null);
      }
      initialize() {
        this.startIfEnabled();
      }
      get qt() {
        var e = P(this.instance.config.autocapture)
          ? this.instance.config.autocapture
          : {};
        return (
          (e.url_allowlist = e.url_allowlist?.map(e => new RegExp(e))),
          (e.url_ignorelist = e.url_ignorelist?.map(e => new RegExp(e))),
          e
        );
      }
      Fs() {
        if (this.isBrowserSupported()) {
          if (i && s) {
            var e = e => {
              e ||= i?.event;
              try {
                this.As(e);
              } catch (e) {
                No.error(`Failed to capture event`, e);
              }
            };
            if (
              (K(s, `submit`, e, { capture: !0 }),
              K(s, `change`, e, { capture: !0 }),
              K(s, `click`, e, { capture: !0 }),
              this.qt.capture_copied_text)
            ) {
              var t = e => {
                e ||= i?.event;
                try {
                  this.As(e, Mo);
                } catch (e) {
                  No.error(`Failed to capture copy/cut event`, e);
                }
              };
              K(s, `copy`, t, { capture: !0 }), K(s, `cut`, t, { capture: !0 });
            }
          }
        } else
          No.info(
            `Disabling Automatic Event Collection because this browser is not supported`
          );
      }
      startIfEnabled() {
        this.isEnabled && !this.Ps && (this.Fs(), (this.Ps = !0));
      }
      onRemoteConfig(e) {
        e.elementsChainAsString && (this.Os = e.elementsChainAsString),
          this.instance.persistence &&
            this.instance.persistence.register({
              [on]: !!e.autocapture_opt_out
            }),
          (this.Rs = !!e.autocapture_opt_out),
          this.startIfEnabled();
      }
      setElementSelectors(e) {
        this.Ls = e;
      }
      getElementSelectors(e) {
        var t,
          n = [];
        return (
          (t = this.Ls) == null ||
            t.forEach(t => {
              s?.querySelectorAll(t)?.forEach(r => {
                e === r && n.push(t);
              });
            }),
          n
        );
      }
      get isEnabled() {
        var e = this.instance.persistence?.props[on];
        if (se(this.Rs) && !le(e) && !this.instance.Lr()) return !1;
        var t = this.Rs ?? !!e;
        return !!this.instance.config.autocapture && !t;
      }
      As(e, t) {
        if ((t === void 0 && (t = `$autocapture`), this.isEnabled)) {
          var n,
            r = lo(e);
          no(r) && (r = r.parentNode || null),
            t === `$autocapture` &&
              e.type === `click` &&
              e instanceof MouseEvent &&
              this.instance.config.rageclick &&
              (n = this.rageclicks) != null &&
              n.isRageClick(
                e.clientX,
                e.clientY,
                e.timeStamp || new Date().getTime()
              ) &&
              (function(e, t) {
                if (!i || go(e)) return !1;
                var n, r;
                if (
                  (le(t)
                    ? ((n = !!t && ho), (r = void 0))
                    : ((n = t?.css_selector_ignorelist ?? ho),
                      (r = t?.content_ignorelist)),
                  !1 === n)
                )
                  return !1;
                var { targetElementList: a } = _o(e, !1);
                return (
                  !(function(e, t) {
                    if (!1 === e || I(e)) return !1;
                    var n;
                    if (!0 === e) n = mo;
                    else {
                      if (!M(e)) return !1;
                      if (e.length > 10)
                        return (
                          H.error(
                            `[PostHog] content_ignorelist array cannot exceed 10 items. Use css_selector_ignorelist for more complex matching.`
                          ),
                          !1
                        );
                      n = e.map(e => e.toLowerCase());
                    }
                    return t.some(e => {
                      var { safeText: t, ariaLabel: r } = e;
                      return n.some(e => t.includes(e) || r.includes(e));
                    });
                  })(
                    r,
                    a.map(e => ({
                      safeText: co(e).toLowerCase(),
                      ariaLabel:
                        e
                          .getAttribute(`aria-label`)
                          ?.toLowerCase()
                          .trim() || ``
                    }))
                  ) && !fo(a, n)
                );
              })(r, this.instance.config.rageclick) &&
              this.As(e, `$rageclick`);
          var a = t === Mo;
          if (
            r &&
            (function(e, t, n, r, a) {
              var o, s, c;
              if (
                (n === void 0 && (n = void 0),
                !i ||
                  go(e) ||
                  ((o = n) != null &&
                    o.url_allowlist &&
                    !ao(n.url_allowlist)) ||
                  ((s = n) != null && s.url_ignorelist && ao(n.url_ignorelist)))
              )
                return !1;
              if ((c = n) != null && c.dom_event_allowlist) {
                var l = n.dom_event_allowlist;
                if (l && !l.some(e => t.type === e)) return !1;
              }
              var { parentIsUsefulElement: u, targetElementList: d } = _o(e, r);
              if (
                !(function(e, t) {
                  var n = t?.element_allowlist;
                  if (I(n)) return !0;
                  var r,
                    i = function(e) {
                      if (n.some(t => e.tagName.toLowerCase() === t))
                        return { v: !0 };
                    };
                  for (var a of e) if ((r = i(a))) return r.v;
                  return !1;
                })(d, n) ||
                !fo(d, n?.css_selector_allowlist)
              )
                return !1;
              var f = i.getComputedStyle(e);
              if (
                f &&
                f.getPropertyValue(`cursor`) === `pointer` &&
                t.type === `click`
              )
                return !0;
              var p = e.tagName.toLowerCase();
              switch (p) {
                case `html`:
                  return !1;
                case `form`:
                  return (a || [`submit`]).indexOf(t.type) >= 0;
                case `input`:
                case `select`:
                case `textarea`:
                  return (a || [`change`, `click`]).indexOf(t.type) >= 0;
                default:
                  return u
                    ? (a || [`click`]).indexOf(t.type) >= 0
                    : (a || [`click`]).indexOf(t.type) >= 0 &&
                        (uo.indexOf(p) > -1 ||
                          e.getAttribute(`contenteditable`) === `true`);
              }
            })(r, e, this.qt, a, a ? [`copy`, `cut`] : void 0)
          ) {
            var { props: o, explicitNoCapture: s } = Io(r, {
              e,
              maskAllElementAttributes: this.instance.config
                .mask_all_element_attributes,
              maskAllText: this.instance.config.mask_all_text,
              elementAttributeIgnoreList: this.qt.element_attribute_ignorelist,
              elementsChainAsString: this.Os
            });
            if (s) return !1;
            var c = this.getElementSelectors(r);
            if ((c && c.length > 0 && (o.$element_selectors = c), t === Mo)) {
              var l,
                u = so(
                  i == null || (l = i.getSelection()) == null
                    ? void 0
                    : l.toString()
                ),
                d = e.type || `clipboard`;
              if (!u) return !1;
              (o.$selected_content = u), (o.$copy_type = d);
            }
            return this.instance.capture(t, o), !0;
          }
        }
      }
      isBrowserSupported() {
        return N(s?.querySelectorAll);
      }
    },
    historyAutocapture: class {
      constructor(e) {
        var t;
        (this._instance = e),
          (this.Ns =
            (i == null || (t = i.location) == null ? void 0 : t.pathname) ||
            ``);
      }
      initialize() {
        this.startIfEnabled();
      }
      get isEnabled() {
        return this._instance.config.capture_pageview === `history_change`;
      }
      startIfEnabled() {
        this.isEnabled &&
          (H.info(`History API monitoring enabled, starting...`),
          this.monitorHistoryChanges());
      }
      stop() {
        this.$s && this.$s(),
          (this.$s = void 0),
          H.info(`History API monitoring stopped`);
      }
      monitorHistoryChanges() {
        var e, t;
        if (i && i.history) {
          var n = this;
          ((e = i.history.pushState) != null && e.__posthog_wrapped__) ||
            Ro(
              i.history,
              `pushState`,
              e =>
                function(t, r, i) {
                  e.call(this, t, r, i), n.Ds(`pushState`);
                }
            ),
            ((t = i.history.replaceState) != null && t.__posthog_wrapped__) ||
              Ro(
                i.history,
                `replaceState`,
                e =>
                  function(t, r, i) {
                    e.call(this, t, r, i), n.Ds(`replaceState`);
                  }
              ),
            this.qs();
        }
      }
      Ds(e) {
        try {
          var t,
            n = i == null || (t = i.location) == null ? void 0 : t.pathname;
          if (!n) return;
          n !== this.Ns &&
            this.isEnabled &&
            this._instance.capture(ar, { navigation_type: e }),
            (this.Ns = n);
        } catch (t) {
          H.error(`Error capturing ` + e + ` pageview`, t);
        }
      }
      qs() {
        if (!this.$s) {
          var e = () => {
            this.Ds(`popstate`);
          };
          K(i, `popstate`, e),
            (this.$s = () => {
              i && i.removeEventListener(`popstate`, e);
            });
        }
      }
    },
    heatmaps: class {
      get qt() {
        return this.instance.config;
      }
      constructor(e) {
        var t;
        (this.js = !1),
          (this.Ps = !1),
          (this.Hs = null),
          (this.instance = e),
          (this.js = !(
            (t = this.instance.persistence) == null || !t.props[sn]
          )),
          (this.rageclicks = new jo(e.config.rageclick));
      }
      initialize() {
        this.startIfEnabled();
      }
      get flushIntervalMilliseconds() {
        var e = 5e3;
        return (
          P(this.qt.capture_heatmaps) &&
            this.qt.capture_heatmaps.flush_interval_milliseconds &&
            (e = this.qt.capture_heatmaps.flush_interval_milliseconds),
          e
        );
      }
      get isEnabled() {
        return R(this.qt.capture_heatmaps)
          ? R(this.qt.enable_heatmaps)
            ? this.js
            : this.qt.enable_heatmaps
          : !1 !== this.qt.capture_heatmaps;
      }
      startIfEnabled() {
        if (this.isEnabled) {
          if (this.Ps) return;
          Jo.info(`starting...`), this.Us(), this.At();
        } else
          clearInterval(this.Hs ?? void 0), this.Bs(), this.getAndClearBuffer();
      }
      onRemoteConfig(e) {
        if (`heatmaps` in e) {
          var t = !!e.heatmaps;
          this.instance.persistence &&
            this.instance.persistence.register({ [sn]: t }),
            (this.js = t),
            this.startIfEnabled();
        }
      }
      getAndClearBuffer() {
        var e = this.M;
        return (this.M = void 0), e;
      }
      zs(e) {
        this.Mt(e.originalEvent, `deadclick`);
      }
      At() {
        this.Hs && clearInterval(this.Hs),
          (this.Hs =
            s?.visibilityState === `visible`
              ? setInterval(this.Zr.bind(this), this.flushIntervalMilliseconds)
              : null);
      }
      Us() {
        i &&
          s &&
          ((this.Vs = this.Zr.bind(this)),
          K(i, ir, this.Vs),
          (this.Ws = e => this.Mt(e || i?.event)),
          K(s, `click`, this.Ws, { capture: !0 }),
          (this.Zs = e => this.Gs(e || i?.event)),
          K(s, `mousemove`, this.Zs, { capture: !0 }),
          (this.Qs = new Ir(this.instance, Pr, this.zs.bind(this))),
          this.Qs.startIfEnabledOrStop(),
          (this.Js = this.At.bind(this)),
          K(s, rr, this.Js),
          (this.Ps = !0));
      }
      Bs() {
        var e;
        i &&
          s &&
          (this.Vs && i.removeEventListener(ir, this.Vs),
          this.Ws && s.removeEventListener(`click`, this.Ws, { capture: !0 }),
          this.Zs &&
            s.removeEventListener(`mousemove`, this.Zs, { capture: !0 }),
          this.Js && s.removeEventListener(rr, this.Js),
          clearTimeout(this.Ks),
          (e = this.Qs) == null || e.stop(),
          (this.Ps = !1));
      }
      Ys(e, t) {
        var n = this.instance.scrollManager.scrollY(),
          r = this.instance.scrollManager.scrollX(),
          a = this.instance.scrollManager.scrollElement(),
          o = (function(e, t, n) {
            for (var r = e; r && eo(r) && !to(r, `body`); ) {
              if (r === n) return !1;
              if (O(t, i?.getComputedStyle(r).position)) return !0;
              r = po(r);
            }
            return !1;
          })(lo(e), [`fixed`, `sticky`], a);
        return {
          x: e.clientX + (o ? 0 : r),
          y: e.clientY + (o ? 0 : n),
          target_fixed: o,
          type: t
        };
      }
      Mt(e, t) {
        var n;
        if ((t === void 0 && (t = `click`), !$a(e.target) && Yo(e))) {
          var r = this.Ys(e, t);
          (n = this.rageclicks) != null &&
            n.isRageClick(e.clientX, e.clientY, new Date().getTime()) &&
            this.Xs(y({}, r, { type: `rageclick` })),
            this.Xs(r);
        }
      }
      Gs(e) {
        !$a(e.target) &&
          Yo(e) &&
          (clearTimeout(this.Ks),
          (this.Ks = setTimeout(() => {
            this.Xs(this.Ys(e, `mousemove`));
          }, 500)));
      }
      Xs(e) {
        if (i) {
          var t = i.location.href,
            n = this.qt.custom_personal_data_properties,
            r = Kr(
              t,
              this.qt.mask_personal_data_properties
                ? [...Yr, ...(n || [])]
                : [],
              Zr
            );
          (this.M = this.M || {}),
            this.M[r] || (this.M[r] = []),
            this.M[r].push(e);
        }
      }
      Zr() {
        this.M &&
          !F(this.M) &&
          this.instance.capture(`$$heatmap`, {
            $heatmap_data: this.getAndClearBuffer()
          });
      }
    },
    deadClicksAutocapture: Ir,
    webVitalsAutocapture: class {
      constructor(e) {
        var t;
        (this.js = !1),
          (this.Ps = !1),
          (this.M = { url: void 0, metrics: [], firstMetricTimestamp: void 0 }),
          (this.eo = () => {
            clearTimeout(this.ro),
              this.M.metrics.length !== 0 &&
                (this._instance.capture(
                  `$web_vitals`,
                  this.M.metrics.reduce(
                    (e, t) =>
                      y({}, e, {
                        [`$web_vitals_` + t.name + `_event`]: y({}, t),
                        [`$web_vitals_` + t.name + `_value`]: t.value
                      }),
                    {}
                  )
                ),
                (this.M = {
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }));
          }),
          (this.ht = e => {
            var t = this._instance.sessionManager?.checkAndGetSessionAndWindowId(
              !0
            );
            if (I(t)) Bo.error(`Could not read session ID. Dropping metrics!`);
            else {
              this.M = this.M || {
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              };
              var n = this.io();
              I(n) ||
                (R(e?.name) || R(e?.value)
                  ? Bo.error(`Invalid metric received`, e)
                  : !this.no || this.no > e.value
                  ? (this.M.url !== n &&
                      (this.eo(),
                      (this.ro = setTimeout(
                        this.eo,
                        this.flushToCaptureTimeoutMs
                      ))),
                    I(this.M.url) && (this.M.url = n),
                    (this.M.firstMetricTimestamp = I(
                      this.M.firstMetricTimestamp
                    )
                      ? Date.now()
                      : this.M.firstMetricTimestamp),
                    e.attribution &&
                      e.attribution.interactionTargetElement &&
                      (e.attribution.interactionTargetElement = void 0),
                    this.M.metrics.push(
                      y({}, e, {
                        $current_url: n,
                        $session_id: t.sessionId,
                        $window_id: t.windowId,
                        timestamp: Date.now()
                      })
                    ),
                    this.M.metrics.length === this.allowedMetrics.length &&
                      this.eo())
                  : Bo.error(`Ignoring metric with value >= ` + this.no, e));
            }
          }),
          (this.so = () => {
            if (!this.Ps) {
              var e,
                t,
                n,
                r,
                i = m.__PosthogExtensions__;
              I(i) ||
                I(i.postHogWebVitalsCallbacks) ||
                ({
                  onLCP: e,
                  onCLS: t,
                  onFCP: n,
                  onINP: r
                } = i.postHogWebVitalsCallbacks),
                e && t && n && r
                  ? (this.allowedMetrics.indexOf(`LCP`) > -1 &&
                      e(this.ht.bind(this)),
                    this.allowedMetrics.indexOf(`CLS`) > -1 &&
                      t(this.ht.bind(this)),
                    this.allowedMetrics.indexOf(`FCP`) > -1 &&
                      n(this.ht.bind(this)),
                    this.allowedMetrics.indexOf(`INP`) > -1 &&
                      r(this.ht.bind(this)),
                    (this.Ps = !0))
                  : Bo.error(`web vitals callbacks not loaded - not starting`);
            }
          }),
          (this._instance = e),
          (this.js = !(
            (t = this._instance.persistence) == null || !t.props[dn]
          )),
          this.startIfEnabled();
      }
      get oo() {
        return this._instance.config.capture_performance;
      }
      get allowedMetrics() {
        var e = P(this.oo) ? this.oo?.web_vitals_allowed_metrics : void 0;
        return R(e)
          ? this._instance.persistence?.props[mn] || [
              `CLS`,
              `FCP`,
              `INP`,
              `LCP`
            ]
          : e;
      }
      get flushToCaptureTimeoutMs() {
        return (
          (P(this.oo) ? this.oo.web_vitals_delayed_flush_ms : void 0) || 5e3
        );
      }
      get useAttribution() {
        var e = P(this.oo) ? this.oo.web_vitals_attribution : void 0;
        return e != null && e;
      }
      get no() {
        var e =
          P(this.oo) && z(this.oo.__web_vitals_max_value)
            ? this.oo.__web_vitals_max_value
            : Vo;
        return e > 0 && 6e4 >= e ? Vo : e;
      }
      get isEnabled() {
        var e = c?.protocol;
        if (e !== `http:` && e !== `https:`)
          return (
            Bo.info(`Web Vitals are disabled on non-http/https protocols`), !1
          );
        var t = P(this.oo)
          ? this.oo.web_vitals
          : le(this.oo)
          ? this.oo
          : void 0;
        return le(t) ? t : this.js;
      }
      startIfEnabled() {
        this.isEnabled &&
          !this.Ps &&
          (Bo.info(`enabled, starting...`), this.lr(this.so));
      }
      onRemoteConfig(e) {
        if (`capturePerformance` in e) {
          var t = P(e.capturePerformance) && !!e.capturePerformance.web_vitals,
            n = P(e.capturePerformance)
              ? e.capturePerformance.web_vitals_allowed_metrics
              : void 0;
          this._instance.persistence &&
            (this._instance.persistence.register({ [dn]: t }),
            this._instance.persistence.register({ [mn]: n })),
            (this.js = t),
            this.startIfEnabled();
        }
      }
      lr(e) {
        var t, n;
        (t = m.__PosthogExtensions__) != null && t.postHogWebVitalsCallbacks
          ? e()
          : (n = m.__PosthogExtensions__) == null ||
            n.loadExternalDependency == null ||
            n.loadExternalDependency(
              this._instance,
              this.useAttribution
                ? `web-vitals-with-attribution`
                : `web-vitals`,
              t => {
                t ? Bo.error(`failed to load script`, t) : e();
              }
            );
      }
      io() {
        var e = i ? i.location.href : void 0;
        if (e) {
          var t = this._instance.config.custom_personal_data_properties;
          return Kr(
            e,
            this._instance.config.mask_personal_data_properties
              ? [...Yr, ...(t || [])]
              : [],
            Zr
          );
        }
        Bo.error(`Could not determine current URL`);
      }
    }
  },
  Ss = {
    exceptionObserver: class {
      constructor(e) {
        var t;
        (this.so = () => {
          var e;
          if (
            i &&
            this.isEnabled &&
            (e = m.__PosthogExtensions__) != null &&
            e.errorWrappingFunctions
          ) {
            var t = m.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
              n =
                m.__PosthogExtensions__.errorWrappingFunctions
                  .wrapUnhandledRejection,
              r =
                m.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
            try {
              !this.ao &&
                this.qt.capture_unhandled_errors &&
                (this.ao = t(this.captureException.bind(this))),
                !this.uo &&
                  this.qt.capture_unhandled_rejections &&
                  (this.uo = n(this.captureException.bind(this))),
                !this.lo &&
                  this.qt.capture_console_errors &&
                  (this.lo = r(this.captureException.bind(this)));
            } catch (e) {
              Lo.error(`failed to start`, e), this.ho();
            }
          }
        }),
          (this._instance = e),
          (this.co = !(
            (t = this._instance.persistence) == null || !t.props[cn]
          )),
          (this.do = new ye({
            refillRate:
              this._instance.config.error_tracking
                .__exceptionRateLimiterRefillRate ?? 1,
            bucketSize:
              this._instance.config.error_tracking
                .__exceptionRateLimiterBucketSize ?? 10,
            refillInterval: 1e4,
            Gt: Lo
          })),
          (this.qt = this.vo()),
          this.startIfEnabledOrStop();
      }
      vo() {
        var e = this._instance.config.capture_exceptions,
          t = {
            capture_unhandled_errors: !1,
            capture_unhandled_rejections: !1,
            capture_console_errors: !1
          };
        return (
          P(e)
            ? (t = y({}, t, e))
            : (I(e) ? this.co : e) &&
              (t = y({}, t, {
                capture_unhandled_errors: !0,
                capture_unhandled_rejections: !0
              })),
          t
        );
      }
      get isEnabled() {
        return (
          this.qt.capture_console_errors ||
          this.qt.capture_unhandled_errors ||
          this.qt.capture_unhandled_rejections
        );
      }
      startIfEnabledOrStop() {
        this.isEnabled
          ? (Lo.info(`enabled`), this.ho(), this.lr(this.so))
          : this.ho();
      }
      lr(e) {
        var t, n;
        (t = m.__PosthogExtensions__) != null &&
          t.errorWrappingFunctions &&
          e(),
          (n = m.__PosthogExtensions__) == null ||
            n.loadExternalDependency == null ||
            n.loadExternalDependency(
              this._instance,
              `exception-autocapture`,
              t => {
                if (t) return Lo.error(`failed to load script`, t);
                e();
              }
            );
      }
      ho() {
        var e, t, n;
        (e = this.ao) == null || e.call(this),
          (this.ao = void 0),
          (t = this.uo) == null || t.call(this),
          (this.uo = void 0),
          (n = this.lo) == null || n.call(this),
          (this.lo = void 0);
      }
      onRemoteConfig(e) {
        `autocaptureExceptions` in e &&
          ((this.co = !!e.autocaptureExceptions || !1),
          this._instance.persistence &&
            this._instance.persistence.register({ [cn]: this.co }),
          (this.qt = this.vo()),
          this.startIfEnabledOrStop());
      }
      onConfigChange() {
        this.qt = this.vo();
      }
      captureException(e) {
        var t,
          n,
          r =
            (e == null || (t = e.$exception_list) == null || (t = t[0]) == null
              ? void 0
              : t.type) ?? `Exception`;
        this.do.consumeRateLimit(r)
          ? Lo.info(
              `Skipping exception capture because of client rate limiting.`,
              { exception: r }
            )
          : (n = this._instance.exceptions) == null || n.sendExceptionEvent(e);
      }
    },
    exceptions: class {
      constructor(e) {
        (this.fo = []),
          (this.po = new St(
            [
              new Pt(),
              new Wt(),
              new It(),
              new Ft(),
              new Ht(),
              new Vt(),
              new Rt(),
              new Ut()
            ],
            (function(e) {
              for (
                var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1;
                t > r;
                r++
              )
                n[r - 1] = arguments[r];
              return function(t, r) {
                r === void 0 && (r = 0);
                for (
                  var i = [],
                    a = t.split(`
`),
                    o = r;
                  a.length > o;
                  o++
                ) {
                  var s = a[o];
                  if (1024 >= s.length) {
                    var c = Nt.test(s) ? s.replace(Nt, `$1`) : s;
                    if (!c.match(/\S*Error: /)) {
                      for (var l of n) {
                        var u = l(c, e);
                        if (u) {
                          i.push(u);
                          break;
                        }
                      }
                      if (i.length >= 50) break;
                    }
                  }
                }
                return (function(e) {
                  if (!e.length) return [];
                  var t = Array.from(e);
                  return (
                    t.reverse(),
                    t.slice(0, 50).map(e => {
                      return y({}, e, {
                        filename:
                          e.filename ||
                          ((n = t), n[n.length - 1] || {}).filename,
                        function: e.function || Ct
                      });
                      var n;
                    })
                  );
                })(i);
              };
            })(`web:javascript`, kt, Mt)
          )),
          (this._instance = e),
          (this.fo = this._instance.persistence?.get_property(ln) ?? []),
          (this.mo = Yt(this.yo())),
          (this.bo = new Xt(this.mo));
      }
      onConfigChange() {
        (this.mo = Yt(this.yo())), this.bo.setConfig(this.mo);
      }
      onRemoteConfig(e) {
        if (`errorTracking` in e) {
          var t = e.errorTracking?.suppressionRules ?? [],
            n = e.errorTracking?.captureExtensionExceptions;
          (this.fo = t),
            this._instance.persistence &&
              this._instance.persistence.register({ [ln]: this.fo, [un]: n });
        }
      }
      get _o() {
        var e,
          t = !!this._instance.get_property(un);
        return (
          (e =
            this._instance.config.error_tracking.captureExtensionExceptions ??
            t) != null && e
        );
      }
      buildProperties(e, t) {
        return this.po.buildFromUnknown(e, {
          syntheticException: t?.syntheticException,
          mechanism: { handled: t?.handled }
        });
      }
      addExceptionStep(e, t) {
        if (this.mo.enabled)
          try {
            if (!L(e) || e.trim().length === 0)
              return void ps.warn(
                `Ignoring exception step because message must be a non-empty string`
              );
            var { sanitizedProperties: n, droppedKeys: r } = (function(e) {
              if (!e) return { sanitizedProperties: {}, droppedKeys: [] };
              var t = [];
              return {
                sanitizedProperties: Object.keys(e).reduce(
                  (n, r) => (qt.has(r) ? (t.push(r), n) : ((n[r] = e[r]), n)),
                  {}
                ),
                droppedKeys: t
              };
            })(this.wo(t));
            r.length > 0 &&
              ps.warn(`Ignoring reserved exception step fields`, {
                droppedKeys: r
              }),
              this.bo.add(y({ [Gt]: e, [Kt]: new Date().toISOString() }, n));
          } catch (e) {
            ps.error(`Failed to add exception step. Ignoring breadcrumb.`, e);
          }
      }
      sendExceptionEvent(e) {
        try {
          var t = e.$exception_list;
          if (this.xo(t)) {
            if (this.So(t))
              return (
                this.ko(`Exception dropped: matched a suppression rule`),
                void ps.info(
                  `Skipping exception capture because a suppression rule matched`
                )
              );
            if (!this._o && this.Co(t))
              return (
                this.ko(`Exception dropped: thrown by a browser extension`),
                void ps.info(
                  `Skipping exception capture because it was thrown by an extension`
                )
              );
            if (
              !this._instance.config.error_tracking
                .__capturePostHogExceptions &&
              this.Io(t)
            )
              return (
                this.ko(`Exception dropped: thrown by the PostHog SDK`),
                void ps.info(
                  `Skipping exception capture because it was thrown by the PostHog SDK`
                )
              );
          }
          var n = this.mo.enabled && R(e.$exception_steps) ? this.To(e) : e;
          try {
            var r = this._instance.capture(`$exception`, n, {
              _noTruncate: !0,
              _batchKey: `exceptionEvent`,
              en: !0
            });
            return r && this.bo.clear(), r;
          } catch (e) {
            ps.error(
              `Failed to capture exception event. Dropping this exception.`,
              e
            ),
              this.bo.clear();
            return;
          }
        } catch (e) {
          ps.error(
            `Failed to process exception event. Ignoring this exception.`,
            e
          );
          return;
        }
      }
      To(e) {
        try {
          var t = this.bo.getAttachable();
          return t.length === 0 ? e : y({}, e, { $exception_steps: t });
        } catch (t) {
          return (
            ps.error(
              `Failed to read buffered exception steps. Capturing exception without steps.`,
              t
            ),
            e
          );
        }
      }
      ko(e) {
        this.mo.enabled &&
          this.bo.add({ [Gt]: e, [Kt]: new Date().toISOString() });
      }
      wo(e) {
        return P(e) ? y({}, e) : {};
      }
      yo() {
        return this._instance.config.error_tracking?.exception_steps ?? {};
      }
      So(e) {
        if (e.length === 0) return !1;
        var t = e.reduce(
          (e, t) => {
            var { type: n, value: r } = t;
            return (
              L(n) && n.length > 0 && e.$exception_types.push(n),
              L(r) && r.length > 0 && e.$exception_values.push(r),
              e
            );
          },
          { $exception_types: [], $exception_values: [] }
        );
        return this.fo.some(e => {
          var n = e.values.map(e => {
            var n = Sa[e.operator],
              r = M(e.value) ? e.value : [e.value],
              i = t[e.key] ?? [];
            return r.length > 0 && n(r, i);
          });
          return e.type === `OR` ? n.some(Boolean) : n.every(Boolean);
        });
      }
      Co(e) {
        return e
          .flatMap(e => e.stacktrace?.frames ?? [])
          .some(
            e => e.filename && e.filename.startsWith(`chrome-extension://`)
          );
      }
      Io(e) {
        if (e.length > 0) {
          var t,
            n,
            r = e[0].stacktrace?.frames ?? [],
            i = r[r.length - 1];
          return (
            (t =
              i == null || (n = i.filename) == null
                ? void 0
                : n.includes(`posthog.com/static`)) != null && t
          );
        }
        return !1;
      }
      xo(e) {
        return !R(e) && M(e);
      }
    }
  },
  Cs = y(
    {
      productTours: class {
        get ni() {
          return this._instance.persistence;
        }
        constructor(e) {
          (this.Eo = null), (this.Mo = null), (this._instance = e);
        }
        initialize() {
          this.loadIfEnabled();
        }
        onRemoteConfig(e) {
          `productTours` in e &&
            (this.ni && this.ni.register({ [pn]: !!e.productTours }),
            this.loadIfEnabled());
        }
        loadIfEnabled() {
          var e, t;
          this.Eo ||
            (e = this._instance).config.disable_product_tours ||
            (t = e.persistence) == null ||
            !t.get_property(pn) ||
            this.lr(() => this.Po());
        }
        lr(e) {
          var t, n;
          (t = m.__PosthogExtensions__) != null && t.generateProductTours
            ? e()
            : (n = m.__PosthogExtensions__) == null ||
              n.loadExternalDependency == null ||
              n.loadExternalDependency(this._instance, `product-tours`, t => {
                t ? Xo.error(`Could not load product tours script`, t) : e();
              });
        }
        Po() {
          var e;
          !this.Eo &&
            (e = m.__PosthogExtensions__) != null &&
            e.generateProductTours &&
            (this.Eo = m.__PosthogExtensions__.generateProductTours(
              this._instance,
              !0
            ));
        }
        getProductTours(e, t) {
          if ((t === void 0 && (t = !1), !M(this.Mo) || t)) {
            var n = this.ni;
            if (n) {
              var r = n.props[Pn];
              if (M(r) && !t) return (this.Mo = r), void e(r, { isLoaded: !0 });
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor(
                `api`,
                `/api/product_tours/?token=` + this._instance.config.token
              ),
              method: `GET`,
              callback: t => {
                var r = t.statusCode;
                if (r !== 200 || !t.json) {
                  var i = `Product Tours API could not be loaded, status: ` + r;
                  Xo.error(i), e([], { isLoaded: !1, error: i });
                  return;
                }
                var a = M(t.json.product_tours) ? t.json.product_tours : [];
                (this.Mo = a),
                  n && n.register({ [Pn]: a }),
                  e(a, { isLoaded: !0 });
              }
            });
          } else e(this.Mo, { isLoaded: !0 });
        }
        getActiveProductTours(e) {
          R(this.Eo)
            ? e([], { isLoaded: !1, error: `Product tours not loaded` })
            : this.Eo.getActiveProductTours(e);
        }
        showProductTour(e) {
          var t;
          (t = this.Eo) == null || t.showTourById(e);
        }
        previewTour(e) {
          this.Eo
            ? this.Eo.previewTour(e)
            : this.lr(() => {
                var t;
                this.Po(), (t = this.Eo) == null || t.previewTour(e);
              });
        }
        dismissProductTour() {
          var e;
          (e = this.Eo) == null || e.dismissTour(`user_clicked_skip`);
        }
        nextStep() {
          var e;
          (e = this.Eo) == null || e.nextStep();
        }
        previousStep() {
          var e;
          (e = this.Eo) == null || e.previousStep();
        }
        clearCache() {
          var e;
          (this.Mo = null), (e = this.ni) == null || e.unregister(Pn);
        }
        resetTour(e) {
          var t;
          (t = this.Eo) == null || t.resetTour(e);
        }
        resetAllTours() {
          var e;
          (e = this.Eo) == null || e.resetAllTours();
        }
        cancelPendingTour(e) {
          var t;
          (t = this.Eo) == null || t.cancelPendingTour(e);
        }
      }
    },
    ys
  ),
  ws = {
    siteApps: class {
      constructor(e) {
        (this._instance = e), (this.Ro = []), (this.apps = {});
      }
      get isEnabled() {
        return !!this._instance.config.opt_in_site_apps;
      }
      Oo(e, t) {
        if (t) {
          var n = this.globalsForEvent(t);
          this.Ro.push(n),
            this.Ro.length > 1e3 && (this.Ro = this.Ro.slice(10));
        }
      }
      get siteAppLoaders() {
        var e;
        return (e = m._POSTHOG_REMOTE_CONFIG) == null ||
          (e = e[this._instance.config.token]) == null
          ? void 0
          : e.siteApps;
      }
      initialize() {
        if (this.isEnabled) {
          var e = this._instance._addCaptureHook(this.Oo.bind(this));
          this.Lo = () => {
            e(), (this.Ro = []), (this.Lo = void 0);
          };
        }
      }
      globalsForEvent(e) {
        if (!e) throw Error(`Event payload is required`);
        var t = {},
          n = this._instance.get_property(`$groups`) || [],
          r = this._instance.get_property(`$stored_group_properties`) || {};
        for (var [i, a] of Object.entries(r))
          t[i] = { id: n[i], type: i, properties: a };
        var { $set_once: o, $set: s } = e;
        return {
          event: y({}, b(e, Zo), {
            properties: y(
              {},
              e.properties,
              s ? { $set: y({}, e.properties?.$set ?? {}, s) } : {},
              o ? { $set_once: y({}, e.properties?.$set_once ?? {}, o) } : {}
            ),
            elements_chain: e.properties?.$elements_chain ?? ``,
            distinct_id: e.properties?.distinct_id
          }),
          person: {
            properties: this._instance.get_property(`$stored_person_properties`)
          },
          groups: t
        };
      }
      setupSiteApp(e) {
        var t = this.apps[e.id],
          n = () => {
            var n;
            !t.errored &&
              this.Ro.length &&
              (Qo.info(
                `Processing ` +
                  this.Ro.length +
                  ` events for site app with id ` +
                  e.id
              ),
              this.Ro.forEach(e =>
                t.processEvent == null ? void 0 : t.processEvent(e)
              ),
              (t.processedBuffer = !0)),
              Object.values(this.apps).every(
                e => e.processedBuffer || e.errored
              ) &&
                ((n = this.Lo) == null || n.call(this));
          },
          r = !1,
          i = i => {
            (t.errored = !i),
              (t.loaded = !0),
              Qo.info(
                `Site app with id ` + e.id + ` ` + (i ? `loaded` : `errored`)
              ),
              r && n();
          };
        try {
          var { processEvent: a } = e.init({
            posthog: this._instance,
            callback(e) {
              i(e);
            }
          });
          a && (t.processEvent = a), (r = !0);
        } catch (t) {
          Qo.error($o + e.id, t), i(!1);
        }
        if (r && t.loaded)
          try {
            n();
          } catch (n) {
            Qo.error(
              `Error while processing buffered events PostHog app with config id ` +
                e.id,
              n
            ),
              (t.errored = !0);
          }
      }
      Fo() {
        var e = this.siteAppLoaders || [];
        for (var t of e)
          this.apps[t.id] = {
            id: t.id,
            loaded: !1,
            errored: !1,
            processedBuffer: !1
          };
        for (var n of e) this.setupSiteApp(n);
      }
      Ao(e) {
        if (Object.keys(this.apps).length !== 0) {
          var t = this.globalsForEvent(e);
          for (var n of Object.values(this.apps))
            try {
              n.processEvent == null || n.processEvent(t);
            } catch (t) {
              Qo.error(
                `Error while processing event ` +
                  e.event +
                  ` for site app ` +
                  n.id,
                t
              );
            }
        }
      }
      onRemoteConfig(e) {
        var t,
          n,
          r,
          i = this;
        if ((t = this.siteAppLoaders) != null && t.length)
          return this.isEnabled
            ? (this.Fo(),
              void this._instance.on(`eventCaptured`, e => this.Ao(e)))
            : void Qo.error(
                `PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.`
              );
        if (
          ((n = this.Lo) == null || n.call(this),
          (r = e.siteApps) != null && r.length)
        )
          if (this.isEnabled) {
            var a = function(e) {
              var t;
              (m[`__$$ph_site_app_` + e] = i._instance),
                (t = m.__PosthogExtensions__) == null ||
                  t.loadSiteApp == null ||
                  t.loadSiteApp(i._instance, s, t => {
                    if (t) return Qo.error($o + e, t);
                  });
            };
            for (var { id: o, url: s } of e.siteApps) a(o);
          } else
            Qo.error(
              `PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.`
            );
      }
    }
  },
  Ts = {
    tracingHeaders: class {
      constructor(e) {
        (this.No = void 0),
          (this.$o = void 0),
          (this.so = () => {
            var e,
              t,
              n = this.Do() || [];
            I(this.No) &&
              ((e = m.__PosthogExtensions__) == null ||
                (e = e.tracingHeadersPatchFns) == null ||
                e._patchXHR(
                  n,
                  this._instance.get_distinct_id(),
                  this._instance.sessionManager
                )),
              I(this.$o) &&
                ((t = m.__PosthogExtensions__) == null ||
                  (t = t.tracingHeadersPatchFns) == null ||
                  t._patchFetch(
                    n,
                    this._instance.get_distinct_id(),
                    this._instance.sessionManager
                  ));
          }),
          (this._instance = e);
      }
      initialize() {
        this.startIfEnabledOrStop();
      }
      lr(e) {
        var t, n;
        (t = m.__PosthogExtensions__) != null &&
          t.tracingHeadersPatchFns &&
          e(),
          (n = m.__PosthogExtensions__) == null ||
            n.loadExternalDependency == null ||
            n.loadExternalDependency(this._instance, `tracing-headers`, t => {
              if (t) return zo.error(`failed to load script`, t);
              e();
            });
      }
      Do() {
        return (
          this._instance.config.addTracingHeaders ??
          this._instance.config.__add_tracing_headers
        );
      }
      startIfEnabledOrStop() {
        var e, t;
        this.Do()
          ? this.lr(this.so)
          : ((e = this.No) == null || e.call(this),
            (t = this.$o) == null || t.call(this),
            (this.No = void 0),
            (this.$o = void 0));
      }
    }
  },
  Es = y(
    {
      surveys: class {
        get qt() {
          return this._instance.config;
        }
        constructor(e) {
          (this.qo = void 0),
            (this._surveyManager = null),
            (this.jo = !1),
            (this.Ho = []),
            (this.Uo = null),
            (this._instance = e),
            (this._surveyEventReceiver = null);
        }
        initialize() {
          this.loadIfEnabled();
        }
        onRemoteConfig(e) {
          if (!this.qt.disable_surveys) {
            var t = e.surveys;
            if (R(t))
              return Q.warn(`Flags not loaded yet. Not loading surveys.`);
            var n = M(t);
            (this.qo = n ? t.length > 0 : t),
              Q.info(`flags response received, isSurveysEnabled: ` + this.qo),
              this.loadIfEnabled();
          }
        }
        reset() {
          localStorage.removeItem(`lastSeenSurveyDate`);
          for (var e = [], t = 0; t < localStorage.length; t++) {
            var n = localStorage.key(t);
            ((n != null && n.startsWith(ka)) ||
              (n != null && n.startsWith(`inProgressSurvey_`))) &&
              e.push(n);
          }
          e.forEach(e => localStorage.removeItem(e));
        }
        loadIfEnabled() {
          if (!this._surveyManager)
            if (this.jo) Q.info(`Already initializing surveys, skipping...`);
            else if (this.qt.disable_surveys) Q.info(as);
            else if (
              this.qt.cookieless_mode &&
              this._instance.consent.isOptedOut()
            )
              Q.info(`Not loading surveys in cookieless mode without consent.`);
            else {
              var e = m?.__PosthogExtensions__;
              if (e) {
                if (!I(this.qo) || this.qt.advanced_enable_surveys) {
                  var t = this.qo || this.qt.advanced_enable_surveys;
                  this.jo = !0;
                  try {
                    var n = e.generateSurveys;
                    if (n) return void this.Bo(n, t);
                    var r = e.loadExternalDependency;
                    if (!r) return void this.zo(Zn);
                    r(this._instance, `surveys`, n => {
                      n || !e.generateSurveys
                        ? this.zo(`Could not load surveys script`, n)
                        : this.Bo(e.generateSurveys, t);
                    });
                  } catch (e) {
                    throw (this.zo(`Error initializing surveys`, e), e);
                  } finally {
                    this.jo = !1;
                  }
                }
              } else Q.error(`PostHog Extensions not found.`);
            }
        }
        Bo(e, t) {
          (this._surveyManager = e(this._instance, t)),
            (this._surveyEventReceiver = new rs(this._instance)),
            Q.info(`Surveys loaded successfully`),
            this.Vo({ isLoaded: !0 });
        }
        zo(e, t) {
          Q.error(e, t), this.Vo({ isLoaded: !1, error: e });
        }
        onSurveysLoaded(e) {
          return (
            this.Ho.push(e),
            this._surveyManager && this.Vo({ isLoaded: !0 }),
            () => {
              this.Ho = this.Ho.filter(t => t !== e);
            }
          );
        }
        getSurveys(e, t) {
          if ((t === void 0 && (t = !1), this.qt.disable_surveys))
            return Q.info(as), e([]);
          var n,
            r = this._instance.get_property(Mn);
          if (r && !t) return e(r, { isLoaded: !0 });
          typeof Promise < `u` && this.Uo
            ? this.Uo.then(t => {
                var { surveys: n, context: r } = t;
                return e(n, r);
              })
            : (typeof Promise < `u` &&
                (this.Uo = new Promise(e => {
                  n = e;
                })),
              this._instance._send_request({
                url: this._instance.requestRouter.endpointFor(
                  `api`,
                  `/api/surveys/?token=` + this.qt.token
                ),
                method: `GET`,
                timeout: this.qt.surveys_request_timeout_ms,
                callback: t => {
                  var r;
                  this.Uo = null;
                  var i = t.statusCode;
                  if (i !== 200 || !t.json) {
                    var a = `Surveys API could not be loaded, status: ` + i;
                    Q.error(a);
                    var o = { isLoaded: !1, error: a };
                    e([], o), n?.({ surveys: [], context: o });
                    return;
                  }
                  var s,
                    c = t.json.surveys || [],
                    l = c.filter(
                      e =>
                        (function(e) {
                          return !(!e.start_date || e.end_date);
                        })(e) &&
                        ((function(e) {
                          var t;
                          return !(
                            (t = e.conditions) == null ||
                            (t = t.events) == null ||
                            (t = t.values) == null ||
                            !t.length
                          );
                        })(e) ||
                          (function(e) {
                            var t;
                            return !(
                              (t = e.conditions) == null ||
                              (t = t.actions) == null ||
                              (t = t.values) == null ||
                              !t.length
                            );
                          })(e))
                    );
                  l.length > 0 &&
                    ((s = this._surveyEventReceiver) == null || s.register(l)),
                    (r = this._instance.persistence) == null ||
                      r.register({ [Mn]: c });
                  var u = { isLoaded: !0 };
                  e(c, u), n?.({ surveys: c, context: u });
                }
              }));
        }
        Vo(e) {
          for (var t of this.Ho)
            try {
              if (!e.isLoaded) return t([], e);
              this.getSurveys(t);
            } catch (e) {
              Q.error(`Error in survey callback`, e);
            }
        }
        getActiveMatchingSurveys(e, t) {
          if ((t === void 0 && (t = !1), !R(this._surveyManager)))
            return this._surveyManager.getActiveMatchingSurveys(e, t);
          Q.warn(`init was not called`);
        }
        Wo(e) {
          var t = null;
          return (
            this.getSurveys(n => {
              t = n.find(t => t.id === e) ?? null;
            }),
            t
          );
        }
        Zo(e) {
          if (R(this._surveyManager)) return { eligible: !1, reason: is };
          var t = typeof e == `string` ? this.Wo(e) : e;
          return t
            ? this._surveyManager.checkSurveyEligibility(t)
            : { eligible: !1, reason: `Survey not found` };
        }
        canRenderSurvey(e) {
          if (R(this._surveyManager))
            return (
              Q.warn(`init was not called`), { visible: !1, disabledReason: is }
            );
          var t = this.Zo(e);
          return { visible: t.eligible, disabledReason: t.reason };
        }
        canRenderSurveyAsync(e, t) {
          return R(this._surveyManager)
            ? (Q.warn(`init was not called`),
              Promise.resolve({ visible: !1, disabledReason: is }))
            : new Promise(n => {
                this.getSurveys(t => {
                  var r = t.find(t => t.id === e) ?? null;
                  if (r) {
                    var i = this.Zo(r);
                    n({ visible: i.eligible, disabledReason: i.reason });
                  } else n({ visible: !1, disabledReason: `Survey not found` });
                }, t);
              });
        }
        renderSurvey(e, t, n) {
          var r;
          if (R(this._surveyManager)) Q.warn(`init was not called`);
          else {
            var i = typeof e == `string` ? this.Wo(e) : e;
            if (i != null && i.id)
              if (Aa.includes(i.type)) {
                var a = s?.querySelector(t);
                if (a)
                  return (r = i.appearance) != null && r.surveyPopupDelaySeconds
                    ? (Q.info(
                        `Rendering survey ` +
                          i.id +
                          ` with delay of ` +
                          i.appearance.surveyPopupDelaySeconds +
                          ` seconds`
                      ),
                      void setTimeout(() => {
                        var e;
                        Q.info(
                          `Rendering survey ` +
                            i.id +
                            ` with delay of ` +
                            i.appearance?.surveyPopupDelaySeconds +
                            ` seconds`
                        ),
                          (e = this._surveyManager) == null ||
                            e.renderSurvey(i, a, n),
                          Q.info(`Survey ` + i.id + ` rendered`);
                      }, 1e3 * i.appearance.surveyPopupDelaySeconds))
                    : void this._surveyManager.renderSurvey(i, a, n);
                Q.warn(`Survey element not found`);
              } else
                Q.warn(
                  `Surveys of type ` + i.type + ` cannot be rendered in the app`
                );
            else Q.warn(`Survey not found`);
          }
        }
        displaySurvey(e, t) {
          var n;
          if (R(this._surveyManager)) Q.warn(`init was not called`);
          else {
            var r = this.Wo(e);
            if (r) {
              var i = r;
              if (
                ((n = r.appearance) != null &&
                  n.surveyPopupDelaySeconds &&
                  t.ignoreDelay &&
                  (i = y({}, r, {
                    appearance: y({}, r.appearance, {
                      surveyPopupDelaySeconds: 0
                    })
                  })),
                t.displayType !== hi.Popover &&
                  t.initialResponses &&
                  Q.warn(
                    `initialResponses is only supported for popover surveys. prefill will not be applied.`
                  ),
                !1 === t.ignoreConditions)
              ) {
                var a = this.canRenderSurvey(r);
                if (!a.visible)
                  return void Q.warn(
                    `Survey is not eligible to be displayed: `,
                    a.disabledReason
                  );
              }
              t.displayType === hi.Inline
                ? this.renderSurvey(i, t.selector, t.properties)
                : this._surveyManager.handlePopoverSurvey(i, t);
            } else Q.warn(`Survey not found`);
          }
        }
        cancelPendingSurvey(e) {
          R(this._surveyManager)
            ? Q.warn(`init was not called`)
            : this._surveyManager.cancelSurvey(e);
        }
        handlePageUnload() {
          var e;
          (e = this._surveyManager) == null || e.handlePageUnload();
        }
      }
    },
    ys
  ),
  Ds = {
    toolbar: class {
      constructor(e) {
        this.instance = e;
      }
      Go(e) {
        m.ph_toolbar_state = e;
      }
      Qo() {
        return m.ph_toolbar_state ?? 0;
      }
      initialize() {
        return this.maybeLoadToolbar();
      }
      maybeLoadToolbar(e, t, n) {
        if (
          (e === void 0 && (e = void 0),
          t === void 0 && (t = void 0),
          n === void 0 && (n = void 0),
          gr(this.instance.config) || !i || !s)
        )
          return !1;
        (e ??= i.location), (n ??= i.history);
        try {
          if (!t) {
            try {
              i.localStorage.setItem(`test`, `test`),
                i.localStorage.removeItem(`test`);
            } catch {
              return !1;
            }
            t = i?.localStorage;
          }
          var r,
            a = os || qr(e.hash, `__posthog`) || qr(e.hash, `state`),
            o = a
              ? dr(() => JSON.parse(atob(decodeURIComponent(a)))) ||
                dr(() => JSON.parse(decodeURIComponent(a)))
              : null;
          return (
            o && o.action === `ph_authorize`
              ? (((r = o).source = `url`),
                r &&
                  Object.keys(r).length > 0 &&
                  (o.desiredHash
                    ? (e.hash = o.desiredHash)
                    : n
                    ? n.replaceState(n.state, ``, e.pathname + e.search)
                    : (e.hash = ``)))
              : (((r = JSON.parse(
                  t.getItem(ss) || `{}`
                )).source = `localstorage`),
                delete r.userIntent),
            !(
              !r.token ||
              this.instance.config.token !== r.token ||
              (this.loadToolbar(r), 0)
            )
          );
        } catch {
          return !1;
        }
      }
      Jo(e) {
        var t = m.ph_load_toolbar || m.ph_load_editor;
        !R(t) && N(t)
          ? t(e, this.instance)
          : cs.warn(`No toolbar load function found`);
      }
      loadToolbar(e) {
        var t = !(s == null || !s.getElementById(Kn));
        if (!i || t) return !1;
        var n =
            this.instance.requestRouter.region === `custom` &&
            this.instance.config.advanced_disable_toolbar_metrics,
          r = y(
            { token: this.instance.config.token },
            e,
            { apiURL: this.instance.requestRouter.endpointFor(`ui`) },
            n ? { instrument: !1 } : {}
          );
        if (
          (i.localStorage.setItem(
            ss,
            JSON.stringify(y({}, r, { source: void 0 }))
          ),
          this.Qo() === 2)
        )
          this.Jo(r);
        else if (this.Qo() === 0) {
          var a;
          this.Go(1),
            (a = m.__PosthogExtensions__) == null ||
              a.loadExternalDependency == null ||
              a.loadExternalDependency(this.instance, `toolbar`, e => {
                if (e)
                  return (
                    cs.error(`[Toolbar] Failed to load`, e), void this.Go(0)
                  );
                this.Go(2), this.Jo(r);
              }),
            K(i, `turbolinks:load`, () => {
              this.Go(0), this.loadToolbar(r);
            });
        }
        return !0;
      }
      Ko(e) {
        return this.loadToolbar(e);
      }
      maybeLoadEditor(e, t, n) {
        return (
          e === void 0 && (e = void 0),
          t === void 0 && (t = void 0),
          n === void 0 && (n = void 0),
          this.maybeLoadToolbar(e, t, n)
        );
      }
    }
  },
  Os = y({ experiments: gs }, ys),
  ks = y(
    {},
    ys,
    bs,
    xs,
    Ss,
    Cs,
    ws,
    Es,
    Ts,
    Ds,
    Os,
    {
      conversations: class {
        constructor(e) {
          (this.Yo = void 0),
            (this._conversationsManager = null),
            (this.Xo = !1),
            (this.ea = null),
            (this._instance = e);
        }
        initialize() {
          this.loadIfEnabled();
        }
        onRemoteConfig(e) {
          if (!this._instance.config.disable_conversations) {
            var t = e.conversations;
            R(t) ||
              (le(t) ? (this.Yo = t) : ((this.Yo = t.enabled), (this.ea = t)),
              this.loadIfEnabled());
          }
        }
        reset() {
          var e;
          (e = this._conversationsManager) == null || e.reset(),
            (this._conversationsManager = null),
            (this.Yo = void 0),
            (this.ea = null);
        }
        loadIfEnabled() {
          if (
            !(
              this._conversationsManager ||
              this.Xo ||
              this._instance.config.disable_conversations ||
              gr(this._instance.config) ||
              (this._instance.config.cookieless_mode &&
                this._instance.consent.isOptedOut())
            )
          ) {
            var e = m?.__PosthogExtensions__;
            if (e && !I(this.Yo) && this.Yo)
              if (this.ea && this.ea.token) {
                this.Xo = !0;
                try {
                  var t = e.initConversations;
                  if (t) return this.ta(t), void (this.Xo = !1);
                  var n = e.loadExternalDependency;
                  if (!n) return void this.ra(Zn);
                  n(this._instance, `conversations`, t => {
                    t || !e.initConversations
                      ? this.ra(`Could not load conversations script`, t)
                      : this.ta(e.initConversations),
                      (this.Xo = !1);
                  });
                } catch (e) {
                  this.ra(`Error initializing conversations`, e),
                    (this.Xo = !1);
                }
              } else
                _s.error(
                  `Conversations enabled but missing token in remote config.`
                );
          }
        }
        ta(e) {
          if (this.ea)
            try {
              (this._conversationsManager = e(this.ea, this._instance)),
                _s.info(`Conversations loaded successfully`);
            } catch (e) {
              this.ra(`Error completing conversations initialization`, e);
            }
          else
            _s.error(`Cannot complete initialization: remote config is null`);
        }
        ra(e, t) {
          _s.error(e, t), (this._conversationsManager = null), (this.Xo = !1);
        }
        show() {
          this._conversationsManager
            ? this._conversationsManager.show()
            : _s.warn(`Conversations not loaded yet.`);
        }
        hide() {
          this._conversationsManager && this._conversationsManager.hide();
        }
        isAvailable() {
          return !0 === this.Yo && !se(this._conversationsManager);
        }
        isVisible() {
          var e;
          return (e = this._conversationsManager?.isVisible()) != null && e;
        }
        sendMessage(e, t, n) {
          var r = this;
          return v(function*() {
            return r._conversationsManager
              ? r._conversationsManager.sendMessage(e, t, n)
              : (_s.warn(vs), null);
          })();
        }
        getMessages(e, t) {
          var n = this;
          return v(function*() {
            return n._conversationsManager
              ? n._conversationsManager.getMessages(e, t)
              : (_s.warn(vs), null);
          })();
        }
        markAsRead(e) {
          var t = this;
          return v(function*() {
            return t._conversationsManager
              ? t._conversationsManager.markAsRead(e)
              : (_s.warn(vs), null);
          })();
        }
        getTickets(e) {
          var t = this;
          return v(function*() {
            return t._conversationsManager
              ? t._conversationsManager.getTickets(e)
              : (_s.warn(vs), null);
          })();
        }
        requestRestoreLink(e) {
          var t = this;
          return v(function*() {
            return t._conversationsManager
              ? t._conversationsManager.requestRestoreLink(e)
              : (_s.warn(vs), null);
          })();
        }
        restoreFromToken(e) {
          var t = this;
          return v(function*() {
            return t._conversationsManager
              ? t._conversationsManager.restoreFromToken(e)
              : (_s.warn(vs), null);
          })();
        }
        restoreFromUrlToken() {
          var e = this;
          return v(function*() {
            return e._conversationsManager
              ? e._conversationsManager.restoreFromUrlToken()
              : (_s.warn(vs), null);
          })();
        }
        getCurrentTicketId() {
          return this._conversationsManager?.getCurrentTicketId() ?? null;
        }
        getWidgetSessionId() {
          return this._conversationsManager?.getWidgetSessionId() ?? null;
        }
        ln() {
          var e;
          (e = this._conversationsManager) == null || e.setIdentity();
        }
        hn() {
          var e;
          (e = this._conversationsManager) == null || e.clearIdentity();
        }
      }
    },
    {
      logs: class {
        constructor(e) {
          var t;
          (this.ia = !1),
            (this.na = !1),
            (this.Gt = U(`[logs]`)),
            (this.sa = []),
            (this.oa = 0),
            (this.aa = 0),
            (this.ua = !1),
            (this._instance = e),
            this._instance &&
              (t = this._instance.config.logs) != null &&
              t.captureConsoleLogs &&
              (this.ia = !0);
        }
        initialize() {
          this.loadIfEnabled();
        }
        onRemoteConfig(e) {
          var t = e.logs?.captureConsoleLogs;
          !R(t) && t && ((this.ia = !0), this.loadIfEnabled());
        }
        reset() {
          (this.sa = []),
            (this.qr &&= (clearTimeout(this.qr), void 0)),
            (this.oa = 0),
            (this.aa = 0),
            (this.ua = !1);
        }
        loadIfEnabled() {
          if (this.ia && !this.na) {
            var e = m?.__PosthogExtensions__;
            if (e) {
              var t = e.loadExternalDependency;
              t
                ? t(this._instance, `logs`, t => {
                    var n;
                    t || (n = e.logs) == null || !n.initializeLogs
                      ? this.Gt.error(`Could not load logs script`, t)
                      : (e.logs.initializeLogs(this._instance), (this.na = !0));
                  })
                : this.Gt.error(Zn);
            } else this.Gt.error(`PostHog Extensions not found.`);
          }
        }
        captureLog(e) {
          if (this._instance.is_capturing())
            if (e && e.body) {
              var t = this._instance.config.logs?.flushIntervalMs ?? 3e3,
                n = this._instance.config.logs?.maxLogsPerInterval ?? 1e3,
                r = Date.now();
              if (
                (t > r - this.aa ||
                  ((this.aa = r), (this.oa = 0), (this.ua = !1)),
                n > this.oa)
              ) {
                this.oa++;
                var i = (function(e, t) {
                  var { text: n, number: r } = _t[e.level || `info`] || vt,
                    i = String(Date.now()) + `000000`,
                    a = {};
                  t.distinctId && (a.posthogDistinctId = t.distinctId),
                    t.sessionId && (a.sessionId = t.sessionId),
                    t.currentUrl && (a[`url.full`] = t.currentUrl),
                    t.screenName && (a[`screen.name`] = t.screenName),
                    t.appState && (a[`app.state`] = t.appState),
                    t.activeFeatureFlags &&
                      t.activeFeatureFlags.length > 0 &&
                      (a.feature_flags = t.activeFeatureFlags);
                  var o = y({}, a, e.attributes || {}),
                    s = {
                      timeUnixNano: i,
                      observedTimeUnixNano: i,
                      severityNumber: r,
                      severityText: n,
                      body: { stringValue: e.body },
                      attributes: bt(o)
                    };
                  return (
                    e.trace_id && (s.traceId = e.trace_id),
                    e.span_id && (s.spanId = e.span_id),
                    I(e.trace_flags) || (s.flags = e.trace_flags),
                    s
                  );
                })(e, this.la());
                this.sa.push({ record: i }),
                  (this._instance.config.logs?.maxBufferSize ?? 100) >
                  this.sa.length
                    ? this.ha()
                    : this.flushLogs();
              } else
                this.ua ||=
                  (this.Gt.warn(
                    `captureLog dropping logs: exceeded ` +
                      n +
                      ` logs per ` +
                      t +
                      `ms`
                  ),
                  !0);
            } else this.Gt.warn(`captureLog requires a body`);
        }
        get logger() {
          return (
            (this.ca ||= {
              trace: (e, t) =>
                this.captureLog({ body: e, level: `trace`, attributes: t }),
              debug: (e, t) =>
                this.captureLog({ body: e, level: `debug`, attributes: t }),
              info: (e, t) =>
                this.captureLog({ body: e, level: `info`, attributes: t }),
              warn: (e, t) =>
                this.captureLog({ body: e, level: `warn`, attributes: t }),
              error: (e, t) =>
                this.captureLog({ body: e, level: `error`, attributes: t }),
              fatal: (e, t) =>
                this.captureLog({ body: e, level: `fatal`, attributes: t })
            }),
            this.ca
          );
        }
        flushLogs(e) {
          if (
            ((this.qr &&= (clearTimeout(this.qr), void 0)),
            this.sa.length !== 0)
          ) {
            var t = this.sa;
            this.sa = [];
            var n = this._instance.config.logs,
              r = y(
                { "service.name": n?.serviceName || `unknown_service` },
                n?.environment && { "deployment.environment": n.environment },
                n?.serviceVersion && { "service.version": n.serviceVersion },
                n?.resourceAttributes
              ),
              i = (function(e, t, n, r) {
                return {
                  resourceLogs: [
                    {
                      resource: { attributes: bt(t) },
                      scopeLogs: [
                        { scope: { name: n, version: r }, logRecords: e }
                      ]
                    }
                  ]
                };
              })(
                t.map(e => e.record),
                r,
                g.LIB_NAME,
                g.LIB_VERSION
              ),
              a =
                this._instance.requestRouter.endpointFor(`api`, `/i/v1/logs`) +
                `?token=` +
                encodeURIComponent(this._instance.config.token);
            this._instance.Bi({
              method: `POST`,
              url: a,
              data: i,
              compression: `best-available`,
              batchKey: `logs`,
              transport: e
            });
          }
        }
        ha() {
          this.qr ||= setTimeout(() => {
            (this.qr = void 0), this.flushLogs();
          }, this._instance.config.logs?.flushIntervalMs ?? 3e3);
        }
        la() {
          var e,
            t = {};
          if (
            ((t.distinctId = this._instance.get_distinct_id()),
            this._instance.sessionManager)
          ) {
            var {
              sessionId: n
            } = this._instance.sessionManager.checkAndGetSessionAndWindowId(!0);
            t.sessionId = n;
          }
          if (
            (m != null &&
              (e = m.location) != null &&
              e.href &&
              (t.currentUrl = m.location.href),
            this._instance.featureFlags)
          ) {
            var r = this._instance.featureFlags.getFlags();
            r && r.length > 0 && (t.activeFeatureFlags = r);
          }
          return t;
        }
      }
    }
  );
Ya.__defaultExtensionClasses = y({}, ks);
var As,
  js =
    ((As = Ia[Ua] = new Ya()),
    (function() {
      function e() {
        e.done ||
          ((e.done = !0),
          (Wa = !1),
          W(Ia, function(e) {
            e._dom_loaded();
          }));
      }
      s != null && s.addEventListener
        ? s.readyState === `complete`
          ? e()
          : K(s, `DOMContentLoaded`, e, { capture: !1 })
        : i &&
          H.error(
            "Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized"
          );
    })(),
    As);
function Ms(e) {
  if (!e) return e;
  let t = new Map([[`code`, `<REDACTED>`]]),
    n = /^https?:\/\//i.test(e),
    r = e.startsWith(`/`);
  if (!n && !r) return e;
  let i = new URL(e, `http://localhost`);
  for (let [e, n] of t) i.searchParams.has(e) && i.searchParams.set(e, n);
  let a = i.searchParams.toString(),
    o = a ? `?${decodeURIComponent(a)}` : ``;
  return n ? `${i.origin}${i.pathname}${o}` : `${i.pathname}${o}`;
}
var Ns = () => typeof window < `u`,
  Ps = !1;
function Fs() {
  !Ns() ||
    Ps ||
    !n ||
    !e ||
    (js.init(n, {
      defaults: `2026-01-30`,
      api_host: e,
      capture_pageview: !1,
      capture_pageleave: !0,
      autocapture: !1,
      disable_session_recording: !0,
      person_profiles: `identified_only`,
      loaded: e => {
        e.register({ app_version: r, app_environment: t });
      }
    }),
    (Ps = !0));
}
async function Is(e) {
  try {
    let t = new TextEncoder().encode(e),
      n = await crypto.subtle.digest(`SHA-256`, t);
    return new Uint8Array(n).toHex();
  } catch {
    return null;
  }
}
function Ls(e, t) {
  Ns() && js.capture(e, t);
}
async function Rs(e, t) {
  if (!Ns()) return;
  let n = await Is(e);
  !n || !t() || js.identify(n);
}
function zs() {
  Ns() && js.reset();
}
function Bs(e) {
  Ns() && js.capture(`$pageview`, { $current_url: Ms(e) });
}
export { Bs as a, Ls as i, Fs as n, Ms as o, zs as r, Rs as t };
//# sourceMappingURL=analytics-DiEneH1j.js.map
