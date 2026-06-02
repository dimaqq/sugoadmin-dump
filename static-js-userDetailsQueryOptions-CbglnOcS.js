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
      (e._sentryDebugIds[t] = `a9362aa0-2083-4a9c-a73b-68dbff43ae28`),
      (e._sentryDebugIdIdentifier = `sentry-dbid-a9362aa0-2083-4a9c-a73b-68dbff43ae28`));
  } catch {}
})();
import { g as e, p as t } from "./tryCatch-DoneU56x.js";
import { t as n } from "./openapi-BoP2ijDa.js";
import { t as r } from "./UserQueryInvalidationService-C2W9yvPp.js";
var i = t =>
    e({
      queryKey: r.userDetailsQueryKey(t),
      queryFn: async () => {
        let { data: e } = await n[20250527].GET(`/users/{username}/`, {
          params: { path: { username: t } }
        });
        return e;
      }
    }),
  a = i =>
    e({
      queryKey: r.previewUserDetailsQueryKey(i),
      queryFn: async () => {
        let e = await n.preview.GET(`/preview/users/{username}/`, {
          params: { path: { username: i } }
        });
        if (!e.data)
          throw new t(
            e.response.status,
            e.response.statusText,
            `No data returned from the user details endpoint`
          );
        return e.data;
      }
    });
export { i as n, a as t };
//# sourceMappingURL=userDetailsQueryOptions-CbglnOcS.js.map
