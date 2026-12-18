import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The screens run on Vite (port 5173); /api goes to the API on port 8787 (npm run dev:api, or dev:worker for D1).
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { "/api": "http://127.0.0.1:8787" },
  },
});
