// Turns Supabase's error codes into plain-English messages.
export function friendlyAuthError(error) {
  if (!error) return null;
  const code = error.code || "";
  const msg = error.message || "";
  if (code === "invalid_credentials") return "Email or password is incorrect.";
  if (code === "email_not_confirmed") return "Please confirm your email first. Check your inbox for the link.";
  if (code === "weak_password") return error.message || "That password is too weak.";
  if (code === "email_address_invalid") return "That email address doesn't look right.";
  if (code === "same_password") return "Your new password must be different from your old one.";
  if (code === "reauthentication_needed") return "For your security, log out and use \"Forgot password\" to change your password.";
  if (code.startsWith("over_") && code.endsWith("rate_limit")) return "Too many attempts. Please wait a few minutes and try again.";
  // The database rejected the new profile: in practice, a taken or reserved handle.
  if (msg.includes("Database error saving new user")) {
    return "That handle isn't available. Please choose another.";
  }
  if (msg.includes("Failed to fetch")) return "Can't reach Stacks right now. Check your connection and try again.";
  return "Something went wrong. Please try again.";
}

export function friendlyProfileError(error) {
  if (!error) return null;
  if (error.code === "23505") return "That handle is taken. Please choose another.";
  if (error.code === "23514") {
    return error.message?.includes("handle_reserved")
      ? "That handle is reserved. Please choose another."
      : "One of those values isn't allowed.";
  }
  return "Couldn't save your profile. Please try again.";
}
