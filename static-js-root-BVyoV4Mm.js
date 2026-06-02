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
      (e._sentryDebugIds[t] = `c7626ced-c9da-4af0-8fea-16e9a9218f05`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-c7626ced-c9da-4af0-8fea-16e9a9218f05`));
  } catch {}
})();
import { a as e } from "./chunk-lcI27LjF.js";
import { l as t, r as n } from "./exports-CoxejEB1.js";
import { t as r } from "./react-CLbAVnEV.js";
import { t as i } from "./react-dom-Cp1Hc9q2.js";
import {
  B as a,
  C as o,
  E as s,
  F as c,
  H as l,
  N as u,
  P as d,
  R as f,
  V as p,
  a as m,
  c as h,
  d as g,
  f as _,
  i as ee,
  j as v,
  k as y
} from "./chunk-4N6VE7H7-By1FhTl1.js";
import { a as b, i as x, r as S, t as C } from "./analytics-DiEneH1j.js";
import { l as w, n as te, s as ne, t as re } from "./const-CEI1nPIs.js";
import { n as T, r as E } from "./ttag.esm.min-D4iy0mRP.js";
import { r as ie } from "./i18n-5MIvhYk0.js";
import {
  c as ae,
  d as oe,
  i as se,
  l as ce,
  o as le,
  s as ue,
  u as de
} from "./db-Bl_PB0VU.js";
import { t as fe } from "./jsx-runtime-BZnDYRMH.js";
import { u as pe } from "./useBaseQuery-CmNYa2rB.js";
import { t as me } from "./useInfiniteQuery-BNYRayDO.js";
import {
  a as he,
  c as ge,
  f as D,
  l as _e,
  n as ve,
  o as ye,
  t as be
} from "./tryCatch-DoneU56x.js";
import { t as xe } from "./useMutation-B2ST98a1.js";
import { t as O } from "./useQuery-BlJrHIOR.js";
import { i as Se, t as Ce } from "./getAccessToken-CqVAh2-2.js";
import { a as we, i as Te, r as Ee } from "./tokenStore-BUpPoURu.js";
import { n as De, t as Oe } from "./isChunkLoadError-DVOPza9O.js";
import { t as ke } from "./i18next-DcwcU1eN.js";
import { t as Ae } from "./Trans-CfG5bDjH.js";
import { t as k } from "./useTranslation-CIKgo6Um.js";
import {
  $ as je,
  A as Me,
  Aa as Ne,
  Ai as Pe,
  B as Fe,
  Bn as Ie,
  C as Le,
  Ct as A,
  D as Re,
  Di as ze,
  Dt as j,
  E as Be,
  F as M,
  Ft as Ve,
  G as He,
  Gn as Ue,
  H as We,
  I as Ge,
  J as Ke,
  Jt as qe,
  K as Je,
  Kn as Ye,
  L as Xe,
  M as Ze,
  Mi as Qe,
  Mt as N,
  N as $e,
  O as et,
  Ot as P,
  P as tt,
  Pt as nt,
  Q as rt,
  R as it,
  S as at,
  St as ot,
  T as F,
  U as st,
  V as ct,
  W as lt,
  Wn as ut,
  Wt as dt,
  X as ft,
  Y as pt,
  Yt as mt,
  Z as ht,
  _ as gt,
  an as _t,
  at as vt,
  b as yt,
  bt as I,
  dt as bt,
  en as xt,
  et as St,
  ft as Ct,
  g as wt,
  gn as Tt,
  gt as Et,
  ht as Dt,
  ir as Ot,
  j as kt,
  jt as At,
  k as jt,
  kn as Mt,
  kt as L,
  lr as Nt,
  mn as Pt,
  mt as R,
  o as Ft,
  or as It,
  ot as Lt,
  pa as Rt,
  pn as zt,
  q as Bt,
  qt as Vt,
  rt as Ht,
  s as Ut,
  sr as Wt,
  tn as Gt,
  ut as Kt,
  v as qt,
  vn as z,
  x as Jt,
  xn as Yt,
  xt as B,
  y as Xt,
  yn as Zt
} from "./dist-B5LuDwkC.js";
import { n as Qt } from "./Select-B8lJlO0T.js";
import { t as $t } from "./AnimatePresence-CeOf0zVR.js";
import { t as en } from "./dist-G2wbquqd.js";
import { a as V, i as tn, r as H } from "./openapi-BoP2ijDa.js";
import { t as U } from "./react-C5OGXgu1.js";
import { t as nn } from "./ensureAbsolutePath-DoRxT43s.js";
import { t as rn } from "./NotFoundErrorPage-BHhaSFII.js";
import {
  a as an,
  c as on,
  i as sn,
  o as cn,
  r as ln,
  s as un,
  t as dn
} from "./LoginPageStore-BaIttrZ_.js";
import { t as fn } from "./parseClientId-DIiUx8Ww.js";
import { c as pn, t as mn } from "./index.esm-CIG3ITT2.js";
import { n as hn, t as W } from "./useAuth-CKrghd1a.js";
import {
  n as gn,
  r as _n,
  t as vn
} from "./configurationQueryOptions-D0r2Tb-t.js";
import { t as yn } from "./signOut-CFAD711O.js";
import { n as bn, r as xn, t as Sn } from "./useEarlyAccess-D10btZXN.js";
import { t as Cn } from "./PrimaryToolbarButton-BTz5FoQA.js";
import {
  n as wn,
  t as Tn
} from "./useSubmitUrlEncodedFormToHenngeAccessControl-DPUcG5My.js";
import { t as En } from "./DisableAllFormControls-C5kJKyG7.js";
import { t as Dn } from "./ErrorBanner-ty8gy83q.js";
import { t as On } from "./useInvalidate-DlZIBq2Q.js";
import {
  a as kn,
  c as An,
  i as jn,
  n as Mn,
  o as Nn,
  r as Pn,
  s as Fn,
  t as In
} from "./NotificationStatusLabel-Daevf5nK.js";
import { t as Ln } from "./useDateFnsLocale-CnjJv2WD.js";
import { n as Rn } from "./userDetailsQueryOptions-CbglnOcS.js";
var zn = (e, t, n) => {
  let r = t - e;
  return ((((n - e) % r) + r) % r) + e;
};
function Bn(e, t) {
  return ft(e) ? e[zn(0, e.length, t)] : e;
}
var Vn = class {
  constructor(e) {
    (this.stop = () => this.runAll(`stop`)),
      (this.animations = e.filter(Boolean));
  }
  get finished() {
    return Promise.all(this.animations.map(e => e.finished));
  }
  getAll(e) {
    return this.animations[0][e];
  }
  setAll(e, t) {
    for (let n = 0; n < this.animations.length; n++) this.animations[n][e] = t;
  }
  attachTimeline(e) {
    let t = this.animations.map(t => t.attachTimeline(e));
    return () => {
      t.forEach((e, t) => {
        e && e(), this.animations[t].stop();
      });
    };
  }
  get time() {
    return this.getAll(`time`);
  }
  set time(e) {
    this.setAll(`time`, e);
  }
  get speed() {
    return this.getAll(`speed`);
  }
  set speed(e) {
    this.setAll(`speed`, e);
  }
  get state() {
    return this.getAll(`state`);
  }
  get startTime() {
    return this.getAll(`startTime`);
  }
  get duration() {
    return Hn(this.animations, `duration`);
  }
  get iterationDuration() {
    return Hn(this.animations, `iterationDuration`);
  }
  runAll(e) {
    this.animations.forEach(t => t[e]());
  }
  play() {
    this.runAll(`play`);
  }
  pause() {
    this.runAll(`pause`);
  }
  cancel() {
    this.runAll(`cancel`);
  }
  complete() {
    this.runAll(`complete`);
  }
};
function Hn(e, t) {
  let n = 0;
  for (let r = 0; r < e.length; r++) {
    let i = e[r][t];
    i !== null && i > n && (n = i);
  }
  return n;
}
var Un = class extends Vn {
  then(e, t) {
    return this.finished.finally(e).then(() => {});
  }
};
function Wn(e, t) {
  return e in t;
}
var Gn = class extends kt {
    constructor() {
      super(...arguments), (this.type = `object`);
    }
    readValueFromInstance(e, t) {
      if (Wn(t, e)) {
        let n = e[t];
        if (typeof n == `string` || typeof n == `number`) return n;
      }
    }
    getBaseTargetFromProps() {}
    removeValueFromRenderState(e, t) {
      delete t.output[e];
    }
    measureInstanceViewportBox() {
      return Ge();
    }
    build(e, t) {
      Object.assign(e.output, t);
    }
    renderInstance(e, { output: t }) {
      Object.assign(e, t);
    }
    sortInstanceNodePosition() {
      return 0;
    }
  },
  G = e(r(), 1);
function Kn(e) {
  return (0, G.useEffect)(() => () => e(), []);
}
function qn() {
  !$e.current && Ze();
  let [e] = (0, G.useState)(tt.current);
  return e;
}
function Jn() {
  let e = qn(),
    { reducedMotion: t } = (0, G.useContext)(Re);
  return t === `never` ? !1 : t === `always` ? !0 : e;
}
function Yn(e) {
  return typeof e == `object` && !Array.isArray(e);
}
function Xn(e, t, n, r) {
  return e == null
    ? []
    : typeof e == `string` && Yn(t)
    ? Fe(e, n, r)
    : e instanceof NodeList
    ? Array.from(e)
    : Array.isArray(e)
    ? e.filter(e => e != null)
    : [e];
}
function Zn(e, t, n) {
  return e * (t + 1);
}
function Qn(e, t, n, r) {
  return typeof t == `number`
    ? t
    : t.startsWith(`-`) || t.startsWith(`+`)
    ? Math.max(0, e + parseFloat(t))
    : t === `<`
    ? n
    : t.startsWith(`<`)
    ? Math.max(0, n + parseFloat(t.slice(1)))
    : r.get(t) ?? e;
}
function $n(e, t, n) {
  for (let r = 0; r < e.length; r++) {
    let i = e[r];
    i.at > t && i.at < n && (St(e, i), r--);
  }
}
function er(e, t, n, r, i, a) {
  $n(e, i, a);
  for (let o = 0; o < t.length; o++)
    e.push({ value: t[o], at: pt(i, a, r[o]), easing: Bn(n, o) });
}
function tr(e, t) {
  for (let n = 0; n < e.length; n++) e[n] = e[n] / (t + 1);
}
function nr(e, t) {
  return e.at === t.at
    ? e.value === null
      ? 1
      : t.value === null
      ? -1
      : 0
    : e.at - t.at;
}
var rr = `easeInOut`,
  ir = 20;
function ar(e, { defaultTransition: t = {}, ...n } = {}, r, i) {
  let a = t.duration || 0.3,
    o = new Map(),
    s = new Map(),
    c = {},
    l = new Map(),
    u = 0,
    d = 0,
    f = 0;
  for (let n = 0; n < e.length; n++) {
    let o = e[n];
    if (typeof o == `string`) {
      l.set(o, d);
      continue;
    } else if (!Array.isArray(o)) {
      l.set(o.name, Qn(d, o.at, u, l));
      continue;
    }
    let [p, m, h = {}] = o;
    h.at !== void 0 && (d = Qn(d, h.at, u, l));
    let g = 0,
      _ = (e, n, r, o = 0, s = 0) => {
        let c = cr(e),
          {
            delay: l = 0,
            times: u = He(c),
            type: p = t.type || `keyframes`,
            repeat: m,
            repeatType: h,
            repeatDelay: _ = 0,
            ...ee
          } = n,
          { ease: v = t.ease || `easeOut`, duration: y } = n,
          b = typeof l == `function` ? l(o, s) : l,
          x = c.length,
          S = lt(p) ? p : i?.[p || `keyframes`];
        if (x <= 2 && S) {
          let e = 100;
          if (x === 2 && dr(c)) {
            let t = c[1] - c[0];
            e = Math.abs(t);
          }
          let n = { ...t, ...ee };
          y !== void 0 && (n.duration = ht(y));
          let r = Ke(n, e, S);
          (v = r.ease), (y = r.duration);
        }
        y ??= a;
        let C = d + b;
        u.length === 1 && u[0] === 0 && (u[1] = 1);
        let w = u.length - c.length;
        if ((w > 0 && Je(u, w), c.length === 1 && c.unshift(null), m)) {
          je(
            m < ir,
            `Repeat count too high, must be less than 20`,
            `repeat-count-high`
          ),
            (y = Zn(y, m));
          let e = [...c],
            t = [...u];
          v = Array.isArray(v) ? [...v] : [v];
          let n = [...v];
          for (let r = 0; r < m; r++) {
            c.push(...e);
            for (let i = 0; i < e.length; i++)
              u.push(t[i] + (r + 1)), v.push(i === 0 ? `linear` : Bn(n, i - 1));
          }
          tr(u, m);
        }
        let te = C + y;
        er(r, c, v, u, C, te), (g = Math.max(b + y, g)), (f = Math.max(te, f));
      };
    if (We(p)) {
      let e = or(p, s);
      _(m, h, sr(`default`, e));
    } else {
      let e = Xn(p, m, r, c),
        t = e.length;
      for (let n = 0; n < t; n++) {
        (m = m), (h = h);
        let r = e[n],
          i = or(r, s);
        for (let e in m) _(m[e], lr(h, e), sr(e, i), n, t);
      }
    }
    (u = d), (d += g);
  }
  return (
    s.forEach((e, r) => {
      for (let i in e) {
        let a = e[i];
        a.sort(nr);
        let s = [],
          c = [],
          l = [];
        for (let e = 0; e < a.length; e++) {
          let { at: t, value: n, easing: r } = a[e];
          s.push(n), c.push(rt(0, f, t)), l.push(r || `easeOut`);
        }
        c[0] !== 0 && (c.unshift(0), s.unshift(s[0]), l.unshift(rr)),
          c[c.length - 1] !== 1 && (c.push(1), s.push(null)),
          o.has(r) || o.set(r, { keyframes: {}, transition: {} });
        let u = o.get(r);
        u.keyframes[i] = s;
        let { type: d, ...p } = t;
        u.transition[i] = { ...p, duration: f, ease: l, times: c, ...n };
      }
    }),
    o
  );
}
function or(e, t) {
  return !t.has(e) && t.set(e, {}), t.get(e);
}
function sr(e, t) {
  return t[e] || (t[e] = []), t[e];
}
function cr(e) {
  return Array.isArray(e) ? e : [e];
}
function lr(e, t) {
  return e && e[t] ? { ...e, ...e[t] } : { ...e };
}
var ur = e => typeof e == `number`,
  dr = e => e.every(ur);
function fr(e) {
  let t = {
      presenceContext: null,
      props: {},
      visualState: {
        renderState: {
          transform: {},
          transformOrigin: {},
          style: {},
          vars: {},
          attrs: {}
        },
        latestValues: {}
      }
    },
    n = it(e) && !Xe(e) ? new jt(t) : new Me(t);
  n.mount(e), M.set(e, n);
}
function pr(e) {
  let t = new Gn({
    presenceContext: null,
    props: {},
    visualState: { renderState: { output: {} }, latestValues: {} }
  });
  t.mount(e), M.set(e, t);
}
function mr(e, t) {
  return We(e) || typeof e == `number` || (typeof e == `string` && !Yn(t));
}
function hr(e, t, n, r) {
  let i = [];
  if (mr(e, t)) i.push(et(e, (Yn(t) && t.default) || t, n && (n.default || n)));
  else {
    if (e == null) return i;
    let a = Xn(e, t, r),
      o = a.length;
    je(!!o, `No valid elements provided.`, `no-valid-elements`);
    for (let e = 0; e < o; e++) {
      let r = a[e],
        s = r instanceof Element ? fr : pr;
      M.has(r) || s(r);
      let c = M.get(r),
        l = { ...n };
      `delay` in l && typeof l.delay == `function` && (l.delay = l.delay(e, o)),
        i.push(...ct(c, { ...t, transition: l }, {}));
    }
  }
  return i;
}
function gr(e, t, n) {
  let r = [];
  return (
    ar(
      e.map(e => {
        if (Array.isArray(e) && typeof e[0] == `function`) {
          let t = e[0],
            n = st(0);
          return (
            n.on(`change`, t),
            e.length === 1
              ? [n, [0, 1]]
              : e.length === 2
              ? [n, [0, 1], e[1]]
              : [n, e[1], e[2]]
          );
        }
        return e;
      }),
      t,
      n,
      { spring: Bt }
    ).forEach(({ keyframes: e, transition: t }, n) => {
      r.push(...hr(n, e, t));
    }),
    r
  );
}
function _r(e) {
  return Array.isArray(e) && e.some(Array.isArray);
}
function vr(e = {}) {
  let { scope: t, reduceMotion: n } = e;
  function r(e, r, i) {
    let a = [],
      o;
    if (_r(e)) {
      let { onComplete: i, ...s } = r || {};
      typeof i == `function` && (o = i),
        (a = gr(e, n === void 0 ? s : { reduceMotion: n, ...s }, t));
    } else {
      let { onComplete: s, ...c } = i || {};
      typeof s == `function` && (o = s),
        (a = hr(e, r, n === void 0 ? c : { reduceMotion: n, ...c }, t));
    }
    let s = new Un(a);
    return (
      o && s.finished.then(o),
      t &&
        (t.animations.push(s),
        s.finished.then(() => {
          St(t.animations, s);
        })),
      s
    );
  }
  return r;
}
vr();
function yr() {
  let e = Ht(() => ({ current: null, animations: [] })),
    t = Jn() ?? void 0,
    n = (0, G.useMemo)(() => vr({ scope: e, reduceMotion: t }), [e, t]);
  return (
    Kn(() => {
      e.animations.forEach(e => e.stop()), (e.animations.length = 0);
    }),
    [e, n]
  );
}
var br = function() {
    return null;
  },
  xr = V(`default`),
  Sr = V(!1);
function Cr() {
  let [e, t] = U(Sr),
    [, n] = U(xr);
  return {
    isProgressBarVisible: e,
    showProgressBar: e => {
      t(!0), n(e ?? `default`);
    },
    hideProgressBar: () => {
      t(!1);
    }
  };
}
function wr() {
  let e = c(),
    t = y(),
    { showProgressBar: n, hideProgressBar: r } = Cr(),
    i = (0, G.useMemo)(
      () => t.some(e => e.state !== `idle`) || e.state !== `idle`,
      [t, e]
    ),
    a = (0, G.useMemo)(
      () =>
        e.location ? `${e.location.pathname}${e.location.search}` : `default`,
      [e.location]
    );
  (0, G.useEffect)(() => {
    i ? n(a) : r();
  }, [i, n, r, a]);
}
var K = fe(),
  Tr = [
    `http:`,
    `https:`,
    `ftp:`,
    `file:`,
    `blob:`,
    `data:`,
    `mailto:`,
    `tel:`,
    `sms:`
  ];
function Er(e, t) {
  let n = v(e, t);
  return typeof e == `string` && Tr.some(t => e.startsWith(t)) ? e : n;
}
function Dr({ children: e }) {
  return (0, K.jsx)(Rt, { navigate: d(), useHref: Er, children: e });
}
async function Or(e, t) {
  if (!e) return ``;
  let n = new URL(t),
    { data: r } = await be(D.fetchQuery(ve(e))),
    { t: i } = ke;
  if (!r) {
    let { domain: t } = fn(e);
    return (
      an(i(`Failed to fetch OpenID Connect configuration`)),
      ln(i(`Please try again.`)),
      sn(t),
      ``
    );
  }
  let a = ge(),
    o = await ye(a),
    s = _e(),
    c = he(r, {
      response_type: `code`,
      scope: `openid email profile offline_access`,
      redirect_uri: `${n.origin}/callback`,
      state: s,
      code_challenge: o,
      code_challenge_method: `S256`
    });
  return await ae(e, s, a, n.toString()), de.setState(() => !0), c.toString();
}
function kr(e) {
  let t = new Promise((t, n) => {
    window.addEventListener(`message`, ({ origin: r, data: i }) => {
      if (r !== `https://manage.dev.hdetrial.jp`) return;
      let { data: a, success: o, error: s } = ue.safeParse(i);
      if (!o) {
        console.error(s), n(Error(`Invalid message from Secure Static Hoster`));
        return;
      }
      let { clientId: c, accessToken: l, scope: u, subject: d } = a.previewAuth;
      if (!l || !u || !d || !e) {
        n(Error(`Invalid tokens`));
        return;
      }
      if (c !== e) {
        n(Error(`Client ID mismatch`));
        return;
      }
      console.log(`Abracadabra!`, a), t(a.previewAuth);
    });
  });
  return (
    window.open(
      `https://manage.dev.hdetrial.jp?connect=${e}`,
      `_blank`,
      `popup=true`
    ),
    t
  );
}
function Ar() {
  let e = d();
  return (0, G.useCallback)(
    async t => {
      if (window.location.origin === `https://ssh.hennge.io`)
        await ce(await kr(t)), e(0);
      else {
        let e = await Or(t, window.location.href);
        e && (window.location.href = e);
      }
    },
    [e]
  );
}
function jr() {
  let e = Te(),
    { t } = k(),
    n = Ar();
  return (0, K.jsx)(`div`, {
    className: `flex flex-1 flex-col items-center justify-center`,
    children: (0, K.jsxs)(L, {
      image: (0, K.jsx)(Ve, {}),
      primaryMessage: t(`Logged out`),
      secondaryMessage: t(`Session no longer valid, log in again`),
      children: [
        (0, K.jsx)(P, {
          onPress: () => n(e),
          size: `large`,
          children: t(`Log in`)
        }),
        (0, K.jsx)(j, {
          href: `${w}/portal/`,
          iconLeft: (0, K.jsx)(ut, {}),
          intent: `secondary`,
          mode: `text`,
          size: `large`,
          children: t(`Return to User Portal`)
        })
      ]
    })
  });
}
function q({ children: e }) {
  let t = (0, G.useId)();
  return (0, K.jsxs)(`div`, {
    className: `flex h-screen w-full flex-col`,
    children: [
      (0, K.jsx)(Le, {
        buildVersion: ne,
        companyLogo: (0, K.jsx)(Jt, {
          height: 14,
          id: `${t}-company-logo`,
          suppressHydrationWarning: !0,
          width: 125
        }),
        productLogo: (0, K.jsx)(at, {
          height: 24,
          id: `${t}-product-logo`,
          suppressHydrationWarning: !0,
          width: 135
        })
      }),
      (0, K.jsx)(`main`, {
        className: `flex flex-1 items-center justify-center overflow-auto`,
        children: e
      })
    ]
  });
}
function Mr() {
  let { t: e } = k(),
    t = on(),
    n = cn(),
    { handleSubmit: r, control: i } = pn({ defaultValues: { domain: un() } }),
    a = Ar(),
    o = (0, G.useCallback)(
      async e => {
        await a(`${re}.${e.domain}`);
      },
      [a]
    ),
    s = (0, G.useId)(),
    c = (0, G.useId)();
  return (0, K.jsx)(`form`, {
    className: `flex flex-1 items-center justify-center`,
    onSubmit: r(o),
    children: (0, K.jsxs)(L, {
      image: (0, K.jsx)(Ve, {}),
      primaryMessage: t || e(`Domain unknown`),
      secondaryMessage:
        n ||
        e(`Administration User Interface is not configured.
Please log into your HENNGE One portal first.`),
      children: [
        (0, K.jsx)(`label`, {
          htmlFor: c,
          id: s,
          children: e(`Please enter your main domain`)
        }),
        (0, K.jsx)(mn, {
          control: i,
          name: `domain`,
          render: ({ field: e, fieldState: t }) =>
            (0, K.jsx)(Ut, {
              "aria-labelledby": s,
              autoFocus: !0,
              errorMessage: t.error?.message,
              id: c,
              isDisabled: e.disabled,
              isInvalid: t.invalid,
              maxLength: 253,
              name: e.name,
              onBlur: e.onBlur,
              onChange: t => e.onChange(t.trim()),
              ref: e.ref,
              value: e.value
            }),
          rules: { required: e(`Domain is required`) }
        }),
        (0, K.jsx)(P, { size: `large`, type: `submit`, children: e(`Log in`) }),
        (0, K.jsx)(j, {
          href: `${w}/portal/`,
          iconLeft: (0, K.jsx)(ut, {}),
          intent: `secondary`,
          mode: `text`,
          size: `large`,
          children: e(`Return to User Portal`)
        })
      ]
    })
  });
}
function Nr() {
  let [e, t] = (0, G.useState)(!1),
    { t: n } = k();
  return (
    (0, G.useEffect)(() => {
      let e = setTimeout(() => t(!0), 1e3);
      return () => clearTimeout(e);
    }, []),
    e
      ? (0, K.jsxs)(`div`, {
          className: `flex flex-1 flex-col items-center justify-center gap-8`,
          children: [
            (0, K.jsx)(Pr, {}),
            (0, K.jsx)(`div`, {
              className: `text-neutral-450 text-sm`,
              children: n(`Loading...`)
            })
          ]
        })
      : null
  );
}
function J({ className: e, order: t }) {
  let n = 0.3;
  1 - n;
  let r = (1 / 4) * t;
  return (0, K.jsx)(F.div, {
    animate: { opacity: [0.1, 1, 0.1] },
    className: N(`absolute size-14 rounded-full bg-neutral-800`, e),
    transition: {
      ease: `easeInOut`,
      repeat: 1 / 0,
      duration: n,
      repeatDelay: 0.7,
      delay: r
    }
  });
}
function Pr() {
  return (0, K.jsxs)(F.div, {
    animate: { rotate: 360 },
    "aria-label": `Loading...`,
    className: `relative flex size-34 items-center justify-center`,
    transition: { delay: 1, duration: 1.5, repeat: 1 / 0, repeatDelay: 1 },
    children: [
      (0, K.jsx)(J, {
        className: `top-0 right-1/2 translate-x-1/2 bg-[#1F1F1F]`,
        order: 0
      }),
      (0, K.jsx)(J, {
        className: `top-1/2 right-0 -translate-y-1/2 bg-[#611CB9]`,
        order: 1
      }),
      (0, K.jsx)(J, {
        className: `right-1/2 bottom-0 translate-x-1/2 bg-[#116C6C]`,
        order: 2
      }),
      (0, K.jsx)(J, {
        className: `top-1/2 left-0 -translate-y-1/2 bg-[#005CD9]`,
        order: 3
      })
    ]
  });
}
function Fr({ children: e }) {
  let {
      domain: n,
      email: r,
      impersonates: i,
      isLoading: a,
      failedToLoadOpenIdConnectConfiguration: o,
      failedToLoadUserInfo: s,
      isAuthenticated: c,
      username: l
    } = W(),
    { t: u } = k(),
    d = we();
  return (
    (0, G.useEffect)(() => {
      n && dn.setState(() => ({ title: ``, description: ``, domain: n }));
    }, [n]),
    (0, G.useEffect)(() => {
      let e = !0;
      return (
        c
          ? (t({ username: l, ip_address: `{{auto}}`, tenant: n }),
            (async () => {
              await C(`${r}:${n}:${i}`, () => e);
            })())
          : (t(null), S()),
        () => {
          e = !1;
        }
      );
    }, [c, l, r, n, i]),
    n
      ? a
        ? (0, K.jsx)(q, { children: (0, K.jsx)(Nr, {}) })
        : o
        ? (0, K.jsx)(q, {
            children: (0, K.jsx)(`div`, {
              className: `flex flex-1 flex-col items-center justify-center`,
              children: u(`Failed to fetch OpenID Connect configuration`)
            })
          })
        : d || s
        ? (0, K.jsx)(q, { children: (0, K.jsx)(jr, {}) })
        : e
      : (0, K.jsx)(q, { children: (0, K.jsx)(Mr, {}) })
  );
}
async function Ir(e) {
  let t = new URL(e.url).searchParams.get(`connect`) ?? ``;
  if (t) {
    console.log(`Received client ID from HENNGE Access Control`, t),
      console.log(`Redirecting to the OpenID Connect Authorization URL...`);
    let n = await Or(t, e.url);
    if (n) throw s(n);
    return;
  }
  let n = await le();
  if (!n) return;
  let { clientId: r, subject: i, access_token: a } = n;
  if (!r || !i || !a) return;
  let { data: o } = await be(D.fetchQuery(ve(r)));
  o &&
    (await Promise.all([
      D.prefetchQuery(hn(o, i)),
      D.prefetchQuery(vn),
      D.prefetchQuery(gn)
    ]));
}
function Lr() {
  let [e, t] = (0, G.useState)(17),
    n = (0, G.useRef)(null),
    [r, i] = yr(),
    [a, o] = Be();
  (0, G.useEffect)(
    () => (
      a &&
        (n.current = setInterval(() => {
          a &&
            t(e => {
              let t = (100 - e) * 0.03;
              return Math.min(e + t, 100);
            });
        }, 500)),
      () => {
        n.current && clearInterval(n.current);
      }
    ),
    [a]
  );
  let s = (0, G.useCallback)(async () => {
      if (r.current)
        try {
          await i(
            r.current,
            { width: `${e}%` },
            { ease: `easeOut`, duration: e <= 18 ? void 0 : 6 }
          );
        } catch {}
    }, [i, r.current, e]),
    c = (0, G.useCallback)(async () => {
      if (r.current)
        try {
          await i(r.current, { width: `100%` }),
            await i(r.current, { opacity: 0 }, { ease: `easeInOut` }),
            o && o();
        } catch {}
    }, [i, r.current, o]);
  return (
    (0, G.useEffect)(() => {
      a ? s() : c();
    }, [a, s, c]),
    (0, K.jsx)(Pe, {
      "aria-label": `Loading...`,
      className: `pointer-events-none fixed top-0 left-0 z-[999999] h-0.5 bg-primary-600`,
      isIndeterminate: !0,
      ref: r
    })
  );
}
function Rr() {
  let [e] = U(Sr),
    [t] = U(xr);
  return (0, K.jsx)($t, { children: e ? (0, K.jsx)(Lr, {}, t) : null });
}
var zr = e(i(), 1);
function Br({ children: e }) {
  let [t, n] = (0, G.useState)(null);
  return (
    (0, G.useEffect)(() => {
      let e = document?.getElementById(`portal`);
      e && n(e);
    }, []),
    t ? (0, zr.createPortal)(e, t) : null
  );
}
function Vr({ onAfterSubmit: e }) {
  let t = Tn(`/integrations/hennge-connect/download/yaml/`, `preview`);
  return (0, K.jsxs)(Cn, {
    iconLeft: (0, K.jsx)(Yt, {}),
    onPress: () => {
      t(), e?.();
    },
    children: [E`Download`, ` (YAML)`]
  });
}
var Hr = V(!1),
  Ur = V(`directory-sync`),
  Wr = () => {
    let [, e] = U(Hr),
      [, t] = U(Ur);
    return {
      openDialog: n => {
        t(n), e(!0);
      }
    };
  },
  Gr = `https://public-assets.ssso.hdems.com/adsync-installers/ADsync/build-2.0.16.21450/ja-JP/HDEOneDirectorySync-x64.msi`,
  Kr = `https://public-assets.ssso.hdems.com/adsync-installers/ADsync/build-2.0.16.21450/en-US/HDEOneDirectorySync-x64.msi`,
  qr = `https://public-assets.ssso.hdems.com/adsync-installers/HDEPasswordFilter/v1.5/Installer_HDEOnePasswordSync.zip`,
  Jr = `https://public-assets.ssso.hdems.com/hennge-connect-installers/HENNGE-Connect-2.1.22849/HENNGE-Connect.msi`,
  Yr = `https://public-assets.ssso.hdems.com/adsync-installers/config.ini/config.ini`,
  Xr = e => {
    switch (e) {
      case `en-US`:
      case `zh-TW`:
        return Kr;
      case `ja-JP`:
        return Gr;
    }
  },
  Zr = (e, t) => {
    switch (e) {
      case `directory-sync`:
        return Xr(t);
      case `directory-sync-config-ini`:
        return Yr;
      case `password-filter`:
        return qr;
      case `hennge-connect-agent`:
        return Jr;
      default:
        return ``;
    }
  };
