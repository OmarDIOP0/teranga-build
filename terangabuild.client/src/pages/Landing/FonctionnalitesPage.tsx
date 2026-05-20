import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Building2, FileText, Users, BarChart3, FolderOpen,
  Clock, CheckCircle, ArrowRight, TrendingUp, Bell, Shield,
} from "lucide-react";
import { fadeUp } from "../../lib/motion";

const MODULES = [
  {
    icon: Building2, color: "brand",
    title: "Gestion de chantiers",
    subtitle: "Vue 360° sur chaque projet",
    features: [
      "Tableau de bord par chantier avec KPIs en temps réel",
      "Suivi de l'avancement financier et physique",
      "Alertes sur les retards et dépassements de budget",
      "Affectation des équipes et du matériel",
      "Historique complet des interventions",
    ],
    benefit: "Sachez en 10 secondes où en est chaque centime de chaque chantier.",
  },
  {
    icon: FileText, color: "accent",
    title: "Devis & Situations de travaux",
    subtitle: "Du métré à la facture sans ressaisie",
    features: [
      "Bibliothèque de prix BTP sénégalais incluse",
      "Devis multi-lots avec sous-totaux automatiques",
      "Situations de travaux avec avancement par poste",
      "Calcul automatique retenue de garantie (TVA 18%)",
      "Génération PDF professionnelle",
    ],
    benefit: "Établissez un devis complet en 30 minutes, pas en 2 jours.",
  },
  {
    icon: Users, color: "success",
    title: "Planning d'équipes",
    subtitle: "Zéro conflit de ressources",
    features: [
      "Planning visuel par semaine et par mois",
      "Affectation multi-chantiers par ouvrier",
      "Gestion des congés et absences",
      "Vue charge par compétence (maçon, ferrailleur, etc.)",
      "Alertes surcharge automatiques",
    ],
    benefit: "Finissez les conflits entre chantiers. Chaque ouvrier sait où aller.",
  },
  {
    icon: Clock, color: "brand",
    title: "Pointage terrain",
    subtitle: "Saisie en 2 clics, depuis le chantier",
    features: [
      "Pointage journalier par ouvrier et par chantier",
      "Distinction heures normales / supplémentaires",
      "Gestion des absences (maladie, congé, injustifiée)",
      "Calcul automatique du coût journalier main d'œuvre",
      "Historique et validation par le conducteur de travaux",
    ],
    benefit: "Plus de feuilles papier perdues. Le pointage alimente directement la paie.",
  },
  {
    icon: BarChart3, color: "accent",
    title: "Suivi financier & Rapports",
    subtitle: "La vision que votre comptable vous demande",
    features: [
      "CA mensuel facturé vs encaissé",
      "Rentabilité par chantier et par période",
      "Suivi des impayés avec relances automatiques",
      "Rapports exportables (Excel, PDF)",
      "Dashboard direction avec indicateurs consolidés",
    ],
    benefit: "Répondez à votre banquier en 5 minutes, pas en 5 jours.",
  },
  {
    icon: FolderOpen, color: "success",
    title: "Gestion documentaire",
    subtitle: "Tous vos documents, classés et accessibles",
    features: [
      "Classement par chantier et par type de document",
      "Plans, CCTP, PV de réception, contrats",
      "Documents administratifs (permis, assurances)",
      "Accès mobile depuis le terrain",
      "Historique des versions",
    ],
    benefit: "Fini les plans perdus. Tout le monde travaille sur la dernière version.",
  },
];

const EXTRAS = [
  { icon: Bell,       title: "Alertes intelligentes",   desc: "Notifications en temps réel sur les retards, dépassements et impayés." },
  { icon: Shield,     title: "Données sécurisées",      desc: "Hébergement sécurisé, sauvegarde automatique, accès par rôle." },
  { icon: TrendingUp, title: "Rapports automatiques",   desc: "Rapports hebdomadaires et mensuels envoyés directement dans votre boîte mail." },
];

