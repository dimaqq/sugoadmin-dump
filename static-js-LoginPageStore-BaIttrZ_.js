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
      (e._sentryDebugIds[t] = `add9baa3-c2f7-41fe-b307-927c1bf7842b`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-add9baa3-c2f7-41fe-b307-927c1bf7842b`));
  } catch {}
})();
import { n as e, t } from "./useSelector-BHGd-NLI.js";
var n = e({ title: ``, description: ``, domain: `` });
function r() {
  return t(n, e => e.title);
}
function i() {
  return t(n, e => e.description);
}
function a() {
  return t(n, e => e.domain);
}
function o(e) {
  n.setState(t => ({ ...t, title: e }));
}
function s(e) {
  n.setState(t => ({ ...t, description: e }));
}
function c(e) {
  n.setState(t => ({ ...t, domain: e }));
}
function l() {
  n.setState(() => ({ title: ``, description: ``, domain: `` }));
}
export { o as a, r as c, c as i, l as n, i as o, s as r, a as s, n as t };
//# sourceMappingURL=LoginPageStore-BaIttrZ_.js.map
