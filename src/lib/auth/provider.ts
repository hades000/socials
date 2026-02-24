import { supabaseAuth, AUTH_ERRORS } from "./adapters/supabase";
import type { AuthProvider } from "./types";

export const authProvider: AuthProvider = supabaseAuth;
export { AUTH_ERRORS };
