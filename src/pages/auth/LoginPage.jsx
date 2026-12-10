import { useState } from "react";
import { useAuth } from "../../auth/authContext";
import { AuthShell, Field, FooterLinks, GoldLink, Notice, PrimaryButton } from "../../auth/ui";

export default function LoginPage() {
  const { signIn, resendConfirmation } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [unconfirmed, setUnconfirmed] = useState(false);
  const [info, setInfo] = useState(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!email || !password || busy) return;
    setBusy(true);
    setError(null);
    setInfo(null);
    const result = await signIn({ email, password });
    setBusy(false);
    if (result) {
      setError(result.message);
      setUnconfirmed(result.code === "email_not_confirmed");
    }
    // On success the app switches to the signed-in view by itself.
  };

  const resend = async () => {
    const message = await resendConfirmation(email);
    setError(message);
    if (!message) {
      setUnconfirmed(false);
      setInfo(`We sent a new confirmation link to ${email.trim()}.`);
    }
  };

  return (
    <AuthShell title="Welcome back" subtitle="Log in to your Stacks.">
      <form onSubmit={submit} noValidate>
        {error && (
          <Notice tone="error">
            {error}
            {unconfirmed && (
              <> <button type="button" onClick={resend} style={{ background: "none", border: "none", padding: 0, color: "#E8A838", fontWeight: 600, cursor: "pointer", fontSize: 13 }}>Send the link again</button></>
            )}
          </Notice>
        )}
        {info && <Notice>{info}</Notice>}
        <Field label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" />
        <Field label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" />
        <p style={{ textAlign: "right", margin: "-6px 0 8px", fontSize: 13 }}><GoldLink to="/forgot-password">Forgot password?</GoldLink></p>
        <PrimaryButton type="submit" disabled={!email || !password || busy}>{busy ? "Logging in…" : "Log in"}</PrimaryButton>
      </form>
      <FooterLinks>New to Stacks? <GoldLink to="/signup">Create an account</GoldLink></FooterLinks>
    </AuthShell>
  );
}
