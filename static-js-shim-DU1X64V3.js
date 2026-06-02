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
      (e._sentryDebugIds[t] = `0f9a410f-3041-428b-8bbf-a6e06278f6bd`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-0f9a410f-3041-428b-8bbf-a6e06278f6bd`));
  } catch {}
})();
import { t as e } from "./chunk-lcI27LjF.js";
import { t } from "./react-CLbAVnEV.js";
var n = e(e => {
    var n = t();
    function r(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var i = typeof Object.is == `function` ? Object.is : r,
      a = n.useState,
      o = n.useEffect,
      s = n.useLayoutEffect,
      c = n.useDebugValue;
    function l(e, t) {
      var n = t(),
        r = a({ inst: { value: n, getSnapshot: t } }),
        i = r[0].inst,
        l = r[1];
      return (
        s(
          function() {
            (i.value = n), (i.getSnapshot = t), u(i) && l({ inst: i });
          },
          [e, n, t]
        ),
        o(
          function() {
            return (
              u(i) && l({ inst: i }),
              e(function() {
                u(i) && l({ inst: i });
              })
            );
          },
          [e]
        ),
        c(n),
        n
      );
    }
    function u(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !i(e, n);
      } catch {
        return !0;
      }
    }
    function d(e, t) {
      return t();
    }
    var f =
      typeof window > `u` ||
      window.document === void 0 ||
      window.document.createElement === void 0
        ? d
        : l;
    e.useSyncExternalStore =
      n.useSyncExternalStore === void 0 ? f : n.useSyncExternalStore;
  }),
  r = e((e, t) => {
    t.exports = n();
  });
export { r as t };
//# sourceMappingURL=shim-DU1X64V3.js.map
