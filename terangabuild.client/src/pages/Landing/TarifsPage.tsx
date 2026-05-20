import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, X, ArrowRight, HelpCircle } from "lucide-react";
import { useState } from "react";
import { fadeUp } from "../../lib/motion";

const PLANS = [
  {
    name: "Artisan",
    priceM: 15_000, priceY: 12_000,
    desc: "Pour l'entrepreneur individuel et le petit tâcheron.",
    color: "border-gray-200",
    features: [
      { label: "Utilisateurs",          value: "1" },
      { label: "Chantiers actifs",       value: "5" },
      { label: "Devis & factures",       value: "Illimités" },
      { label: "Situations de travaux",  value: true },
      { label: "Planning d'équipes",     value: false },
      { label: "Pointage terrain",       value: false },
      { label: "Rapports avancés",       value: false },
      { label: "API & intégrations",     value: false },
      { label: "Support",                value: "Email" },
    ],
    cta: "Démarrer gratuitement",
    highlight: false,
  },
  {
    name: "PME",
    priceM: 45_000, priceY: 36_000,
    desc: "La solution complète pour les PME BTP en croissance.",
    color: "border-brand-500 ring-2 ring-brand-500",
    features: [
      { label: "Utilisateurs",          value: "5" },
      { label: "Chantiers actifs",       value: "Illimités" },
      { label: "Devis & factures",       value: "Illimités" },
      { label: "Situations de travaux",  value: true },
      { label: "Planning d'équipes",     value: true },
      { label: "Pointage terrain",       value: true },
      { label: "Rapports avancés",       value: true },
      { label: "API & intégrations",     value: false },
      { label: "Support",                value: "Prioritaire" },
    ],
    cta: "Essayer 14 jours gratuit",
    highlight: true,
  },
  {
    name: "Entreprise",
    priceM: 120_000, priceY: 96_000,
    desc: "Pour les grandes entreprises avec des besoins sur mesure.",
    color: "border-gray-200",
    features: [
      { label: "Utilisateurs",          value: "Illimités" },
      { label: "Chantiers actifs",       value: "Illimités" },
      { label: "Devis & factures",       value: "Illimités" },
      { label: "Situations de travaux",  value: true },
      { label: "Planning d'équipes",     value: true },
      { label: "Pointage terrain",       value: true },
      { label: "Rapports avancés",       value: true },
      { label: "API & intégrations",     value: true },
      { label: "Support",                value: "Dédié 24/7" },
    ],
    cta: "Contacter l'équipe",
    highlight: false,
  },
];

const FAQS = [
  {
    q: "Puis-je changer de plan à tout moment ?",
    a: "Oui, vous pouvez monter ou descendre de plan à tout moment. Le changement prend effet immédiatement et la facturation est ajustée au prorata.",
  },
  {
    q: "Y a-t-il un engagement minimum ?",
    a: "Non. En facturation mensuelle, vous pouvez résilier à tout moment. En facturation annuelle, vous bénéficiez de 20% de réduction.",
  },
  {
    q: "Mes données sont-elles sécurisées ?",
    a: "Vos données sont hébergées au Sénégal et en Europe, chiffrées en transit et au repos. Sauvegarde automatique quotidienne.",
  },
  {
    q: "Est-ce que vous proposez une formation ?",
    a: "Chaque plan inclut une documentation complète et des tutoriels vidéo. Les plans PME et Entreprise incluent une session d'onboarding en direct.",
  },
  {
    q: "La TVA est-elle incluse dans les tarifs affichés ?",
    a: "Non, les tarifs sont affichés HT. La TVA au taux sénégalais de 18% s'applique sur la facture.",
  },
  {
    q: "Puis-je essayer avant de payer ?",
    a: "Oui. Tous les plans démarrent avec 14 jours d'essai gratuit, sans carte bancaire. Vous choisissez votre plan à l'issue de l'essai.",
  },
];

const fmt = (n: number) => new Intl.NumberFormat("fr-FR").format(n);

