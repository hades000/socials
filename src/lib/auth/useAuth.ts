import { useEffect, useState, useCallback } from "react";
import { authProvider, AUTH_ERRORS } from "./provider";
import { AppUser } from "../../types/user";

export function useAuth() {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const unsubscribe = authProvider.onAuthStateChanged((u) => {
      setUser(u);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const u = await authProvider.signInWithEmail(email, password);
      setUser(u);
      return u;
    } catch (err: any) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const signUpWithEmail = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const u = await authProvider.signUpWithEmail(email, password);
      setUser(u);
      return u;
    } catch (err: any) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      return await authProvider.signInWithGoogle();
    } catch (err: any) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const sendPasswordResetEmail = useCallback(async (email: string) => {
    setError(null);
    try {
      await authProvider.sendPasswordResetEmail(email);
    } catch (err: any) {
      setError(err);
      throw err;
    }
  }, []);

  const signOut = useCallback(async () => {
    await authProvider.signOut();
    setUser(null);
  }, []);

  return {
    user,
    loading,
    error,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    sendPasswordResetEmail,
    signOut,
    AUTH_ERRORS,
  };
}
