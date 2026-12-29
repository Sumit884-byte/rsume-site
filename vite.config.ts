import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Prefer sources over stale compiled .js files that may sit beside them in src/.
  resolve: {
    extensions: [".tsx", ".ts", ".jsx", ".mjs", ".js", ".mts", ".json"],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) return "vendor"
        },
      },
    },
  },
})
