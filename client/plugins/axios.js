import axios from "axios";
import Cookie from "js-cookie";

window.axios = axios;

export default defineNuxtPlugin(() => {
  axios.defaults.baseURL = useRuntimeConfig().public.apiUrl;
  // Content-Type is left to axios: forcing JSON would break FormData uploads.
  axios.defaults.headers.common["X-Requested-With"] = "XMLHttpRequest";
  axios.defaults.headers.common["Accept"] = "application/json";

  const token = Cookie.get("token");
  if (token) {
    axios.defaults.headers.common.authorization = `Bearer ${token}`;
  }
});
