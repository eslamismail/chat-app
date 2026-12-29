import "bootstrap";
import { BAvatar, BFormFile, BImg, BSpinner } from "bootstrap-vue-next";

export default defineNuxtPlugin(({ vueApp }) => {
  vueApp.component("BAvatar", BAvatar);
  vueApp.component("BFormFile", BFormFile);
  vueApp.component("BImg", BImg);
  vueApp.component("BSpinner", BSpinner);
});
