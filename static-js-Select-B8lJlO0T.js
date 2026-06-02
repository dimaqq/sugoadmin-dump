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
      (e._sentryDebugIds[t] = `1c6b4a84-c5e2-4fe3-b87f-f1cfc9d3d6bc`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-1c6b4a84-c5e2-4fe3-b87f-f1cfc9d3d6bc`));
  } catch {}
})();
import { a as e } from "./chunk-lcI27LjF.js";
import { t } from "./react-CLbAVnEV.js";
import {
  Ca as n,
  Da as r,
  Ea as i,
  Ei as a,
  Fi as o,
  Ia as s,
  Ki as c,
  Lr as l,
  Ma as u,
  Na as d,
  Nr as f,
  Oa as p,
  Pa as m,
  Pr as h,
  Ri as g,
  Ti as _,
  Ui as v,
  Va as y,
  aa as b,
  ai as x,
  ar as S,
  ba as C,
  ci as w,
  cr as T,
  dr as E,
  fr as D,
  gr as O,
  hr as k,
  ia as A,
  ii as j,
  ji as M,
  ka as N,
  ni as P,
  oa as F,
  ri as I,
  si as L,
  ua as R,
  ui as z,
  ur as B,
  yr as V,
  za as H
} from "./dist-B5LuDwkC.js";
import { t as U } from "./intlStrings-CArKcglG.js";
var W = e(t(), 1);
function G(e = {}) {
  let { locale: t } = F();
  return (0, W.useMemo)(() => new Intl.ListFormat(t, e), [t, e]);
}
var K = new WeakMap();
function q(e, t, n) {
  let {
      keyboardDelegate: r,
      isDisabled: i,
      isRequired: a,
      name: o,
      form: c,
      validationBehavior: u = `aria`
    } = e,
    d = f({ usage: `search`, sensitivity: `base` }),
    p = (0, W.useMemo)(() => r || new h(t.collection, t.disabledKeys, n, d), [
      r,
      t.collection,
      t.disabledKeys,
      d,
      n
    ]),
    { menuTriggerProps: m, menuProps: _ } = T(
      { isDisabled: i, type: `listbox` },
      t,
      n
    ),
    v = e => {
      if (t.selectionManager.selectionMode !== `multiple`)
        switch (e.key) {
          case `ArrowLeft`: {
            e.preventDefault();
            let n =
              t.selectedKey == null
                ? p.getFirstKey?.()
                : p.getKeyAbove?.(t.selectedKey);
            n && t.setSelectedKey(n);
            break;
          }
          case `ArrowRight`: {
            e.preventDefault();
            let n =
              t.selectedKey == null
                ? p.getFirstKey?.()
                : p.getKeyBelow?.(t.selectedKey);
            n && t.setSelectedKey(n);
            break;
          }
        }
    },
    { typeSelectProps: b } = l({
      keyboardDelegate: p,
      selectionManager: t.selectionManager,
      onTypeSelect(e) {
        t.setSelectedKey(e);
      }
    }),
    {
      isInvalid: x,
      validationErrors: S,
      validationDetails: w
    } = t.displayValidation,
    {
      labelProps: E,
      fieldProps: D,
      descriptionProps: O,
      errorMessageProps: k
    } = j({
      ...e,
      labelElementType: `span`,
      isInvalid: x,
      errorMessage: e.errorMessage || S
    });
  (b.onKeyDown = b.onKeyDownCapture),
    delete b.onKeyDownCapture,
    t.selectionManager.selectionMode === `multiple` && (b = {});
  let A = g(e, { labelable: !0 }),
    M = s(b, m, D),
    N = H();
  return (
    K.set(t, {
      isDisabled: i,
      isRequired: a,
      name: o,
      form: c,
      validationBehavior: u
    }),
    {
      labelProps: {
        ...E,
        onClick: () => {
          e.isDisabled || (n.current?.focus(), R(`keyboard`));
        }
      },
      triggerProps: s(A, {
        ...M,
        isDisabled: i,
        onKeyDown: y(M.onKeyDown, v, e.onKeyDown),
        onKeyUp: e.onKeyUp,
        "aria-labelledby": [
          N,
          M[`aria-labelledby`],
          M[`aria-label`] && !M[`aria-labelledby`] ? M.id : null
        ]
          .filter(Boolean)
          .join(` `),
        onFocus(n) {
          t.isFocused ||
            (e.onFocus && e.onFocus(n),
            e.onFocusChange && e.onFocusChange(!0),
            t.setFocused(!0));
        },
        onBlur(n) {
          t.isOpen ||
            (e.onBlur && e.onBlur(n),
            e.onFocusChange && e.onFocusChange(!1),
            t.setFocused(!1));
        }
      }),
      valueProps: { id: N },
      menuProps: {
        ..._,
        autoFocus: t.focusStrategy || !0,
        shouldSelectOnPressUp: !0,
        shouldFocusOnHover: !0,
        disallowEmptySelection: !0,
        linkBehavior: `selection`,
        onBlur: n => {
          C(n.currentTarget, n.relatedTarget) ||
            (e.onBlur && e.onBlur(n),
            e.onFocusChange && e.onFocusChange(!1),
            t.setFocused(!1));
        },
        "aria-labelledby": [
          D[`aria-labelledby`],
          M[`aria-label`] && !D[`aria-labelledby`] ? M.id : null
        ]
          .filter(Boolean)
          .join(` `)
      },
      descriptionProps: O,
      errorMessageProps: k,
      isInvalid: x,
      validationErrors: S,
      validationDetails: w,
      hiddenSelectProps: {
        isDisabled: i,
        name: o,
        label: e.label,
        state: t,
        triggerRef: n,
        form: c
      }
    }
  );
}
function J(e, t, r) {
  let i = K.get(t) || {},
    {
      autoComplete: a,
      name: o = i.name,
      form: s = i.form,
      isDisabled: c = i.isDisabled
    } = e,
    { validationBehavior: l, isRequired: u } = i,
    { visuallyHiddenProps: d } = z({
      style: { position: `fixed`, top: 0, left: 0 }
    });
  I(e.selectRef, t.defaultValue, t.setValue),
    P(
      { validationBehavior: l, focus: () => r.current?.focus() },
      t,
      e.selectRef
    );
  let f = t.setValue,
    p = (0, W.useCallback)(
      e => {
        let t = n(e);
        t.multiple
          ? f(Array.from(t.selectedOptions, e => e.value))
          : f(e.currentTarget.value);
      },
      [f]
    );
  return {
    containerProps: {
      ...d,
      "aria-hidden": !0,
      "data-react-aria-prevent-focus": !0,
      "data-a11y-ignore": `aria-hidden-focus`
    },
    inputProps: { style: { display: `none` } },
    selectProps: {
      tabIndex: -1,
      autoComplete: a,
      disabled: c,
      multiple: t.selectionManager.selectionMode === `multiple`,
      required: l === `native` && u,
      name: o,
      form: s,
      value: t.value ?? ``,
      onChange: p,
      onInput: p
    }
  };
}
function Y(e) {
  let {
      state: t,
      triggerRef: n,
      label: r,
      name: i,
      form: a,
      isDisabled: o
    } = e,
    s = (0, W.useRef)(null),
    c = (0, W.useRef)(null),
    { containerProps: l, selectProps: u } = J(
      { ...e, selectRef: t.collection.size <= 300 ? s : c },
      t,
      n
    ),
    d = Array.isArray(t.value) ? t.value : [t.value];
  if (t.collection.size <= 300)
    return W.createElement(
      `div`,
      { ...l, "data-testid": `hidden-select-container` },
      W.createElement(
        `label`,
        null,
        r,
        W.createElement(
          `select`,
          { ...u, ref: s },
          W.createElement(`option`, { value: ``, label: `\xA0` }, `\xA0`),
          [...t.collection.getKeys()].map(e => {
            let n = t.collection.getItem(e);
            if (n && n.type === `item`)
              return W.createElement(
                `option`,
                { key: n.key, value: n.key },
                n.textValue
              );
          }),
          t.collection.size === 0 &&
            i &&
            d.map((e, t) =>
              W.createElement(`option`, { key: t, value: e ?? `` })
            )
        )
      )
    );
  if (i) {
    let { validationBehavior: e } = K.get(t) || {};
    d.length === 0 && (d = [null]);
    let n = d.map((t, n) => {
      let r = {
        type: `hidden`,
        autoComplete: u.autoComplete,
        name: i,
        form: a,
        disabled: o,
        value: t ?? ``
      };
      return e === `native`
        ? W.createElement(`input`, {
            key: n,
            ...r,
            ref: n === 0 ? c : null,
            style: { display: `none` },
            type: `text`,
            required: n === 0 ? u.required : !1,
            onChange: () => {}
          })
        : W.createElement(`input`, { key: n, ...r, ref: n === 0 ? c : null });
    });
    return W.createElement(W.Fragment, null, n);
  }
  return null;
}
function X(e) {
  let {
      selectionMode: t = `single`,
      shouldCloseOnSelect: n = t === `single`
    } = e,
    r = E(e),
    [i, a] = (0, W.useState)(null),
    o = (0, W.useMemo)(
      () =>
        e.defaultValue === void 0
          ? t === `single`
            ? e.defaultSelectedKey ?? null
            : []
          : e.defaultValue,
      [e.defaultValue, e.defaultSelectedKey, t]
    ),
    [s, c] = A(
      (0, W.useMemo)(
        () =>
          e.value === void 0
            ? t === `single`
              ? e.selectedKey
              : void 0
            : e.value,
        [e.value, e.selectedKey, t]
      ),
      o,
      e.onChange
    ),
    l = t === `single` && Array.isArray(s) ? s[0] : s,
    u = n => {
      if (t === `single`) {
        let t = Array.isArray(n) ? n[0] ?? null : n;
        c(t), t !== l && e.onSelectionChange?.(t);
      } else {
        let e = [];
        Array.isArray(n) ? (e = n) : n != null && (e = [n]), c(e);
      }
    },
    d = V({
      ...e,
      selectionMode: t,
      disallowEmptySelection: t === `single`,
      allowDuplicateSelectionEvents: !0,
      selectedKeys: (0, W.useMemo)(() => ee(l), [l]),
      onSelectionChange: e => {
        e !== `all` &&
          (u(t === `single` ? e.values().next().value ?? null : [...e]),
          n && r.close(),
          m.commitValidation());
      }
    }),
    f = d.selectionManager.firstSelectedKey,
    p = (0, W.useMemo)(
      () =>
        [...d.selectionManager.selectedKeys]
          .map(e => d.collection.getItem(e))
          .filter(e => e != null),
      [d.selectionManager.selectedKeys, d.collection]
    ),
    m = L({ ...e, value: Array.isArray(l) && l.length === 0 ? null : l }),
    [h, g] = (0, W.useState)(!1),
    [_] = (0, W.useState)(l);
  return {
    ...m,
    ...d,
    ...r,
    value: l,
    defaultValue: o ?? _,
    setValue: u,
    selectedKey: f,
    setSelectedKey: u,
    selectedItem: p[0] ?? null,
    selectedItems: p,
    defaultSelectedKey:
      e.defaultSelectedKey ?? (e.selectionMode === `single` ? _ : null),
    focusStrategy: i,
    open(t = null) {
      (d.collection.size !== 0 || e.allowsEmptyCollection) && (a(t), r.open());
    },
    toggle(t = null) {
      (d.collection.size !== 0 || e.allowsEmptyCollection) &&
        (a(t), r.toggle());
    },
    isFocused: h,
    setFocused: g
  };
}
function ee(e) {
  if (e !== void 0) return e === null ? [] : Array.isArray(e) ? e : [e];
}
function te(e) {
  return e && e.__esModule ? e.default : e;
}
var Z = (0, W.createContext)(null),
  Q = (0, W.createContext)(null),
  ne = (0, W.forwardRef)(function(e, t) {
    [e, t] = r(e, t, Z);
    let {
        children: n,
        isDisabled: i = !1,
        isInvalid: a = !1,
        isRequired: o = !1
      } = e,
      s = (0, W.useMemo)(
        () =>
          typeof n == `function`
            ? n({
                isOpen: !1,
                isDisabled: i,
                isInvalid: a,
                isRequired: o,
                isFocused: !1,
                isFocusVisible: !1,
                defaultChildren: null
              })
            : n,
        [n, i, a, o]
      );
    return W.createElement(v, { content: s }, n =>
      W.createElement(ie, { props: e, collection: n, selectRef: t })
    );
  }),
  re = [M, a, _];
function ie({ props: e, selectRef: t, collection: n }) {
  let { validationBehavior: r } = m(x) || {},
    c = e.validationBehavior ?? r ?? `native`,
    l = X({ ...e, collection: n, children: void 0, validationBehavior: c }),
    { isFocusVisible: f, focusProps: h } = o({ within: !0 }),
    v = (0, W.useRef)(null),
    [y, b] = N(!e[`aria-label`] && !e[`aria-labelledby`]),
    {
      labelProps: C,
      triggerProps: T,
      valueProps: E,
      menuProps: A,
      descriptionProps: j,
      errorMessageProps: P,
      hiddenSelectProps: F,
      ...I
    } = q({ ...d(e), label: b, validationBehavior: c }, l, v),
    [L, R] = (0, W.useState)(null);
  D({
    ref: v,
    onResize: (0, W.useCallback)(() => {
      v.current && R(v.current.offsetWidth + `px`);
    }, [v])
  });
  let z = (0, W.useMemo)(
      () => ({
        isOpen: l.isOpen,
        isFocused: l.isFocused,
        isFocusVisible: f,
        isDisabled: e.isDisabled || !1,
        isInvalid: I.isInvalid || !1,
        isRequired: e.isRequired || !1
      }),
      [l.isOpen, l.isFocused, f, e.isDisabled, I.isInvalid, e.isRequired]
    ),
    V = p({ ...e, values: z, defaultClassName: `react-aria-Select` }),
    H = g(e, { global: !0 });
  delete H.id;
  let U = (0, W.useRef)(null);
  return W.createElement(
    i,
    {
      values: [
        [Z, e],
        [Q, l],
        [$, E],
        [M, { ...C, ref: y, elementType: `span` }],
        [a, { ...T, ref: v, isPressed: l.isOpen, autoFocus: e.autoFocus }],
        [S, l],
        [
          B,
          {
            trigger: `Select`,
            triggerRef: v,
            scrollRef: U,
            placement: `bottom start`,
            style: { "--trigger-width": L },
            "aria-labelledby": A[`aria-labelledby`],
            clearContexts: re
          }
        ],
        [O, { ...A, ref: U }],
        [k, l],
        [_, { slots: { description: j, errorMessage: P } }],
        [w, I]
      ]
    },
    W.createElement(
      u.div,
      {
        ...s(H, V, h),
        ref: t,
        slot: e.slot || void 0,
        "data-focused": l.isFocused || void 0,
        "data-focus-visible": f || void 0,
        "data-open": l.isOpen || void 0,
        "data-disabled": e.isDisabled || void 0,
        "data-invalid": I.isInvalid || void 0,
        "data-required": e.isRequired || void 0
      },
      V.children,
      W.createElement(Y, { ...F, autoComplete: e.autoComplete })
    )
  );
}
var $ = (0, W.createContext)(null),
  ae = c(function(e, t) {
    [e, t] = r(e, t, $);
    let n = (0, W.useContext)(Q),
      { placeholder: i } = m(Z),
      a = n.selectedItems.map(e => {
        let t = e.props?.children;
        return (
          typeof t == `function` &&
            (t = t({
              isHovered: !1,
              isPressed: !1,
              isSelected: !1,
              isFocused: !1,
              isFocusVisible: !1,
              isDisabled: !1,
              selectionMode: `single`,
              selectionBehavior: `toggle`
            })),
          t
        );
      }),
      o = G(),
      s = (0, W.useMemo)(() => n.selectedItems.map(e => e?.textValue), [
        n.selectedItems
      ]),
      c = n.selectionManager.selectionMode,
      l = (0, W.useMemo)(() => (c === `single` ? s[0] ?? `` : o.format(s)), [
        c,
        o,
        s
      ]),
      d = (0, W.useMemo)(() => {
        if (c === `single`) return a[0];
        let e = o.formatToParts(s);
        if (e.length === 0) return null;
        let t = 0;
        return e.map(e =>
          e.type === `element`
            ? W.createElement(W.Fragment, { key: t }, a[t++])
            : e.value
        );
      }, [c, o, s, a]),
      f = b(te(U), `react-aria-components`),
      h = p({
        ...e,
        defaultChildren: d ?? i ?? f.format(`selectPlaceholder`),
        defaultClassName: `react-aria-SelectValue`,
        values: {
          selectedItem: n.selectedItems[0]?.value ?? null,
          selectedItems: (0, W.useMemo)(
            () => n.selectedItems.map(e => e.value ?? null),
            [n.selectedItems]
          ),
          selectedText: l,
          isPlaceholder: n.selectedItems.length === 0,
          state: n
        }
      }),
      v = g(e, { global: !0 });
    return W.createElement(
      u.span,
      {
        ref: t,
        ...v,
        ...h,
        "data-placeholder": n.selectedItems.length === 0 || void 0
      },
      W.createElement(_.Provider, { value: void 0 }, h.children)
    );
  });
export { ne as n, ae as t };
//# sourceMappingURL=Select-B8lJlO0T.js.map
