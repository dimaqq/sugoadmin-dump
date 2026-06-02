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
      (e._sentryDebugIds[t] = `8702076f-c18b-43f2-ab61-7bca90668c4a`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-8702076f-c18b-43f2-ab61-7bca90668c4a`));
  } catch {}
})();
import { a as e } from "./chunk-lcI27LjF.js";
import { t } from "./react-CLbAVnEV.js";
import { n, t as r } from "./useSelector-BHGd-NLI.js";
import { n as i, t as a } from "./useInfiniteQuery-BNYRayDO.js";
import { p as o } from "./tryCatch-DoneU56x.js";
import { t as s } from "./useQuery-BlJrHIOR.js";
import { xi as c, yi as l } from "./dist-B5LuDwkC.js";
import { t as u } from "./openapi-BoP2ijDa.js";
import { t as d } from "./configurationQueryOptions-D0r2Tb-t.js";
import { t as f } from "./convertCalendarDateToISOStringBeforeMidnight-hVf3QSJ_.js";
import { t as p } from "./stableObjectAssign-ChKI1y2W.js";
import { t as m } from "./DeviceCertificateRequestsQueryInvalidationService-mmzoqyx5.js";
var h = e =>
  i({
    queryKey: [F.deviceCertificatesQueryKey, e],
    initialPageParam: void 0,
    queryFn: async ({ pageParam: t }) => {
      let n = await u[20250527].GET(`/device-certificates/`, {
        params: { query: { ...e, cursor: t } }
      });
      if (!n.data) throw new o(500, `No data returned from the API`, {});
      return n.data;
    },
    getNextPageParam: e => e.cursor
  });
function g(e) {
  return e.renewal.status === `available-with-new-device-identifier`;
}
var _ = (e, t, n) => {
  switch (e) {
    case `all`:
      return { status: [`all`] };
    case `non-downloaded`:
      return {
        status: [`active-reserved-excluding-renewed-and-early-expiration`],
        "importer-downloaded": `no`,
        "has-been-used": `no`,
        "expiring-soon": `no`
      };
    case `downloaded`:
      return {
        status: [`active-reserved-excluding-renewed-and-early-expiration`],
        "importer-downloaded": `yes`,
        "has-been-used": `no`,
        "expiring-soon": `no`
      };
    case `in-use`:
      return t || n
        ? {
            status: [`active`],
            "has-early-expiration": `no`,
            renewed: `no`,
            "expiring-soon": `no`
          }
        : {
            status: [`active`],
            "has-been-used": `yes`,
            "has-early-expiration": `no`,
            renewed: `no`,
            "expiring-soon": `no`
          };
    case `expiring-soon`:
      return {
        status: [`active`],
        "has-early-expiration": `no`,
        "expiring-soon": `yes`,
        renewed: `no`
      };
    case `renewed`:
      return { status: [`active`], renewed: `yes` };
    case `renew-failed`:
      return { status: [`active`], renewed: `failed` };
    case `expired`:
      return { status: [`expired`], renewed: `no` };
    case `revoked`:
      return { status: [`revoked`], renewed: `no` };
    case `set-as-expiring`:
      return {
        status: [`active`],
        "has-early-expiration": `yes`,
        "expiring-soon": `any`,
        renewed: `no`
      };
    default:
      return { status: [`active-and-reserved`], renewed: `no` };
  }
};
function v(e) {
  return e ? e !== `downloaded` && e !== `non-downloaded` : !0;
}
function y(e, t) {
  let n = w();
  n.query = e.get(`query`) ?? ``;
  let r = e.get(`status`);
  (r === `all` ||
    r === `non-downloaded` ||
    r === `downloaded` ||
    r === `in-use` ||
    r === `expiring-soon` ||
    r === `renewed` ||
    r === `renew-failed` ||
    r === `expired` ||
    r === `revoked` ||
    r === `set-as-expiring`) &&
    (n.status = r);
  let i = e.get(`os`);
  (i === `macos` ||
    i === `windows` ||
    i === `ios` ||
    i === `android` ||
    i === `chromebook`) &&
    (n.os = i);
  let a = e.get(`type`);
  (a === `personal` || a === `passwordless` || a === `shared`) && (n.type = a);
  let o = e.get(`renewable`);
  if (
    ((o === `yes` ||
      o === `no` ||
      o === `as-is` ||
      o === `with-new-device-identifier`) &&
      (n.renewable = o),
    v(r))
  ) {
    let r = e.get(`last-used-before`);
    r && (n.lastUsedBefore = c(l(r, t)));
    let i = e.get(`last-used-after`);
    i && (n.lastUsedAfter = c(l(i, t)));
  }
  let s = e.get(`issued-before`);
  s && (n.issuedBefore = c(l(s, t)));
  let u = e.get(`issued-after`);
  u && (n.issuedAfter = c(l(u, t)));
  let d = e.get(`expires-before`);
  d && (n.expiresBefore = c(l(d, t)));
  let f = e.get(`expires-after`);
  return f && (n.expiresAfter = c(l(f, t))), n;
}
function b(e, t) {
  let n = {};
  return (
    e.query && (n.query = e.query),
    e.os !== `all` && (n.os = [e.os]),
    e.type !== `all` && (n.type = [e.type]),
    e.renewable !== `any` && (n.renewable = e.renewable),
    v(e.status) &&
      (e.lastUsedAfter &&
        (n[`last-used-after`] = e.lastUsedAfter.toDate(t).toISOString()),
      e.lastUsedBefore && (n[`last-used-before`] = f(e.lastUsedBefore, t))),
    e.issuedAfter &&
      (n[`issued-after`] = e.issuedAfter.toDate(t).toISOString()),
    e.issuedBefore && (n[`issued-before`] = f(e.issuedBefore, t)),
    e.expiresAfter &&
      (n[`expires-after`] = e.expiresAfter.toDate(t).toISOString()),
    e.expiresBefore && (n[`expires-before`] = f(e.expiresBefore, t)),
    { ...n, ..._(e.status, e.lastUsedAfter, e.lastUsedBefore) }
  );
}
function x(e, t) {
  let n = new URLSearchParams();
  return (
    e.query && n.set(`query`, e.query),
    e.status !== `hidden-revoked-renewed-expired` && n.set(`status`, e.status),
    e.os !== `all` && n.set(`os`, e.os),
    e.type !== `all` && n.set(`type`, e.type),
    e.renewable !== `any` && n.set(`renewable`, e.renewable),
    v(e.status) &&
      (e.lastUsedAfter &&
        n.set(`last-used-after`, e.lastUsedAfter.toDate(t).toISOString()),
      e.lastUsedBefore && n.set(`last-used-before`, f(e.lastUsedBefore, t))),
    e.issuedAfter &&
      n.set(`issued-after`, e.issuedAfter.toDate(t).toISOString()),
    e.issuedBefore && n.set(`issued-before`, f(e.issuedBefore, t)),
    e.expiresAfter &&
      n.set(`expires-after`, e.expiresAfter.toDate(t).toISOString()),
    e.expiresBefore && n.set(`expires-before`, f(e.expiresBefore, t)),
    n
  );
}
function S(e, t) {
  let n = y(e, t);
  E(e => ({ ...e, searchAndFilters: p(e.searchAndFilters, n) }));
}
var C = e(t(), 1);
function w() {
  return {
    query: ``,
    status: `hidden-revoked-renewed-expired`,
    os: `all`,
    type: `all`,
    renewable: `any`,
    lastUsedPreset: `custom`,
    lastUsedAfter: null,
    lastUsedBefore: null,
    issuedAfter: null,
    issuedBefore: null,
    expiresPreset: `custom`,
    expiresAfter: null,
    expiresBefore: null
  };
}
var T = n({ selectedDeviceCertificates: new Set(), searchAndFilters: w() }),
  E = e => T.setState(e),
  D = () => r(T, e => e.selectedDeviceCertificates),
  O = e => {
    T.setState(t => ({ ...t, selectedDeviceCertificates: e }));
  },
  k = () => {
    let e = r(T, e => e.searchAndFilters.query),
      t = r(T, e => e.searchAndFilters.status),
      n = r(T, e => e.searchAndFilters.os),
      i = r(T, e => e.searchAndFilters.type),
      a = r(T, e => e.searchAndFilters.renewable),
      o = r(T, e => e.searchAndFilters.lastUsedPreset),
      s = r(T, e => e.searchAndFilters.lastUsedAfter),
      c = r(T, e => e.searchAndFilters.lastUsedBefore),
      l = r(T, e => e.searchAndFilters.expiresPreset),
      u = r(T, e => e.searchAndFilters.issuedAfter),
      d = r(T, e => e.searchAndFilters.issuedBefore),
      f = r(T, e => e.searchAndFilters.expiresAfter),
      p = r(T, e => e.searchAndFilters.expiresBefore);
    return (0, C.useMemo)(
      () => ({
        query: e,
        status: t,
        os: n,
        type: i,
        renewable: a,
        lastUsedPreset: o,
        lastUsedAfter: s,
        lastUsedBefore: c,
        issuedAfter: u,
        issuedBefore: d,
        expiresPreset: l,
        expiresAfter: f,
        expiresBefore: p
      }),
      [e, t, n, i, a, o, s, c, u, d, l, f, p]
    );
  };
function A() {
  let e = k(),
    t = s(d).data?.settings.timezone ?? `UTC`;
  return (0, C.useMemo)(() => b(e, t), [e, t]);
}
function j() {
  let e = A();
  return (0, C.useMemo)(() => h(e), [e]);
}
function M() {
  let e = w(),
    t = k();
  return (0, C.useMemo)(
    () =>
      Object.entries(t).filter(([t, n]) => {
        let r = e[t];
        return !(
          (t === `status` && n === `hidden-revoked-renewed-expired`) ||
          n === r
        );
      }).length,
    [t, e]
  );
}
function N() {
  let e = D(),
    t = a(j());
  return (0, C.useMemo)(
    () =>
      (t.data?.pages.flatMap(e => e.items) ?? []).filter(t =>
        e.has(t.common_name)
      ),
    [t.data, e]
  );
}
function P() {
  let e = N();
  return (0, C.useMemo)(() => e.filter(e => g(e)), [e]);
}
var F = class e {
  queryClient;
  constructor(e) {
    this.queryClient = e;
  }
  static deviceCertificatesQueryKey = `device-certificates`;
  static deviceCertificateDetailsQueryKey = e => [`device-certificate`, e];
  static deviceCertificatesCountStatisticsQueryKey = [
    `device-certificates-statistics`,
    `certificates-count`
  ];
  static deviceCertificatesEarlyExpirationQuotaCountQueryKey = [
    `device-certificates-statistics`,
    `early-expiration`,
    `quota-count`
  ];
  static deviceCertificatesEarlyExpirationQuotaNextIncreaseQueryKey = [
    `device-certificates-statistics`,
    `early-expiration`,
    `quota-next-increase`
  ];
  static deviceCertificatesEarlyExpirationQuotaRecordQueryKey = [
    `device-certificates`,
    `early-expiration`,
    `quota-record`
  ];
  registerDeviceCertificate() {
    this.queryClient.invalidateQueries({
      queryKey: [e.deviceCertificatesQueryKey]
    }),
      this.queryClient.invalidateQueries({
        queryKey: [e.deviceCertificatesCountStatisticsQueryKey]
      });
  }
  editedDeviceCertificates(t) {
    for (let n of t)
      this.queryClient.invalidateQueries({
        queryKey: e.deviceCertificateDetailsQueryKey(n)
      });
    this.queryClient.invalidateQueries({
      queryKey: [e.deviceCertificatesQueryKey]
    });
  }
  revokedCertificates(t) {
    for (let n of t)
      this.queryClient.removeQueries({
        queryKey: e.deviceCertificateDetailsQueryKey(n)
      });
    this.queryClient.invalidateQueries({
      queryKey: [e.deviceCertificatesQueryKey]
    }),
      this.queryClient.invalidateQueries({
        queryKey: [e.deviceCertificatesCountStatisticsQueryKey]
      }),
      E(e => {
        let n = new Set(e.selectedDeviceCertificates);
        for (let e of t) n.delete(e);
        return { ...e, selectedDeviceCertificates: n };
      });
  }
  setAsExpiringDeviceCertificates(t) {
    this.editedDeviceCertificates(t),
      this.queryClient.invalidateQueries({
        queryKey: [e.deviceCertificatesEarlyExpirationQuotaCountQueryKey]
      }),
      this.queryClient.invalidateQueries({
        queryKey: [e.deviceCertificatesEarlyExpirationQuotaNextIncreaseQueryKey]
      }),
      this.queryClient.invalidateQueries({
        queryKey: e.deviceCertificatesEarlyExpirationQuotaRecordQueryKey
      });
  }
  refetchDeviceCertificates() {
    this.queryClient.invalidateQueries({
      queryKey: [e.deviceCertificatesQueryKey]
    }),
      this.queryClient.invalidateQueries({
        queryKey: e.deviceCertificatesCountStatisticsQueryKey
      }),
      this.queryClient.invalidateQueries({
        queryKey: e.deviceCertificatesEarlyExpirationQuotaCountQueryKey
      }),
      this.queryClient.invalidateQueries({
        queryKey: m.deviceCertificateRequestsCountStatisticsQueryKey
      }),
      this.queryClient.invalidateQueries({
        queryKey: e.deviceCertificatesEarlyExpirationQuotaCountQueryKey
      }),
      this.queryClient.invalidateQueries({
        queryKey: e.deviceCertificatesEarlyExpirationQuotaNextIncreaseQueryKey
      });
  }
};
export {
  k as a,
  N as c,
  x as d,
  S as f,
  h,
  j as i,
  P as l,
  g as m,
  w as n,
  M as o,
  _ as p,
  O as r,
  D as s,
  F as t,
  b as u
};
//# sourceMappingURL=DeviceCertificatesQueryInvalidationService-DqUEagkc.js.map
