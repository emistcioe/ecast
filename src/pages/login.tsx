import { useState, useEffect } from "react";
import Router, { useRouter } from "next/router";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  User,
} from "lucide-react";
import NavBar from "@/components/nav";
import Footer from "@/components/footar";
import DashboardHandoff from "@/components/DashboardHandoff";
import { useAuth } from "@/lib/hooks/auth";
import workshopPhoto from "../../public/assets/ecast6.webp";

const inputClass =
  "block h-12 w-full rounded-lg border border-white/10 bg-white/5 pl-11 pr-4 text-base text-white outline-none transition-colors placeholder:text-slate-500 hover:border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30 sm:text-[15px]";

const linkClass =
  "rounded-sm font-medium text-indigo-300 underline-offset-4 transition-colors hover:text-indigo-200 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);
  // Set once sign-in has succeeded and we are on the way to the next page
  const [handoff, setHandoff] = useState<"dashboard" | "account" | null>(null);
  const router = useRouter();

  const { login } = useAuth();

  // Check for session_expired query param
  useEffect(() => {
    if (router.query.session_expired === "true") {
      setSessionExpired(true);
      // Clear the query param after showing the message
      const timer = setTimeout(() => {
        router.replace("/login", undefined, { shallow: true });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [router.query.session_expired]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSessionExpired(false);
    setIsLoading(true);
    try {
      const user = await login(username, password);
      // First-login password change enforcement
      const role = user?.role || "MEMBER";
      const isChanged = !!user?.is_password_changed;
      if (!isChanged) {
        // For members/admins with committee positions, show that instead of just role
        let displayRole = role;
        if (
          (role === "MEMBER" || role === "ADMIN") &&
          user?.committee_position
        ) {
          displayRole = user.committee_position;
        }

        const payload = {
          email: user?.email,
          name: user?.first_name || user?.username,
          role: displayRole,
        };
        const token =
          typeof window !== "undefined" ? btoa(JSON.stringify(payload)) : "";
        setHandoff("account");
        Router.push(`/account/${token}`);
        return;
      }
      // Give the handoff screen time to fade in before the dashboard replaces this page
      setHandoff("dashboard");
      Router.prefetch("/me");
      setTimeout(() => Router.push("/me"), 220);
    } catch (e) {
      setError("Invalid username or password. Please try again.");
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
                  Welcome Back
                </h1>
                <p className="mt-2 text-sm text-slate-400">
                  Sign in to continue to your account
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div
                  id="login-error"
                  role="alert"
                  className="mt-6 flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-3 text-sm text-red-200"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{error}</span>
                </div>
              )}

              {/* Session Expired Warning */}
              {sessionExpired && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-2.5 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3.5 py-3 text-sm"
                >
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-amber-200">
                      Session Expired
                    </p>
                    <p className="mt-0.5 text-amber-100/80">
                      Your permissions have been updated. Please log in again.
                    </p>
                  </div>
                </div>
              )}

              {/* Username Input */}
              <div className="mt-6">
                <label
                  htmlFor="login-username"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Username
                </label>
                <div className="relative">
                  <User
                    className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="login-username"
                    name="username"
                    autoComplete="username"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    className={inputClass}
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    aria-describedby={error ? "login-error" : undefined}
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="mt-5">
                <label
                  htmlFor="login-password"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="login-password"
                    name="password"
                    autoComplete="current-password"
                    className={`${inputClass} pr-12`}
                    placeholder="Enter your password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    aria-describedby={error ? "login-error" : undefined}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-lg text-slate-400 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Eye className="h-5 w-5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* Forgot Password Link */}
              <div className="mt-4 flex justify-end text-sm">
                <Link href="/reset-password" className={linkClass}>
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || !!handoff}
                className={`mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-indigo-500 text-base font-semibold text-white shadow-lg shadow-indigo-500/20 transition-colors hover:bg-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed ${
                  handoff ? "" : "disabled:opacity-60"
                }`}
              >
                {handoff ? (
                  <>
                    <Check className="h-5 w-5" aria-hidden="true" />
                    <span>Signed in</span>
                  </>
                ) : isLoading ? (
                  <>
                    <Loader2
                      className="h-5 w-5 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-400">
              Not part of ECAST yet?{" "}
              <Link href="/join-us/members" className={linkClass}>
                Join as a member
              </Link>{" "}
              or{" "}
              <Link href="/join-us/ambassadors" className={linkClass}>
                become an ambassador
              </Link>
              .
            </p>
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
      {handoff === "dashboard" && <DashboardHandoff entering />}
    </>
  );
};

export default LoginPage;
