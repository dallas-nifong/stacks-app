import { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { normalizeHandle } from "../lib/handles";
import { AuthContext } from "./authContext";
import { friendlyAuthError, friendlyProfileError } from "./errors";

export default function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [sessionLoaded, setSessionLoaded] = useState(false);
  // The profile, tagged with the account it belongs to, so a profile is
  // never shown for the wrong reader while switching accounts.
  const [loadedProfile, setLoadedProfile] = useState({ userId: null, profile: null });
  const userId = session?.user?.id ?? null;

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setSessionLoaded(true);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  // Load the reader's profile whenever the signed-in account changes.
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    supabase.from("profiles").select("*").eq("id", userId).single().then(({ data }) => {
      if (!cancelled) setLoadedProfile({ userId, profile: data ?? null });
    });
    return () => { cancelled = true; };
  }, [userId]);

  const profileReady = !userId || loadedProfile.userId === userId;
  const profile = userId && loadedProfile.userId === userId ? loadedProfile.profile : null;

  const signUp = useCallback(async ({ email, password, handle, displayName }) => {
    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { handle: normalizeHandle(handle), display_name: displayName.trim() },
        emailRedirectTo: `${window.location.origin}/`,
      },
    });
    return friendlyAuthError(error);
  }, []);

  const signIn = useCallback(async ({ email, password }) => {
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    return error ? { message: friendlyAuthError(error), code: error.code } : null;
  }, []);

  const resendConfirmation = useCallback(async (email) => {
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: email.trim(),
      options: { emailRedirectTo: `${window.location.origin}/` },
    });
    return friendlyAuthError(error);
  }, []);

  const sendPasswordReset = useCallback(async (email) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    return friendlyAuthError(error);
  }, []);

  const updatePassword = useCallback(async (password) => {
    const { error } = await supabase.auth.updateUser({ password });
    return friendlyAuthError(error);
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
  }, []);

  // Saves changes to the reader's own profile. Returns an error message or null.
  const updateProfile = useCallback(async (changes) => {
    if (!userId) return "You're signed out.";
    const { data, error } = await supabase.from("profiles").update(changes).eq("id", userId).select().single();
    if (error) return friendlyProfileError(error);
    setLoadedProfile({ userId, profile: data });
    return null;
  }, [userId]);

  const value = {
    loading: !sessionLoaded || !profileReady,
    session,
    user: session?.user ?? null,
    profile,
    signUp, signIn, resendConfirmation, sendPasswordReset, updatePassword, signOut, updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
