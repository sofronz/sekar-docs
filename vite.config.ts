import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Path relatif agar asset tetap benar di GitHub Pages project site
  // (https://user.github.io/<repo>/) maupun custom domain.
  base: "./",
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          // Semua dependency node_modules masuk satu chunk vendor agar tidak ada
          // circular chunk antar radix dan vendor.
          if (id.includes("node_modules")) return "vendor";
          return undefined;
        },
      },
    },
  },
});
