import { useRouter } from "next/router";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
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
import workshopPhoto from "../../../public/assets/ecast6.webp";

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

export default function AccountFirstLogin() {
  const router = useRouter();
  const { token } = router.query as { token?: string };
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (!token) return;
    try {
      const raw = atob(token);
      const data = JSON.parse(raw);
      setEmail(data.email || "");
      setName(data.name || "");
      setRole(data.role || "");
    } catch (_e) {
      // ignore invalid token
    }
  }, [token]);

  const passwordStrength = useMemo(() => {
    if (!newPassword) return { strength: 0, label: "", color: "" };
    let strength = 0;
    if (newPassword.length >= 8) strength++;
    if (newPassword.length >= 12) strength++;
    if (/[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword)) strength++;
    if (/[0-9]/.test(newPassword)) strength++;
    if (/[^a-zA-Z0-9]/.test(newPassword)) strength++;

    if (strength <= 2) return { strength, label: "Weak", color: "bg-red-500" };
    if (strength <= 3)
      return { strength, label: "Medium", color: "bg-yellow-500" };
    return { strength, label: "Strong", color: "bg-green-500" };
  }, [newPassword]);

  const submit = async (e: React.FormEvent) => {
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
      const base =
        process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";
      const r = await fetch(`${base}/api/auth/password/change/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          current_password: currentPassword,
          new_password: newPassword,
        }),
      });
      if (!r.ok) throw new Error("fail");
      setMessage("Password changed successfully. Redirecting to login...");
      setTimeout(() => router.push("/login"), 2000);
    } catch (_e) {
      setError(
        "Password change failed. Please check your current password and try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <NavBar />
      <main className="grid min-h-[calc(100vh-5rem)] bg-slate-950 text-white lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <section className="flex items-center justify-center px-5 py-12 sm:px-10 lg:py-16">
          <div className="w-full max-w-[26rem]">
            <form
              onSubmit={submit}
              className="rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-2xl shadow-black/50 sm:p-8"
            >
              {/* Header */}
              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500 shadow-lg shadow-indigo-500/25">
                  <KeyRound className="h-7 w-7 text-white" aria-hidden="true" />
                </div>
                <h1 className="mt-5 text-[1.75rem] font-bold leading-tight tracking-tight text-white">
                  Update Your Password
                </h1>
                <p className="mt-2 text-sm text-slate-400">
                  Please set a new secure password
                </p>
              </div>

              {name && (
                <div className="mt-6 flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-3.5 py-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-sm font-semibold text-indigo-200">
                    {name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-white">
                      {name}
                    </div>
                    <div className="truncate text-xs text-slate-400">
                      {role}
                    </div>
                  </div>
                </div>
              )}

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

              {/* Email Input (readonly) */}
              <div className="mt-6">
                <label className={labelClass}>Email Address</label>
                <div className="relative">
                  <Mail className={fieldIconClass} aria-hidden="true" />
                  <input
                    className={`${inputClass} cursor-not-allowed opacity-70`}
                    placeholder="Email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    readOnly
                  />
                </div>
              </div>

              {/* Current Password Input */}
              <div className="mt-5">
                <label className={labelClass}>Current Temporary Password</label>
                <div className="relative">
                  <Lock className={fieldIconClass} aria-hidden="true" />
                  <input
                    className={`${inputClass} pr-12`}
                    placeholder="Enter your current password"
                    type={showCurrentPassword ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    aria-label={
                      showCurrentPassword ? "Hide password" : "Show password"
                    }
                    className={toggleClass}
                  >
                    {showCurrentPassword ? (
                      <EyeOff className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Eye className="h-5 w-5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* New Password Input */}
              <div className="mt-5">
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
                {/* Password Strength Indicator */}
                {newPassword && (
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Password Strength:</span>
                      <span
                        className={`font-medium ${
                          passwordStrength.label === "Weak"
                            ? "text-red-300"
                            : passwordStrength.label === "Medium"
                            ? "text-yellow-300"
                            : "text-emerald-300"
                        }`}
                      >
                        {passwordStrength.label}
                      </span>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div
                          key={level}
                          className={`h-1.5 flex-1 rounded-full transition-colors ${
                            level <= passwordStrength.strength
                              ? passwordStrength.color
                              : "bg-white/10"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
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
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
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
                  isLoading || !newPassword || newPassword !== confirmPassword
                }
                className={buttonClass}
              >
                {isLoading ? (
                  <>
                    <Loader2
                      className="h-5 w-5 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Updating Password...</span>
                  </>
                ) : (
                  <>
                    <span>Change Password</span>
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </>
                )}
              </button>

              {/* Back to Login Link */}
              <div className="mt-6 text-center text-sm">
                <Link
                  href="/login"
                  className={`inline-flex items-center gap-1.5 ${linkClass}`}
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to login</span>
                </Link>
              </div>
            </form>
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
