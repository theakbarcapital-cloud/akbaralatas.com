import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  root: path.resolve(__dirname, "web"),
  // Remotion's staticFile() resolves against /, so serve remotion/public.
  publicDir: path.resolve(__dirname, "../public"),
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      "/api/": "http://127.0.0.1:4100",
      "/media/": "http://127.0.0.1:4100",
    },
  },
});
