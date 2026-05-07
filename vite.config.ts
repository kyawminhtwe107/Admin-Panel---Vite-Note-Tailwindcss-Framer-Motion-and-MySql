import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const protocol = env.API_PROTOCOL ?? env.APP_PROTOCOL ?? "http";
  const host = env.API_HOST ?? "localhost";
  const apiPort = Number(env.PORT ?? 4000);
  const webPort = Number(env.VITE_PORT ?? 5173);
  const apiTarget = `${protocol}://${host}:${apiPort}`;

  return {
    plugins: [react()],
    server: {
      port: webPort,
      proxy: {
        "/api": {
          target: apiTarget,
          changeOrigin: true
        },
        "/health": {
          target: apiTarget,
          changeOrigin: true
        }
      }
    },
    build: {
      outDir: "dist/client"
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src")
      }
    }
  };
});
