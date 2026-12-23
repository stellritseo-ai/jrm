// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { loadEnv } from "vite";

// Load all environment variables (including non-VITE_ prefixed ones) from .env into process.env in development
const env = loadEnv(process.env.NODE_ENV || "development", process.cwd(), "");
Object.assign(process.env, env);

export default defineConfig({
  vite: {
    resolve: {
      alias: {
        "@vercel/analytics/next": "@vercel/analytics/react",
      },
    },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  nitro: {
    preset: process.env.VERCEL ? "vercel" : (process.env.NITRO_PRESET || "node-server"),
    vercel: {
      config: {
        routes: [
          {
            src: "/(.*)",
            has: [{ type: "header", key: "x-vercel-ip-country" }],
            missing: [{ type: "header", key: "x-vercel-ip-country", value: "^(US|NP|CA)$" }],
            dest: "/__server",
          },
        ],
      },
    },
  } as any,
});
