import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Menu, X, Globe } from "lucide-react";

const LINKS = [
  { to: "/fonctionnalites", label: "Fonctionnalités" },
  { to: "/tarifs",           label: "Tarifs" },
  { to: "/a-propos",         label: "À propos" },
  { to: "/contact",          label: "Contact" },
];

export default function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between lg:h-18">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 shrink-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500">
                <Building2 size={18} className="text-white" />
              </div>
              <div className="leading-none">
                <span className="block text-base font-bold text-brand-500 tracking-tight">TerangaBuild</span>
                <span className="block text-[10px] font-medium text-accent-500 uppercase tracking-widest">BTP Sénégal</span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "text-brand-500 bg-brand-50"
                        : "text-gray-600 hover:text-brand-500 hover:bg-gray-50"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>

            {/* Desktop actions */}
            <div className="hidden lg:flex items-center gap-3">
              <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-brand-500 transition-colors">
                <Globe size={14} /> FR
              </button>
              <Link
                to="/connexion"
                className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:border-brand-300 hover:text-brand-600 transition-colors"
              >
                Se connecter
              </Link>
              <Link
                to="/demarrer"
                className="rounded-lg bg-accent-500 px-4 py-2 text-sm font-semibold text-white hover:bg-accent-600 transition-colors shadow-sm"
              >
                Essai gratuit
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden rounded-lg p-2 text-gray-600 hover:bg-gray-100 transition-colors"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 z-50 h-full w-72 bg-white shadow-2xl lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <Link to="/" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
                  <div className="h-7 w-7 rounded-lg bg-brand-500 flex items-center justify-center">
                    <Building2 size={15} className="text-white" />
                  </div>
                  <span className="font-bold text-brand-500">TerangaBuild</span>
                </Link>
                <button onClick={() => setMenuOpen(false)} className="p-1 rounded-lg hover:bg-gray-100">
                  <X size={20} className="text-gray-500" />
                </button>
              </div>
              <nav className="flex flex-col gap-1 p-4 flex-1">
                {LINKS.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                        isActive ? "bg-brand-50 text-brand-500" : "text-gray-700 hover:bg-gray-50"
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                ))}
              </nav>
              <div className="p-4 border-t border-gray-100 flex flex-col gap-2">
                <Link
                  to="/connexion"
                  onClick={() => setMenuOpen(false)}
                  className="w-full rounded-xl border border-gray-200 py-3 text-center text-sm font-medium text-gray-700 hover:border-brand-300 transition-colors"
                >
                  Se connecter
                </Link>
                <Link
                  to="/demarrer"
                  onClick={() => setMenuOpen(false)}
                  className="w-full rounded-xl bg-accent-500 py-3 text-center text-sm font-semibold text-white hover:bg-accent-600 transition-colors"
                >
                  Essai gratuit
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
