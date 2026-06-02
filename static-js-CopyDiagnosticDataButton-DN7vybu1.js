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
      (e._sentryDebugIds[t] = `d47f6ecb-4948-49c8-8bc2-1dda88319112`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-d47f6ecb-4948-49c8-8bc2-1dda88319112`));
  } catch {}
})();
import { a as e } from "./chunk-lcI27LjF.js";
import { t } from "./react-CLbAVnEV.js";
import { r as n } from "./ttag.esm.min-D4iy0mRP.js";
import { t as r } from "./jsx-runtime-BZnDYRMH.js";
import { Mn as i, Ot as a, bt as o, xt as s } from "./dist-B5LuDwkC.js";
import { n as c } from "./objectHelper-D0YaWTH9.js";
import { n as l } from "./utilityHelper-TiqLMFjA.js";
var u = e(t(), 1),
  d = r(),
  f = `=== HAC Diagnostic Data ===`;
function p({ error: e }) {
  let t = (0, u.useRef)(null),
    [r, p] = (0, u.useState)(!1),
    m = `${f}\n${l(c(e))}\n${f}`;
  return (0, d.jsxs)(s, {
    isOpen: r,
    children: [
      (0, d.jsx)(a, {
        iconLeft: (0, d.jsx)(i, {}),
        intent: `primary`,
        mode: `text`,
        onBlur: () => {
          p(!1);
        },
        onPress: () => {
          p(!0),
            t.current && clearTimeout(t.current),
            (t.current = setTimeout(() => p(!1), 1e3)),
            navigator.clipboard.writeText(m);
        },
        size: `small`,
        children: n`Copy Diagnostic Data`
      }),
      (0, d.jsx)(o, { children: n`Copied` })
    ]
  });
}
export { p as t };
//# sourceMappingURL=CopyDiagnosticDataButton-DN7vybu1.js.map
