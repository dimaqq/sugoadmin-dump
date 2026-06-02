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
      (e._sentryDebugIds[t] = `750abfb4-5b81-4fe1-b64b-327caeb6d597`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-750abfb4-5b81-4fe1-b64b-327caeb6d597`));
  } catch {}
})();
import { a as e } from "./chunk-lcI27LjF.js";
import { t } from "./react-CLbAVnEV.js";
import { r as n } from "./ttag.esm.min-D4iy0mRP.js";
import { a as r, n as i, t as a } from "./useSelector-BHGd-NLI.js";
import { n as o, t as s } from "./useInfiniteQuery-BNYRayDO.js";
import { p as c } from "./tryCatch-DoneU56x.js";
import { t as l } from "./useQuery-BlJrHIOR.js";
import { xi as u, yi as d } from "./dist-B5LuDwkC.js";
import { t as f } from "./openapi-BoP2ijDa.js";
import { t as p } from "./configurationQueryOptions-D0r2Tb-t.js";
import { t as m } from "./convertCalendarDateToISOStringBeforeMidnight-hVf3QSJ_.js";
import { t as h } from "./stableObjectAssign-ChKI1y2W.js";
function g(e, t = -1) {
  if (!e) return t;
  let n = Number(e);
  return Number.isNaN(n) ? t : n;
}
var _ = e =>
    o({
      queryKey: [P.userListQueryKey, e],
      initialPageParam: void 0,
      queryFn: async ({ pageParam: t }) => {
        let n = await f[20250527].GET(`/users/`, {
          params: { query: { ...e, cursor: t } }
        });
        if (!n.data) throw new c(500, `No data returned`, ``);
        return n.data;
      },
      getNextPageParam: e => e?.cursor
    }),
  v = e =>
    o({
      queryKey: [P.userListQueryKey, e],
      initialPageParam: void 0,
      queryFn: async ({ pageParam: t }) => {
        let n = await f.preview.GET(`/preview/users/`, {
          params: { query: { cursor: t, ...e } }
        });
        if (!n.data)
          throw new c(
            n.response.status,
            n.response.statusText,
            n.response.body
          );
        return n.data;
      },
      getNextPageParam: e => e?.cursor
    }),
  y = r([
    `full-admin`,
    `read-only`,
    `read-all-write-secure-browsers`,
    `read-all-write-certificates`,
    `read-all-write-certificates-and-secure-browsers`
  ]);
function b() {
  let e = new Map();
  return (
    e.set(`full-admin`, n`Global Admin`),
    e.set(`read-only`, n`Read Only Admin`),
    e.set(`read-all-write-secure-browsers`, n`Secure Browser Admin`),
    e.set(`read-all-write-certificates`, n`Certificate Admin`),
    e.set(
      `read-all-write-certificates-and-secure-browsers`,
      n`Certificate & Secure Browser Admin`
    ),
    e
  );
}
var x = e(t(), 1);
function S() {
  return {
    query: ``,
    accessPolicyGroupId: -1,
    connectedServiceId: ``,
    status: `all`,
    hasEverLoggedIn: `all`,
    lastLoginFrom: null,
    lastLoginTo: null,
    role: `all`,
    adminRole: Array.from(b().keys()),
    passwordLastChangedFrom: null,
    passwordLastChangedTo: null,
    otp: `all`,
    passwordSynced: `all`,
    selfPasswordResetMethod: `all`,
    googleProvisioning: `all`,
    provisioningTargets: [],
    verifiedLoginId: `all`
  };
}
var C = i({ selectedUsernames: new Set(), searchAndFilters: S() });
function w(e, t) {
  let n = T(e, t);
  C.setState(e => ({ ...e, searchAndFilters: h(e.searchAndFilters, n) }));
}
function T(e, t) {
  let n = S();
  (n.query = e.get(`query`) ?? ``),
    (n.accessPolicyGroupId = g(e.get(`access-policy-group-id`))),
    (n.connectedServiceId = e.get(`connected-service`) ?? ``);
  let r = e.get(`status`);
  (r === `active` || r === `disabled` || r === `suspended`) && (n.status = r);
  let i = e.get(`last-login-before`);
  i && (n.lastLoginTo = u(d(i, t)));
  let a = e.get(`last-login-after`);
  if ((a && (n.lastLoginFrom = u(d(a, t))), !(i || a))) {
    let t = e.get(`has-logged-in`);
    (t === `yes` || t === `no`) && (n.hasEverLoggedIn = t);
  }
  let o = e.get(`is-admin`);
  if (o === `yes`) {
    n.role = `admin`;
    let t = e.getAll(`admin-role`),
      r = Array.from(b().keys());
    (n.adminRole = t), t.length === 0 && (n.adminRole = r);
  }
  o === `no` && (n.role = `user`);
  let s = e.get(`password-last-changed-before`);
  s && (n.passwordLastChangedTo = u(d(s, t)));
  let c = e.get(`password-last-changed-after`);
  c && (n.passwordLastChangedFrom = u(d(c, t)));
  let l = e.get(`otp-types`);
  (l === `none` ||
    l === `email` ||
    l === `hennge-lock` ||
    l === `smartphone` ||
    l === `unknown`) &&
    (n.otp = l);
  let f = e.get(`password-synced`);
  (f === `yes` || f === `no`) && (n.passwordSynced = f);
  let p = e.get(`has-password-reset-method`);
  (p === `yes` || p === `no`) && (n.selfPasswordResetMethod = p);
  let m = e.get(`excluded-from-provisioning`);
  (m === `yes` || m === `no`) && (n.googleProvisioning = m),
    (n.provisioningTargets = e
      .getAll(`excluded-from-provisioning-target`)
      .filter(e => e === `entra-id` || e === `google`));
  let h = e.get(`verified-login-id`);
  return (h === `yes` || h === `no`) && (n.verifiedLoginId = h), n;
}
function E(e, t) {
  let n = {};
  if (
    (e.query && (n.query = e.query),
    e.accessPolicyGroupId !== -1 &&
      (n[`access-policy-group-id`] = [e.accessPolicyGroupId]),
    e.connectedServiceId && (n[`connected-service`] = [e.connectedServiceId]),
    e.status !== `all` && (n.status = [e.status]),
    e.hasEverLoggedIn !== `all` &&
      !e.lastLoginFrom &&
      !e.lastLoginTo &&
      (n[`has-logged-in`] = e.hasEverLoggedIn),
    e.lastLoginFrom &&
      (n[`last-login-after`] = e.lastLoginFrom.toDate(t).toISOString()),
    e.lastLoginTo && (n[`last-login-before`] = m(e.lastLoginTo, t)),
    e.role === `admin`)
  ) {
    n[`is-admin`] = `yes`;
    let t = b().size;
    e.adminRole.length < t && (n[`admin-role`] = e.adminRole);
  }
  return (
    e.role === `user` && (n[`is-admin`] = `no`),
    e.passwordLastChangedFrom &&
      (n[`password-last-changed-after`] = e.passwordLastChangedFrom
        .toDate(t)
        .toISOString()),
    e.passwordLastChangedTo &&
      (n[`password-last-changed-before`] = m(e.passwordLastChangedTo, t)),
    e.otp !== `all` && (n[`otp-types`] = [e.otp]),
    e.passwordSynced !== `all` && (n[`password-synced`] = e.passwordSynced),
    e.selfPasswordResetMethod !== `all` &&
      (n[`has-password-reset-method`] = e.selfPasswordResetMethod),
    e.googleProvisioning !== `all` &&
      (n[`excluded-from-provisioning`] = e.googleProvisioning),
    e.provisioningTargets.length > 0 &&
      (n[`excluded-from-provisioning-target`] = e.provisioningTargets),
    e.verifiedLoginId !== `all` && (n[`verified-login-id`] = e.verifiedLoginId),
    n
  );
}
function D() {
  return a(C, e => e.selectedUsernames);
}
function O(e) {
  C.setState(t => ({ ...t, selectedUsernames: e }));
}
function k() {
  let e = a(C, e => e.searchAndFilters.query),
    t = a(C, e => e.searchAndFilters.accessPolicyGroupId),
    n = a(C, e => e.searchAndFilters.connectedServiceId),
    r = a(C, e => e.searchAndFilters.status),
    i = a(C, e => e.searchAndFilters.hasEverLoggedIn),
    o = a(C, e => e.searchAndFilters.lastLoginFrom),
    s = a(C, e => e.searchAndFilters.lastLoginTo),
    c = a(C, e => e.searchAndFilters.role),
    l = a(C, e => e.searchAndFilters.adminRole),
    u = a(C, e => e.searchAndFilters.passwordLastChangedFrom),
    d = a(C, e => e.searchAndFilters.passwordLastChangedTo),
    f = a(C, e => e.searchAndFilters.otp),
    p = a(C, e => e.searchAndFilters.passwordSynced),
    m = a(C, e => e.searchAndFilters.selfPasswordResetMethod),
    h = a(C, e => e.searchAndFilters.googleProvisioning),
    g = a(C, e => e.searchAndFilters.provisioningTargets),
    _ = a(C, e => e.searchAndFilters.verifiedLoginId);
  return (0, x.useMemo)(
    () => ({
      query: e,
      accessPolicyGroupId: t,
      connectedServiceId: n,
      status: r,
      hasEverLoggedIn: i,
      lastLoginFrom: o,
      lastLoginTo: s,
      role: c,
      adminRole: l,
      passwordLastChangedFrom: u,
      passwordLastChangedTo: d,
      otp: f,
      passwordSynced: p,
      selfPasswordResetMethod: m,
      googleProvisioning: h,
      provisioningTargets: g,
      verifiedLoginId: _
    }),
    [e, t, n, r, i, o, s, c, l, u, d, f, p, m, h, g, _]
  );
}
function A() {
  let e = k(),
    t = l(p).data?.settings.timezone ?? `UTC`;
  return (0, x.useMemo)(() => E(e, t), [e, t]);
}
function j() {
  let e = A();
  return (0, x.useMemo)(() => v(e), [e]);
}
function M() {
  let e = D(),
    t = s(j());
  return (0, x.useMemo)(
    () =>
      (t.data?.pages.flatMap(e => e.items) ?? []).filter(t =>
        e.has(t.username)
      ),
    [t.data, e]
  );
}
function N() {
  let e = A();
  return (0, x.useMemo)(
    () =>
      Object.entries(e ?? {}).filter(
        ([, e]) => e !== void 0 && !(Array.isArray(e) && e.length === 0)
      ).length,
    [e]
  );
}
var P = class e {
  queryClient;
  constructor(e) {
    this.queryClient = e;
  }
  static userListQueryKey = `users`;
  static userCountStatisticsQueryKey = [`statistics`, `user-count`];
  static userDetailsBaseQueryKey = `user`;
  static userDetailsQueryKey = t => [e.userDetailsBaseQueryKey, t];
  static previewUserDetailsQueryKey = t => [
    e.userDetailsBaseQueryKey,
    `preview`,
    t
  ];
  addedNewUser() {
    this.queryClient.invalidateQueries({ queryKey: [e.userListQueryKey] }),
      this.queryClient.invalidateQueries({
        queryKey: e.userCountStatisticsQueryKey
      });
  }
  editedUsers(t) {
    for (let n of t)
      this.queryClient.invalidateQueries({
        queryKey: e.userDetailsQueryKey(n)
      }),
        this.queryClient.invalidateQueries({
          queryKey: e.previewUserDetailsQueryKey(n)
        });
    this.queryClient.invalidateQueries({ queryKey: [e.userListQueryKey] });
  }
  deletedUsers(t) {
    for (let n of t)
      this.queryClient.removeQueries({ queryKey: e.userDetailsQueryKey(n) });
    this.queryClient.invalidateQueries({ queryKey: [e.userListQueryKey] }),
      this.queryClient.invalidateQueries({
        queryKey: e.userCountStatisticsQueryKey
      }),
      C.setState(e => {
        let n = new Set(e.selectedUsernames);
        for (let e of t) n.delete(e);
        return { ...e, selectedUsernames: n };
      });
  }
  batchOperationComplete() {
    this.queryClient.invalidateQueries({ queryKey: [e.userListQueryKey] }),
      this.queryClient.invalidateQueries({
        queryKey: e.userCountStatisticsQueryKey
      }),
      this.queryClient.removeQueries({ queryKey: [e.userDetailsBaseQueryKey] });
  }
};
export {
  O as a,
  k as c,
  N as d,
  y as f,
  g as h,
  w as i,
  A as l,
  _ as m,
  E as n,
  M as o,
  b as p,
  S as r,
  j as s,
  P as t,
  D as u
};
//# sourceMappingURL=UserQueryInvalidationService-C2W9yvPp.js.map
