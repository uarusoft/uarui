import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "uarui",
    entrypoint: "./worker/index.ts",
    compatibilityDate: "2026-11-29",
    domains: ["ui.uarusoft.com.br"],
    assets: {
      notFoundHandling: "none",
      runWorkerFirst: [
        "/*",
        "!/_next/static/*",
        "!/favicon.svg",
      ],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
