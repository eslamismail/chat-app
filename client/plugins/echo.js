import Cookie from "js-cookie";
import Echo from "laravel-echo";
import Pusher from "pusher-js";

export default defineNuxtPlugin(() => {
  const { apiUrl, pusherKey, pusherCluster } = useRuntimeConfig().public;

  window.Pusher = Pusher;
  window.Echo = new Echo({
    broadcaster: "pusher",
    key: pusherKey,
    cluster: pusherCluster,
    wsHost: window.location.hostname,
    wsPort: 6001,
    forceTLS: false,
    enabledTransports: ["ws"],
    disableStats: true,
    channelAuthorization: {
      transport: "ajax",
      endpoint: `${apiUrl}/broadcasting/auth`,
      // Read on every subscription, so logging in or out needs no extra wiring.
      headersProvider: () => ({ Authorization: `Bearer ${Cookie.get("token")}` })
    }
  });
});
