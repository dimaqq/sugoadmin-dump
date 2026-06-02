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
      (e._sentryDebugIds[t] = `af299a34-bfc6-410f-9192-4bbe91f1af62`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-af299a34-bfc6-410f-9192-4bbe91f1af62`));
  } catch {}
})();
import { a as e } from "./chunk-lcI27LjF.js";
import { t } from "./react-CLbAVnEV.js";
import { a as n } from "./useSelector-BHGd-NLI.js";
import { t as r } from "./jsx-runtime-BZnDYRMH.js";
import { t as i } from "./useTranslation-CIKgo6Um.js";
import {
  Di as a,
  Mt as o,
  Ot as s,
  gi as c,
  ir as l,
  lr as u,
  n as d,
  rr as f
} from "./dist-B5LuDwkC.js";
var p = e(t(), 1),
  m = r(),
  h = new c(2001, 9, 10),
  g = new c(2286, 11, 20);
function _({
  value: e,
  onChange: t,
  className: n,
  minValue: r,
  maxValue: c,
  clearable: _ = !0
}) {
  let { i18n: v, t: y } = i(),
    [b, x] = (0, p.useState)(!1),
    S = `dd/mm/yyyy`;
  return (
    e &&
      (S = `${e.day.toString().padStart(2, `0`)}/${e.month
        .toString()
        .padStart(2, `0`)}/${e.year}`),
    (0, m.jsxs)(f, {
      isOpen: b,
      onOpenChange: x,
      children: [
        (0, m.jsx)(a, {
          className: o(
            `group/datepicker flex h-full items-center overflow-hidden px-2.5 outline-hidden transition`,
            n
          ),
          children: (0, m.jsx)(`div`, {
            className: o(
              `text-ellipsis whitespace-nowrap px-0.5 transition group-focus-visible/datepicker:bg-primary-100 group-pressed/datepicker:bg-primary-100`,
              e ? `text-alpha-black-87` : `text-alpha-black-60`
            ),
            children: S
          })
        }),
        (0, m.jsx)(u, {
          children: (0, m.jsxs)(l, {
            className: `flex flex-col items-end rounded-lg border border-neutral-50 bg-white shadow-alpha-black-12 shadow-lg outline-hidden`,
            children: [
              (0, m.jsx)(d, {
                className: `border-transparent shadow-transparent`,
                lang: v.language,
                maxValue: c ?? g,
                minValue: r ?? h,
                onChange: e => {
                  t?.(e), x(!1);
                },
                value: e
              }),
              _ &&
                e &&
                (0, m.jsx)(`div`, {
                  className: `px-6 pb-4`,
                  children: (0, m.jsx)(s, {
                    mode: `text`,
                    onPress: () => {
                      t?.(null), x(!1);
                    },
                    children: y(`Clear`)
                  })
                })
            ]
          })
        })
      ]
    })
  );
}
var v = n([
    `7d`,
    `this-month`,
    `last-month`,
    `this-year`,
    `last-year`,
    `1m`,
    `3m`,
    `6m`,
    `1y`,
    `custom`,
    `all`
  ]),
  y = (e, t) => {
    switch (e) {
      case `all`:
        return [h, t];
      case `this-month`:
        return [t.set({ day: 1 }), t.set({ day: 1e3 })];
      case `last-month`: {
        let e = t.add({ months: -1 });
        return [e.set({ day: 1 }), e.set({ day: 1e3 })];
      }
      case `this-year`:
        return [t.set({ month: 1, day: 1 }), t.set({ month: 12, day: 31 })];
      case `last-year`: {
        let e = t.add({ years: -1 });
        return [e.set({ month: 1, day: 1 }), e.set({ month: 12, day: 31 })];
      }
      case `1m`:
        return [t.add({ days: -29 }), t];
      case `3m`:
        return [t.add({ days: -89 }), t];
      case `6m`:
        return [t.add({ months: -6 }), t];
      case `1y`:
        return [t.add({ years: -1 }), t];
      default:
        return [t.add({ days: -6 }), t];
    }
  },
  b = e => v.safeParse(e).success;
export { h as i, b as n, _ as r, y as t };
//# sourceMappingURL=DoubleDatePickerPreset-DGkEU2IL.js.map
