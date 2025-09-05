import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import viteTsConfigPaths from "vite-tsconfig-paths";

const config = defineConfig({
  plugins: [
    // this is the plugin that enables path aliases
    viteTsConfigPaths(),
    tanstackStart({
      customViteReactPlugin: true,
    }),
    viteReact(),
    devtools({
      eventBusConfig: {
        port: 42099,
      },
      injectSource: {
        enabled: false, // enable this will cause a data-tsd-source mismatch hydration error
      },
    }),
  ],
});

export default config;
