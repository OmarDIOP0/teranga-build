import { Link } from "react-router-dom";
import { Building2, MapPin, Phone, Mail, Globe, MessageSquare, Share2 } from "lucide-react";

const COLS = [
  {
    title: "Produit",
    links: [
      { to: "/fonctionnalites", label: "Fonctionnalités" },
      { to: "/tarifs",           label: "Tarifs" },
      { to: "/demarrer",         label: "Essai gratuit" },
      { to: "/connexion",        label: "Se connecter" },
    ],
  },
  {
    title: "Entreprise",
    links: [
      { to: "/a-propos",  label: "À propos" },
      { to: "/contact",   label: "Contact" },
      { to: "#",          label: "Blog" },
      { to: "#",          label: "Presse" },
    ],
  },
  {
    title: "Support",
    links: [
      { to: "#", label: "Documentation" },
      { to: "#", label: "Centre d'aide" },
      { to: "#", label: "Statut du service" },
      { to: "#", label: "API" },
    ],
  },
  {
    title: "Légal",
    links: [
      { to: "#", label: "Mentions légales" },
      { to: "#", label: "Politique de confidentialité" },
      { to: "#", label: "CGU" },
      { to: "#", label: "Cookies" },
    ],
  },
];

export default function LandingFooter() {
  return (
    <footer className="bg-brand-950 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 gap-10 pt-16 pb-10 sm:grid-cols-2 lg:grid-cols-6">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 border border-brand-400">
                <Building2 size={18} className="text-white" />
              </div>
              <div>
                <span className="block text-base font-bold text-white">TerangaBuild</span>
                <span className="block text-[10px] font-medium text-accent-400 uppercase tracking-widest">BTP Sénégal</span>
              </div>
            </Link>
            <p className="text-sm text-brand-200 leading-relaxed max-w-xs mb-6">
              L'ERP BTP pensé pour les entrepreneurs sénégalais. Pilotez vos chantiers, équipes et finances depuis un seul outil.
            </p>

            {/* Contact */}
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2 text-xs text-brand-300">
                <MapPin size={13} className="text-accent-400 shrink-0" />
                Plateau, Dakar — Sénégal
              </li>
              <li className="flex items-center gap-2 text-xs text-brand-300">
                <Phone size={13} className="text-accent-400 shrink-0" />
                +221 33 000 00 00
              </li>
              <li className="flex items-center gap-2 text-xs text-brand-300">
                <Mail size={13} className="text-accent-400 shrink-0" />
                contact@terangabuild.sn
              </li>
            </ul>

            {/* Réseaux */}
            <div className="flex gap-3 mt-6">
              {[
                { icon: Globe,         label: "LinkedIn" },
                { icon: MessageSquare, label: "WhatsApp" },
                { icon: Share2,        label: "Facebook" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-800 hover:bg-accent-500 transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLS.map((col) => (
            <div key={col.title}>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-400">
                {col.title}
              </p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-sm text-brand-200 hover:text-white transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-brand-800 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-brand-400">
            © {new Date().getFullYear()} TerangaBuild. Tous droits réservés.
          </p>
          <p className="text-xs text-brand-400">
            Fait au Sénégal 🇸🇳 par{" "}
            <span className="text-accent-400 font-medium">Lumaya Tech</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
