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
      (e._sentryDebugIds[t] = `a1fbd37b-ebfd-4e56-8083-e316d054cb19`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-a1fbd37b-ebfd-4e56-8083-e316d054cb19`));
  } catch {}
})();
import { N as e } from "./chunk-4N6VE7H7-By1FhTl1.js";
import { t } from "./jsx-runtime-BZnDYRMH.js";
import { t as n } from "./useTranslation-CIKgo6Um.js";
import { Dt as r, Ft as i, kt as a } from "./dist-B5LuDwkC.js";
import { t as o } from "./ensureAbsolutePath-DoRxT43s.js";
var s = t(),
  c = [
    {
      new: `/labo/not-found-relocated/`,
      previous: `/labo/not-found-relocated/`
    }
  ];
function l() {
  let { pathname: t } = e(),
    { t: l } = n(),
    u = c.find(e => e.previous === o(t)),
    d = l(u ? `Page Moved` : `Page Not Found`),
    f = l(
      u
        ? `To proceed, please click the button below and update your bookmarks.`
        : `Please check the URL for errors or return to the top page.`
    ),
    p = u ? u.new : `/`,
    m = l(u ? `View New Page` : `Return to Top`);
  return (0, s.jsx)(`div`, {
    className: `flex flex-1 items-center justify-center`,
    children: (0, s.jsx)(a, {
      image: (0, s.jsx)(i, {}),
      primaryMessage: d,
      secondaryMessage: f,
      children: (0, s.jsx)(r, { href: p, size: `large`, children: m })
    })
  });
}
export { l as t };
//# sourceMappingURL=NotFoundErrorPage-BHhaSFII.js.map
