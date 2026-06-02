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
      (e._sentryDebugIds[t] = `8e2afab6-b6f1-4fe0-8fef-d39e213fc17d`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-8e2afab6-b6f1-4fe0-8fef-d39e213fc17d`));
  } catch {}
})();
import { a as e } from "./chunk-lcI27LjF.js";
import { t } from "./react-CLbAVnEV.js";
import { n, t as r } from "./useSelector-BHGd-NLI.js";
import { d as i } from "./useBaseQuery-CmNYa2rB.js";
import { n as a, t as o } from "./useInfiniteQuery-BNYRayDO.js";
import { g as s, p as c } from "./tryCatch-DoneU56x.js";
import { t as l } from "./useQuery-BlJrHIOR.js";
import { t as u } from "./openapi-BoP2ijDa.js";
import { i as d } from "./configurationQueryOptions-D0r2Tb-t.js";
import { t as f } from "./AccessPolicyGroupQueryInvalidationService-BptqnVGp.js";
import { t as p } from "./UserQueryInvalidationService-C2W9yvPp.js";
import { t as m } from "./AccessPolicyTemplateQueryInvalidationService-nibHDXH0.js";
import { t as h } from "./BatchRegistrationLogsQueryInvalidationService-lo7rEYZq.js";
import { t as g } from "./BrowserPolicyGroupQueryInvalidationService-CnVo2feB.js";
import { t as _ } from "./ConnectedServiceQueryInvalidationService-dFGL_0As.js";
import { t as v } from "./DeviceCertificateRequestsQueryInvalidationService-mmzoqyx5.js";
import { t as ee } from "./DeviceCertificatesQueryInvalidationService-DqUEagkc.js";
import { t as y } from "./SecureBrowserQueryInvalidationService-C76FS9EQ.js";
import { t as b } from "./SyncLogQueryInvalidationService-DlVdJZ2q.js";
import { t as x } from "./UserOperationLogQueryInvalidationService-CXo5gIEu.js";
var S = e(t(), 1),
  C = class e {
    queryClient;
    constructor(e) {
      this.queryClient = e;
    }
    static notificationsListQueryKey = `notifications`;
    static notificationsCountQueryKey = [`statistics`, `notifications-count`];
    markAsReadOrUnreadNotification() {
      this.queryClient.invalidateQueries({
        queryKey: [e.notificationsListQueryKey]
      }),
        this.queryClient.invalidateQueries({
          queryKey: e.notificationsCountQueryKey
        });
    }
  },
  w = class e {
    queryClient;
    constructor(e) {
      this.queryClient = e;
    }
    static adminOperationLogListQueryKey = `admin-operation-logs`;
    refreshedAdminOperationLogs() {
      this.queryClient.invalidateQueries({
        queryKey: [e.adminOperationLogListQueryKey]
      });
    }
  },
  T = e =>
    a({
      queryKey: [A.apiKeyListQueryKey, e],
      queryFn: async ({ pageParam: t }) => {
        let n = await u[20250527].GET(`/keys/api/`, {
          params: { query: { query: e || void 0, cursor: t } }
        });
        if (!n.data)
          throw new c(
            500,
            `Internal Server Error`,
            `No data returned from the server`
          );
        return n.data;
      },
      getNextPageParam: e => e.cursor,
      initialPageParam: void 0
    }),
  E = n({ searchQuery: ``, selectedItemIds: new Set() }),
  D = e => {
    E.setState(t => ({ ...t, searchQuery: e }));
  },
  O = () => r(E, e => e.searchQuery),
  te = e => {
    E.setState(t => ({ ...t, selectedItemIds: e }));
  },
  k = () => r(E, e => e.selectedItemIds),
  ne = () => {
    let e = o(T(O())),
      t = k();
    return (e.data?.pages.flatMap(e => e.items) ?? [])
      .filter(e => t.has(e.client_id))
      .map(e => ({
        clientId: e.client_id,
        label: e.label ?? ``,
        scopes: e.scopes,
        lastUsed: e.last_used ?? ``
      }));
  },
  A = class e {
    queryClient;
    constructor(e) {
      this.queryClient = e;
    }
    static apiKeyListQueryKey = `api-keys`;
    static apiKeyCountStatisticsQueryKey = [`statistics`, `api-keys-count`];
    static apiKeyDetailsQueryKey = e => [`api-key`, e];
    addedNewApiKey() {
      this.queryClient.invalidateQueries({ queryKey: [e.apiKeyListQueryKey] }),
        this.queryClient.invalidateQueries({
          queryKey: e.apiKeyCountStatisticsQueryKey
        });
    }
    editedApiKeys(t) {
      for (let n of t)
        this.queryClient.invalidateQueries({
          queryKey: e.apiKeyDetailsQueryKey(n)
        });
      this.queryClient.invalidateQueries({ queryKey: [e.apiKeyListQueryKey] });
    }
    deletedApiKeys(t) {
      for (let n of t)
        this.queryClient.removeQueries({
          queryKey: e.apiKeyDetailsQueryKey(n)
        });
      this.queryClient.invalidateQueries({ queryKey: [e.apiKeyListQueryKey] }),
        this.queryClient.invalidateQueries({
          queryKey: e.apiKeyCountStatisticsQueryKey
        }),
        E.setState(e => {
          let n = new Set(e.selectedItemIds);
          for (let e of t) n.delete(e);
          return { ...e, selectedItemIds: n };
        });
    }
  },
  j = () =>
    s({
      queryKey: [R.listQueryKey],
      queryFn: async () => {
        let { data: e, response: t } = await u[20250527].GET(
          `/configuration/custom-user-attribute/`
        );
        if (!e)
          throw new c(
            t.status,
            t.statusText,
            `Failed to get data from the API`
          );
        return e.items;
      }
    }),
  M = n({ query: ``, selectedRows: new Set() });
function N() {
  return r(M, e => e.query);
}
function P(e) {
  M.setState(t => ({ ...t, query: e }));
}
function F() {
  let e = N(),
    t = l(j());
  return (0, S.useMemo)(
    () =>
      (t.data ?? [])
        .map(e => ({ identifier: e.identifier, displayName: e.display_name }))
        .filter(t => {
          let n = t.identifier.toLowerCase().includes(e.toLowerCase()),
            r = t.displayName.toLowerCase().includes(e.toLowerCase());
          return n || r;
        }),
    [t.data, e]
  );
}
function I() {
  return r(M, e => e.selectedRows);
}
function L(e) {
  M.setState(t => ({ ...t, selectedRows: e }));
}
var R = class e {
    queryClient;
    constructor(e) {
      this.queryClient = e;
    }
    static listQueryKey = `custom-user-attributes`;
    static detailsQueryKey = e => [`custom-user-attribute`, e];
    added() {
      this.queryClient.invalidateQueries({ queryKey: [e.listQueryKey] });
    }
    edited(t) {
      for (let n of t)
        this.queryClient.invalidateQueries({ queryKey: e.detailsQueryKey(n) });
      this.queryClient.invalidateQueries({ queryKey: [e.listQueryKey] });
    }
    async deleted(t) {
      await this.queryClient.invalidateQueries({ queryKey: [e.listQueryKey] });
      for (let n of t)
        this.queryClient.removeQueries({ queryKey: e.detailsQueryKey(n) });
      M.setState(e => {
        let n = new Set(e.selectedRows);
        for (let e of t) n.delete(e);
        return { ...e, selectedRows: n };
      });
    }
  },
  z = e =>
    a({
      queryKey: [K.ipSetListQueryKey, e],
      queryFn: async ({ pageParam: t }) => {
        let n = await u[20250527].GET(`/configuration/macros/`, {
          params: {
            query: { type: [`ip-list`], query: e || void 0, cursor: t }
          }
        });
        if (!n.data)
          throw new c(
            500,
            `Internal Server Error`,
            `No data returned from the server`
          );
        return n.data;
      },
      getNextPageParam: e => e.cursor,
      initialPageParam: void 0
    }),
  B = n({ query: ``, selectedItemIds: new Set() });
function V() {
  return r(B, e => e.query);
}
function H() {
  return r(B, e => e.selectedItemIds);
}
function U(e) {
  B.setState(t => ({ ...t, query: e }));
}
function W() {
  let e = o(z(V())),
    t = H();
  return (e.data?.pages.flatMap(e => e.items) ?? []).filter(e => t.has(e.name));
}
function G(e) {
  B.setState(t => ({ ...t, selectedItemIds: e }));
}
var K = class e {
    queryClient;
    constructor(e) {
      this.queryClient = e;
    }
    static ipSetListQueryKey = `ip-sets`;
    static ipSetCountStatisticsQueryKey = [`statistics`, `ip-sets-count`];
    static ipSetDetailsQueryKey = e => [`macro`, e];
    addedNewIpSet() {
      let t = this.queryClient.invalidateQueries({
          queryKey: [e.ipSetListQueryKey]
        }),
        n = this.queryClient.invalidateQueries({
          queryKey: e.ipSetCountStatisticsQueryKey
        });
      return Promise.allSettled([t, n]);
    }
    editedIpSets(t) {
      for (let n of t)
        this.queryClient.invalidateQueries({
          queryKey: e.ipSetDetailsQueryKey(n)
        });
      return this.queryClient.invalidateQueries({
        queryKey: [e.ipSetListQueryKey]
      });
    }
    deletedIpSets(t) {
      for (let n of t)
        this.queryClient.removeQueries({ queryKey: e.ipSetDetailsQueryKey(n) });
      this.queryClient.invalidateQueries({ queryKey: [e.ipSetListQueryKey] }),
        this.queryClient.invalidateQueries({
          queryKey: e.ipSetCountStatisticsQueryKey
        }),
        B.setState(e => {
          let n = new Set(e.selectedItemIds);
          for (let e of t) n.delete(e);
          return { ...e, selectedItemIds: n };
        });
    }
  },
  q = e =>
    a({
      queryKey: [Q.legacyApiKeyListQueryKey, e],
      queryFn: async ({ pageParam: t }) => {
        let n = await u[20250527].GET(`/keys/legacy/`, {
          params: { query: { query: e || void 0, cursor: t } }
        });
        if (!n.data)
          throw new c(
            500,
            `Internal Server Error`,
            `No data returned from the server`
          );
        return n.data;
      },
      getNextPageParam: e => e.cursor,
      initialPageParam: void 0
    }),
  J = n({ searchQuery: ``, selectedItemIds: new Set() }),
  Y = e => {
    J.setState(t => ({ ...t, searchQuery: e }));
  },
  X = () => r(J, e => e.searchQuery),
  re = e => {
    J.setState(t => ({ ...t, selectedItemIds: e }));
  },
  Z = () => r(J, e => e.selectedItemIds),
  ie = () => {
    let e = o(q(X())),
      t = Z();
    return (e.data?.pages.flatMap(e => e.items) ?? [])
      .filter(e => t.has(e.client_id))
      .map(e => ({
        clientId: e.client_id,
        label: e.label ?? ``,
        scopes: e.scopes
      }));
  },
  Q = class e {
    queryClient;
    constructor(e) {
      this.queryClient = e;
    }
    static legacyApiKeyListQueryKey = `legacy-api-keys`;
    static legacyApiKeyCountStatisticsQueryKey = [
      `statistics`,
      `legacy-api-keys-count`
    ];
    static legacyApiKeyDetailsQueryKey = e => [`legacy-api-key`, e];
    added() {
      this.queryClient.invalidateQueries({
        queryKey: [e.legacyApiKeyListQueryKey]
      }),
        this.queryClient.invalidateQueries({
          queryKey: e.legacyApiKeyCountStatisticsQueryKey
        });
    }
    edited(t) {
      for (let n of t)
        this.queryClient.invalidateQueries({
          queryKey: e.legacyApiKeyDetailsQueryKey(n)
        });
      this.queryClient.invalidateQueries({
        queryKey: [e.legacyApiKeyListQueryKey]
      });
    }
    deleted(t) {
      for (let n of t)
        this.queryClient.removeQueries({
          queryKey: e.legacyApiKeyDetailsQueryKey(n)
        });
      this.queryClient.invalidateQueries({
        queryKey: [e.legacyApiKeyListQueryKey]
      }),
        this.queryClient.invalidateQueries({
          queryKey: e.legacyApiKeyCountStatisticsQueryKey
        }),
        J.setState(e => {
          let n = new Set(e.selectedItemIds);
          for (let e of t) n.delete(e);
          return { ...e, selectedItemIds: n };
        });
    }
  },
  $ = class e {
    queryClient;
    constructor(e) {
      this.queryClient = e;
    }
    static tenantCertificatesQueryKey = `tenant-certificates`;
    async issueCertificate() {
      await this.queryClient.invalidateQueries({
        queryKey: [e.tenantCertificatesQueryKey]
      });
    }
    async revokeCertificate() {
      await this.queryClient.invalidateQueries({
        queryKey: [e.tenantCertificatesQueryKey]
      });
    }
  },
  ae = class {
    users;
    connectedServices;
    tenantCertificates;
    ipSets;
    accessPolicyGroups;
    accessPolicyTemplates;
    customUserAttributes;
    apiKeys;
    legacyApiKeys;
    browserPolicyGroups;
    adminOperationLogs;
    userOperationLogs;
    batchRegistrationLogs;
    secureBrowsers;
    deviceCertificateRequests;
    syncLogs;
    deviceCertificates;
    notifications;
    configuration;
    constructor(e) {
      (this.users = new p(e)),
        (this.connectedServices = new _(e)),
        (this.tenantCertificates = new $(e)),
        (this.ipSets = new K(e)),
        (this.accessPolicyGroups = new f(e)),
        (this.accessPolicyTemplates = new m(e)),
        (this.customUserAttributes = new R(e)),
        (this.apiKeys = new A(e)),
        (this.legacyApiKeys = new Q(e)),
        (this.browserPolicyGroups = new g(e)),
        (this.adminOperationLogs = new w(e)),
        (this.userOperationLogs = new x(e)),
        (this.batchRegistrationLogs = new h(e)),
        (this.secureBrowsers = new y(e)),
        (this.deviceCertificateRequests = new v(e)),
        (this.syncLogs = new b(e)),
        (this.deviceCertificates = new ee(e)),
        (this.notifications = new C(e)),
        (this.configuration = new d(e));
    }
  };
function oe() {
  let e = i();
  return (0, S.useMemo)(() => new ae(e), [e]);
}
export {
  T as A,
  j as C,
  ne as D,
  te as E,
  C as M,
  O,
  I as S,
  D as T,
  R as _,
  re as a,
  F as b,
  Z as c,
  U as d,
  G as f,
  z as g,
  H as h,
  Y as i,
  w as j,
  k,
  q as l,
  V as m,
  $ as n,
  ie as o,
  W as p,
  Q as r,
  X as s,
  oe as t,
  K as u,
  P as v,
  A as w,
  N as x,
  L as y
};
//# sourceMappingURL=useInvalidate-DlZIBq2Q.js.map
