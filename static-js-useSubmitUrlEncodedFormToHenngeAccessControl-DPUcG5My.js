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
      (e._sentryDebugIds[t] = `2b7fc002-6328-4c46-8b6b-cc973a14c95d`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-2b7fc002-6328-4c46-8b6b-cc973a14c95d`));
  } catch {}
})();
import { a as e } from "./chunk-lcI27LjF.js";
import { t } from "./react-CLbAVnEV.js";
import { r as n } from "./const-CEI1nPIs.js";
import { r } from "./tokenStore-BUpPoURu.js";
var i = e(t(), 1);
function a(e, t) {
  let n = document.createElement(`form`);
  (n.style.display = `none`), (n.action = e), (n.method = `POST`);
  let r = document.createElement(`input`);
  (r.type = `hidden`),
    (r.name = `token`),
    (r.value = t),
    n.appendChild(r),
    document.body.appendChild(n),
    n.submit(),
    document.body.removeChild(n);
}
var o = 20250527,
  s = {
    20241126: `20241126`,
    20250527: `20250527`,
    preview: `20250527`,
    "next-version": `next-version`
  };
function c(e, t) {
  return e.replace(/\{([^}]+)\}/g, (e, n) => {
    let r = t[n];
    if (!r) throw Error(`Path parameter ${n} is required`);
    return r;
  });
}
function l(e, t) {
  let l = r(),
    u = s[t ?? o];
  return (0, i.useCallback)(
    t => {
      let { searchParams: r, pathParams: i } = t ?? {},
        o = i ? c(e, i) : String(e);
      a(new URL(`/${u}${o}?${r ? r.toString() : ``}`, n).toString(), l);
    },
    [l, e, u]
  );
}
export { a as n, l as t };
//# sourceMappingURL=useSubmitUrlEncodedFormToHenngeAccessControl-DPUcG5My.js.map