function Qr() {
  let [e, t] = U(Hr),
    [n] = U(Ur),
    r = Zr(n, ie),
    i = (0, K.jsx)(
      A,
      {
        href: `https://support.hdeone.com/hc/articles/360019603554`,
        target: `_blank`,
        children: E`HENNGE One Help Center`
      },
      `directory-sync-help-center-link`
    ),
    a = (0, K.jsx)(
      A,
      {
        href: `https://support.hdeone.com/hc/articles/360019782033`,
        target: `_blank`,
        children: E`HENNGE One Help Center`
      },
      `directory-sync-config-ini-help-center-link`
    ),
    o = (0, K.jsx)(
      A,
      {
        href: `https://support.hdeone.com/hc/articles/360017621293`,
        target: `_blank`,
        children: E`HENNGE One Help Center`
      },
      `password-filter-help-center-link`
    ),
    s = (0, K.jsx)(
      A,
      {
        href: `https://support.hdeone.com/hc/articles/5720321261593`,
        target: `_blank`,
        children: E`HENNGE One Help Center`
      },
      `hennge-connect-help-center-link`
    );
  return (0, K.jsx)(gt, {
    isOpen: e,
    onClose: t,
    size: `medium`,
    children: (0, K.jsx)(wt, {
      actions: (0, K.jsxs)(K.Fragment, {
        children: [
          n === `hennge-connect-config`
            ? (0, K.jsx)(Vr, { onAfterSubmit: () => t(!1) })
            : (0, K.jsx)(j, {
                href: r,
                iconLeft: (0, K.jsx)(Yt, {}),
                intent: `primary`,
                onPress: () => {
                  window.open(r, `_blank`, `noreferrer`), t(!1);
                },
                rel: `noreferrer`,
                size: `large`,
                target: `_blank`,
                children: E`Download`
              }),
          (0, K.jsx)(P, {
            intent: `secondary`,
            mode: `text`,
            onPress: () => {
              t(!1);
            },
            size: `large`,
            children: E`Cancel`
          })
        ]
      }),
      description: (e => {
        switch (e) {
          case `directory-sync`:
            return T`HENNGE Directory Sync Tool can be used to synchronize accounts from on-premise Active Directory to HENNGE Access Control. For more information, please check ${i} or contact HENNGE support.`;
          case `directory-sync-config-ini`:
            return T`Download the HENNGE Directory Sync Configuration File. For more information, please check ${a} or contact HENNGE support.`;
          case `password-filter`:
            return T`The PasswordFilter DLL provides additional functionality to synchronize account passwords from on-premise Active Directory to HENNGE Access Control. For more information, please check ${o} or contact HENNGE support.`;
          case `hennge-connect-config`:
            return T`Download HENNGE Connect Configuration File. For more information, please check ${s} or contact HENNGE support.`;
          case `hennge-connect-agent`:
            return T`The HENNGE Connect Agent is an agent tool to be installed on an on-premises server to use the HENNGE Connect service. For more information, please check ${s} or contact HENNGE support.`;
        }
      })(n),
      title: E`Confirm download`
    })
  });
}
function $r() {
  let { openDialog: e } = Wr(),
    t = Te(),
    { displayName: n, domain: r, isAuthenticated: i, scope: a } = W(),
    o = Sn();
  return i
    ? (0, K.jsxs)(K.Fragment, {
        children: [
          (0, K.jsxs)(It, {
            children: [
              (0, K.jsx)(qt, {
                className: `w-fit max-w-60`,
                icon: (0, K.jsx)(Ye, {}),
                children: n
              }),
              (0, K.jsxs)(Dt, {
                children: [
                  (0, K.jsxs)(Wt, {
                    children: [
                      (0, K.jsx)(R, { children: E`On-Premise App Download` }),
                      (0, K.jsxs)(Et, {
                        children: [
                          (0, K.jsx)(R, {
                            onAction: () => e(`directory-sync`),
                            children: E`HENNGE Directory Sync`
                          }),
                          (0, K.jsx)(R, {
                            onAction: () => e(`directory-sync-config-ini`),
                            children: E`HENNGE Directory Sync Configuration File`
                          }),
                          (0, K.jsx)(R, {
                            onAction: () => e(`password-filter`),
                            children: E`PasswordFilter DLL Installer`
                          }),
                          (0, K.jsx)(R, {
                            onAction: () => e(`hennge-connect-agent`),
                            children: E`HENNGE Connect Agent`
                          }),
                          a.canWriteHenngeConnect &&
                            (0, K.jsx)(R, {
                              onAction: () => e(`hennge-connect-config`),
                              children: E`HENNGE Connect Configuration`
                            })
                        ]
                      })
                    ]
                  }),
                  (0, K.jsx)(R, {
                    href: `${w}/portal/${r}/`,
                    iconSuffix: (0, K.jsx)(z, {}),
                    target: `_blank`,
                    children: E`User Portal`
                  }),
                  (0, K.jsx)(ei, {}),
                  o && (0, K.jsx)(ti, {}),
                  (0, K.jsx)(R, {
                    onAction: () => {
                      yn(t);
                    },
                    children: E`Log Out`
                  })
                ]
              })
            ]
          }),
          (0, K.jsx)(Qr, {})
        ]
      })
    : null;
}
function ei() {
  let e = xn(),
    [t, n] = bn();
  return e
    ? (0, K.jsx)(R, {
        onAction: () => {
          n(e => !e);
        },
        textValue: `Early Access`,
        children: (0, K.jsxs)(`div`, {
          className: `flex items-center justify-between gap-2`,
          children: [
            (0, K.jsx)(`span`, {
              className: `text-green-600`,
              children: `Early Access`
            }),
            (0, K.jsx)(vt, {
              "aria-label": `Early Access`,
              className: `select-none`,
              isSelected: t
            })
          ]
        })
      })
    : null;
}
function ti() {
  let [e, t] = U(tn);
  return (0, K.jsx)(R, {
    onAction: () => t(!e),
    textValue: `API Error Mock`,
    children: (0, K.jsxs)(`div`, {
      className: `flex items-center justify-between gap-2`,
      children: [
        (0, K.jsx)(`span`, {
          className: `text-accent-scarlet-700`,
          children: `API Error Mock`
        }),
        (0, K.jsx)(vt, { "aria-label": `API Error Mock`, isSelected: e })
      ]
    })
  });
}
var ni = {
    lang: ``,
    title: ``,
    description: ``,
    send: ``,
    cancel: ``,
    feedbackFacesHeading: ``,
    veryPoor: ``,
    poor: ``,
    good: ``,
    veryGood: ``,
    close: ``,
    commentLabel: ``,
    commentError: ``,
    commentPlaceholder: ``,
    commentHelpText1: ``,
    commentHelpText2: ``,
    commentHelpText3: ``,
    thankYouTitle: ``,
    thankYouSubtitle: ``
  },
  ri = {
    lang: `en-US`,
    title: `Share your experience with us!`,
    description: `Thank you for choosing our product. Your feedback is essential to making our product even better.`,
    send: `Send`,
    cancel: `Cancel`,
    feedbackFacesHeading: `How satisfied are you with this product?`,
    veryPoor: `Very Poor`,
    poor: `Poor`,
    good: `Good`,
    veryGood: `Very Good`,
    close: `Close`,
    commentLabel: `Leave a comment about this product`,
    commentError: `Please enter a comment up to 400 characters`,
    commentPlaceholder: `Up to 400 characters`,
    commentHelpText1: `We are unable to reply to any messages submitted here.`,
    commentHelpText2: `Please do not enter any personal information into the form.`,
    commentHelpText3: `We cannot respond to support requests via this form. For assistance with system operation, please reach out to your system administrator.`,
    thankYouTitle: `Thank you for your valuable feedback!`,
    thankYouSubtitle: `Your input helps us continually improve and serve you better.`
  },
  ii = {
    lang: `ja-JP`,
    title: `製品についてのご感想は？`,
    description: `本製品をご利用いただきありがとうございます。今後の製品開発に役立てるため、お客様のご意見をぜひお聞かせください。`,
    send: `送信`,
    cancel: `取消`,
    feedbackFacesHeading: `この製品はいかがですか？`,
    veryPoor: `とても悪い`,
    poor: `悪い`,
    good: `良い`,
    veryGood: `とても良い`,
    close: `閉じる`,
    commentLabel: `製品に関するご意見をお聞かせください`,
    commentError: `400文字以内でコメントを入力してください`,
    commentPlaceholder: `400文字まで入力可能`,
    commentHelpText1: `ご意見に対する回答はできかねますのでご了承ください。`,
    commentHelpText2: `個人情報の入力はお控えください。`,
    commentHelpText3: `ご意見は製品開発チームへ直接届きます。ご利用に関してお困りの場合は、システム管理者様へお問い合わせください。`,
    thankYouTitle: `フィードバックいただきありがとうございます。`,
    thankYouSubtitle: `お客様の声は製品の機能向上に重要であるとともに、製品開発の励みとなります。`
  },
  ai = {
    lang: `zh-TW`,
    title: `歡迎分享對本服務的意見回饋`,
    description: `感謝您使用本服務。您寶貴的意見將作為日後系統開發的重要參考。`,
    send: `寄出`,
    cancel: `取消`,
    feedbackFacesHeading: `請分享您對本服務的滿意度`,
    veryPoor: `非常差`,
    poor: `差`,
    good: `好`,
    veryGood: `非常好`,
    close: `關閉`,
    commentLabel: `歡迎您對本服務提出任何評論或意見回饋`,
    commentError: `請輸入400字以內的評論`,
    commentPlaceholder: `最多400個字元`,
    commentHelpText1: `我們無法回覆在此收到的任何意見回饋。`,
    commentHelpText2: `請勿填寫任何個人資料。`,
    commentHelpText3: `您的意見將會直接傳送至開發團隊。如您需要系統操作上的協助，敬請聯絡系統管理員。`,
    thankYouTitle: `感謝您提供寶貴的意見！`,
    thankYouSubtitle: `您寶貴的意見將成為我們提升我們的動力。`
  },
  oi = new Map();
