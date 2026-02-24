import { AppUser } from "../../types/user";

export interface AuthProvider {
  onAuthStateChanged(cb: (user: AppUser | null) => void): () => void;
  getCurrentUser(): AppUser | null;
  signInWithEmail(email: string, password: string): Promise<AppUser>;
  signUpWithEmail(email: string, password: string): Promise<AppUser>;
  sendPasswordResetEmail(email: string): Promise<void>;
  signInWithGoogle(): Promise<AppUser>;
  signOut(): Promise<void>;
}

export const AUTH_ERRORS: Record<string, string> = {
  "User already registered": "A user with that email already exists",
  "Invalid login credentials": "Invalid email or password",
  "Email not confirmed": "Please verify your email address",
  "Password should be at least 6 characters": "Password should be at least 6 characters",
  "Unable to validate email address: invalid format": "Invalid email address",
};
