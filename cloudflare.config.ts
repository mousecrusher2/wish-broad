import { bindings, defineConfig, exports } from "cf/config";
import * as entrypoint from "./worker/main.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "whip-worker",
    compatibilityDate: "2026-07-27",
    entrypoint,
    workersDev: false,
    previewUrls: false,
    domains: ["broad.takehomo.com"],
    env: {
      // 型引数を省くとリテラル型になり、.dev.vars で上書きした値と比較できなくなる。
      ENVIRONMENT: bindings.text<string>("production"),
      LOG_LEVEL: bindings.text<string>("info"),
      AUTHORIZED_GUILD_ID: bindings.secret(),
      CALLS_APP_ID: bindings.secret(),
      CALLS_APP_SECRET: bindings.secret(),
      DISCORD_CLIENT_ID: bindings.secret(),
      DISCORD_CLIENT_SECRET: bindings.secret(),
      JWT_SECRET: bindings.secret(),
      LIVE_TOKEN_PEPPER: bindings.secret(),
      NOTIFICATIONS_DISCORD_WEBHOOK_URL: bindings.secret(),
      PLAY_SESSION_SIGNING_KEY: bindings.secret(),
      TURN_KEY_API_TOKEN: bindings.secret(),
      TURN_KEY_ID: bindings.secret(),
    },
    exports: {
      LiveState: exports.durableObject({ storage: "sqlite" }),
    },
    assets: {
      notFoundHandling: "none",
      runWorkerFirst: false,
    },
    observability: {
      logs: {
        enabled: true,
        headSamplingRate: 1,
      },
    },
  },
});
