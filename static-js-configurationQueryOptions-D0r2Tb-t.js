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
      (e._sentryDebugIds[t] = `86d2b67c-a619-43da-bda1-de46cad4a4dd`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-86d2b67c-a619-43da-bda1-de46cad4a4dd`));
  } catch {}
})();
import { g as e, p as t } from "./tryCatch-DoneU56x.js";
import { t as n } from "./openapi-BoP2ijDa.js";
var r = class e {
    queryClient;
    constructor(e) {
      this.queryClient = e;
    }
    static configurationQueryKey = `configuration`;
    static previewConfigurationQueryKey = `preview-configuration`;
    static configuration20241126QueryKey = `configuration-20241126`;
    updateDomainSettings() {
      this.queryClient.invalidateQueries({
        queryKey: [e.configurationQueryKey]
      }),
        this.queryClient.invalidateQueries({
          queryKey: [e.previewConfigurationQueryKey]
        }),
        this.queryClient.invalidateQueries({
          queryKey: [e.configuration20241126QueryKey]
        });
    }
  },
  i = e({
    queryKey: [r.configurationQueryKey],
    queryFn: async () => {
      let { data: e } = await n[20250527].GET(`/configuration/`);
      if (!e) throw Error(`No data returned from the configuration endpoint`);
      return e;
    }
  }),
  a = e({
    queryKey: [r.previewConfigurationQueryKey],
    queryFn: async () => {
      let e = await n.preview.GET(`/preview/configuration/`);
      if (!e.data)
        throw new t(
          e.response.status,
          e.response.statusText,
          `No data returned from the configuration preview endpoint`
        );
      return e.data;
    }
  }),
  o = e({
    queryKey: [r.configuration20241126QueryKey],
    queryFn: async () => {
      let { data: e } = await n[20241126].GET(`/configuration/`);
      if (!e) throw Error(`No data returned from the configuration endpoint`);
      return e;
    }
  });
export { r as i, o as n, a as r, i as t };
//# sourceMappingURL=configurationQueryOptions-D0r2Tb-t.js.map
