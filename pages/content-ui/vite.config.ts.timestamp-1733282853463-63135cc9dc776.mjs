// vite.config.ts
import { defineConfig } from "file:///Users/almat/Desktop-main/coding/repos/pet-chrome-extension/node_modules/.pnpm/vite@5.3.2_@types+node@20.14.9/node_modules/vite/dist/node/index.js";
import react from "file:///Users/almat/Desktop-main/coding/repos/pet-chrome-extension/node_modules/.pnpm/@vitejs+plugin-react-swc@3.7.0_vite@5.3.2/node_modules/@vitejs/plugin-react-swc/index.mjs";
import { resolve } from "path";
import { makeEntryPointPlugin, watchRebuildPlugin } from "file:///Users/almat/Desktop-main/coding/repos/pet-chrome-extension/packages/hmr/dist/index.js";
import * as child_process from "child_process";
var __vite_injected_original_dirname = "/Users/almat/Desktop-main/coding/repos/pet-chrome-extension/pages/content-ui";
var rootDir = resolve(__vite_injected_original_dirname);
var srcDir = resolve(rootDir, "src");
var isDev = process.env.__DEV__ === "true";
var isProduction = !isDev;
function buildTailwindCss() {
  child_process.execSync("pnpm build:tailwindcss", { stdio: "inherit" });
}
var vite_config_default = defineConfig({
  resolve: {
    alias: {
      "@src": srcDir
    }
  },
  base: "",
  plugins: [
    react(),
    isDev && watchRebuildPlugin({ refresh: true, onStart: buildTailwindCss }),
    isDev && makeEntryPointPlugin()
  ],
  publicDir: resolve(rootDir, "public"),
  build: {
    lib: {
      entry: resolve(srcDir, "index.tsx"),
      name: "contentUI",
      formats: ["iife"],
      fileName: "index"
    },
    outDir: resolve(rootDir, "..", "..", "dist", "content-ui"),
    sourcemap: isDev,
    minify: isProduction,
    reportCompressedSize: isProduction,
    rollupOptions: {
      external: ["chrome"]
    }
  },
  define: {
    "process.env.NODE_ENV": isDev ? `"development"` : `"production"`
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvVXNlcnMvYWxtYXQvRGVza3RvcC1tYWluL2NvZGluZy9yZXBvcy9wZXQtY2hyb21lLWV4dGVuc2lvbi9wYWdlcy9jb250ZW50LXVpXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvVXNlcnMvYWxtYXQvRGVza3RvcC1tYWluL2NvZGluZy9yZXBvcy9wZXQtY2hyb21lLWV4dGVuc2lvbi9wYWdlcy9jb250ZW50LXVpL3ZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9Vc2Vycy9hbG1hdC9EZXNrdG9wLW1haW4vY29kaW5nL3JlcG9zL3BldC1jaHJvbWUtZXh0ZW5zaW9uL3BhZ2VzL2NvbnRlbnQtdWkvdml0ZS5jb25maWcudHNcIjtpbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tICd2aXRlJztcbmltcG9ydCByZWFjdCBmcm9tICdAdml0ZWpzL3BsdWdpbi1yZWFjdC1zd2MnO1xuaW1wb3J0IHsgcmVzb2x2ZSB9IGZyb20gJ3BhdGgnO1xuaW1wb3J0IHsgbWFrZUVudHJ5UG9pbnRQbHVnaW4sIHdhdGNoUmVidWlsZFBsdWdpbiB9IGZyb20gJ0BjaHJvbWUtZXh0ZW5zaW9uLWJvaWxlcnBsYXRlL2htcic7XG5pbXBvcnQgKiBhcyBjaGlsZF9wcm9jZXNzIGZyb20gJ2NoaWxkX3Byb2Nlc3MnO1xuXG5jb25zdCByb290RGlyID0gcmVzb2x2ZShfX2Rpcm5hbWUpO1xuY29uc3Qgc3JjRGlyID0gcmVzb2x2ZShyb290RGlyLCAnc3JjJyk7XG5cbmNvbnN0IGlzRGV2ID0gcHJvY2Vzcy5lbnYuX19ERVZfXyA9PT0gJ3RydWUnO1xuY29uc3QgaXNQcm9kdWN0aW9uID0gIWlzRGV2O1xuXG5mdW5jdGlvbiBidWlsZFRhaWx3aW5kQ3NzKCkge1xuICBjaGlsZF9wcm9jZXNzLmV4ZWNTeW5jKCdwbnBtIGJ1aWxkOnRhaWx3aW5kY3NzJywgeyBzdGRpbzogJ2luaGVyaXQnIH0pO1xufVxuXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xuICByZXNvbHZlOiB7XG4gICAgYWxpYXM6IHtcbiAgICAgICdAc3JjJzogc3JjRGlyLFxuICAgIH0sXG4gIH0sXG4gIGJhc2U6ICcnLFxuICBwbHVnaW5zOiBbXG4gICAgcmVhY3QoKSxcbiAgICBpc0RldiAmJiB3YXRjaFJlYnVpbGRQbHVnaW4oeyByZWZyZXNoOiB0cnVlLCBvblN0YXJ0OiBidWlsZFRhaWx3aW5kQ3NzIH0pLFxuICAgIGlzRGV2ICYmIG1ha2VFbnRyeVBvaW50UGx1Z2luKCksXG4gIF0sXG4gIHB1YmxpY0RpcjogcmVzb2x2ZShyb290RGlyLCAncHVibGljJyksXG4gIGJ1aWxkOiB7XG4gICAgbGliOiB7XG4gICAgICBlbnRyeTogcmVzb2x2ZShzcmNEaXIsICdpbmRleC50c3gnKSxcbiAgICAgIG5hbWU6ICdjb250ZW50VUknLFxuICAgICAgZm9ybWF0czogWydpaWZlJ10sXG4gICAgICBmaWxlTmFtZTogJ2luZGV4JyxcbiAgICB9LFxuICAgIG91dERpcjogcmVzb2x2ZShyb290RGlyLCAnLi4nLCAnLi4nLCAnZGlzdCcsICdjb250ZW50LXVpJyksXG4gICAgc291cmNlbWFwOiBpc0RldixcbiAgICBtaW5pZnk6IGlzUHJvZHVjdGlvbixcbiAgICByZXBvcnRDb21wcmVzc2VkU2l6ZTogaXNQcm9kdWN0aW9uLFxuICAgIHJvbGx1cE9wdGlvbnM6IHtcbiAgICAgIGV4dGVybmFsOiBbJ2Nocm9tZSddLFxuICAgIH0sXG4gIH0sXG4gIGRlZmluZToge1xuICAgICdwcm9jZXNzLmVudi5OT0RFX0VOVic6IGlzRGV2ID8gYFwiZGV2ZWxvcG1lbnRcImAgOiBgXCJwcm9kdWN0aW9uXCJgLFxuICB9LFxufSk7XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQXNaLFNBQVMsb0JBQW9CO0FBQ25iLE9BQU8sV0FBVztBQUNsQixTQUFTLGVBQWU7QUFDeEIsU0FBUyxzQkFBc0IsMEJBQTBCO0FBQ3pELFlBQVksbUJBQW1CO0FBSi9CLElBQU0sbUNBQW1DO0FBTXpDLElBQU0sVUFBVSxRQUFRLGdDQUFTO0FBQ2pDLElBQU0sU0FBUyxRQUFRLFNBQVMsS0FBSztBQUVyQyxJQUFNLFFBQVEsUUFBUSxJQUFJLFlBQVk7QUFDdEMsSUFBTSxlQUFlLENBQUM7QUFFdEIsU0FBUyxtQkFBbUI7QUFDMUIsRUFBYyx1QkFBUywwQkFBMEIsRUFBRSxPQUFPLFVBQVUsQ0FBQztBQUN2RTtBQUVBLElBQU8sc0JBQVEsYUFBYTtBQUFBLEVBQzFCLFNBQVM7QUFBQSxJQUNQLE9BQU87QUFBQSxNQUNMLFFBQVE7QUFBQSxJQUNWO0FBQUEsRUFDRjtBQUFBLEVBQ0EsTUFBTTtBQUFBLEVBQ04sU0FBUztBQUFBLElBQ1AsTUFBTTtBQUFBLElBQ04sU0FBUyxtQkFBbUIsRUFBRSxTQUFTLE1BQU0sU0FBUyxpQkFBaUIsQ0FBQztBQUFBLElBQ3hFLFNBQVMscUJBQXFCO0FBQUEsRUFDaEM7QUFBQSxFQUNBLFdBQVcsUUFBUSxTQUFTLFFBQVE7QUFBQSxFQUNwQyxPQUFPO0FBQUEsSUFDTCxLQUFLO0FBQUEsTUFDSCxPQUFPLFFBQVEsUUFBUSxXQUFXO0FBQUEsTUFDbEMsTUFBTTtBQUFBLE1BQ04sU0FBUyxDQUFDLE1BQU07QUFBQSxNQUNoQixVQUFVO0FBQUEsSUFDWjtBQUFBLElBQ0EsUUFBUSxRQUFRLFNBQVMsTUFBTSxNQUFNLFFBQVEsWUFBWTtBQUFBLElBQ3pELFdBQVc7QUFBQSxJQUNYLFFBQVE7QUFBQSxJQUNSLHNCQUFzQjtBQUFBLElBQ3RCLGVBQWU7QUFBQSxNQUNiLFVBQVUsQ0FBQyxRQUFRO0FBQUEsSUFDckI7QUFBQSxFQUNGO0FBQUEsRUFDQSxRQUFRO0FBQUEsSUFDTix3QkFBd0IsUUFBUSxrQkFBa0I7QUFBQSxFQUNwRDtBQUNGLENBQUM7IiwKICAibmFtZXMiOiBbXQp9Cg==
