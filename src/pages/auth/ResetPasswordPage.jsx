import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../auth/authContext";
import { AuthShell, Field, FooterLinks, GoldLink, Notice, PrimaryButton } from "../../auth/ui";
import { MIN_PASSWORD_LENGTH } from "../../lib/handles";

// Reached from the link in a password-reset email. Supabase signs the
// reader in from that link, and this page lets them set a new password.
export default function ResetPasswordPage() {
  const { session, updatePassword } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const passwordOk = password.length >= MIN_PASSWORD_LENGTH;

  if (!session && !done) {
    return (
      <AuthShell title="Link expired" subtitle="This reset link is invalid or has already been used.">
        <FooterLinks><GoldLink to="/forgot-password">Send a new link</GoldLink></FooterLinks>
      </AuthShell>
    );
  }

  if (done) {
    return (
      <AuthShell title="Password updated" subtitle="You're all set.">
        <PrimaryButton onClick={() => navigate("/discover")}>Continue to Stacks</PrimaryButton>
      </AuthShell>
    );
  }

  const submit = async (e) => {
    e.preventDefault();
    if (!passwordOk || busy) return;
    setBusy(true);
    setError(null);
    const message = await updatePassword(password);
    setBusy(false);
    if (message) setError(message);
    else setDone(true);
  };

  return (
    <AuthShell title="Choose a new password">
      <form onSubmit={submit} noValidate>
        {error && <Notice tone="error">{error}</Notice>}
        <Field label="New password" type="password" value={password} onChange={e => setPassword(e.target.value)}
          autoComplete="new-password"
          hint={passwordOk ? `✓ At least ${MIN_PASSWORD_LENGTH} characters` : `At least ${MIN_PASSWORD_LENGTH} characters${password ? ` (${password.length}/${MIN_PASSWORD_LENGTH})` : ""}.`}
          hintTone={passwordOk ? "ok" : "muted"} />
        <PrimaryButton type="submit" disabled={!passwordOk || busy}>{busy ? "Saving…" : "Save new password"}</PrimaryButton>
      </form>
    </AuthShell>
  );
}
