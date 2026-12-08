import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function adminCleanUrlPlugin() {
  const rewriteAdminPath = (req, _res, next) => {
    const [pathname, search] = (req.url || "").split("?");
    if (pathname === "/admin" || pathname === "/admin/") {
      req.url = search ? `/admin/index.html?${search}` : "/admin/index.html";
    }
    next();
  };

  return {
    name: "admin-clean-url",
    configureServer(server) {
      server.middlewares.use(rewriteAdminPath);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewriteAdminPath);
    },
  };
}

export default defineConfig({
  plugins: [adminCleanUrlPlugin(), react(), tailwindcss()],
  server: {
    port: 5173,
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/test/setup.js",
    css: false,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-router-dom"],
          "vendor-redux": ["@reduxjs/toolkit", "react-redux"],
          "vendor-motion": ["motion"],
        },
      },
    },
  },
});
