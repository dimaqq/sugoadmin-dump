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
      (e._sentryDebugIds[t] = `6ebbad6b-0208-48ae-80ed-43c76094829c`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-6ebbad6b-0208-48ae-80ed-43c76094829c`));
  } catch {}
})();
import { U as e } from "./chunk-4N6VE7H7-By1FhTl1.js";
import { o as t, t as n } from "./ttag.esm.min-D4iy0mRP.js";
var r = {
    "ja-JP": { main: () => e(() => import(`./ja-JP-CkNQccmA.js`), []) },
    "en-US": { main: () => e(() => import(`./en-US-CYfwcELe.js`), []) },
    "zh-TW": { main: () => e(() => import(`./zh-TW-BAndNyyT.js`), []) }
  },
  i = new Map([
    [`ja`, `ja-JP`],
    [`en`, `en-US`],
    [`zh`, `zh-TW`]
  ]),
  a = navigator.language.split(`-`)[0],
  o = i.get(a) ?? `ja-JP`;
async function s() {
  let [e] = await Promise.all([r[o].main()]);
  return n(o, e.default), t(o), o;
}
var c = new Intl.Collator(o, {
  sensitivity: `base`,
  caseFirst: `upper`,
  numeric: !0
});
export { s as n, o as r, c as t };
//# sourceMappingURL=i18n-5MIvhYk0.js.map
