import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import path from "path";
import { getSupabaseKeyKind } from "./src/lib/supabaseKey";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const publishableKey = env.VITE_SUPABASE_PUBLISHABLE_KEY;

  if (
    publishableKey &&
    getSupabaseKeyKind(publishableKey) !== "publishable" &&
    getSupabaseKeyKind(publishableKey) !== "anon"
  ) {
    throw new Error(
      "VITE_SUPABASE_PUBLISHABLE_KEY must be a Supabase publishable key or legacy anon key; secret/service-role keys are forbidden in browser builds.",
    );
  }

  for (const [name, value] of Object.entries(env)) {
    if (
      name.startsWith("VITE_SUPABASE_") &&
      name.endsWith("_KEY") &&
      getSupabaseKeyKind(value) === "secret"
    ) {
      throw new Error(
        `${name} contains a Supabase secret/service-role key. Remove it from VITE_ variables; use a publishable key for browser access.`,
      );
    }
  }

  return {
    plugins: [react()],
    publicDir: "./static",
    base: "./",
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
  };
});
