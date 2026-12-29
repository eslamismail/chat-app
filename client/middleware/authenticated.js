import axios from "axios";
import { message } from "ant-design-vue";

export default defineNuxtRouteMiddleware(async () => {
  const { $session } = useNuxtApp();
  if ($session.user) {
    return;
  }

  try {
    $session.user = (await axios.get("/user")).data;
  } catch (err) {
    if (!err.response) {
      message.error("no internet");
      return navigateTo("/login");
    }
    if (err.response.status == 401) {
      return navigateTo("/login");
    }
    console.log(err);
  }
});
