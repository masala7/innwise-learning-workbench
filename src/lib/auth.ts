import { supabase } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";

export type Profile = {
  id: string;
  full_name: string | null;
  email: string | null;
  role: "admin" | "sme" | "director" | "field_learner";
  region: string | null;
  preferred_language: string;
  is_active: boolean;
};

export async function getCurrentProfile(user: User): Promise<Profile | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("profiles")
    .select("id,full_name,email,role,region,preferred_language,is_active")
    .eq("id", user.id)
    .maybeSingle();
  if (error) throw error;
  return data as Profile | null;
}

export function roleHome(role?: Profile["role"]) {
  if (role === "field_learner") return "/field";
  if (role === "sme") return "/intake";
  if (role === "director") return "/leadership";
  return "/";
}
