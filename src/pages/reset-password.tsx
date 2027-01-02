import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  AtSign,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  Mail,
} from "lucide-react";
import NavBar from "@/components/nav";
import Footer from "@/components/footar";
import workshopPhoto from "../../public/assets/ecast6.webp";

// Same form styles as the login page
const inputClass =
  "block h-12 w-full rounded-lg border border-white/10 bg-white/5 pl-11 pr-4 text-base text-white outline-none transition-colors placeholder:text-slate-500 hover:border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30 sm:text-[15px]";

const linkClass =
  "rounded-sm font-medium text-indigo-300 underline-offset-4 transition-colors hover:text-indigo-200 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400";

const labelClass = "mb-2 block text-sm font-medium text-slate-300";

const fieldIconClass =
  "pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400";

const toggleClass =
  "absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-lg text-slate-400 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400";

const buttonClass =
  "mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-indigo-500 text-base font-semibold text-white shadow-lg shadow-indigo-500/20 transition-colors hover:bg-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-60";

const errorClass =
  "mt-6 flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-3 text-sm text-red-200";

const successClass =
  "mt-6 flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-3 text-sm text-emerald-200";

export default function ResetPasswordPage() {
  const router = useRouter();
  const { uid, token } = router.query as { uid?: string; token?: string };
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const base = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";

  const requestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch(`${base}/api/auth/password-reset/request-jwt/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, base_url: window.location.origin }),
      });
      if (res.ok) {
        setMessage(
          "If the email exists, a reset link has been sent to your inbox. Please check your email."
        );
        setEmail("");
      } else {
        setError("Failed to request reset. Please try again.");
      }
    } catch (err) {
      setError("An error occurred. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const confirmReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters long");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch(`${base}/api/auth/password-reset/confirm/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uid, token, new_password: newPassword }),
      });
      if (res.ok) {
        setMessage("Password reset successful! Redirecting to login...");
        setTimeout(() => router.push("/login"), 2000);
      } else {
        setError("Invalid or expired reset link. Please request a new one.");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const hasToken = !!uid && !!token;

  return (
    <>
      <NavBar />
      <main className="grid min-h-[calc(100vh-5rem)] bg-slate-950 text-white lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <section className="flex items-center justify-center px-5 py-12 sm:px-10 lg:py-16">
          <div className="w-full max-w-[26rem]">
            <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-2xl shadow-black/50 sm:p-8">
              {!hasToken ? (
                <>
                  {/* Request Reset Form */}
                  <div className="text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500 shadow-lg shadow-indigo-500/25">
                      <Mail className="h-7 w-7 text-white" aria-hidden="true" />
                    </div>
                    <h1 className="mt-5 text-[1.75rem] font-bold leading-tight tracking-tight text-white">
                      Reset Your Password
                    </h1>
                    <p className="mt-2 text-sm text-slate-400">
                      Enter your email to receive a password reset link
                    </p>
                  </div>

                  {/* Success Message */}
                  {message && (
                    <div className={successClass}>
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{message}</span>
                    </div>
                  )}

                  {/* Error Message */}
                  {error && (
                    <div className={errorClass}>
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{error}</span>
                    </div>
                  )}

                  <form onSubmit={requestReset}>
                    {/* Email Input */}
                    <div className="mt-6">
                      <label className={labelClass}>Email Address</label>
                      <div className="relative">
                        <AtSign className={fieldIconClass} aria-hidden="true" />
                        <input
                          className={inputClass}
                          placeholder="Enter your email address"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className={buttonClass}
                    >
                      {isLoading ? (
                        <>
                          <Loader2
                            className="h-5 w-5 animate-spin"
                            aria-hidden="true"
                          />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Reset Link</span>
                          <ArrowRight className="h-5 w-5" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </form>

                  {/* Back to Login Link */}
                  <div className="mt-6 text-center text-sm">
                    <a
                      href="/login"
                      className={`inline-flex items-center gap-1.5 ${linkClass}`}
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Back to login</span>
                    </a>
                  </div>
                </>
              ) : (
                <>
                  {/* Confirm Reset Form */}
                  <div className="text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500 shadow-lg shadow-indigo-500/25">
                      <KeyRound
                        className="h-7 w-7 text-white"
                        aria-hidden="true"
                      />
                    </div>
                    <h1 className="mt-5 text-[1.75rem] font-bold leading-tight tracking-tight text-white">
                      Set New Password
                    </h1>
                    <p className="mt-2 text-sm text-slate-400">
                      Choose a strong password for your account
                    </p>
                  </div>

                  {/* Success Message */}
                  {message && (
                    <div className={successClass}>
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{message}</span>
                    </div>
                  )}

                  {/* Error Message */}
                  {error && (
                    <div className={errorClass}>
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{error}</span>
                    </div>
                  )}

                  <form onSubmit={confirmReset}>
                    {/* New Password Input */}
                    <div className="mt-6">
                      <label className={labelClass}>New Password</label>
                      <div className="relative">
                        <Lock className={fieldIconClass} aria-hidden="true" />
                        <input
                          className={`${inputClass} pr-12`}
                          placeholder="Enter your new password"
                          type={showNewPassword ? "text" : "password"}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          aria-label={
                            showNewPassword ? "Hide password" : "Show password"
                          }
                          className={toggleClass}
                        >
                          {showNewPassword ? (
                            <EyeOff className="h-5 w-5" aria-hidden="true" />
                          ) : (
                            <Eye className="h-5 w-5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Confirm Password Input */}
                    <div className="mt-5">
                      <label className={labelClass}>Confirm New Password</label>
                      <div className="relative">
                        <Lock className={fieldIconClass} aria-hidden="true" />
                        <input
                          className={`${inputClass} pr-12`}
                          placeholder="Confirm your new password"
                          type={showConfirmPassword ? "text" : "password"}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                          aria-label={
                            showConfirmPassword
                              ? "Hide password"
                              : "Show password"
                          }
                          className={toggleClass}
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="h-5 w-5" aria-hidden="true" />
                          ) : (
                            <Eye className="h-5 w-5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                      {confirmPassword && newPassword !== confirmPassword && (
                        <p className="mt-2 text-xs text-red-300">
                          Passwords do not match
                        </p>
                      )}
                      {confirmPassword && newPassword === confirmPassword && (
                        <p className="mt-2 text-xs text-emerald-300">
                          Passwords match
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={
                        isLoading ||
                        !newPassword ||
                        newPassword !== confirmPassword
                      }
                      className={buttonClass}
                    >
                      {isLoading ? (
                        <>
                          <Loader2
                            className="h-5 w-5 animate-spin"
                            aria-hidden="true"
                          />
                          <span>Resetting Password...</span>
                        </>
                      ) : (
                        <>
                          <span>Reset Password</span>
                          <ArrowRight className="h-5 w-5" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </form>

                  {/* Back to Login Link */}
                  <div className="mt-6 text-center text-sm">
                    <a
                      href="/login"
                      className={`inline-flex items-center gap-1.5 ${linkClass}`}
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Back to login</span>
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        <aside className="relative hidden overflow-hidden border-l border-white/10 lg:block">
          <Image
            src={workshopPhoto}
            alt="Students with laptops watching two presenters explain a Linux terminal on a large screen"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 55vw, 0px"
            className="object-cover saturate-[.85]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/20"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-0 px-10 pb-10 xl:px-14 xl:pb-14">
            <div className="-ml-10 flex items-center gap-3 xl:-ml-14">
              <span
                className="h-px w-10 bg-white/50 xl:w-14"
                aria-hidden="true"
              />
              <span
                className="h-2 w-2 rounded-full border border-white/70"
                aria-hidden="true"
              />
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-gray-200">
                Estd 2016 · Thapathali Campus
              </p>
            </div>
            <p className="mt-5 max-w-lg text-3xl font-medium leading-tight text-gray-400 xl:text-4xl xl:leading-tight">
              <span className="sr-only">
                Electronics and Computer Community Amidst Students, Thapathali
              </span>
              <span aria-hidden="true">
                <b className="font-bold text-white">E</b>lectronics and{" "}
                <b className="font-bold text-white">C</b>omputer Community{" "}
                <b className="font-bold text-white">A</b>midst{" "}
                <b className="font-bold text-white">S</b>tudents,{" "}
                <b className="font-bold text-white">T</b>hapathali
              </span>
            </p>
            <p className="mt-5 text-sm text-gray-400">
              From an ECAST Linux workshop.
            </p>
          </div>
        </aside>
      </main>
      <Footer />
    </>
  );
}