oi.set(`en-US`, ri), oi.set(`ja-JP`, ii), oi.set(`zh-TW`, ai);
var si = (0, G.createContext)(ni),
  Y = (e = `ja-JP`) => {
    let t = (0, G.useContext)(si);
    return t.lang ? t : oi.get(e) || ii;
  },
  X = (0, G.createContext)(!0),
  ci = (0, G.forwardRef)(({ children: e, className: t, ...n }, r) =>
    (0, K.jsx)(ze, {
      className: N(
        [
          `inline-block cursor-pointer rounded-full outline-hidden transition`,
          `focus-visible:ring-3 focus-visible:ring-primary-600 focus-visible:ring-offset-1`,
          `disabled:cursor-not-allowed disabled:opacity-[0.38]`,
          `[&>svg]:size-10`
        ],
        t
      ),
      ref: r,
      ...n,
      children: Ne(e, (e, { isDisabled: t }) =>
        (0, K.jsx)(X.Provider, { value: !t, children: e })
      )
    })
  ),
  Z = At({
    variants: {
      selected: {
        true: `fill-yellow-300 group-hover/feedback-face:fill-yellow-350`,
        false: `fill-white group-hover/feedback-face:fill-neutral-100`
      }
    },
    defaultVariants: { selected: !1 }
  }),
  li = At({
    variants: {
      selected: {
        true: `stroke-transparent`,
        false: `stroke-alpha-black-38 group-hover/feedback-face:stroke-alpha-black-60`
      }
    },
    defaultVariants: { selected: !1 }
  }),
  ui = At({
    variants: {
      selected: {
        true: `fill-alpha-black-87`,
        false: `fill-alpha-black-38 group-hover/feedback-face:fill-alpha-black-60`
      }
    },
    defaultVariants: { selected: !1 }
  }),
  di = (0, G.forwardRef)(({ isSelected: e, className: t, ...n }, r) => {
    let i = (0, G.useContext)(X);
    return (0, K.jsxs)(`svg`, {
      "aria-label": Y().good,
      className: N({ "group/feedback-face": i }, t),
      fill: `none`,
      height: `1em`,
      role: `img`,
      viewBox: `0 0 41 40`,
      width: `1em`,
      xmlns: `http://www.w3.org/2000/svg`,
      ...n,
      ref: r,
      children: [
        (0, K.jsx)(`circle`, {
          className: Z({ selected: e }),
          cx: `20.375`,
          cy: `20`,
          r: `20`
        }),
        (0, K.jsx)(`circle`, {
          className: li({ selected: e }),
          cx: `20.375`,
          cy: `20`,
          r: `19.25`,
          stroke: `1.5`
        }),
        (0, K.jsx)(`path`, {
          className: ui({ selected: e }),
          d: `M12.184 23.398c.266 0 .525.135.672.379 1.038 1.72 4.152 2.921 7.572 2.921 3.421 0 6.535-1.201 7.573-2.921a.785.785 0 0 1 1.342.81c-1.329 2.2-4.91 3.679-8.915 3.679-4.003 0-7.585-1.478-8.914-3.679a.785.785 0 0 1 .67-1.189ZM18.377 16.239a2.081 2.081 0 0 1-2.085 2.078 2.081 2.081 0 0 1-2.085-2.078c0-1.148.933-2.078 2.085-2.078 1.151 0 2.085.93 2.085 2.078Zm8.58 0a2.081 2.081 0 0 1-2.085 2.078 2.081 2.081 0 0 1-2.085-2.078c0-1.148.934-2.078 2.085-2.078 1.151 0 2.085.93 2.085 2.078Z`
        })
      ]
    });
  }),
  fi = (0, G.forwardRef)(({ isSelected: e, className: t, ...n }, r) => {
    let i = (0, G.useContext)(X);
    return (0, K.jsxs)(`svg`, {
      "aria-label": Y().poor,
      className: N({ "group/feedback-face": i }, t),
      fill: `none`,
      height: `1em`,
      role: `img`,
      viewBox: `0 0 41 40`,
      width: `1em`,
      xmlns: `http://www.w3.org/2000/svg`,
      ...n,
      ref: r,
      children: [
        (0, K.jsx)(`circle`, {
          className: Z({ selected: e }),
          cx: `20.625`,
          cy: `20`,
          r: `20`
        }),
        (0, K.jsx)(`circle`, {
          className: li({ selected: e }),
          cx: `20.625`,
          cy: `20`,
          r: `19.25`,
          stroke: `1.5`
        }),
        (0, K.jsx)(`path`, {
          className: ui({ selected: e }),
          d: `M18.627 16.239a2.081 2.081 0 0 1-2.085 2.078 2.081 2.081 0 0 1-2.085-2.078c0-1.148.933-2.078 2.085-2.078 1.151 0 2.085.93 2.085 2.078Zm8.58 0a2.081 2.081 0 0 1-2.085 2.078 2.081 2.081 0 0 1-2.085-2.078c0-1.148.934-2.078 2.085-2.078 1.151 0 2.085.93 2.085 2.078Zm1.716 12.027a.784.784 0 0 1-.672-.379c-1.038-1.72-4.152-2.921-7.572-2.921-3.421 0-6.535 1.201-7.573 2.921a.785.785 0 0 1-1.342-.81c1.329-2.2 4.91-3.679 8.915-3.679 4.004 0 7.586 1.479 8.914 3.679a.785.785 0 0 1-.67 1.189Z`
        })
      ]
    });
  }),
  pi = (0, G.forwardRef)(({ isSelected: e, className: t, ...n }, r) => {
    let i = (0, G.useContext)(X);
    return (0, K.jsxs)(`svg`, {
      "aria-label": Y().veryGood,
      className: N({ "group/feedback-face": i }, t),
      fill: `none`,
      height: `1em`,
      role: `img`,
      viewBox: `0 0 41 40`,
      width: `1em`,
      xmlns: `http://www.w3.org/2000/svg`,
      ...n,
      ref: r,
      children: [
        (0, K.jsx)(`circle`, {
          className: Z({ selected: e }),
          cx: `20.125`,
          cy: `20`,
          r: `20`
        }),
        (0, K.jsx)(`circle`, {
          className: li({ selected: e }),
          cx: `20.125`,
          cy: `20`,
          r: `19.25`,
          stroke: `1.5`
        }),
        (0, K.jsx)(`path`, {
          className: ui({ selected: e }),
          d: `M18.144 16.276a2.081 2.081 0 0 1-2.085 2.078 2.081 2.081 0 0 1-2.085-2.078c0-1.148.934-2.078 2.085-2.078 1.151 0 2.085.93 2.085 2.078Zm8.58 0a2.081 2.081 0 0 1-2.085 2.078 2.081 2.081 0 0 1-2.084-2.078c0-1.148.933-2.078 2.084-2.078 1.152 0 2.085.93 2.085 2.078Zm3.025 7.09a.741.741 0 0 0-.876.579c-.01.05-.027.097-.037.146h-17.28c-.01-.049-.027-.096-.037-.146a.743.743 0 0 0-.877-.579c-.402.083-.612.469-.578.877.037.443.132.694.145.754.943 4.2 5.143 7.25 9.987 7.25h.007c4.841-.004 9.038-3.052 9.98-7.25.013-.06.114-.381.145-.754.033-.408-.177-.794-.579-.877Zm-1.403 2.211c-1.353 3.08-4.538 5.183-8.147 5.184h-.003c-3.609 0-6.796-2.103-8.15-5.184h16.3Z`
        })
      ]
    });
  }),
  mi = (0, G.forwardRef)(({ isSelected: e, className: t, ...n }, r) => {
    let i = (0, G.useContext)(X);
    return (0, K.jsxs)(`svg`, {
      "aria-label": Y().veryPoor,
      className: N({ "group/feedback-face": i }, t),
      fill: `none`,
      height: `1em`,
      role: `img`,
      viewBox: `0 0 40 40`,
      width: `1em`,
      xmlns: `http://www.w3.org/2000/svg`,
      ...n,
      ref: r,
      children: [
        (0, K.jsx)(`circle`, {
          className: Z({ selected: e }),
          cx: `20`,
          cy: `20`,
          r: `20`
        }),
        (0, K.jsx)(`circle`, {
          className: li({ selected: e }),
          cx: `20`,
          cy: `20`,
          r: `19.25`,
          stroke: `1.5`
        }),
        (0, K.jsx)(`path`, {
          className: ui({ selected: e }),
          d: `M18.164 16.277a2.081 2.081 0 0 1-2.084 2.078 2.081 2.081 0 0 1-2.085-2.078c0-1.148.933-2.078 2.085-2.078 1.151 0 2.084.93 2.084 2.078Zm8.58 0a2.081 2.081 0 0 1-2.084 2.078 2.081 2.081 0 0 1-2.085-2.078c0-1.148.934-2.078 2.085-2.078 1.151 0 2.085.93 2.085 2.078Zm-6.527 6.232c4.844 0 9.044 3.05 9.986 7.25a.743.743 0 0 1-.724.905H10.954a.744.744 0 0 1-.724-.906c.943-4.2 5.143-7.25 9.987-7.25Zm8.266 6.67c-1.155-3.053-4.475-5.184-8.266-5.184-3.79 0-7.112 2.13-8.267 5.183h16.533Z`
        })
      ]
    });
  });
