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
      (e._sentryDebugIds[t] = `eeb7fb53-3977-426b-b9af-cb8a92beab1a`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-eeb7fb53-3977-426b-b9af-cb8a92beab1a`));
  } catch {}
})();
import { a as e } from "./chunk-lcI27LjF.js";
import { t } from "./react-CLbAVnEV.js";
import { t as n } from "./useTranslation-CIKgo6Um.js";
import { n as r, t as i } from "./toDate-B_N66g_S.js";
var a = {};
function o() {
  return a;
}
function s(e) {
  let t = i(e),
    n = new Date(
      Date.UTC(
        t.getFullYear(),
        t.getMonth(),
        t.getDate(),
        t.getHours(),
        t.getMinutes(),
        t.getSeconds(),
        t.getMilliseconds()
      )
    );
  return n.setUTCFullYear(t.getFullYear()), e - +n;
}
function c(e, ...t) {
  let n = r.bind(null, e || t.find(e => typeof e == `object`));
  return t.map(n);
}
var l = {
    lessThanXSeconds: {
      one: `less than a second`,
      other: `less than {{count}} seconds`
    },
    xSeconds: { one: `1 second`, other: `{{count}} seconds` },
    halfAMinute: `half a minute`,
    lessThanXMinutes: {
      one: `less than a minute`,
      other: `less than {{count}} minutes`
    },
    xMinutes: { one: `1 minute`, other: `{{count}} minutes` },
    aboutXHours: { one: `about 1 hour`, other: `about {{count}} hours` },
    xHours: { one: `1 hour`, other: `{{count}} hours` },
    xDays: { one: `1 day`, other: `{{count}} days` },
    aboutXWeeks: { one: `about 1 week`, other: `about {{count}} weeks` },
    xWeeks: { one: `1 week`, other: `{{count}} weeks` },
    aboutXMonths: { one: `about 1 month`, other: `about {{count}} months` },
    xMonths: { one: `1 month`, other: `{{count}} months` },
    aboutXYears: { one: `about 1 year`, other: `about {{count}} years` },
    xYears: { one: `1 year`, other: `{{count}} years` },
    overXYears: { one: `over 1 year`, other: `over {{count}} years` },
    almostXYears: { one: `almost 1 year`, other: `almost {{count}} years` }
  },
  u = (e, t, n) => {
    let r,
      i = l[e];
    return (
      (r =
        typeof i == `string`
          ? i
          : t === 1
          ? i.one
          : i.other.replace(`{{count}}`, t.toString())),
      n?.addSuffix
        ? n.comparison && n.comparison > 0
          ? `in ` + r
          : r + ` ago`
        : r
    );
  };
function d(e) {
  return (t = {}) => {
    let n = t.width ? String(t.width) : e.defaultWidth;
    return e.formats[n] || e.formats[e.defaultWidth];
  };
}
var f = {
    date: d({
      formats: {
        full: `EEEE, MMMM do, y`,
        long: `MMMM do, y`,
        medium: `MMM d, y`,
        short: `MM/dd/yyyy`
      },
      defaultWidth: `full`
    }),
    time: d({
      formats: {
        full: `h:mm:ss a zzzz`,
        long: `h:mm:ss a z`,
        medium: `h:mm:ss a`,
        short: `h:mm a`
      },
      defaultWidth: `full`
    }),
    dateTime: d({
      formats: {
        full: `{{date}} 'at' {{time}}`,
        long: `{{date}} 'at' {{time}}`,
        medium: `{{date}}, {{time}}`,
        short: `{{date}}, {{time}}`
      },
      defaultWidth: `full`
    })
  },
  p = {
    lastWeek: `'last' eeee 'at' p`,
    yesterday: `'yesterday at' p`,
    today: `'today at' p`,
    tomorrow: `'tomorrow at' p`,
    nextWeek: `eeee 'at' p`,
    other: `P`
  },
  m = (e, t, n, r) => p[e];
function h(e) {
  return (t, n) => {
    let r = n?.context ? String(n.context) : `standalone`,
      i;
    if (r === `formatting` && e.formattingValues) {
      let t = e.defaultFormattingWidth || e.defaultWidth,
        r = n?.width ? String(n.width) : t;
      i = e.formattingValues[r] || e.formattingValues[t];
    } else {
      let t = e.defaultWidth,
        r = n?.width ? String(n.width) : e.defaultWidth;
      i = e.values[r] || e.values[t];
    }
    let a = e.argumentCallback ? e.argumentCallback(t) : t;
    return i[a];
  };
}
var g = {
  ordinalNumber: (e, t) => {
    let n = Number(e),
      r = n % 100;
    if (r > 20 || r < 10)
      switch (r % 10) {
        case 1:
          return n + `st`;
        case 2:
          return n + `nd`;
        case 3:
          return n + `rd`;
      }
    return n + `th`;
  },
  era: h({
    values: {
      narrow: [`B`, `A`],
      abbreviated: [`BC`, `AD`],
      wide: [`Before Christ`, `Anno Domini`]
    },
    defaultWidth: `wide`
  }),
  quarter: h({
    values: {
      narrow: [`1`, `2`, `3`, `4`],
      abbreviated: [`Q1`, `Q2`, `Q3`, `Q4`],
      wide: [`1st quarter`, `2nd quarter`, `3rd quarter`, `4th quarter`]
    },
    defaultWidth: `wide`,
    argumentCallback: e => e - 1
  }),
  month: h({
    values: {
      narrow: [`J`, `F`, `M`, `A`, `M`, `J`, `J`, `A`, `S`, `O`, `N`, `D`],
      abbreviated: [
        `Jan`,
        `Feb`,
        `Mar`,
        `Apr`,
        `May`,
        `Jun`,
        `Jul`,
        `Aug`,
        `Sep`,
        `Oct`,
        `Nov`,
        `Dec`
      ],
      wide: [
        `January`,
        `February`,
        `March`,
        `April`,
        `May`,
        `June`,
        `July`,
        `August`,
        `September`,
        `October`,
        `November`,
        `December`
      ]
    },
    defaultWidth: `wide`
  }),
  day: h({
    values: {
      narrow: [`S`, `M`, `T`, `W`, `T`, `F`, `S`],
      short: [`Su`, `Mo`, `Tu`, `We`, `Th`, `Fr`, `Sa`],
      abbreviated: [`Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`],
      wide: [
        `Sunday`,
        `Monday`,
        `Tuesday`,
        `Wednesday`,
        `Thursday`,
        `Friday`,
        `Saturday`
      ]
    },
    defaultWidth: `wide`
  }),
  dayPeriod: h({
    values: {
      narrow: {
        am: `a`,
        pm: `p`,
        midnight: `mi`,
        noon: `n`,
        morning: `morning`,
        afternoon: `afternoon`,
        evening: `evening`,
        night: `night`
      },
      abbreviated: {
        am: `AM`,
        pm: `PM`,
        midnight: `midnight`,
        noon: `noon`,
        morning: `morning`,
        afternoon: `afternoon`,
        evening: `evening`,
        night: `night`
      },
      wide: {
        am: `a.m.`,
        pm: `p.m.`,
        midnight: `midnight`,
        noon: `noon`,
        morning: `morning`,
        afternoon: `afternoon`,
        evening: `evening`,
        night: `night`
      }
    },
    defaultWidth: `wide`,
    formattingValues: {
      narrow: {
        am: `a`,
        pm: `p`,
        midnight: `mi`,
        noon: `n`,
        morning: `in the morning`,
        afternoon: `in the afternoon`,
        evening: `in the evening`,
        night: `at night`
      },
      abbreviated: {
        am: `AM`,
        pm: `PM`,
        midnight: `midnight`,
        noon: `noon`,
        morning: `in the morning`,
        afternoon: `in the afternoon`,
        evening: `in the evening`,
        night: `at night`
      },
      wide: {
        am: `a.m.`,
        pm: `p.m.`,
        midnight: `midnight`,
        noon: `noon`,
        morning: `in the morning`,
        afternoon: `in the afternoon`,
        evening: `in the evening`,
        night: `at night`
      }
    },
    defaultFormattingWidth: `wide`
  })
};
function _(e) {
  return (t, n = {}) => {
    let r = n.width,
      i = (r && e.matchPatterns[r]) || e.matchPatterns[e.defaultMatchWidth],
      a = t.match(i);
    if (!a) return null;
    let o = a[0],
      s = (r && e.parsePatterns[r]) || e.parsePatterns[e.defaultParseWidth],
      c = Array.isArray(s) ? y(s, e => e.test(o)) : v(s, e => e.test(o)),
      l;
    (l = e.valueCallback ? e.valueCallback(c) : c),
      (l = n.valueCallback ? n.valueCallback(l) : l);
    let u = t.slice(o.length);
    return { value: l, rest: u };
  };
}
function v(e, t) {
  for (let n in e)
    if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function y(e, t) {
  for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
function b(e) {
  return (t, n = {}) => {
    let r = t.match(e.matchPattern);
    if (!r) return null;
    let i = r[0],
      a = t.match(e.parsePattern);
    if (!a) return null;
    let o = e.valueCallback ? e.valueCallback(a[0]) : a[0];
    o = n.valueCallback ? n.valueCallback(o) : o;
    let s = t.slice(i.length);
    return { value: o, rest: s };
  };
}
var x = {
    code: `en-US`,
    formatDistance: u,
    formatLong: f,
    formatRelative: m,
    localize: g,
    match: {
      ordinalNumber: b({
        matchPattern: /^(\d+)(th|st|nd|rd)?/i,
        parsePattern: /\d+/i,
        valueCallback: e => parseInt(e, 10)
      }),
      era: _({
        matchPatterns: {
          narrow: /^(b|a)/i,
          abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
          wide: /^(before christ|before common era|anno domini|common era)/i
        },
        defaultMatchWidth: `wide`,
        parsePatterns: { any: [/^b/i, /^(a|c)/i] },
        defaultParseWidth: `any`
      }),
      quarter: _({
        matchPatterns: {
          narrow: /^[1234]/i,
          abbreviated: /^q[1234]/i,
          wide: /^[1234](th|st|nd|rd)? quarter/i
        },
        defaultMatchWidth: `wide`,
        parsePatterns: { any: [/1/i, /2/i, /3/i, /4/i] },
        defaultParseWidth: `any`,
        valueCallback: e => e + 1
      }),
      month: _({
        matchPatterns: {
          narrow: /^[jfmasond]/i,
          abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
          wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
        },
        defaultMatchWidth: `wide`,
        parsePatterns: {
          narrow: [
            /^j/i,
            /^f/i,
            /^m/i,
            /^a/i,
            /^m/i,
            /^j/i,
            /^j/i,
            /^a/i,
            /^s/i,
            /^o/i,
            /^n/i,
            /^d/i
          ],
          any: [
            /^ja/i,
            /^f/i,
            /^mar/i,
            /^ap/i,
            /^may/i,
            /^jun/i,
            /^jul/i,
            /^au/i,
            /^s/i,
            /^o/i,
            /^n/i,
            /^d/i
          ]
        },
        defaultParseWidth: `any`
      }),
      day: _({
        matchPatterns: {
          narrow: /^[smtwf]/i,
          short: /^(su|mo|tu|we|th|fr|sa)/i,
          abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
          wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
        },
        defaultMatchWidth: `wide`,
        parsePatterns: {
          narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
          any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
        },
        defaultParseWidth: `any`
      }),
      dayPeriod: _({
        matchPatterns: {
          narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
          any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
        },
        defaultMatchWidth: `any`,
        parsePatterns: {
          any: {
            am: /^a/i,
            pm: /^p/i,
            midnight: /^mi/i,
            noon: /^no/i,
            morning: /morning/i,
            afternoon: /afternoon/i,
            evening: /evening/i,
            night: /night/i
          }
        },
        defaultParseWidth: `any`
      })
    },
    options: { weekStartsOn: 0, firstWeekContainsDate: 1 }
  },
  S = {
    lessThanXSeconds: {
      one: `1秒未満`,
      other: `{{count}}秒未満`,
      oneWithSuffix: `約1秒`,
      otherWithSuffix: `約{{count}}秒`
    },
    xSeconds: { one: `1秒`, other: `{{count}}秒` },
    halfAMinute: `30秒`,
    lessThanXMinutes: {
      one: `1分未満`,
      other: `{{count}}分未満`,
      oneWithSuffix: `約1分`,
      otherWithSuffix: `約{{count}}分`
    },
    xMinutes: { one: `1分`, other: `{{count}}分` },
    aboutXHours: { one: `約1時間`, other: `約{{count}}時間` },
    xHours: { one: `1時間`, other: `{{count}}時間` },
    xDays: { one: `1日`, other: `{{count}}日` },
    aboutXWeeks: { one: `約1週間`, other: `約{{count}}週間` },
    xWeeks: { one: `1週間`, other: `{{count}}週間` },
    aboutXMonths: { one: `約1か月`, other: `約{{count}}か月` },
    xMonths: { one: `1か月`, other: `{{count}}か月` },
    aboutXYears: { one: `約1年`, other: `約{{count}}年` },
    xYears: { one: `1年`, other: `{{count}}年` },
    overXYears: { one: `1年以上`, other: `{{count}}年以上` },
    almostXYears: { one: `1年近く`, other: `{{count}}年近く` }
  },
  C = (e, t, n) => {
    n ||= {};
    let r,
      i = S[e];
    return (
      (r =
        typeof i == `string`
          ? i
          : t === 1
          ? n.addSuffix && i.oneWithSuffix
            ? i.oneWithSuffix
            : i.one
          : n.addSuffix && i.otherWithSuffix
          ? i.otherWithSuffix.replace(`{{count}}`, String(t))
          : i.other.replace(`{{count}}`, String(t))),
      n.addSuffix ? (n.comparison && n.comparison > 0 ? r + `後` : r + `前`) : r
    );
  },
  w = {
    date: d({
      formats: {
        full: `y年M月d日EEEE`,
        long: `y年M月d日`,
        medium: `y/MM/dd`,
        short: `y/MM/dd`
      },
      defaultWidth: `full`
    }),
    time: d({
      formats: {
        full: `H時mm分ss秒 zzzz`,
        long: `H:mm:ss z`,
        medium: `H:mm:ss`,
        short: `H:mm`
      },
      defaultWidth: `full`
    }),
    dateTime: d({
      formats: {
        full: `{{date}} {{time}}`,
        long: `{{date}} {{time}}`,
        medium: `{{date}} {{time}}`,
        short: `{{date}} {{time}}`
      },
      defaultWidth: `full`
    })
  },
  T = {
    lastWeek: `先週のeeeeのp`,
    yesterday: `昨日のp`,
    today: `今日のp`,
    tomorrow: `明日のp`,
    nextWeek: `翌週のeeeeのp`,
    other: `P`
  },
  E = {
    code: `ja`,
    formatDistance: C,
    formatLong: w,
    formatRelative: (e, t, n, r) => T[e],
    localize: {
      ordinalNumber: (e, t) => {
        let n = Number(e);
        switch (String(t?.unit)) {
          case `year`:
            return `${n}年`;
          case `quarter`:
            return `第${n}四半期`;
          case `month`:
            return `${n}月`;
          case `week`:
            return `第${n}週`;
          case `date`:
            return `${n}日`;
          case `hour`:
            return `${n}時`;
          case `minute`:
            return `${n}分`;
          case `second`:
            return `${n}秒`;
          default:
            return `${n}`;
        }
      },
      era: h({
        values: {
          narrow: [`BC`, `AC`],
          abbreviated: [`紀元前`, `西暦`],
          wide: [`紀元前`, `西暦`]
        },
        defaultWidth: `wide`
      }),
      quarter: h({
        values: {
          narrow: [`1`, `2`, `3`, `4`],
          abbreviated: [`Q1`, `Q2`, `Q3`, `Q4`],
          wide: [`第1四半期`, `第2四半期`, `第3四半期`, `第4四半期`]
        },
        defaultWidth: `wide`,
        argumentCallback: e => Number(e) - 1
      }),
      month: h({
        values: {
          narrow: [
            `1`,
            `2`,
            `3`,
            `4`,
            `5`,
            `6`,
            `7`,
            `8`,
            `9`,
            `10`,
            `11`,
            `12`
          ],
          abbreviated: [
            `1月`,
            `2月`,
            `3月`,
            `4月`,
            `5月`,
            `6月`,
            `7月`,
            `8月`,
            `9月`,
            `10月`,
            `11月`,
            `12月`
          ],
          wide: [
            `1月`,
            `2月`,
            `3月`,
            `4月`,
            `5月`,
            `6月`,
            `7月`,
            `8月`,
            `9月`,
            `10月`,
            `11月`,
            `12月`
          ]
        },
        defaultWidth: `wide`
      }),
      day: h({
        values: {
          narrow: [`日`, `月`, `火`, `水`, `木`, `金`, `土`],
          short: [`日`, `月`, `火`, `水`, `木`, `金`, `土`],
          abbreviated: [`日`, `月`, `火`, `水`, `木`, `金`, `土`],
          wide: [
            `日曜日`,
            `月曜日`,
            `火曜日`,
            `水曜日`,
            `木曜日`,
            `金曜日`,
            `土曜日`
          ]
        },
        defaultWidth: `wide`
      }),
      dayPeriod: h({
        values: {
          narrow: {
            am: `午前`,
            pm: `午後`,
            midnight: `深夜`,
            noon: `正午`,
            morning: `朝`,
            afternoon: `午後`,
            evening: `夜`,
            night: `深夜`
          },
          abbreviated: {
            am: `午前`,
            pm: `午後`,
            midnight: `深夜`,
            noon: `正午`,
            morning: `朝`,
            afternoon: `午後`,
            evening: `夜`,
            night: `深夜`
          },
          wide: {
            am: `午前`,
            pm: `午後`,
            midnight: `深夜`,
            noon: `正午`,
            morning: `朝`,
            afternoon: `午後`,
            evening: `夜`,
            night: `深夜`
          }
        },
        defaultWidth: `wide`,
        formattingValues: {
          narrow: {
            am: `午前`,
            pm: `午後`,
            midnight: `深夜`,
            noon: `正午`,
            morning: `朝`,
            afternoon: `午後`,
            evening: `夜`,
            night: `深夜`
          },
          abbreviated: {
            am: `午前`,
            pm: `午後`,
            midnight: `深夜`,
            noon: `正午`,
            morning: `朝`,
            afternoon: `午後`,
            evening: `夜`,
            night: `深夜`
          },
          wide: {
            am: `午前`,
            pm: `午後`,
            midnight: `深夜`,
            noon: `正午`,
            morning: `朝`,
            afternoon: `午後`,
            evening: `夜`,
            night: `深夜`
          }
        },
        defaultFormattingWidth: `wide`
      })
    },
    match: {
      ordinalNumber: b({
        matchPattern: /^第?\d+(年|四半期|月|週|日|時|分|秒)?/i,
        parsePattern: /\d+/i,
        valueCallback: function(e) {
          return parseInt(e, 10);
        }
      }),
      era: _({
        matchPatterns: {
          narrow: /^(B\.?C\.?|A\.?D\.?)/i,
          abbreviated: /^(紀元[前後]|西暦)/i,
          wide: /^(紀元[前後]|西暦)/i
        },
        defaultMatchWidth: `wide`,
        parsePatterns: {
          narrow: [/^B/i, /^A/i],
          any: [/^(紀元前)/i, /^(西暦|紀元後)/i]
        },
        defaultParseWidth: `any`
      }),
      quarter: _({
        matchPatterns: {
          narrow: /^[1234]/i,
          abbreviated: /^Q[1234]/i,
          wide: /^第[1234一二三四１２３４]四半期/i
        },
        defaultMatchWidth: `wide`,
        parsePatterns: {
          any: [/(1|一|１)/i, /(2|二|２)/i, /(3|三|３)/i, /(4|四|４)/i]
        },
        defaultParseWidth: `any`,
        valueCallback: e => e + 1
      }),
      month: _({
        matchPatterns: {
          narrow: /^([123456789]|1[012])/,
          abbreviated: /^([123456789]|1[012])月/i,
          wide: /^([123456789]|1[012])月/i
        },
        defaultMatchWidth: `wide`,
        parsePatterns: {
          any: [
            /^1\D/,
            /^2/,
            /^3/,
            /^4/,
            /^5/,
            /^6/,
            /^7/,
            /^8/,
            /^9/,
            /^10/,
            /^11/,
            /^12/
          ]
        },
        defaultParseWidth: `any`
      }),
      day: _({
        matchPatterns: {
          narrow: /^[日月火水木金土]/,
          short: /^[日月火水木金土]/,
          abbreviated: /^[日月火水木金土]/,
          wide: /^[日月火水木金土]曜日/
        },
        defaultMatchWidth: `wide`,
        parsePatterns: {
          any: [/^日/, /^月/, /^火/, /^水/, /^木/, /^金/, /^土/]
        },
        defaultParseWidth: `any`
      }),
      dayPeriod: _({
        matchPatterns: { any: /^(AM|PM|午前|午後|正午|深夜|真夜中|夜|朝)/i },
        defaultMatchWidth: `any`,
        parsePatterns: {
          any: {
            am: /^(A|午前)/i,
            pm: /^(P|午後)/i,
            midnight: /^深夜|真夜中/i,
            noon: /^正午/i,
            morning: /^朝/i,
            afternoon: /^午後/i,
            evening: /^夜/i,
            night: /^深夜/i
          }
        },
        defaultParseWidth: `any`
      })
    },
    options: { weekStartsOn: 0, firstWeekContainsDate: 1 }
  },
  D = {
    lessThanXSeconds: { one: `少於 1 秒`, other: `少於 {{count}} 秒` },
    xSeconds: { one: `1 秒`, other: `{{count}} 秒` },
    halfAMinute: `半分鐘`,
    lessThanXMinutes: { one: `少於 1 分鐘`, other: `少於 {{count}} 分鐘` },
    xMinutes: { one: `1 分鐘`, other: `{{count}} 分鐘` },
    xHours: { one: `1 小時`, other: `{{count}} 小時` },
    aboutXHours: { one: `大約 1 小時`, other: `大約 {{count}} 小時` },
    xDays: { one: `1 天`, other: `{{count}} 天` },
    aboutXWeeks: { one: `大約 1 個星期`, other: `大約 {{count}} 個星期` },
    xWeeks: { one: `1 個星期`, other: `{{count}} 個星期` },
    aboutXMonths: { one: `大約 1 個月`, other: `大約 {{count}} 個月` },
    xMonths: { one: `1 個月`, other: `{{count}} 個月` },
    aboutXYears: { one: `大約 1 年`, other: `大約 {{count}} 年` },
    xYears: { one: `1 年`, other: `{{count}} 年` },
    overXYears: { one: `超過 1 年`, other: `超過 {{count}} 年` },
    almostXYears: { one: `將近 1 年`, other: `將近 {{count}} 年` }
  },
  O = (e, t, n) => {
    let r,
      i = D[e];
    return (
      (r =
        typeof i == `string`
          ? i
          : t === 1
          ? i.one
          : i.other.replace(`{{count}}`, String(t))),
      n?.addSuffix
        ? n.comparison && n.comparison > 0
          ? r + `內`
          : r + `前`
        : r
    );
  },
  k = {
    date: d({
      formats: {
        full: `y'年'M'月'd'日' EEEE`,
        long: `y'年'M'月'd'日'`,
        medium: `yyyy-MM-dd`,
        short: `yy-MM-dd`
      },
      defaultWidth: `full`
    }),
    time: d({
      formats: {
        full: `zzzz a h:mm:ss`,
        long: `z a h:mm:ss`,
        medium: `a h:mm:ss`,
        short: `a h:mm`
      },
      defaultWidth: `full`
    }),
    dateTime: d({
      formats: {
        full: `{{date}} {{time}}`,
        long: `{{date}} {{time}}`,
        medium: `{{date}} {{time}}`,
        short: `{{date}} {{time}}`
      },
      defaultWidth: `full`
    })
  },
  A = {
    lastWeek: `'上個'eeee p`,
    yesterday: `'昨天' p`,
    today: `'今天' p`,
    tomorrow: `'明天' p`,
    nextWeek: `'下個'eeee p`,
    other: `P`
  },
  j = {
    code: `zh-TW`,
    formatDistance: O,
    formatLong: k,
    formatRelative: (e, t, n, r) => A[e],
    localize: {
      ordinalNumber: (e, t) => {
        let n = Number(e);
        switch (t?.unit) {
          case `date`:
            return n + `日`;
          case `hour`:
            return n + `時`;
          case `minute`:
            return n + `分`;
          case `second`:
            return n + `秒`;
          default:
            return `第 ` + n;
        }
      },
      era: h({
        values: {
          narrow: [`前`, `公元`],
          abbreviated: [`前`, `公元`],
          wide: [`公元前`, `公元`]
        },
        defaultWidth: `wide`
      }),
      quarter: h({
        values: {
          narrow: [`1`, `2`, `3`, `4`],
          abbreviated: [`第一刻`, `第二刻`, `第三刻`, `第四刻`],
          wide: [`第一刻鐘`, `第二刻鐘`, `第三刻鐘`, `第四刻鐘`]
        },
        defaultWidth: `wide`,
        argumentCallback: e => e - 1
      }),
      month: h({
        values: {
          narrow: [
            `一`,
            `二`,
            `三`,
            `四`,
            `五`,
            `六`,
            `七`,
            `八`,
            `九`,
            `十`,
            `十一`,
            `十二`
          ],
          abbreviated: [
            `1月`,
            `2月`,
            `3月`,
            `4月`,
            `5月`,
            `6月`,
            `7月`,
            `8月`,
            `9月`,
            `10月`,
            `11月`,
            `12月`
          ],
          wide: [
            `一月`,
            `二月`,
            `三月`,
            `四月`,
            `五月`,
            `六月`,
            `七月`,
            `八月`,
            `九月`,
            `十月`,
            `十一月`,
            `十二月`
          ]
        },
        defaultWidth: `wide`
      }),
      day: h({
        values: {
          narrow: [`日`, `一`, `二`, `三`, `四`, `五`, `六`],
          short: [`日`, `一`, `二`, `三`, `四`, `五`, `六`],
          abbreviated: [`週日`, `週一`, `週二`, `週三`, `週四`, `週五`, `週六`],
          wide: [
            `星期日`,
            `星期一`,
            `星期二`,
            `星期三`,
            `星期四`,
            `星期五`,
            `星期六`
          ]
        },
        defaultWidth: `wide`
      }),
      dayPeriod: h({
        values: {
          narrow: {
            am: `上`,
            pm: `下`,
            midnight: `凌晨`,
            noon: `午`,
            morning: `早`,
            afternoon: `下午`,
            evening: `晚`,
            night: `夜`
          },
          abbreviated: {
            am: `上午`,
            pm: `下午`,
            midnight: `凌晨`,
            noon: `中午`,
            morning: `早晨`,
            afternoon: `中午`,
            evening: `晚上`,
            night: `夜間`
          },
          wide: {
            am: `上午`,
            pm: `下午`,
            midnight: `凌晨`,
            noon: `中午`,
            morning: `早晨`,
            afternoon: `中午`,
            evening: `晚上`,
            night: `夜間`
          }
        },
        defaultWidth: `wide`,
        formattingValues: {
          narrow: {
            am: `上`,
            pm: `下`,
            midnight: `凌晨`,
            noon: `午`,
            morning: `早`,
            afternoon: `下午`,
            evening: `晚`,
            night: `夜`
          },
          abbreviated: {
            am: `上午`,
            pm: `下午`,
            midnight: `凌晨`,
            noon: `中午`,
            morning: `早晨`,
            afternoon: `中午`,
            evening: `晚上`,
            night: `夜間`
          },
          wide: {
            am: `上午`,
            pm: `下午`,
            midnight: `凌晨`,
            noon: `中午`,
            morning: `早晨`,
            afternoon: `中午`,
            evening: `晚上`,
            night: `夜間`
          }
        },
        defaultFormattingWidth: `wide`
      })
    },
    match: {
      ordinalNumber: b({
        matchPattern: /^(第\s*)?\d+(日|時|分|秒)?/i,
        parsePattern: /\d+/i,
        valueCallback: e => parseInt(e, 10)
      }),
      era: _({
        matchPatterns: {
          narrow: /^(前)/i,
          abbreviated: /^(前)/i,
          wide: /^(公元前|公元)/i
        },
        defaultMatchWidth: `wide`,
        parsePatterns: { any: [/^(前)/i, /^(公元)/i] },
        defaultParseWidth: `any`
      }),
      quarter: _({
        matchPatterns: {
          narrow: /^[1234]/i,
          abbreviated: /^第[一二三四]刻/i,
          wide: /^第[一二三四]刻鐘/i
        },
        defaultMatchWidth: `wide`,
        parsePatterns: { any: [/(1|一)/i, /(2|二)/i, /(3|三)/i, /(4|四)/i] },
        defaultParseWidth: `any`,
        valueCallback: e => e + 1
      }),
      month: _({
        matchPatterns: {
          narrow: /^(一|二|三|四|五|六|七|八|九|十[二一])/i,
          abbreviated: /^(一|二|三|四|五|六|七|八|九|十[二一]|\d|1[12])月/i,
          wide: /^(一|二|三|四|五|六|七|八|九|十[二一])月/i
        },
        defaultMatchWidth: `wide`,
        parsePatterns: {
          narrow: [
            /^一/i,
            /^二/i,
            /^三/i,
            /^四/i,
            /^五/i,
            /^六/i,
            /^七/i,
            /^八/i,
            /^九/i,
            /^十(?!(一|二))/i,
            /^十一/i,
            /^十二/i
          ],
          any: [
            /^一|1/i,
            /^二|2/i,
            /^三|3/i,
            /^四|4/i,
            /^五|5/i,
            /^六|6/i,
            /^七|7/i,
            /^八|8/i,
            /^九|9/i,
            /^十(?!(一|二))|10/i,
            /^十一|11/i,
            /^十二|12/i
          ]
        },
        defaultParseWidth: `any`
      }),
      day: _({
        matchPatterns: {
          narrow: /^[一二三四五六日]/i,
          short: /^[一二三四五六日]/i,
          abbreviated: /^週[一二三四五六日]/i,
          wide: /^星期[一二三四五六日]/i
        },
        defaultMatchWidth: `wide`,
        parsePatterns: {
          any: [/日/i, /一/i, /二/i, /三/i, /四/i, /五/i, /六/i]
        },
        defaultParseWidth: `any`
      }),
      dayPeriod: _({
        matchPatterns: {
          any: /^(上午?|下午?|午夜|[中正]午|早上?|下午|晚上?|凌晨)/i
        },
        defaultMatchWidth: `any`,
        parsePatterns: {
          any: {
            am: /^上午?/i,
            pm: /^下午?/i,
            midnight: /^午夜/i,
            noon: /^[中正]午/i,
            morning: /^早上/i,
            afternoon: /^下午/i,
            evening: /^晚上?/i,
            night: /^凌晨/i
          }
        },
        defaultParseWidth: `any`
      })
    },
    options: { weekStartsOn: 1, firstWeekContainsDate: 4 }
  },
  M = e(t(), 1),
  N = {
    lessThanXSeconds: {
      one: `1秒未満`,
      other: `{{count}}秒未満`,
      oneWithSuffix: `約1秒`,
      otherWithSuffix: `約{{count}}秒`
    },
    xSeconds: { one: `1秒`, other: `{{count}}秒` },
    halfAMinute: `30秒`,
    lessThanXMinutes: {
      one: `1分未満`,
      other: `{{count}}分未満`,
      oneWithSuffix: `約1分`,
      otherWithSuffix: `約{{count}}分`
    },
    xMinutes: { one: `1分`, other: `{{count}}分` },
    aboutXHours: { one: `約1時間`, other: `約{{count}}時間` },
    xHours: { one: `1時間`, other: `{{count}}時間` },
    xDays: { one: `1日`, other: `{{count}}日` },
    aboutXWeeks: { one: `約1週間`, other: `約{{count}}週間` },
    xWeeks: { one: `1週間`, other: `{{count}}週間` },
    aboutXMonths: { one: `約1ヶ月`, other: `約{{count}}ヶ月` },
    xMonths: { one: `1ヶ月`, other: `{{count}}ヶ月` },
    aboutXYears: { one: `約1年`, other: `約{{count}}年` },
    xYears: { one: `1年`, other: `{{count}}年` },
    overXYears: { one: `1年以上`, other: `{{count}}年以上` },
    almostXYears: { one: `1年近く`, other: `{{count}}年近く` }
  },
  P = (e, t, n) => {
    n ||= {};
    let r = ``,
      i = N[e];
    return (
      (r =
        typeof i == `string`
          ? i
          : t === 1
          ? n.addSuffix && i.oneWithSuffix
            ? i.oneWithSuffix
            : i.one
          : n.addSuffix && i.otherWithSuffix
          ? i.otherWithSuffix.replace(`{{count}}`, String(t))
          : i.other.replace(`{{count}}`, String(t))),
      n.addSuffix ? (n.comparison && n.comparison > 0 ? `${r}後` : `${r}前`) : r
    );
  };
function F() {
  let { i18n: e } = n();
  return (0, M.useMemo)(
    () =>
      e.language.startsWith(`en`)
        ? x
        : e.language.startsWith(`zh`)
        ? j
        : { ...E, formatDistance: P },
    [e.language]
  );
}
export { o as a, s as i, x as n, c as r, F as t };
//# sourceMappingURL=useDateFnsLocale-CnjJv2WD.js.map
