import { useState } from "react";
import { useAuth } from "../../auth/authContext";
import { AuthShell, Field, FooterLinks, GoldLink, Notice, PrimaryButton } from "../../auth/ui";
import { handleProblem, MIN_PASSWORD_LENGTH } from "../../lib/handles";

export default function SignUpPage() {
  const { signUp } = useAuth();
  const [displayName, setDisplayName] = useState("");
  const [handle, setHandle] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [sentTo, setSentTo] = useState(null);

  const handleIssue = handle ? handleProblem(handle) : null;
  const passwordOk = password.length >= MIN_PASSWORD_LENGTH;
  const canSubmit = handle && !handleIssue && email.includes("@") && passwordOk && !busy;

  const submit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setBusy(true);
    setError(null);
    const message = await signUp({ email, password, handle, displayName: displayName || handle });
    setBusy(false);
    if (message) setError(message);
    else setSentTo(email.trim());
  };

  if (sentTo) {
    return (
      <AuthShell title="Check your email" subtitle="One last step to join Stacks.">
        <Notice>
          We sent a confirmation link to <strong style={{ color: "#eee" }}>{sentTo}</strong>. Click it to finish
          creating your account. It may take a minute to arrive, so check your spam folder too.
        </Notice>
        <FooterLinks>Already confirmed? <GoldLink to="/login">Log in</GoldLink></FooterLinks>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Join Stacks" subtitle="Where your next favorite book finds you.">
      <form onSubmit={submit} noValidate>
        {error && <Notice tone="error">{error}</Notice>}
        <Field label="Your name" value={displayName} onChange={e => setDisplayName(e.target.value)}
          maxLength={50} autoComplete="name" placeholder="How other readers will see you" />
        <Field label="Handle" prefix="@" value={handle} maxLength={20} autoComplete="username"
          onChange={e => setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))}
          hint={handleIssue || "3–20 characters: lowercase letters, numbers, underscores."}
          hintTone={handleIssue ? "error" : "muted"} />
        <Field label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" />
        <Field label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)}
          autoComplete="new-password"
          hint={passwordOk
            ? `✓ At least ${MIN_PASSWORD_LENGTH} characters`
            : `At least ${MIN_PASSWORD_LENGTH} characters${password ? ` (${password.length}/${MIN_PASSWORD_LENGTH})` : ""}. A short phrase is easiest to remember.`}
          hintTone={passwordOk ? "ok" : "muted"} />
        <PrimaryButton type="submit" disabled={!canSubmit}>{busy ? "Creating account…" : "Create account"}</PrimaryButton>
      </form>
      <FooterLinks>Already have an account? <GoldLink to="/login">Log in</GoldLink></FooterLinks>
    </AuthShell>
  );
}
