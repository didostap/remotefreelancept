import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";

export default defineConfig({
  // relative paths, so it also works under https://<user>.github.io/<repo>/
  base: "./",
  plugins: [vue()],
  server: {
    port: process.env.PORT || null
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});