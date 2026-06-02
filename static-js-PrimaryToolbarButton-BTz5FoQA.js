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
      (e._sentryDebugIds[t] = `586abc4b-3578-408e-b9c2-889783f68acc`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-586abc4b-3578-408e-b9c2-889783f68acc`));
  } catch {}
})();
import { a as e } from "./chunk-lcI27LjF.js";
import { t } from "./react-CLbAVnEV.js";
import { t as n } from "./jsx-runtime-BZnDYRMH.js";
import { Dt as r, Mt as i, Ot as a } from "./dist-B5LuDwkC.js";
var o = e(t(), 1),
  s = n(),
  c = (0,
  o.forwardRef)(
    ({ className: e, intent: t = `secondary`, children: n, ...r }, o) =>
      (0, s.jsx)(a, {
        className: i(`h-10`, e),
        intent: t,
        ref: o,
        ...r,
        children: n
      })
  ),
  l = (0,
  o.forwardRef)(
    ({ className: e, intent: t = `secondary`, children: n, ...a }, o) =>
      (0, s.jsx)(r, {
        className: i(`h-10`, e),
        intent: t,
        ref: o,
        ...a,
        children: n
      })
  );
export { l as n, c as t };
//# sourceMappingURL=PrimaryToolbarButton-BTz5FoQA.js.map
