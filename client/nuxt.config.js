import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

// The project's .env lives next to the Laravel app, one level up.
dotenv.config({
  path: ["../.env", "../.env.example"].map(file =>
    fileURLToPath(new URL(file, import.meta.url))
  ),
  quiet: true
});

export default defineNuxtConfig({
  compatibilityDate: "2026-12-01",
  ssr: false,
  srcDir: ".",
  dir: { public: "static" },
  telemetry: false,
  experimental: { appManifest: false },

  runtimeConfig: {
    public: {
      apiUrl: process.env.API_URL || process.env.APP_URL + "/api",
      pusherKey: process.env.PUSHER_APP_KEY,
      pusherCluster: process.env.PUSHER_APP_CLUSTER || "mt1"
    }
  },

  app: {
    head: {
      title: "post",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "description", content: "My incredible Nuxt.js project" }
      ],
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }]
    }
  },

  css: [
    "bootstrap/dist/css/bootstrap.css",
    "bootstrap-vue-next/dist/bootstrap-vue-next.css",
    "@fortawesome/fontawesome-free/css/all.css"
  ]
});