function hi({ value: e, onChange: t }) {
  let n = Y();
  return (0, K.jsxs)(`div`, {
    className: `flex items-center gap-6 px-1`,
    children: [
      (0, K.jsxs)(B, {
        children: [
          (0, K.jsx)(ci, {
            onPress: () => {
              t(1);
            },
            children: (0, K.jsx)(mi, { isSelected: e === 1 })
          }),
          (0, K.jsx)(I, { children: n.veryPoor })
        ]
      }),
      (0, K.jsxs)(B, {
        children: [
          (0, K.jsx)(ci, {
            onPress: () => {
              t(2);
            },
            children: (0, K.jsx)(fi, { isSelected: e === 2 })
          }),
          (0, K.jsx)(I, { children: n.poor })
        ]
      }),
      (0, K.jsxs)(B, {
        children: [
          (0, K.jsx)(ci, {
            onPress: () => {
              t(3);
            },
            children: (0, K.jsx)(di, { isSelected: e === 3 })
          }),
          (0, K.jsx)(I, { children: n.good })
        ]
      }),
      (0, K.jsxs)(B, {
        children: [
          (0, K.jsx)(ci, {
            onPress: () => {
              t(4);
            },
            children: (0, K.jsx)(pi, { isSelected: e === 4 })
          }),
          (0, K.jsx)(I, { children: n.veryGood })
        ]
      })
    ]
  });
}
function gi({ onSubmit: e, isPending: t, onClose: n, errorMessage: r }) {
  let [i, a] = (0, G.useState)(null),
    [o, s] = (0, G.useState)(``),
    [c, l] = (0, G.useState)(!1),
    [u, d] = (0, G.useState)(!1),
    f = Y();
  return (
    (0, G.useEffect)(() => {
      d(!!(c && !o));
    }, [o, c]),
    (0, K.jsx)(`form`, {
      onSubmit: t => {
        if ((t.preventDefault(), t.stopPropagation(), l(!0), !o)) {
          d(!0);
          return;
        }
        e && e({ score: i, comment: o });
      },
      children: (0, K.jsx)(En, {
        isDisabled: t,
        children: (0, K.jsx)(wt, {
          actions: (0, K.jsxs)(K.Fragment, {
            children: [
              (0, K.jsx)(P, {
                iconLeft: t
                  ? (0, K.jsx)(dt, { className: `animate-spin` })
                  : void 0,
                intent: `primary`,
                size: `large`,
                type: `submit`,
                children: f.send
              }),
              (0, K.jsx)(P, {
                intent: `secondary`,
                mode: `text`,
                onPress: n,
                size: `large`,
                children: f.cancel
              })
            ]
          }),
          description: r
            ? (0, K.jsx)(Lt, {
                hasCloseButton: !1,
                intent: `danger`,
                children: r
              })
            : f.description,
          title: f.title,
          children: (0, K.jsxs)(`div`, {
            className: `my-4 flex flex-col gap-8`,
            children: [
              (0, K.jsxs)(`div`, {
                className: `flex flex-col gap-2`,
                children: [
                  (0, K.jsx)(`h3`, {
                    className: `font-medium text-alpha-black-87 text-base`,
                    children: f.feedbackFacesHeading
                  }),
                  (0, K.jsx)(hi, { onChange: a, value: i })
                ]
              }),
              (0, K.jsxs)(`div`, {
                className: `flex flex-col gap-2`,
                children: [
                  (0, K.jsxs)(`label`, {
                    className: `font-medium text-alpha-black-87 text-base`,
                    htmlFor: `feedback-comment`,
                    id: `feedback-comment-label`,
                    children: [
                      f.commentLabel,
                      (0, K.jsx)(`span`, {
                        className: `text-red-600`,
                        children: `*`
                      })
                    ]
                  }),
                  (0, K.jsx)(Ft, {
                    "aria-labelledby": `feedback-comment-label`,
                    className: `w-full`,
                    errorMessage: f.commentError,
                    id: `feedback-comment`,
                    inputClassName: N(`h-24 resize-none`),
                    isInvalid: u,
                    maxLength: 400,
                    name: `feedback-comment`,
                    onBlur: () => l(!0),
                    onChange: s,
                    value: o
                  }),
                  (0, K.jsx)(`div`, {
                    className: `px-5`,
                    children: (0, K.jsxs)(`ul`, {
                      className: `list-disc font-normal text-alpha-black-60 text-xs`,
                      children: [
                        (0, K.jsx)(`li`, { children: f.commentHelpText1 }),
                        (0, K.jsx)(`li`, { children: f.commentHelpText2 }),
                        (0, K.jsx)(`li`, { children: f.commentHelpText3 })
                      ]
                    })
                  })
                ]
              })
            ]
          })
        })
      })
    })
  );
}
function _i({ onClose: e }) {
  let t = Y();
  return (0, K.jsx)(wt, {
    children: (0, K.jsx)(`div`, {
      className: `flex w-full items-center justify-center`,
      children: (0, K.jsx)(L, {
        image: (0, K.jsx)(nt, {}),
        primaryMessage: t.thankYouTitle,
        secondaryMessage: t.thankYouSubtitle,
        children: (0, K.jsx)(P, {
          intent: `secondary`,
          onPress: e,
          size: `large`,
          children: t.close
        })
      })
    })
  });
}
var vi = (0, G.forwardRef)(
  (
    {
      size: e = `medium`,
      isOpen: t,
      onClose: n,
      lang: r = `en-US`,
      isPending: i,
      isSuccess: a,
      errorMessage: o,
      onSubmit: s,
      ...c
    },
    l
  ) => {
    let u = Y(r),
      d = () => {
        (i && !a) || n?.(!1);
      },
      f = () =>
        t
          ? a
            ? (0, K.jsx)(_i, { onClose: d })
            : (0, K.jsx)(gi, {
                errorMessage: o,
                isPending: i,
                onClose: d,
                onSubmit: s
              })
          : null;
    return (0, K.jsx)(gt, {
      isOpen: t,
      onClose: d,
      ref: l,
      size: e,
      ...c,
      children: (0, K.jsx)(si.Provider, { value: u, children: f() })
    });
  }
);
async function yi(e) {
  if (!te)
    return (
      await new Promise(e => setTimeout(e, 3e3)),
      console.log(`Feedback submitted:`, e),
      new Response(`{}`, { status: 200, statusText: `OK` })
    );
  let t = await Ce();
  return await fetch(`${te}/v1/feedback/`, {
    method: `POST`,
    headers: {
      "Content-Type": `application/json`,
      authorization: `Bearer ${t}`
    },
    body: JSON.stringify(e)
  });
}
function bi() {
  let [e, t] = (0, G.useState)(!1),
    { email: n, domain: r, isAuthenticated: i } = W(),
    {
      isPending: a,
      isSuccess: o,
      reset: s,
      mutate: c,
      isError: l,
      error: u
    } = xe({
      mutationFn: async e => {
        if (
          !(
            await yi({
              comment: e.comment,
              score: e.score,
              email: n,
              tenant: r
            })
          ).ok
        )
          throw Error(`Failed to submit feedback`);
      }
    });
  function d() {
    if (l)
      return Se(u)
        ? E`Failed to submit feedback. Please check your network connection.`
        : E`Failed to submit feedback. Please try again later.`;
  }
  return i
    ? (0, K.jsxs)(K.Fragment, {
        children: [
          (0, K.jsx)(P, {
            iconLeft: (0, K.jsx)(qe, {}),
            intent: `secondary`,
            mode: `text`,
            onPress: () => t(!0),
            size: `medium`,
            children: E`Feedback`
          }),
          (0, K.jsx)(vi, {
            errorMessage: d(),
            isOpen: e,
            isPending: a,
            isSuccess: o,
            lang: ie,
            onClose: () => {
              t(!1), s();
            },
            onSubmit: e => {
              s(), c(e);
            }
          })
        ]
      })
    : null;
}
var xi, Si;
function Ci() {
  return (
    (Ci = Object.assign
      ? Object.assign.bind()
      : function(e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Ci.apply(this, arguments)
  );
}
var wi = (0, G.forwardRef)(({ title: e, titleId: t, ...n }, r) =>
    G.createElement(
      `svg`,
      Ci(
        {
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ref: r,
          "aria-labelledby": t
        },
        n
      ),
      e ? G.createElement(`title`, { id: t }, e) : null,
      (xi ||= G.createElement(`path`, {
        d: `M10 1.66699C10.5259 1.66699 10.9944 1.91058 11.2998 2.29102C11.1059 2.82424 11 3.39975 11 4C11 4.09736 11.0033 4.19405 11.0088 4.29004C10.6858 4.2097 10.3479 4.16699 10 4.16699C7.69893 4.167 5.83319 6.03197 5.83302 8.33301V12.5C5.83301 12.6644 5.78453 12.8251 5.69337 12.9619L4.89063 14.167H15.1094L14.3066 12.9619C14.2155 12.8251 14.167 12.6644 14.167 12.5V8.65137C14.6857 8.85595 15.2463 8.97585 15.833 8.99512V12.248L17.3604 14.5381C17.5306 14.7937 17.5463 15.1227 17.4014 15.3936C17.2564 15.6643 16.9741 15.8329 16.667 15.833H12.8867C12.6845 17.2465 11.4694 18.333 10 18.333C8.53065 18.333 7.31547 17.2465 7.11329 15.833H3.33302C3.02592 15.8329 2.74365 15.6643 2.59864 15.3936C2.4537 15.1227 2.46942 14.7937 2.63966 14.5381L4.167 12.248V8.33301C4.16714 5.64635 5.98332 3.38421 8.45509 2.70703C8.70272 2.09707 9.30116 1.667 10 1.66699ZM8.8213 15.833C8.99289 16.3185 9.45575 16.667 10 16.667C10.5443 16.667 11.0071 16.3185 11.1787 15.833H8.8213Z`,
        fill: `currentColor`,
        fillOpacity: 0.87
      })),
      (Si ||= G.createElement(`circle`, {
        cx: 16,
        cy: 4,
        r: 3,
        fill: `#D62852`
      }))
    )
  ),
  Ti = (e, t, n) =>
    t || n ? 156 / 16 : e === 0 ? 200 / 16 : (96 + 112 * Math.min(e, 3)) / 16;
function Ei() {
  let e = On(),
    t = O(An(`no`)),
    n = me(Fn({ read: `no` })),
    r = n.data?.pages.flatMap(e => e.items) ?? [],
    i = n.isLoading || t.isLoading,
    a = n.isLoadingError || t.isLoadingError,
    o = n.isError || t.isError;
  return {
    notifications: r.slice(0, 3),
    notificationsCount: t.data ?? 0,
    isLoading: i,
    isLoadingError: a,
    isError: o,
    retry: () => e.notifications.markAsReadOrUnreadNotification()
  };
}
function Di({ notification: e, onPress: t }) {
  let n = jn(),
    r = Pn(),
    i = Ln();
  return (0, K.jsxs)(`div`, {
    className: `not-last:-mb-px flex flex-col gap-2 not-last:border-b border-b-neutral-200 bg-alpha-primary-5 p-4`,
    children: [
      (0, K.jsxs)(`div`, {
        className: `flex items-center justify-between`,
        children: [
          (0, K.jsx)(In, { type: e.type }),
          (0, K.jsx)(P, {
            intent: `secondary`,
            isPending: n.isPending || r.isPending,
            mode: `text`,
            onPress: () => {
              if (e.read) {
                r.mutate({ key: e.key });
                return;
              }
              n.mutate({ key: e.key });
            },
            size: `small`,
            children: e.read ? E`Mark as unread` : E`Mark as read`
          })
        ]
      }),
      (0, K.jsxs)(`div`, {
        className: `flex flex-wrap gap-1`,
        children: [
          (0, K.jsx)(`p`, {
            className: `text-alpha-black-87 text-sm`,
            children: kn(e.type, e.object_id)
          }),
          (0, K.jsx)(Mn, { object_id: e.object_id, onPress: t, type: e.type })
        ]
      }),
      (0, K.jsx)(`p`, {
        className: `text-alpha-black-60 text-xs`,
        children: Nn(e.timestamp, i)
      })
    ]
  });
}
function Oi() {
  let [e, t] = (0, G.useState)(!1),
    n = (0, G.useRef)(null),
    r = d(),
    {
      notifications: i,
      notificationsCount: a,
      isLoading: o,
      isError: s,
      isLoadingError: c,
      retry: l
    } = Ei(),
    [u, f] = (0, G.useState)(() => Ti(i.length, o, s || c));
  (0, G.useEffect)(() => {
    e && f(Ti(i.length, o, s || c));
  }, [e, i.length, o, s, c]);
  let p = () => {
      t(!1), r(`/notifications/`);
    },
    m = a ? a - 3 : 0,
    h = (0, K.jsx)(
      A,
      {
        href: `/notifications/?read=no`,
        onPress: () => t(!1),
        suffix: !1,
        children: E`unread notifications`
      },
      `unread-notifications-link`
    );
  return (0, K.jsxs)(K.Fragment, {
    children: [
      (0, K.jsx)(P, {
        iconLeft:
          i.length > 0
            ? (0, K.jsx)(wi, { className: `text-white` })
            : (0, K.jsx)(Ue, { className: `text-white` }),
        intent: `secondary`,
        mode: `text`,
        onPress: () => t(!0),
        ref: n,
        children: E`Notifications`
      }),
      (0, K.jsx)(Nt, {
        className: `flex w-[34rem] flex-col rounded-lg bg-white shadow-md`,
        isOpen: e,
        onOpenChange: e => t(e),
        placement: `bottom end`,
        style: { height: `min(${u}rem, calc(100vh - 4rem))` },
        triggerRef: n,
        children: (0, K.jsxs)(Ot, {
          "aria-label": `Notifications Dialog`,
          className: `flex h-full flex-col outline-none`,
          children: [
            (0, K.jsxs)(`div`, {
              className: `flex h-14 flex-shrink-0 items-center justify-between border-neutral-200 border-b px-4`,
              children: [
                (0, K.jsxs)(`div`, {
                  className: `flex items-center gap-2 font-bold text-alpha-black-87`,
                  children: [
                    (0, K.jsx)(`span`, { children: E`Notifications` }),
                    a > 0 &&
                      (0, K.jsx)(`div`, {
                        className: `flex min-h-5 min-w-5 items-center justify-center rounded-full bg-primary-700 px-1 font-bold text-[0.625rem] text-white`,
                        children: a
                      })
                  ]
                }),
                (0, K.jsx)(P, {
                  mode: `text`,
                  onPress: p,
                  children: E`View All`
                })
              ]
            }),
            (0, K.jsxs)(`div`, {
              className: `min-h-0 flex-1 overflow-y-auto`,
              children: [
                o &&
                  (0, K.jsxs)(`div`, {
                    className: `flex h-full items-center justify-center gap-1`,
                    children: [
                      (0, K.jsx)(xt, {
                        className: `size-5 text-alpha-black-60`
                      }),
                      (0, K.jsx)(`span`, {
                        className: `font-medium text-alpha-black-60 text-sm`,
                        children: E`Loading...`
                      })
                    ]
                  }),
                (s || c) &&
                  (0, K.jsx)(`div`, {
                    className: `flex h-full items-center justify-center gap-1`,
                    children: (0, K.jsx)(Dn, {
                      error: {
                        message: E`An error occurred while fetching data.`,
                        title: E`Error`
                      },
                      onRetry: async () => l()
                    })
                  }),
                !o &&
                  !s &&
                  i.length === 0 &&
                  (0, K.jsxs)(`div`, {
                    className: `flex h-full flex-col items-center justify-center text-alpha-black-60 text-sm`,
                    children: [
                      (0, K.jsx)(`p`, {
                        className: `font-bold`,
                        children: E`You're all caught up!`
                      }),
                      (0, K.jsx)(`p`, {
                        children: E`There are currently no unread notifications.`
                      })
                    ]
                  }),
                !o &&
                  i.map(e =>
                    (0, K.jsx)(
                      Di,
                      { notification: e, onPress: () => t(!1) },
                      e.key
                    )
                  )
              ]
            }),
            (0, K.jsx)(`div`, {
              className: `flex h-10 flex-shrink-0 items-center justify-center border-t border-t-neutral-200`,
              children: (0, K.jsx)(`p`, {
                className: `text-alpha-black-87 text-xs`,
                children: a !== void 0 && a > 3 && T`You have ${m} more ${h}.`
              })
            })
          ]
        })
      })
    ]
  });
}
var ki = [
  { code: `en`, name: `English` },
  { code: `ja-JP`, name: `日本語` },
  { code: `zh-Hant-TW`, name: `繁體中文` }
];
function Ai() {
  let { i18n: e, t } = k();
  return Sn()
    ? (0, K.jsxs)(Qt, {
        "aria-label": t(`Language`),
        name: `language`,
        onChange: t => {
          e.changeLanguage(t?.toString() ?? `en`);
        },
        value: e.language,
        children: [
          (0, K.jsx)(qt, { icon: (0, K.jsx)(zt, {}), children: t(`Language`) }),
          (0, K.jsx)(bt, {
            items: ki,
            children: e => (0, K.jsx)(Ct, { id: e.code, children: e.name })
          })
        ]
      })
    : null;
}
function ji() {
  let { i18n: e, t } = k();
  return e.language.startsWith(`ja`)
    ? (0, K.jsx)(j, {
        href: `https://portal.productboard.com/gkucbnfn55qecj134iwdfsnn`,
        iconLeft: (0, K.jsx)(_t, {}),
        intent: `secondary`,
        mode: `text`,
        size: `medium`,
        children: t(`Roadmap`)
      })
    : null;
}
function Mi() {
  let { i18n: e, t } = k(),
    n = (0, G.useMemo)(() => e.language.startsWith(`ja`), [e.language]),
    r = (0, G.useMemo)(
      () =>
        n
          ? `https://ja-help.hdeone.com/contact-us`
          : `https://en-help.hdeone.com/contact-us`,
      [n]
    );
  return (0, K.jsxs)(It, {
    children: [
      (0, K.jsx)(qt, { icon: (0, K.jsx)(Pt, {}), children: t(`Support`) }),
      (0, K.jsxs)(Dt, {
        children: [
          (0, K.jsx)(R, {
            href: `https://support.hdeone.com/hc/categories/204651027`,
            iconSuffix: (0, K.jsx)(z, {}),
            rel: `noreferrer`,
            target: `_blank`,
            children: t(`Help Center`)
          }),
          (0, K.jsx)(R, {
            href: r,
            iconSuffix: (0, K.jsx)(z, {}),
            rel: `noreferrer`,
            target: `_blank`,
            children: t(`Contact Us`)
          }),
          n &&
            (0, K.jsx)(R, {
              href: `https://hennge.commmune.com/view/signin`,
              iconSuffix: (0, K.jsx)(z, {}),
              rel: `noreferrer`,
              target: `_blank`,
              children: t(`Community`)
            }),
          (0, K.jsx)(R, {
            href: `https://status.hdeone.com/`,
            iconSuffix: (0, K.jsx)(z, {}),
            rel: `noreferrer`,
            target: `_blank`,
            children: t(`Service Status`)
          })
        ]
      })
    ]
  });
}
function Ni() {
  let { username: e } = W(),
    t = Ee(),
    n = (0, G.useCallback)(async () => {
      if (!e)
        throw Error(`Cannot stop impersonation mode: User is not logged in`);
      if (!t)
        throw Error(`Cannot stop impersonation mode: Access token is not set`);
      await se(), S();
      let n = e.split(`!!`)[1];
      if (n) {
        wn(`${w}/portal/${n}/impersonate/`, t);
        return;
      }
      window.location.href = `${w}/portal/`;
    }, [e, t]);
  return (0, K.jsx)(P, {
    className: `animate-pulse border border-white border-solid font-black uppercase`,
    iconLeft: (0, K.jsx)(Tt, { className: `animate` }),
    intent: `secondary`,
    mode: `text`,
    onPress: n,
    size: `medium`,
    children: `STOP IMPERSONATION MODE`
  });
}
var Pi = H(`menu.show`, !0, void 0, { getOnInit: !0 }),
  Fi = H(`menu.system`, !0, void 0, { getOnInit: !0 }),
  Ii = H(`menu.user`, !0, void 0, { getOnInit: !0 }),
  Li = H(`menu.access-control`, !0, void 0, { getOnInit: !0 }),
  Ri = H(`menu.secure-browser`, !0, void 0, { getOnInit: !0 }),
  zi = H(`menu.device-certificates`, !0, void 0, { getOnInit: !0 }),
  Bi = H(`menu.log-management`, !0, void 0, { getOnInit: !0 }),
  Vi = H(`menu.labo`, !0, void 0, { getOnInit: !0 });
function Q(e) {
  switch (e) {
    case `menu.show`:
      return Pi;
    case `menu.system`:
      return Fi;
    case `menu.user`:
      return Ii;
    case `menu.access-control`:
      return Li;
    case `menu.secure-browser`:
      return Ri;
    case `menu.device-certificates`:
      return zi;
    case `menu.log-management`:
      return Bi;
    case `menu.labo`:
      return Vi;
  }
}
var Hi = ({
    icon: e,
    title: t,
    children: n,
    isExpanded: r,
    isHighlighted: i,
    onPress: a
  }) =>
    (0, K.jsxs)(`div`, {
      className: `flex w-[16rem] flex-col first-of-type:mt-3 last-of-type:mb-3`,
      children: [
        (0, K.jsx)(ze, {
          className: N(
            `h-9 py-[0.38rem] pr-4 pl-5 outline-none hover:bg-alpha-black-5 focus-visible:ring-3 focus-visible:ring-primary-600 focus-visible:ring-offset-1`,
            { "bg-alpha-primary-20 hover:bg-alpha-primary-20": i }
          ),
          onPress: a,
          children: (0, K.jsxs)(`div`, {
            className: `flex items-center gap-2 text-alpha-black-60`,
            children: [
              e,
              (0, K.jsx)(`h2`, {
                className: N(
                  `flex-1 text-left font-bold text-sm`,
                  i ? `text-alpha-black-87` : `text-alpha-black-60`
                ),
                children: t
              }),
              (0, K.jsx)(F.div, {
                animate: r ? `down` : `up`,
                initial: !1,
                transition: { ease: `easeInOut` },
                variants: { up: { rotateX: 0 }, down: { rotateX: 180 } },
                children: (0, K.jsx)(Ie, {})
              })
            ]
          })
        }),
        (0, K.jsx)($t, {
          initial: !1,
          children:
            r &&
            (0, K.jsx)(F.div, {
              animate: { opacity: 1, height: `auto` },
              className: `overflow-hidden`,
              exit: { opacity: 0, height: 0 },
              initial: { opacity: 0, height: 0 },
              transition: {
                opacity: { duration: 0.3 },
                height: { duration: 0.3 },
                ease: `easeInOut`
              },
              children: n
            })
        })
      ]
    }),
  Ui = ({
    isActive: e,
    featureStatus: t,
    title: n,
    href: r,
    className: i,
    onPress: a,
    ...o
  }) =>
    (0, K.jsxs)(Qe, {
      ...o,
      className: N(
        `flex h-8 items-center gap-1 text-nowrap py-2 pr-4 pl-[0.62rem] text-alpha-black-60 text-sm leading-8 outline-hidden focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-1`,
        {
          "bg-alpha-primary-20 font-bold text-alpha-black-87 [&>span]:text-alpha-black-87": e,
          "hover:bg-alpha-black-5 [&>span]:text-alpha-black-60": !e
        }
      ),
      href: r,
      onPress: a,
      children: [
        (0, K.jsx)(`div`, {
          className: `w-9 shrink-0`,
          children: t && (0, K.jsx)(Kt, { children: t.toUpperCase() })
        }),
        (0, K.jsx)(`span`, { children: n })
      ]
    }),
  Wi = ({ children: e, className: t, ...n }) =>
    (0, K.jsx)(`nav`, {
      className: N(
        `flex flex-shrink-0 flex-grow-0 flex-col overflow-y-auto overflow-x-hidden border-alpha-black-12 border-r bg-neutral-100 transition-[flex-basis] ease-in-out`,
        t
      ),
      ...n,
      children: e
    }),
  Gi = ({ isExpanded: e, sections: t, onToggleSidebar: n }) => {
    let { t: r } = k();
    return (0, K.jsxs)(Wi, {
      className: e ? `basis-64 cursor-default` : `basis-8 cursor-pointer`,
      onClick: e ? () => {} : n,
      children: [
        (0, K.jsx)(`menu`, {
          className: N(
            `m-0 flex w-full flex-1 flex-col gap-6 overflow-hidden overflow-y-auto p-0 transition ease-in`,
            e ? `opacity-100 duration-500` : `opacity-0 duration-0`
          ),
          children: Object.entries(t)
            .filter(([, e]) => e.isVisible)
            .map(([e, t]) =>
              (0, K.jsx)(
                Hi,
                {
                  icon: t.icon,
                  isExpanded: t.isExpanded,
                  isHighlighted: t.isHighlighted,
                  onPress: t.onToggle,
                  title: t.title,
                  children: t.links
                    .filter(e => e.isVisible)
                    .map(e =>
                      (0, K.jsx)(
                        Ui,
                        {
                          featureStatus: e.featureStatus,
                          href: e.href,
                          isActive: e.isActive,
                          onPress: e.onClick,
                          title: e.title
                        },
                        e.href
                      )
                    )
                },
                e
              )
            )
        }),
        (0, K.jsx)(`div`, {
          className: N(
            `absolute bottom-10 transition-[left]`,
            e ? `left-61` : `left-5`
          ),
          children: (0, K.jsx)(ot, {
            "aria-label": r(
              e ? `Close Main Navigation` : `Open Main Navigation`
            ),
            arrowLeft: e,
            onPress: n
          })
        })
      ]
    });
  },
  Ki = () => {
    let { t: e } = k(),
      { isLoading: t, data: n } = O(_n),
      { pathname: r } = u(),
      i = nn(r),
      a = On();
    if (t || !n)
      return {
        system: [],
        user: [],
        accessControl: [],
        secureBrowser: [],
        certificates: [],
        logManagement: []
      };
    let o =
        n.features.office_365 ||
        n.features.user_provisioning ||
        n.features.hennge_sync,
      s = n.features.public_api
        ? `/api-clients/`
        : `/api-clients/directory-sync-api/`,
      c = n.features.public_api || n.features.legacy_api,
      l = n.features.secure_browser,
      d = n.features.device_certificates,
      f = n.features.tenant_certificates;
    return {
      system: [
        {
          href: `/domain-settings/`,
          title: e(`Domain Settings`),
          isVisible: !0,
          isActive: i.startsWith(`/domain-settings`)
        },
        {
          href: `/verified-domains/`,
          title: e(`Verified Domains`),
          isVisible: !0,
          isActive: i.startsWith(`/verified-domains`)
        },
        {
          href: `/connected-services/`,
          title: e(`Connected Services`),
          isVisible: !0,
          isActive: i.startsWith(`/connected-services`)
        },
        {
          href: `/provisioning-settings/`,
          title: e(`Provisioning Settings`),
          isVisible: o,
          isActive: i.startsWith(`/provisioning-settings`)
        },
        {
          href: s,
          title: e(`API Clients`),
          isVisible: c,
          isActive: i.startsWith(`/api-clients`)
        }
      ],
      user: [
        {
          href: `/users/`,
          title: e(`Users`),
          isVisible: !0,
          isActive: i.startsWith(`/users`)
        },
        {
          href: `/custom-user-attributes/`,
          title: e(`Custom User Attributes`),
          isVisible: !0,
          isActive: i.startsWith(`/custom-user-attributes`)
        }
      ],
      accessControl: [
        {
          href: `/access-policy-groups/`,
          title: e(`Access Policy Groups`),
          isVisible: !0,
          isActive: i.startsWith(`/access-policy-groups`)
        },
        {
          href: `/access-policy-templates`,
          title: e(`Access Policy Templates`),
          isVisible: !0,
          isActive: i.startsWith(`/access-policy-templates`)
        },
        {
          href: `/ip-sets`,
          title: e(`IP Sets`),
          isVisible: !0,
          isActive: i.startsWith(`/ip-sets`)
        }
      ],
      secureBrowser: [
        {
          href: `/secure-browsers/pending-requests/`,
          title: e(`Pending Requests`),
          isVisible: l,
          isActive: i.startsWith(`/secure-browsers/pending-requests`)
        },
        {
          href: `/secure-browsers/devices/`,
          title: e(`Devices`),
          isVisible: l,
          isActive: i.startsWith(`/secure-browsers/devices`)
        },
        {
          href: `/browser-policy-groups/`,
          title: e(`Browser Policy Groups`),
          isVisible: l,
          isActive: i.startsWith(`/browser-policy-groups`)
        }
      ],
      certificates: [
        {
          href: `/certificates/`,
          title: e(`Device Certificates`, { context: `side_navigation` }),
          isVisible: d,
          isActive:
            i.startsWith(`/certificates`) &&
            i !== `/certificates/operation-results/`
        },
        {
          href: `/tenant-certificates/`,
          title: e(`Tenant Certificates`),
          isVisible: f,
          isActive: i.startsWith(`/tenant-certificates`)
        }
      ],
      logManagement: [
        {
          href: `/access-logs/`,
          title: e(`Access Logs`),
          isVisible: !0,
          isActive: i.startsWith(`/access-logs`)
        },
        {
          href: `/user-operation-logs/`,
          title: e(`User Operation Logs`),
          isVisible: !0,
          isActive: i.startsWith(`/user-operation-logs`),
          onClick: () => a.userOperationLogs.refreshedUserOperationLogs()
        },
        {
          href: `/admin-operation-logs/`,
          title: e(`Admin Operation Logs`),
          isVisible: !0,
          isActive: i.startsWith(`/admin-operation-logs`),
          onClick: () => a.adminOperationLogs.refreshedAdminOperationLogs()
        },
        {
          href: `/sync-logs/`,
          title: e(`Sync Logs`),
          isVisible: !0,
          isActive: i.startsWith(`/sync-logs`),
          onClick: () => {
            a.syncLogs.refreshedSyncLogs();
          }
        },
        {
          href: `/batch-registration-logs/`,
          title: e(`Batch Registration Logs`),
          isVisible: !0,
          isActive: i.startsWith(`/batch-registration-logs`)
        },
        {
          href: `/secure-browsers/request-history/`,
          title: e(`Secure Browser Requests`),
          isVisible: l,
          isActive: i.startsWith(`/secure-browsers/request-history`)
        },
        {
          href: `/certificates/operation-results/`,
          title: e(`Device Cert Operations`),
          isVisible: d,
          isActive: i.startsWith(`/certificates/operation-results`)
        }
      ]
    };
  },
  $ = (e, t, n) => e.some(({ href: e }) => e === nn(t)) && !n,
  qi = () => {
    let e = O(_n),
      { t } = k(),
      n = Ki(),
      { pathname: r } = u(),
      [i, a] = U(Q(`menu.system`)),
      [o, s] = U(Q(`menu.user`)),
      [c, l] = U(Q(`menu.access-control`)),
      [d, f] = U(Q(`menu.secure-browser`)),
      [p, m] = U(Q(`menu.device-certificates`)),
      [h, g] = U(Q(`menu.log-management`)),
      _ = $(n.system, r, i),
      ee = $(n.user, r, o),
      v = $(n.accessControl, r, c),
      y = $(n.secureBrowser, r, d),
      b = $(n.certificates, r, p),
      x = $(n.logManagement, r, h);
    if (e.isLoading || !e.data) return {};
    let S = e.data.features.secure_browser,
      C = e.data.features.device_certificates;
    return {
      system: {
        isVisible: !0,
        title: t(`System`),
        icon: (0, K.jsx)(Vt, { className: `size-5` }),
        isExpanded: i,
        isHighlighted: _,
        links: n.system,
        onToggle: () => {
          a(!i);
        }
      },
      user: {
        isVisible: !0,
        title: t(`User`),
        icon: (0, K.jsx)(Ye, { className: `size-5` }),
        isExpanded: o,
        isHighlighted: ee,
        links: n.user,
        onToggle: () => {
          s(!o);
        }
      },
      accessControl: {
        isVisible: !0,
        title: t(`Access Control`),
        icon: (0, K.jsx)(Gt, { className: `size-5` }),
        isExpanded: c,
        isHighlighted: v,
        links: n.accessControl,
        onToggle: () => {
          l(!c);
        }
      },
      secureBrowser: {
        isVisible: S,
        title: t(`Secure Browser`),
        icon: (0, K.jsx)(mt, { className: `size-5` }),
        isExpanded: d,
        isHighlighted: y,
        links: n.secureBrowser,
        onToggle: () => {
          f(!d);
        }
      },
      certificates: {
        isVisible: C,
        title: t(`Certificate`, { context: `side_navigation` }),
        icon: (0, K.jsx)(Mt, { className: `size-5` }),
        isExpanded: p,
        isHighlighted: b,
        links: n.certificates,
        onToggle: () => {
          m(!p);
        }
      },
      logManagement: {
        isVisible: !0,
        title: t(`Log Management`),
        icon: (0, K.jsx)(Zt, { className: `size-5` }),
        isExpanded: h,
        isHighlighted: x,
        links: n.logManagement,
        onToggle: () => {
          g(!h);
        }
      }
    };
  };
function Ji() {
  let e = qi(),
    [t, n] = U(Q(`menu.show`));
  return (0, K.jsx)(Gi, {
    isExpanded: t,
    onToggleSidebar: () => n(!t),
    sections: e
  });
}
function Yi() {
  let { isAuthenticated: e, impersonates: t } = W();
  return e
    ? t
      ? (0, K.jsxs)(K.Fragment, {
          children: [
            (0, K.jsx)(`div`, { children: t }),
            (0, K.jsx)(Ni, {}),
            (0, K.jsx)($r, {})
          ]
        })
      : (0, K.jsxs)(K.Fragment, {
          children: [
            (0, K.jsx)(ji, {}),
            (0, K.jsx)(bi, {}),
            (0, K.jsx)(Mi, {}),
            (0, K.jsx)(Oi, {}),
            (0, K.jsx)(Ai, {}),
            (0, K.jsx)($r, {})
          ]
        })
    : null;
}
var Xi = (0, G.forwardRef)(
  ({ children: e, className: t, subHeader: n, sidebar: r = !0 }, i) => {
    let a = (0, G.useId)(),
      { domain: o, impersonates: s } = W();
    return (0, K.jsx)(yt, {
      actions: (0, K.jsx)(Yi, {}),
      buildVersion: ne,
      className: N({ "bg-[red]": !!s }),
      companyLogo: (0, K.jsx)(Jt, {
        height: 14,
        id: `${a}-company-logo`,
        suppressHydrationWarning: !0,
        width: 125
      }),
      productLogo: (0, K.jsx)(at, {
        height: 24,
        id: `${a}-product-logo`,
        suppressHydrationWarning: !0,
        width: 135
      }),
      tenant: o,
      children: (0, K.jsxs)(`div`, {
        className: `flex h-screen flex-col`,
        children: [
          (0, K.jsx)(Xt, {}),
          n,
          (0, K.jsxs)(`div`, {
            className: `flex flex-1 basis-auto overflow-auto`,
            children: [
              r && (0, K.jsx)(Ji, {}),
              (0, K.jsx)(`main`, {
                className: N(
                  `flex flex-1 basis-auto flex-col overflow-auto`,
                  t
                ),
                ref: i,
                children: e
              })
            ]
          })
        ]
      })
    });
  }
);
function Zi() {
  let { data: e } = O(vn);
  return e
    ? e.features.experiments.includes(`hennge-email-archive-v1-banner`)
    : !1;
}
function Qi() {
  let { t: e } = k(),
    { username: t } = W(),
    n = !!O(Rn(t)).data?.multi_factor_authentication,
    r = Zi();
  return (0, G.useMemo)(
    () => [
      ...(r
        ? [
            {
              title: e(
                `[Notice] For customers using HENNGE Email Archive (Classic version)`
              ),
              description: (0, K.jsxs)(K.Fragment, {
                children: [
                  (0, K.jsxs)(`p`, {
                    className: `whitespace-pre-wrap`,
                    children: [
                      e(
                        `HENNGE Email Archive Classic version will be discontinued on September 30, 2026. Please migrate to the Modern version to continue using the service.`
                      ),
                      ` `,
                      (0, K.jsx)(A, {
                        href: `https://support.hdeone.com/hc/articles/56943379626521`,
                        target: `_blank`,
                        children: e(`See details`)
                      })
                    ]
                  }),
                  (0, K.jsx)(Ae, {
                    components: {
                      supportEmail: (0, K.jsx)(A, {
                        href: `mailto:${e(
                          `nobita_v2_migration_support_email_address`
                        )}`,
                        suffix: !1,
                        underline: !0
                      })
                    },
                    i18nKey: `If you have any questions, please contact <supportEmail>{{supportEmailAddress}}</supportEmail> with your service number.`,
                    parent: `p`,
                    values: {
                      supportEmailAddress: e(
                        `nobita_v2_migration_support_email_address`
                      )
                    }
                  })
                ]
              })
            }
          ]
        : []),
      ...(n
        ? []
        : [
            {
              title: e(`Please set up your OTP by the end of November 2026.`),
              description: (0, K.jsx)(Ae, {
                components: {
                  helpCenter: (0, K.jsx)(A, {
                    href: `https://support.hdeone.com/hc/articles/56487520330265`,
                    target: `_blank`
                  })
                },
                i18nKey: `Starting in December, administrators will be required to enter an OTP when logging in. Please check the <helpCenter>Help Center</helpCenter> for details.`,
                parent: `p`
              }),
              button: (0, K.jsx)(j, {
                href: `/users/${t}/edit/#otp`,
                onClick: () => {
                  x(`mfa_encouragement_banner_action_clicked`, null);
                },
                children: e(`Set up OTP`, {
                  context: `banner.mfa_encouragement.action`
                })
              })
            }
          ])
    ],
    [n, r, e, t]
  );
}
function $i() {
  let [e, t] = (0, G.useState)(1),
    n = Qi();
  (0, G.useEffect)(() => {
    t(e => Math.min(e, n.length));
  }, [n.length]);
  let r = n[e - 1];
  return r
    ? (0, K.jsx)(Lt, {
        actionButtons: r.button,
        currentStep: e,
        hasCloseButton: !1,
        hasStepper: n.length > 1,
        headerTitle: r.title,
        intent: `warning`,
        onStepperNavigate: n => t(e + (n === `next` ? 1 : -1)),
        role: `status`,
        totalSteps: n.length,
        variant: `large`,
        children: r.description
      })
    : null;
}
function ea() {
  return (0, K.jsx)(G.StrictMode, {
    children: (0, K.jsx)(Xi, {
      subHeader: (0, K.jsx)($i, {}),
      children: (0, K.jsx)(h, {})
    })
  });
}
function ta({ children: e }) {
  let { t, i18n: n } = k();
  return (0, K.jsxs)(`html`, {
    className: `h-full`,
    "data-theme": `identity`,
    lang: n.language,
    suppressHydrationWarning: !0,
    children: [
      (0, K.jsxs)(`head`, {
        children: [
          (0, K.jsx)(`meta`, { charSet: `utf-8` }),
          (0, K.jsx)(`meta`, { content: `no-referrer`, name: `referrer` }),
          (0, K.jsx)(`title`, {
            suppressHydrationWarning: !0,
            children: t(`HENNGE One Access Control Administration`)
          }),
          (0, K.jsx)(`link`, {
            href: `/favicon.svg`,
            rel: `icon`,
            type: `image/svg+xml`
          }),
          (0, K.jsx)(`meta`, { content: `#000000`, name: `theme-color` }),
          (0, K.jsx)(`meta`, {
            content: `width=device-width, initial-scale=1, shrink-to-fit=no`,
            name: `viewport`
          }),
          (0, K.jsx)(`meta`, { content: `noindex, nofollow`, name: `robots` }),
          (0, K.jsx)(m, {}),
          (0, K.jsx)(ee, {})
        ]
      }),
      (0, K.jsxs)(`body`, {
        className: `min-h-full`,
        suppressHydrationWarning: !0,
        children: [
          (0, K.jsx)(`noscript`, {
            children: `JavaScript is required for this application. このウェブサイトではJavaScriptが必要です。該應用程式需要JavaScript。`
          }),
          e,
          (0, K.jsx)(_, {}),
          (0, K.jsx)(g, {}),
          (0, K.jsx)(`div`, { className: `fixed z-999999`, id: `portal` })
        ]
      })
    ]
  });
}
var na = async ({ request: e }) => (await Ir(e), null),
  ra = () => !1,
  ia = a(function() {
    wr();
    let e = u();
    return (
      (0, G.useEffect)(() => {
        typeof window > `u` ||
          b(`${window.location.origin}${e.pathname}${e.search}`);
      }, [e.pathname, e.search]),
      oe()
        ? null
        : (0, K.jsxs)(pe, {
            client: D,
            children: [
              (0, K.jsxs)(Br, {
                children: [
                  (0, K.jsx)(br, {
                    buttonPosition: `top-left`,
                    initialIsOpen: !1
                  }),
                  (0, K.jsx)(en, {})
                ]
              }),
              (0, K.jsx)(Rr, {}),
              (0, K.jsx)(Dr, {
                children: (0, K.jsx)(Fr, { children: (0, K.jsx)(ea, {}) })
              })
            ]
          })
    );
  }),
  aa = l(function() {
    let { showProgressBar: e, hideProgressBar: t } = Cr();
    return (
      (0, G.useEffect)(
        () => (
          e(),
          () => {
            t();
          }
        ),
        [e, t]
      ),
      (0, K.jsx)(q, { children: (0, K.jsx)(Nr, {}) })
    );
  }),
  oa = p(function() {
    let e = f(),
      { hideProgressBar: t } = Cr(),
      { t: r } = k(),
      i = o(e) && e.status === 404;
    (0, G.useEffect)(() => {
      t();
    }, [t]);
    let a = (0, G.useMemo)(() => `/?t=${Date.now()}`, []),
      s = (0, G.useMemo)(() => Se(e) || Oe(e), [e]);
    return (
      (0, G.useEffect)(() => {
        if (!(typeof window > `u`)) {
          if (s) {
            window.location.href = a;
            return;
          }
          i || De(e) || (console.error(e), n(e));
        }
      }, [e, s, a, i]),
      s
        ? null
        : i
        ? (0, K.jsx)(q, { children: (0, K.jsx)(rn, {}) })
        : (0, K.jsx)(q, {
            children: (0, K.jsx)(`div`, {
              className: `flex flex-1 items-center justify-center`,
              children: (0, K.jsxs)(L, {
                image: (0, K.jsx)(Ve, {}),
                primaryMessage: r(`We are sorry...`),
                secondaryMessage: r(`An unexpected error occurred.`),
                children: [
                  (0, K.jsx)(`div`, {
                    children: (0, K.jsxs)(Ae, {
                      t: r,
                      children: [
                        `Please check that you are using a browser that is`,
                        ` `,
                        (0, K.jsx)(
                          A,
                          {
                            href: `https://support.hdeone.com/hc/articles/360004121574`,
                            target: `_blank`,
                            children: `supported`
                          },
                          `browser-support-redirect`
                        ),
                        ` `,
                        `and up-to-date.`
                      ]
                    })
                  }),
                  (0, K.jsx)(`div`, {
                    children: r(
                      `An error report has been sent to the development team - if you need immediate assistance, please contact HENNGE support.`
                    )
                  }),
                  (0, K.jsx)(P, {
                    onPress: () => {
                      window.location.href = a;
                    },
                    size: `large`,
                    children: r(`Return to Top`)
                  })
                ]
              })
            })
          })
    );
  });
export {
  oa as ErrorBoundary,
  aa as HydrateFallback,
  ta as Layout,
  na as clientLoader,
  ia as default,
  ra as shouldRevalidate
};
//# sourceMappingURL=root-BVyoV4Mm.js.map
