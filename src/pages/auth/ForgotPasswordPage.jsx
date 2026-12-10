import { useState } from "react";
import { useAuth } from "../../auth/authContext";
import { AuthShell, Field, FooterLinks, GoldLink, Notice, PrimaryButton } from "../../auth/ui";

export default function ForgotPasswordPage() {
  const { sendPasswordReset } = useAuth();
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [sentTo, setSentTo] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if (!email.includes("@") || busy) return;
    setBusy(true);
    setError(null);
    const message = await sendPasswordReset(email);
    setBusy(false);
    if (message) setError(message);
    else setSentTo(email.trim());
  };

  if (sentTo) {
    return (
      <AuthShell title="Check your email">
        {/* Same message whether or not the account exists, so this page
            can't be used to find out who has an account. */}
        <Notice>
          If there's a Stacks account for <strong style={{ color: "#eee" }}>{sentTo}</strong>, we've sent it a
          link to choose a new password. The link works once and expires after an hour.
        </Notice>
        <FooterLinks><GoldLink to="/login">Back to log in</GoldLink></FooterLinks>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Reset your password" subtitle="We'll email you a link to choose a new one.">
      <form onSubmit={submit} noValidate>
        {error && <Notice tone="error">{error}</Notice>}
        <Field label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" />
        <PrimaryButton type="submit" disabled={!email.includes("@") || busy}>{busy ? "Sending…" : "Send reset link"}</PrimaryButton>
      </form>
      <FooterLinks>Remembered it? <GoldLink to="/login">Log in</GoldLink></FooterLinks>
    </AuthShell>
  );
}
