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
      (e._sentryDebugIds[t] = `59da3fe2-c731-4784-b592-5e8f43d6b8f7`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-59da3fe2-c731-4784-b592-5e8f43d6b8f7`));
  } catch {}
})();
import { t as e } from "./jsx-runtime-BZnDYRMH.js";
import { Ei as t, tr as n } from "./dist-B5LuDwkC.js";
var r = e();
function i({ children: e, isDisabled: i }) {
  return (0, r.jsx)(n.Provider, {
    value: { isDisabled: i },
    children: (0, r.jsx)(t.Provider, { value: { isDisabled: i }, children: e })
  });
}
export { i as t };
//# sourceMappingURL=DisableAllFormControls-C5kJKyG7.js.map
