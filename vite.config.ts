import path from "node:path";
import { defineConfig, loadEnv, type Connect, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import { createSanityQueryHandler, publicSanityConfig } from "./server/sanity-proxy";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_SANITY_");
  const handler = createSanityQueryHandler(publicSanityConfig(env));
  const middleware: Connect.NextHandleFunction = (request, response, next) => {
    const pathname = request.url?.split("?", 1)[0] || "";
    if (pathname === "/api/cms" || pathname.startsWith("/api/cms/")) {
      void handler(request, response);
      return;
    }
    next();
  };
  const publicCms: Plugin = {
    name: "amaspace-public-cms",
    configureServer(server) { server.middlewares.use(middleware); },
    configurePreviewServer(server) { server.middlewares.use(middleware); },
  };
  return {
    plugins: [publicCms, TanStackRouterVite(), react()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
