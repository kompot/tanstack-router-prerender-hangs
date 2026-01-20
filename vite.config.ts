import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";

export default defineConfig({
  preview: {
    host: true,
  },
  server: {
    port: 3000,
  },
  plugins: [
    tanstackStart({
      prerender: {
        enabled: true,
        concurrency: 1,
        filter: (route) => {
          return route.path === "/blockedX";
        },
      },
    }),
    // react's vite plugin must come after start's vite plugin
    viteReact(),
  ],
});