export default function TarifsPage() {
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white text-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.h1 {...fadeUp()} className="text-4xl sm:text-5xl font-extrabold text-brand-500 mb-4">
            Des tarifs honnêtes, adaptés au Sénégal.
          </motion.h1>
          <motion.p {...fadeUp(0.1)} className="text-xl text-gray-500 max-w-xl mx-auto mb-8">
            Commencez gratuitement. Évoluez quand votre activité grandit.
          </motion.p>

          {/* Toggle mensuel / annuel */}
          <motion.div {...fadeUp(0.15)} className="inline-flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-1.5 shadow-sm">
            <button
              onClick={() => setAnnual(false)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${!annual ? "bg-brand-500 text-white shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
            >
              Mensuel
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all flex items-center gap-2 ${annual ? "bg-brand-500 text-white shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
            >
              Annuel
              <span className={`rounded-full text-[10px] font-bold px-2 py-0.5 ${annual ? "bg-accent-500 text-white" : "bg-success-100 text-success-700"}`}>
                −20%
              </span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map((plan, i) => (
              <motion.div
                key={plan.name}
                {...fadeUp(i * 0.1)}
                className={`rounded-2xl border p-7 flex flex-col gap-5 ${plan.color} ${plan.highlight ? "bg-white shadow-2xl" : "bg-white shadow-sm"}`}
              >
                {plan.highlight && (
                  <span className="self-start rounded-full bg-accent-500 px-3 py-0.5 text-xs font-bold text-white">
                    Le plus populaire
                  </span>
                )}
                <div>
                  <h2 className="text-xl font-extrabold text-brand-500 mb-1">{plan.name}</h2>
                  <p className="text-xs text-gray-400">{plan.desc}</p>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold text-gray-900">
                    {fmt(annual ? plan.priceY : plan.priceM)}
                  </span>
                  <span className="text-sm text-gray-400">FCFA/mois</span>
                </div>
                {annual && (
                  <p className="text-xs text-success-600 font-medium -mt-3">
                    soit {fmt((annual ? plan.priceY : plan.priceM) * 12)} FCFA/an — Économisez {fmt((plan.priceM - plan.priceY) * 12)} FCFA
                  </p>
                )}

                <ul className="flex-1 space-y-2.5 border-t border-gray-100 pt-5">
                  {plan.features.map((f) => (
                    <li key={f.label} className="flex items-center justify-between gap-3">
                      <span className="text-sm text-gray-600">{f.label}</span>
                      {typeof f.value === "boolean" ? (
                        f.value
                          ? <CheckCircle size={15} className="text-success-500 shrink-0" />
                          : <X size={15} className="text-gray-300 shrink-0" />
                      ) : (
                        <span className="text-sm font-semibold text-gray-800">{f.value}</span>
                      )}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/demarrer"
                  className={`mt-2 block rounded-xl py-3 text-center text-sm font-bold transition-all ${
                    plan.highlight
                      ? "bg-accent-500 text-white hover:bg-accent-600 shadow-md"
                      : "border border-brand-200 text-brand-600 hover:bg-brand-50"
                  }`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.p {...fadeUp(0.3)} className="mt-8 text-center text-sm text-gray-400">
            Tous les plans incluent un essai gratuit de 14 jours · Sans carte bancaire · Sans engagement
          </motion.p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-brand-500 mb-3">Questions fréquentes</h2>
            <p className="text-gray-500">Vous ne trouvez pas votre réponse ?{" "}
              <Link to="/contact" className="text-accent-500 hover:underline font-medium">Contactez-nous</Link>
            </p>
          </motion.div>

          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <motion.div key={i} {...fadeUp(i * 0.05)} className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
                <button
                  className="flex w-full items-center justify-between px-5 py-4 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle size={16} className="text-brand-400 shrink-0" />
                    <span className="text-sm font-semibold text-gray-800">{faq.q}</span>
                  </div>
                  <span className={`text-gray-400 text-lg leading-none transition-transform ${openFaq === i ? "rotate-45" : ""}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4">
                    <p className="text-sm text-gray-500 leading-relaxed pl-7">{faq.a}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-500 text-center">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <motion.h2 {...fadeUp()} className="text-3xl font-extrabold text-white mb-4">
            Commencez votre essai gratuit aujourd'hui.
          </motion.h2>
          <motion.div {...fadeUp(0.1)}>
            <Link
              to="/demarrer"
              className="inline-flex items-center gap-2 rounded-xl bg-accent-500 px-8 py-4 text-base font-bold text-white hover:bg-accent-600 transition-colors shadow-lg mt-6"
            >
              Démarrer gratuitement <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
