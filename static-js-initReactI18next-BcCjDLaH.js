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
      (e._sentryDebugIds[t] = `efb53909-7014-4f4b-9a7f-c14a1ec465af`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-efb53909-7014-4f4b-9a7f-c14a1ec465af`));
  } catch {}
})();
var e = /&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g,
  t = {
    "&amp;": `&`,
    "&#38;": `&`,
    "&lt;": `<`,
    "&#60;": `<`,
    "&gt;": `>`,
    "&#62;": `>`,
    "&apos;": `'`,
    "&#39;": `'`,
    "&quot;": `"`,
    "&#34;": `"`,
    "&nbsp;": ` `,
    "&#160;": ` `,
    "&copy;": `©`,
    "&#169;": `©`,
    "&reg;": `®`,
    "&#174;": `®`,
    "&hellip;": `…`,
    "&#8230;": `…`,
    "&#x2F;": `/`,
    "&#47;": `/`
  },
  n = e => t[e],
  r = t => t.replace(e, n),
  i = {
    bindI18n: `languageChanged`,
    bindI18nStore: ``,
    transEmptyNodeValue: ``,
    transSupportBasicHtmlNodes: !0,
    transWrapTextNodes: ``,
    transKeepBasicHtmlNodesFor: [`br`, `strong`, `i`, `p`],
    useSuspense: !0,
    unescape: r,
    transDefaultProps: void 0
  },
  a = (e = {}) => {
    i = { ...i, ...e };
  },
  o = () => i,
  s,
  c = e => {
    s = e;
  },
  l = () => s,
  u = {
    type: `3rdParty`,
    init(e) {
      a(e.options.react), c(e);
    }
  };
export { r as i, l as n, o as r, u as t };
//# sourceMappingURL=initReactI18next-BcCjDLaH.js.map
