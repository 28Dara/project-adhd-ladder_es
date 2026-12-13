// Importamos las herramientas de configuración de Vite.
import { defineConfig } from "vite";

// Importamos el plugin que permite trabajar con React.
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  // NUEVO: configuración del servidor de desarrollo.
  server: {
    proxy: {
      // Reenvía las solicitudes /api hacia Express.
      "/api": "http://127.0.0.1:3000",
    },
  },
});
