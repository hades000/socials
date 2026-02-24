import { supabase } from "../../supabaseClient";
import { AuthProvider, AUTH_ERRORS } from "../types";
import { AppUser } from "../../../types/user";

function mapUser(supaUser: any): AppUser | null {
  if (!supaUser) return null;
  return {
    uid: supaUser.id,
    email: supaUser.email ?? null,
    displayName: supaUser.user_metadata?.full_name ?? supaUser.user_metadata?.name ?? null,
    photoURL: supaUser.user_metadata?.avatar_url ?? null,
    emailVerified: !!supaUser.email_confirmed_at,
  };
}

function ensureClient() {
  if (!supabase) {
    throw new Error(
      "Supabase client is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
    );
  }
  return supabase;
}

export const supabaseAuth: AuthProvider = {
  onAuthStateChanged(cb) {
    if (!supabase) {
      console.warn("Supabase client not configured — running in unauthenticated mode.");
      cb(null);
      return () => {};
    }

    supabase.auth.getUser().then(({ data }) => {
      cb(mapUser(data.user));
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      cb(session ? mapUser(session.user) : null);
    });

    return () => subscription.unsubscribe();
  },

  getCurrentUser() {
    return null;
  },

  async signInWithEmail(email, password) {
    const client = ensureClient();
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return mapUser(data.user)!;
  },

  async signUpWithEmail(email, password) {
    const client = ensureClient();
    const { data, error } = await client.auth.signUp({ email, password });
    if (error) throw error;
    return mapUser(data.user)!;
  },

  async sendPasswordResetEmail(email) {
    const client = ensureClient();
    const { error } = await client.auth.resetPasswordForEmail(email);
    if (error) throw error;
  },

  async signInWithGoogle() {
    const client = ensureClient();
    const { data, error } = await client.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
    if (error) throw error;
    return null as any;
  },

  async signOut() {
    const client = ensureClient();
    const { error } = await client.auth.signOut();
    if (error) throw error;
  },
};

export { AUTH_ERRORS };
