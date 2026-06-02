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
      (e._sentryDebugIds[t] = `9070fe09-950c-4d92-962c-6f9b87fdb67f`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-9070fe09-950c-4d92-962c-6f9b87fdb67f`));
  } catch {}
})();
import { r as e } from "./ttag.esm.min-D4iy0mRP.js";
import { a as t } from "./useSelector-BHGd-NLI.js";
import { t as n } from "./jsx-runtime-BZnDYRMH.js";
import { n as r } from "./useInfiniteQuery-BNYRayDO.js";
import { g as i, p as a } from "./tryCatch-DoneU56x.js";
import { t as o } from "./useMutation-B2ST98a1.js";
import { Ct as s, Sn as c, ct as l } from "./dist-B5LuDwkC.js";
import { t as u } from "./openapi-BoP2ijDa.js";
import { M as d, t as f } from "./useInvalidate-DlZIBq2Q.js";
import { n as p, o as m, t as h } from "./toDate-B_N66g_S.js";
import { a as g, n as _, r as v } from "./useDateFnsLocale-CnjJv2WD.js";
import { n as y, t as b } from "./isValid-3M30QBps.js";
var ee = e =>
    i({
      queryKey: [...d.notificationsCountQueryKey, e],
      queryFn: async () => {
        let t = await u.preview.GET(`/my/notifications/statistics/count/`, {
          params: { query: { read: e } }
        });
        return t.data ? t.data.value : 0;
      }
    }),
  x = e =>
    r({
      queryKey: [d.notificationsListQueryKey, e],
      queryFn: async ({ pageParam: t }) => {
        let n = await u.preview.GET(`/my/notifications/`, {
          params: { query: { cursor: t, read: e.read, type: e.type } }
        });
        if (!n.data)
          throw new a(
            500,
            `Internal Server Error`,
            `No data returned from the server`
          );
        return n.data;
      },
      getNextPageParam: e => e.cursor,
      initialPageParam: void 0
    });
function S(e, t) {
  let n = g(),
    r =
      t?.weekStartsOn ??
      t?.locale?.options?.weekStartsOn ??
      n.weekStartsOn ??
      n.locale?.options?.weekStartsOn ??
      0,
    i = h(e, t?.in),
    a = i.getDay(),
    o = (a < r ? 7 : 0) + a - r;
  return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
function C(e, t) {
  return S(e, { ...t, weekStartsOn: 1 });
}
function w(e, t) {
  let n = h(e, t?.in),
    r = n.getFullYear(),
    i = p(n, 0);
  i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
  let a = C(i),
    o = p(n, 0);
  o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
  let s = C(o);
  return n.getTime() >= a.getTime()
    ? r + 1
    : n.getTime() >= s.getTime()
    ? r
    : r - 1;
}
function T(e, t) {
  let n = w(e, t),
    r = p(t?.in || e, 0);
  return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), C(r);
}
function E(e, t) {
  let n = h(e, t?.in);
  return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
function te(e, t) {
  let n = h(e, t?.in);
  return y(n, E(n)) + 1;
}
function D(e, t) {
  let n = h(e, t?.in),
    r = C(n) - +T(n);
  return Math.round(r / m) + 1;
}
function O(e, t) {
  let n = h(e, t?.in),
    r = n.getFullYear(),
    i = g(),
    a =
      t?.firstWeekContainsDate ??
      t?.locale?.options?.firstWeekContainsDate ??
      i.firstWeekContainsDate ??
      i.locale?.options?.firstWeekContainsDate ??
      1,
    o = p(t?.in || e, 0);
  o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
  let s = S(o, t),
    c = p(t?.in || e, 0);
  c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
  let l = S(c, t);
  return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
function k(e, t) {
  let n = g(),
    r =
      t?.firstWeekContainsDate ??
      t?.locale?.options?.firstWeekContainsDate ??
      n.firstWeekContainsDate ??
      n.locale?.options?.firstWeekContainsDate ??
      1,
    i = O(e, t),
    a = p(t?.in || e, 0);
  return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), S(a, t);
}
function A(e, t) {
  let n = h(e, t?.in),
    r = S(n, t) - +k(n, t);
  return Math.round(r / m) + 1;
}
function j(e, t) {
  return (
    (e < 0 ? `-` : ``) +
    Math.abs(e)
      .toString()
      .padStart(t, `0`)
  );
}
var M = {
    y(e, t) {
      let n = e.getFullYear(),
        r = n > 0 ? n : 1 - n;
      return j(t === `yy` ? r % 100 : r, t.length);
    },
    M(e, t) {
      let n = e.getMonth();
      return t === `M` ? String(n + 1) : j(n + 1, 2);
    },
    d(e, t) {
      return j(e.getDate(), t.length);
    },
    a(e, t) {
      let n = e.getHours() / 12 >= 1 ? `pm` : `am`;
      switch (t) {
        case `a`:
        case `aa`:
          return n.toUpperCase();
        case `aaa`:
          return n;
        case `aaaaa`:
          return n[0];
        default:
          return n === `am` ? `a.m.` : `p.m.`;
      }
    },
    h(e, t) {
      return j(e.getHours() % 12 || 12, t.length);
    },
    H(e, t) {
      return j(e.getHours(), t.length);
    },
    m(e, t) {
      return j(e.getMinutes(), t.length);
    },
    s(e, t) {
      return j(e.getSeconds(), t.length);
    },
    S(e, t) {
      let n = t.length,
        r = e.getMilliseconds();
      return j(Math.trunc(r * 10 ** (n - 3)), t.length);
    }
  },
  N = {
    am: `am`,
    pm: `pm`,
    midnight: `midnight`,
    noon: `noon`,
    morning: `morning`,
    afternoon: `afternoon`,
    evening: `evening`,
    night: `night`
  },
  P = {
    G: function(e, t, n) {
      let r = +(e.getFullYear() > 0);
      switch (t) {
        case `G`:
        case `GG`:
        case `GGG`:
          return n.era(r, { width: `abbreviated` });
        case `GGGGG`:
          return n.era(r, { width: `narrow` });
        default:
          return n.era(r, { width: `wide` });
      }
    },
    y: function(e, t, n) {
      if (t === `yo`) {
        let t = e.getFullYear(),
          r = t > 0 ? t : 1 - t;
        return n.ordinalNumber(r, { unit: `year` });
      }
      return M.y(e, t);
    },
    Y: function(e, t, n, r) {
      let i = O(e, r),
        a = i > 0 ? i : 1 - i;
      return t === `YY`
        ? j(a % 100, 2)
        : t === `Yo`
        ? n.ordinalNumber(a, { unit: `year` })
        : j(a, t.length);
    },
    R: function(e, t) {
      return j(w(e), t.length);
    },
    u: function(e, t) {
      return j(e.getFullYear(), t.length);
    },
    Q: function(e, t, n) {
      let r = Math.ceil((e.getMonth() + 1) / 3);
      switch (t) {
        case `Q`:
          return String(r);
        case `QQ`:
          return j(r, 2);
        case `Qo`:
          return n.ordinalNumber(r, { unit: `quarter` });
        case `QQQ`:
          return n.quarter(r, { width: `abbreviated`, context: `formatting` });
        case `QQQQQ`:
          return n.quarter(r, { width: `narrow`, context: `formatting` });
        default:
          return n.quarter(r, { width: `wide`, context: `formatting` });
      }
    },
    q: function(e, t, n) {
      let r = Math.ceil((e.getMonth() + 1) / 3);
      switch (t) {
        case `q`:
          return String(r);
        case `qq`:
          return j(r, 2);
        case `qo`:
          return n.ordinalNumber(r, { unit: `quarter` });
        case `qqq`:
          return n.quarter(r, { width: `abbreviated`, context: `standalone` });
        case `qqqqq`:
          return n.quarter(r, { width: `narrow`, context: `standalone` });
        default:
          return n.quarter(r, { width: `wide`, context: `standalone` });
      }
    },
    M: function(e, t, n) {
      let r = e.getMonth();
      switch (t) {
        case `M`:
        case `MM`:
          return M.M(e, t);
        case `Mo`:
          return n.ordinalNumber(r + 1, { unit: `month` });
        case `MMM`:
          return n.month(r, { width: `abbreviated`, context: `formatting` });
        case `MMMMM`:
          return n.month(r, { width: `narrow`, context: `formatting` });
        default:
          return n.month(r, { width: `wide`, context: `formatting` });
      }
    },
    L: function(e, t, n) {
      let r = e.getMonth();
      switch (t) {
        case `L`:
          return String(r + 1);
        case `LL`:
          return j(r + 1, 2);
        case `Lo`:
          return n.ordinalNumber(r + 1, { unit: `month` });
        case `LLL`:
          return n.month(r, { width: `abbreviated`, context: `standalone` });
        case `LLLLL`:
          return n.month(r, { width: `narrow`, context: `standalone` });
        default:
          return n.month(r, { width: `wide`, context: `standalone` });
      }
    },
    w: function(e, t, n, r) {
      let i = A(e, r);
      return t === `wo` ? n.ordinalNumber(i, { unit: `week` }) : j(i, t.length);
    },
    I: function(e, t, n) {
      let r = D(e);
      return t === `Io` ? n.ordinalNumber(r, { unit: `week` }) : j(r, t.length);
    },
    d: function(e, t, n) {
      return t === `do`
        ? n.ordinalNumber(e.getDate(), { unit: `date` })
        : M.d(e, t);
    },
    D: function(e, t, n) {
      let r = te(e);
      return t === `Do`
        ? n.ordinalNumber(r, { unit: `dayOfYear` })
        : j(r, t.length);
    },
    E: function(e, t, n) {
      let r = e.getDay();
      switch (t) {
        case `E`:
        case `EE`:
        case `EEE`:
          return n.day(r, { width: `abbreviated`, context: `formatting` });
        case `EEEEE`:
          return n.day(r, { width: `narrow`, context: `formatting` });
        case `EEEEEE`:
          return n.day(r, { width: `short`, context: `formatting` });
        default:
          return n.day(r, { width: `wide`, context: `formatting` });
      }
    },
    e: function(e, t, n, r) {
      let i = e.getDay(),
        a = (i - r.weekStartsOn + 8) % 7 || 7;
      switch (t) {
        case `e`:
          return String(a);
        case `ee`:
          return j(a, 2);
        case `eo`:
          return n.ordinalNumber(a, { unit: `day` });
        case `eee`:
          return n.day(i, { width: `abbreviated`, context: `formatting` });
        case `eeeee`:
          return n.day(i, { width: `narrow`, context: `formatting` });
        case `eeeeee`:
          return n.day(i, { width: `short`, context: `formatting` });
        default:
          return n.day(i, { width: `wide`, context: `formatting` });
      }
    },
    c: function(e, t, n, r) {
      let i = e.getDay(),
        a = (i - r.weekStartsOn + 8) % 7 || 7;
      switch (t) {
        case `c`:
          return String(a);
        case `cc`:
          return j(a, t.length);
        case `co`:
          return n.ordinalNumber(a, { unit: `day` });
        case `ccc`:
          return n.day(i, { width: `abbreviated`, context: `standalone` });
        case `ccccc`:
          return n.day(i, { width: `narrow`, context: `standalone` });
        case `cccccc`:
          return n.day(i, { width: `short`, context: `standalone` });
        default:
          return n.day(i, { width: `wide`, context: `standalone` });
      }
    },
    i: function(e, t, n) {
      let r = e.getDay(),
        i = r === 0 ? 7 : r;
      switch (t) {
        case `i`:
          return String(i);
        case `ii`:
          return j(i, t.length);
        case `io`:
          return n.ordinalNumber(i, { unit: `day` });
        case `iii`:
          return n.day(r, { width: `abbreviated`, context: `formatting` });
        case `iiiii`:
          return n.day(r, { width: `narrow`, context: `formatting` });
        case `iiiiii`:
          return n.day(r, { width: `short`, context: `formatting` });
        default:
          return n.day(r, { width: `wide`, context: `formatting` });
      }
    },
    a: function(e, t, n) {
      let r = e.getHours() / 12 >= 1 ? `pm` : `am`;
      switch (t) {
        case `a`:
        case `aa`:
          return n.dayPeriod(r, {
            width: `abbreviated`,
            context: `formatting`
          });
        case `aaa`:
          return n
            .dayPeriod(r, { width: `abbreviated`, context: `formatting` })
            .toLowerCase();
        case `aaaaa`:
          return n.dayPeriod(r, { width: `narrow`, context: `formatting` });
        default:
          return n.dayPeriod(r, { width: `wide`, context: `formatting` });
      }
    },
    b: function(e, t, n) {
      let r = e.getHours(),
        i;
      switch (
        ((i =
          r === 12 ? N.noon : r === 0 ? N.midnight : r / 12 >= 1 ? `pm` : `am`),
        t)
      ) {
        case `b`:
        case `bb`:
          return n.dayPeriod(i, {
            width: `abbreviated`,
            context: `formatting`
          });
        case `bbb`:
          return n
            .dayPeriod(i, { width: `abbreviated`, context: `formatting` })
            .toLowerCase();
        case `bbbbb`:
          return n.dayPeriod(i, { width: `narrow`, context: `formatting` });
        default:
          return n.dayPeriod(i, { width: `wide`, context: `formatting` });
      }
    },
    B: function(e, t, n) {
      let r = e.getHours(),
        i;
      switch (
        ((i =
          r >= 17
            ? N.evening
            : r >= 12
            ? N.afternoon
            : r >= 4
            ? N.morning
            : N.night),
        t)
      ) {
        case `B`:
        case `BB`:
        case `BBB`:
          return n.dayPeriod(i, {
            width: `abbreviated`,
            context: `formatting`
          });
        case `BBBBB`:
          return n.dayPeriod(i, { width: `narrow`, context: `formatting` });
        default:
          return n.dayPeriod(i, { width: `wide`, context: `formatting` });
      }
    },
    h: function(e, t, n) {
      if (t === `ho`) {
        let t = e.getHours() % 12;
        return t === 0 && (t = 12), n.ordinalNumber(t, { unit: `hour` });
      }
      return M.h(e, t);
    },
    H: function(e, t, n) {
      return t === `Ho`
        ? n.ordinalNumber(e.getHours(), { unit: `hour` })
        : M.H(e, t);
    },
    K: function(e, t, n) {
      let r = e.getHours() % 12;
      return t === `Ko` ? n.ordinalNumber(r, { unit: `hour` }) : j(r, t.length);
    },
    k: function(e, t, n) {
      let r = e.getHours();
      return (
        r === 0 && (r = 24),
        t === `ko` ? n.ordinalNumber(r, { unit: `hour` }) : j(r, t.length)
      );
    },
    m: function(e, t, n) {
      return t === `mo`
        ? n.ordinalNumber(e.getMinutes(), { unit: `minute` })
        : M.m(e, t);
    },
    s: function(e, t, n) {
      return t === `so`
        ? n.ordinalNumber(e.getSeconds(), { unit: `second` })
        : M.s(e, t);
    },
    S: function(e, t) {
      return M.S(e, t);
    },
    X: function(e, t, n) {
      let r = e.getTimezoneOffset();
      if (r === 0) return `Z`;
      switch (t) {
        case `X`:
          return I(r);
        case `XXXX`:
        case `XX`:
          return L(r);
        default:
          return L(r, `:`);
      }
    },
    x: function(e, t, n) {
      let r = e.getTimezoneOffset();
      switch (t) {
        case `x`:
          return I(r);
        case `xxxx`:
        case `xx`:
          return L(r);
        default:
          return L(r, `:`);
      }
    },
    O: function(e, t, n) {
      let r = e.getTimezoneOffset();
      switch (t) {
        case `O`:
        case `OO`:
        case `OOO`:
          return `GMT` + F(r, `:`);
        default:
          return `GMT` + L(r, `:`);
      }
    },
    z: function(e, t, n) {
      let r = e.getTimezoneOffset();
      switch (t) {
        case `z`:
        case `zz`:
        case `zzz`:
          return `GMT` + F(r, `:`);
        default:
          return `GMT` + L(r, `:`);
      }
    },
    t: function(e, t, n) {
      return j(Math.trunc(e / 1e3), t.length);
    },
    T: function(e, t, n) {
      return j(+e, t.length);
    }
  };
function F(e, t = ``) {
  let n = e > 0 ? `-` : `+`,
    r = Math.abs(e),
    i = Math.trunc(r / 60),
    a = r % 60;
  return a === 0 ? n + String(i) : n + String(i) + t + j(a, 2);
}
function I(e, t) {
  return e % 60 == 0 ? (e > 0 ? `-` : `+`) + j(Math.abs(e) / 60, 2) : L(e, t);
}
function L(e, t = ``) {
  let n = e > 0 ? `-` : `+`,
    r = Math.abs(e),
    i = j(Math.trunc(r / 60), 2),
    a = j(r % 60, 2);
  return n + i + t + a;
}
var R = (e, t) => {
    switch (e) {
      case `P`:
        return t.date({ width: `short` });
      case `PP`:
        return t.date({ width: `medium` });
      case `PPP`:
        return t.date({ width: `long` });
      default:
        return t.date({ width: `full` });
    }
  },
  z = (e, t) => {
    switch (e) {
      case `p`:
        return t.time({ width: `short` });
      case `pp`:
        return t.time({ width: `medium` });
      case `ppp`:
        return t.time({ width: `long` });
      default:
        return t.time({ width: `full` });
    }
  },
  B = {
    p: z,
    P: (e, t) => {
      let n = e.match(/(P+)(p+)?/) || [],
        r = n[1],
        i = n[2];
      if (!i) return R(e, t);
      let a;
      switch (r) {
        case `P`:
          a = t.dateTime({ width: `short` });
          break;
        case `PP`:
          a = t.dateTime({ width: `medium` });
          break;
        case `PPP`:
          a = t.dateTime({ width: `long` });
          break;
        default:
          a = t.dateTime({ width: `full` });
          break;
      }
      return a.replace(`{{date}}`, R(r, t)).replace(`{{time}}`, z(i, t));
    }
  },
  V = /^D+$/,
  H = /^Y+$/,
  U = [`D`, `DD`, `YY`, `YYYY`];
function W(e) {
  return V.test(e);
}
function G(e) {
  return H.test(e);
}
function K(e, t, n) {
  let r = q(e, t, n);
  if ((console.warn(r), U.includes(e))) throw RangeError(r);
}
function q(e, t, n) {
  let r = e[0] === `Y` ? `years` : `days of the month`;
  return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
var J = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,
  Y = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,
  X = /^'([^]*?)'?$/,
  Z = /''/g,
  ne = /[a-zA-Z]/;
function re(e, t, n) {
  let r = g(),
    i = n?.locale ?? r.locale ?? _,
    a =
      n?.firstWeekContainsDate ??
      n?.locale?.options?.firstWeekContainsDate ??
      r.firstWeekContainsDate ??
      r.locale?.options?.firstWeekContainsDate ??
      1,
    o =
      n?.weekStartsOn ??
      n?.locale?.options?.weekStartsOn ??
      r.weekStartsOn ??
      r.locale?.options?.weekStartsOn ??
      0,
    s = h(e, n?.in);
  if (!b(s)) throw RangeError(`Invalid time value`);
  let c = t
    .match(Y)
    .map(e => {
      let t = e[0];
      if (t === `p` || t === `P`) {
        let n = B[t];
        return n(e, i.formatLong);
      }
      return e;
    })
    .join(``)
    .match(J)
    .map(e => {
      if (e === `''`) return { isToken: !1, value: `'` };
      let t = e[0];
      if (t === `'`) return { isToken: !1, value: ie(e) };
      if (P[t]) return { isToken: !0, value: e };
      if (t.match(ne))
        throw RangeError(
          "Format string contains an unescaped latin alphabet character `" +
            t +
            "`"
        );
      return { isToken: !1, value: e };
    });
  i.localize.preprocessor && (c = i.localize.preprocessor(s, c));
  let l = { firstWeekContainsDate: a, weekStartsOn: o, locale: i };
  return c
    .map(r => {
      if (!r.isToken) return r.value;
      let a = r.value;
      ((!n?.useAdditionalWeekYearTokens && G(a)) ||
        (!n?.useAdditionalDayOfYearTokens && W(a))) &&
        K(a, t, String(e));
      let o = P[a[0]];
      return o(s, a, i.localize, l);
    })
    .join(``);
}
function ie(e) {
  let t = e.match(X);
  return t ? t[1].replace(Z, `'`) : e;
}
function ae(e, t, n) {
  let [r, i] = v(n?.in, e, t),
    a = g(),
    o = n?.locale ?? a.locale ?? _,
    s =
      n?.weekStartsOn ??
      n?.locale?.options?.weekStartsOn ??
      a.weekStartsOn ??
      a.locale?.options?.weekStartsOn ??
      0,
    c = y(r, i);
  if (isNaN(c)) throw RangeError(`Invalid time value`);
  let l;
  return (
    (l =
      c < -6
        ? `other`
        : c < -1
        ? `lastWeek`
        : c < 0
        ? `yesterday`
        : c < 1
        ? `today`
        : c < 2
        ? `tomorrow`
        : c < 7
        ? `nextWeek`
        : `other`),
    re(r, o.formatRelative(l, r, i, { locale: o, weekStartsOn: s }), {
      locale: o,
      weekStartsOn: s
    })
  );
}
function oe(e, t) {
  return ae(new Date(e), Date.now(), { locale: t });
}
var se = t([
  `cert-registration-error`,
  `user-batch-registration-error`,
  `user-account-locked`,
  `reflector-sync-error`,
  `adsync-error`
]);
function Q(e) {
  return se.safeParse(e).success;
}
function ce(t, n) {
  if (!Q(t)) return e`An error occurred.`;
  switch (t) {
    case `cert-registration-error`:
      return e`Failed to register a device certificate.`;
    case `user-batch-registration-error`:
      return e`Failed to complete a user batch operation.`;
    case `user-account-locked`:
      return e`User ${n} has been locked out.`;
    case `reflector-sync-error`:
    case `adsync-error`:
      return e`Failed to synchronize the data.`;
    default:
      throw Error(`Unknown notification type: ${t}`);
  }
}
function le() {
  let e = f();
  return o({
    mutationFn: async ({ key: e }) => {
      await u.preview.POST(`/my/notifications/{key}/`, {
        params: { path: { key: e } }
      });
    },
    onSuccess: () => {
      e.notifications.markAsReadOrUnreadNotification();
    }
  });
}
function ue() {
  let e = f();
  return o({
    mutationFn: async ({ key: e }) => {
      await u.preview.DELETE(`/my/notifications/{key}/`, {
        params: { path: { key: e } }
      });
    },
    onSuccess: () => {
      e.notifications.markAsReadOrUnreadNotification();
    }
  });
}
var $ = n();
function de({ type: t, object_id: n, onPress: r }) {
  if (!Q(t)) return null;
  switch (t) {
    case `cert-registration-error`:
      return (0, $.jsx)(s, {
        href: `/certificates/operation-results/`,
        onPress: r,
        size: 14,
        suffix: !1,
        children: e`Go to Device Cert Operations.`
      });
    case `user-batch-registration-error`:
      return (0, $.jsx)(s, {
        href: `/batch-registration-logs/${n}/`,
        onPress: r,
        size: 14,
        suffix: !1,
        children: e`Go to Batch Registration Logs.`
      });
    case `user-account-locked`:
      return (0, $.jsx)(s, {
        href: `/users/${n}/edit/`,
        onPress: r,
        size: 14,
        suffix: !1,
        children: e`Go to user details.`
      });
    case `adsync-error`:
    case `reflector-sync-error`:
      return (0, $.jsx)(s, {
        href: `/sync-logs/`,
        onPress: r,
        size: 14,
        suffix: !1,
        children: e`Go to Sync Logs.`
      });
  }
}
function fe({ type: t }) {
  return t === `user-account-locked`
    ? (0, $.jsx)(l, {
        color: `yellow`,
        icon: (0, $.jsx)(c, {}),
        size: `small`,
        children: e`User locked out`
      })
    : (0, $.jsx)(l, {
        color: `red`,
        icon: (0, $.jsx)(c, {}),
        size: `small`,
        children: e`Error`
      });
}
export {
  ce as a,
  ee as c,
  le as i,
  de as n,
  oe as o,
  ue as r,
  x as s,
  fe as t
};
//# sourceMappingURL=NotificationStatusLabel-Daevf5nK.js.map
