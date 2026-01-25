import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Redirige todas las llamadas que empiecen con /api al backend en el puerto 3000
      "/api": "http://localhost:3000"
    }
  }
});
