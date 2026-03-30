import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import glsl from "vite-plugin-glsl";

export default defineConfig({
  plugins: [
    react(),
    glsl({
      include: ["**/*.glsl", "**/*.wgsl", "**/*.vert", "**/*.frag"],
    }),
  ],

  server: {
    port: 5173,
    strictPort: true,
  },

  resolve: {
    extensions: [".js", ".jsx", ".ts", ".tsx"],
  },
});
