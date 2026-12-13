import { defineConfig } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";

const ReactCompilerConfig = {/* ... */};

export default defineConfig({
  environments: {
    // Cloudflare Vite プラグインは Worker を ssr 環境でビルドする。
    ssr: {
      build: {
        minify: true,
      },
    },
  },
  plugins: [
    tailwindcss(),
    react(),
    babel({ presets: [reactCompilerPreset(ReactCompilerConfig)] }),
    // ランタイムの型は @cloudflare/workers-types から読み込むため、生成する型には含めない。
    cloudflare({ types: { includeRuntime: false } }),
  ],
});
