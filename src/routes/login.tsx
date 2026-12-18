import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";
import { getCurrentProfile, roleHome } from "@/lib/auth";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in | AvantStay Learning OS" },
      { name: "description", content: "Sign in to the AvantStay Operations Learning Workbench." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"password" | "magic" | "reset" | "new-password">("password");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    if (window.location.hash.includes("type=recovery")) {
      setMode("new-password");
      return;
    }
    supabase.auth.getSession().then(async ({ data }) => {
      if (!data.session) return;
      try {
        const profile = await getCurrentProfile(data.session.user);
        if (profile?.is_active === false) {
          await supabase.auth.signOut();
          setError("This account is deactivated. Contact Market Operations.");
          return;
        }
        await navigate({ to: roleHome(profile?.role), replace: true });
      } catch {
        await navigate({ to: "/", replace: true });
      }
    });
  }, [navigate]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) {
      setError("Supabase authentication is not configured.");
      return;
    }
    setSubmitting(true);
    setError("");
    setNotice("");
    try {
      if (mode === "password") {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        const profile = await getCurrentProfile(data.user);
        if (profile?.is_active === false) {
          await supabase.auth.signOut();
          setError("This account is deactivated. Contact Market Operations.");
          return;
        }
        await navigate({ to: roleHome(profile?.role), replace: true });
      } else if (mode === "new-password") {
        if (password !== confirmPassword) throw new Error("Passwords do not match.");
        if (password.length < 8) throw new Error("Use at least 8 characters.");
        const { error: updateError } = await supabase.auth.updateUser({ password });
        if (updateError) throw updateError;
        setNotice("Password updated. You can now sign in.");
        setMode("password");
        setPassword("");
        setConfirmPassword("");
      } else if (mode === "magic") {
        const { error: otpError } = await supabase.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: `${window.location.origin}/login` },
        });
        if (otpError) throw otpError;
        setNotice("Check your email for a secure sign-in link.");
      } else {
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/login`,
        });
        if (resetError) throw resetError;
        setNotice("Check your email for password reset instructions.");
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to complete sign-in.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <div className="login-brand">
          <span className="brand-word">avantstay</span>
          <span className="brand-product">LEARNING OS</span>
        </div>
        <div className="login-heading">
          <span>OPERATIONS WORKBENCH</span>
          <h1 id="login-title">
            {mode === "reset"
              ? "Reset password"
              : mode === "new-password"
                ? "Choose a new password"
                : "Welcome back"}
          </h1>
          <p>
            {mode === "password"
              ? "Sign in to your learning workspace."
              : mode === "magic"
                ? "Get a secure link sent to your email."
                : mode === "new-password"
                  ? "Create a new password for this account."
                  : "Enter your account email to receive reset instructions."}
          </p>
        </div>
        {error ? (
          <div className="login-alert login-alert-error" role="alert">
            {error}
          </div>
        ) : null}
        {notice ? (
          <div className="login-alert" role="status">
            {notice}
          </div>
        ) : null}
        <form className="login-form" onSubmit={submit}>
          <label className="field-label">
            <span>Email address</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </label>
          {mode === "password" || mode === "new-password" ? (
            <>
              <label className="field-label">
                <span>{mode === "new-password" ? "New password" : "Password"}</span>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete={mode === "new-password" ? "new-password" : "current-password"}
                  required
                  minLength={mode === "new-password" ? 8 : undefined}
                />
              </label>
              {mode === "new-password" ? (
                <label className="field-label">
                  <span>Confirm new password</span>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    autoComplete="new-password"
                    required
                    minLength={8}
                  />
                </label>
              ) : null}
            </>
          ) : null}
          <button className="login-submit" type="submit" disabled={submitting}>
            {submitting
              ? "Please wait…"
              : mode === "password"
                ? "Sign in"
                : mode === "magic"
                  ? "Send magic link"
                  : mode === "new-password"
                    ? "Update password"
                    : "Send reset link"}
          </button>
        </form>
        <div className="login-options">
          {mode !== "password" ? (
            <button
              type="button"
              onClick={() => {
                setMode("password");
                setError("");
                setNotice("");
              }}
            >
              Back to password sign-in
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  setMode("magic");
                  setError("");
                  setNotice("");
                }}
              >
                Sign in with magic link
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("reset");
                  setError("");
                  setNotice("");
                }}
              >
                Forgot password
              </button>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
