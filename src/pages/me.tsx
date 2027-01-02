import { useEffect, useRef, useState } from "react";
import Router from "next/router";
import dynamic from "next/dynamic";
import DashboardHandoff from "@/components/DashboardHandoff";

// Dynamically import dashboard components
const AdminDashboard = dynamic(() => import("../components/dashboard/admin"));
const MemberDashboard = dynamic(() => import("../components/dashboard/member"));
const AmbassadorDashboard = dynamic(
  () => import("../components/dashboard/ambassador")
);
const AlumniDashboard = dynamic(() => import("../components/dashboard/alumni"));

export default function MePage() {
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userStr = localStorage.getItem("user");
    const access = localStorage.getItem("access");

    if (!access) {
      Router.replace("/login");
      return;
    }

    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        setRole(user.role);
      } catch (error) {
        Router.replace("/login");
        return;
      }
    } else {
      Router.replace("/login");
      return;
    }

    setLoading(false);
  }, []);

  // Keep the handoff screen up until the dashboard has put something on the page
  const contentRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = contentRef.current;
    if (loading || !el) return;
    if (el.childElementCount > 0) {
      setRevealed(true);
      return;
    }
    const observer = new MutationObserver(() => {
      if (el.childElementCount > 0) {
        setRevealed(true);
        observer.disconnect();
      }
    });
    observer.observe(el, { childList: true });
    return () => observer.disconnect();
  }, [loading]);

  // Render the appropriate dashboard based on role
  let dashboard: React.ReactNode = null;
  if (!loading) {
    switch (role) {
      case "ADMIN":
        dashboard = <AdminDashboard />;
        break;
      case "AMBASSADOR":
        dashboard = <AmbassadorDashboard />;
        break;
      case "ALUMNI":
        dashboard = <AlumniDashboard />;
        break;
      case "MEMBER":
        dashboard = <MemberDashboard />;
        break;
      default:
        Router.replace("/login");
    }
  }

  return (
    <>
      <div ref={contentRef} className="contents">
        {dashboard}
      </div>
      <DashboardHandoff leaving={revealed} />
    </>
  );
}
