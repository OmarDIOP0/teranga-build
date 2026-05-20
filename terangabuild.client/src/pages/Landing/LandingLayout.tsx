import { Outlet } from "react-router-dom";
import LandingNavbar from "../../components/landing/LandingNavbar";
import LandingFooter from "../../components/landing/LandingFooter";

export default function LandingLayout() {
  return (
    <div className="min-h-screen bg-white font-outfit antialiased">
      <LandingNavbar />
      <main>
        <Outlet />
      </main>
      <LandingFooter />
    </div>
  );
}
