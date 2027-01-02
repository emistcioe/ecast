import { useEffect, useState } from "react";
import Image from "next/image";
import Logo from "../../public/assets/ecast-logo.png";

interface DashboardHandoffProps {
  message?: string;
  /** Fade in over the current page (used when leaving the login form). */
  entering?: boolean;
  /** Fade out to reveal the page underneath, then unmount. */
  leaving?: boolean;
}

/**
 * Full-screen loading screen shared by the login page and the dashboard page,
 * so the switch between the two is visually continuous.
 */
export default function DashboardHandoff({
  message = "Opening your dashboard",
  entering = false,
  leaving = false,
}: DashboardHandoffProps) {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => setGone(true), 400);
    return () => clearTimeout(timer);
  }, [leaving]);

  if (gone) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[60] flex flex-col items-center justify-center bg-slate-950 px-6 text-center transition-opacity duration-300 ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      } ${entering ? "animate-handoff-in" : ""}`}
    >
      <Image src={Logo} alt="" className="h-16 w-16" />
      <p className="mt-6 text-sm font-medium text-slate-200">{message}</p>
      <div
        className="mt-4 h-[3px] w-40 overflow-hidden rounded-full bg-white/10"
        aria-hidden="true"
      >
        <div className="animate-handoff-bar h-full w-2/5 rounded-full bg-indigo-400" />
      </div>
    </div>
  );
}
