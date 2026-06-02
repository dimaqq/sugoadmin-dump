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
      (e._sentryDebugIds[t] = `83d2de7c-d64f-4503-94d2-7362aaa40c8a`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-83d2de7c-d64f-4503-94d2-7362aaa40c8a`));
  } catch {}
})();
import { a as e } from "./chunk-lcI27LjF.js";
import { t } from "./react-CLbAVnEV.js";
import { t as n } from "./jsx-runtime-BZnDYRMH.js";
import { t as r } from "./useTranslation-CIKgo6Um.js";
import { Mt as i, Ot as a, en as o, ot as s } from "./dist-B5LuDwkC.js";
import { t as c } from "./CopyDiagnosticDataButton-DN7vybu1.js";
var l = e(t(), 1),
  u = n();
function d({
  error: e,
  onRetry: t,
  isRetryButtonDisabled: n,
  errorDiagnostic: l,
  className: d,
  hasCloseButton: f = !1,
  children: p,
  ...m
}) {
  let { t: h } = r(),
    g = l != null;
  return e === null
    ? null
    : (0, u.jsx)(s, {
        actionButtons: (0, u.jsxs)(u.Fragment, {
          children: [
            t &&
              (0, u.jsx)(a, {
                "aria-label": h(`Retry`),
                iconLeft: (0, u.jsx)(o, {}),
                intent: `primary`,
                isDisabled: n,
                onPress: async () => await t(e),
                children: h(`Retry`)
              }),
            g && (0, u.jsx)(c, { error: l })
          ]
        }),
        className: i(d),
        hasCloseButton: f,
        headerTitle: e.title,
        intent: `danger`,
        ...m,
        children: e.message
      });
}
var f = (0, l.createContext)({
  error: null,
  setError: () => {},
  clearError: () => {}
});
function p({ children: e }) {
  let [t, n] = (0, l.useState)(null),
    r = (0, l.useCallback)(e => n(e), []),
    i = (0, l.useCallback)(() => n(null), []);
  return (0, u.jsx)(f.Provider, {
    value: { error: t, setError: r, clearError: i },
    children: e
  });
}
var m = () => (0, l.useContext)(f);
function h({ className: e, hasCloseButton: t = !1, ...n }) {
  let { error: r, clearError: a } = m();
  return (0, u.jsx)(d, {
    className: i(e),
    error: r,
    errorDiagnostic: r?.errorDiagnostic,
    hasCloseButton: t,
    onClose: a,
    onRetry: r?.retryAction,
    ...n
  });
}
export { m as i, h as n, p as r, d as t };
//# sourceMappingURL=ErrorBanner-ty8gy83q.js.map
