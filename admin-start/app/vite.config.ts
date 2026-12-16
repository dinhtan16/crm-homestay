import { defineConfig, loadEnv } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, "ADMIN_");
  for (const [key, value] of Object.entries(env)) process.env[key] ??= value;
  return { plugins: [tanstackStart(), nitro({ preset: "node-server" }), react()] };
});
