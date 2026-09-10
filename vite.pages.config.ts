import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    outDir: "pages-dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: "index.html",
        contact: "contact/index.html",
        stories: "stories/index.html",
      },
    },
  },
});
