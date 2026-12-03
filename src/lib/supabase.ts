import { createClient } from "@supabase/supabase-js";
import type { Database } from "./supabase.types";
import { getSupabaseKeyKind } from "./supabaseKey";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const keyKind = supabasePublishableKey
  ? getSupabaseKeyKind(supabasePublishableKey)
  : "invalid";

export const supabaseConfigurationError = !supabaseUrl
  ? "Set VITE_SUPABASE_URL to configure Supabase."
  : !supabasePublishableKey
    ? "Set VITE_SUPABASE_PUBLISHABLE_KEY to a Supabase publishable key or legacy anon key."
    : keyKind !== "publishable" && keyKind !== "anon"
      ? "The browser client only accepts a Supabase publishable key or legacy anon key. Secret and service-role keys are blocked."
      : "";

export const supabase =
  supabaseUrl &&
  supabasePublishableKey &&
  (keyKind === "publishable" || keyKind === "anon")
    ? createClient<Database>(supabaseUrl, supabasePublishableKey)
    : null;