export default function FonctionnalitesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-brand-25 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            {...fadeUp()}
            className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-600 mb-4"
          >
            Fonctionnalités complètes
          </motion.span>
          <motion.h1 {...fadeUp(0.1)} className="text-4xl sm:text-5xl font-extrabold text-brand-500 mb-5">
            Tout l'ERP BTP dont vous avez besoin.
          </motion.h1>
          <motion.p {...fadeUp(0.2)} className="text-xl text-gray-500 max-w-2xl mx-auto mb-8">
            6 modules intégrés, conçus avec des entrepreneurs BTP sénégalais. Pas de fonctionnalité inutile. Tout ce qu'il faut, exactement là où vous en avez besoin.
          </motion.p>
          <motion.div {...fadeUp(0.3)}>
            <Link
              to="/demarrer"
              className="inline-flex items-center gap-2 rounded-xl bg-accent-500 px-7 py-3.5 text-base font-bold text-white hover:bg-accent-600 transition-colors shadow-md"
            >
              Essayer gratuitement <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Modules alternés */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {MODULES.map((mod, i) => {
            const Icon = mod.icon;
            const isRight = i % 2 === 1;
            const colors = {
              brand:   { bg: "bg-brand-50",   text: "text-brand-500",   badge: "bg-brand-100 text-brand-600" },
              accent:  { bg: "bg-accent-50",  text: "text-accent-500",  badge: "bg-accent-100 text-accent-600" },
              success: { bg: "bg-success-50", text: "text-success-600", badge: "bg-success-100 text-success-700" },
            }[mod.color as "brand" | "accent" | "success"];

            return (
              <div
                key={mod.title}
                className={`grid md:grid-cols-2 gap-12 items-center py-16 border-b border-gray-100 last:border-0 ${isRight ? "md:[&>*:first-child]:order-2" : ""}`}
              >
                {/* Copy */}
                <motion.div {...fadeUp(0.05)}>
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold mb-4 ${colors.badge}`}>
                    <Icon size={12} /> {mod.subtitle}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-500 mb-4">{mod.title}</h2>
                  <ul className="space-y-2.5 mb-6">
                    {mod.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <CheckCircle size={16} className="text-success-500 mt-0.5 shrink-0" />
                        <span className="text-sm text-gray-600">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className={`rounded-xl ${colors.bg} p-4`}>
                    <p className={`text-sm font-semibold ${colors.text}`}>✦ {mod.benefit}</p>
                  </div>
                </motion.div>

                {/* Visual placeholder */}
                <motion.div {...fadeUp(0.1)}>
                  <div className={`rounded-2xl ${colors.bg} border border-gray-200 p-6 h-64 flex items-center justify-center`}>
                    <div className="text-center">
                      <div className={`mx-auto mb-3 h-16 w-16 rounded-2xl ${colors.bg} border-2 border-current flex items-center justify-center ${colors.text}`}>
                        <Icon size={32} />
                      </div>
                      <p className={`text-sm font-semibold ${colors.text}`}>{mod.title}</p>
                      <p className="text-xs text-gray-400 mt-1">Capture d'écran disponible à la démo</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Extras */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h2 {...fadeUp()} className="text-2xl font-extrabold text-brand-500 mb-10 text-center">
            Inclus dans tous les plans
          </motion.h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {EXTRAS.map((e, i) => {
              const Icon = e.icon;
              return (
                <motion.div key={e.title} {...fadeUp(i * 0.08)} className="rounded-2xl bg-white border border-gray-200 p-6">
                  <Icon size={22} className="text-brand-500 mb-3" />
                  <h3 className="text-base font-bold text-gray-800 mb-1">{e.title}</h3>
                  <p className="text-sm text-gray-500">{e.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-500">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <motion.h2 {...fadeUp()} className="text-3xl font-extrabold text-white mb-4">
            Convaincu ? Essayez gratuitement pendant 14 jours.
          </motion.h2>
          <motion.div {...fadeUp(0.1)} className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
            <Link
              to="/demarrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-500 px-7 py-3.5 text-base font-bold text-white hover:bg-accent-600 transition-colors"
            >
              Démarrer gratuitement <ArrowRight size={18} />
            </Link>
            <Link
              to="/tarifs"
              className="inline-flex items-center justify-center rounded-xl border border-brand-300 px-7 py-3.5 text-base font-semibold text-white hover:bg-brand-600 transition-colors"
            >
              Voir les tarifs
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
