import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight, Building2, FileText, Users, BarChart3,
  FolderOpen, Clock, CheckCircle, Star, ChevronRight,
} from "lucide-react";
import DashboardMockup from "../../components/landing/DashboardMockup";
import { fadeUp, fadeIn } from "../../lib/motion";

// ── Data ──────────────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: Building2, color: "brand",
    title: "Gestion de chantiers",
    desc: "Suivez l'avancement, le budget et les équipes de chaque projet en temps réel. Alertes sur les retards et dépassements.",
  },
  {
    icon: FileText, color: "accent",
    title: "Devis & Facturation",
    desc: "Établissez vos devis en minutes avec vos bordereaux de prix BTP. Générez vos situations de travaux et factures automatiquement.",
  },
  {
    icon: Users, color: "success",
    title: "Planning d'équipes",
    desc: "Planifiez et affectez vos ouvriers par chantier. Gérez les congés, absences et surcharges d'un seul coup d'œil.",
  },
  {
    icon: BarChart3, color: "brand",
    title: "Suivi financier",
    desc: "Tableau de bord financier avec CA facturé, encaissements, retenues de garantie et rentabilité par chantier.",
  },
  {
    icon: FolderOpen, color: "accent",
    title: "Gestion documentaire",
    desc: "Centralisez plans, CCTP, PV de réception et documents administratifs par chantier. Accessible partout, même sur terrain.",
  },
  {
    icon: Clock, color: "success",
    title: "Pointage terrain",
    desc: "Saisie journalière des présences et heures par ouvrier. Calcul automatique des coûts main d'œuvre et heures supplémentaires.",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Créez votre compte et votre entreprise",
    desc: "Répondez à quelques questions sur votre activité. Nous configurons l'interface adaptée à votre profil en moins de 5 minutes.",
    detail: "NINEA, secteur d'activité, taille de l'équipe — tout est prérempli intelligemment.",
  },
  {
    num: "02",
    title: "Configurez vos premiers chantiers",
    desc: "Importez vos clients, créez vos chantiers et ajoutez vos ouvriers. Vos modèles de devis BTP sont prêts à l'emploi.",
    detail: "Bibliothèque de prix BTP sénégalais incluse. Pas de saisie depuis zéro.",
  },
  {
    num: "03",
    title: "Pilotez tout depuis votre tableau de bord",
    desc: "KPIs en temps réel, alertes intelligentes, rapports automatiques. Vous savez où en est chaque centime et chaque ouvrier.",
    detail: "Accessible sur mobile, tablette et ordinateur. Même sans connexion stable.",
  },
];

const TESTIMONIALS = [
  {
    name: "Ibrahima Diallo",
    company: "ID Construction — Dakar",
    role: "Gérant",
    rating: 5,
    quote: "Avant TerangaBuild, je passais deux jours par semaine sur mes devis. Maintenant je les fais en une heure. Et mes clients reçoivent des documents professionnels — ça change tout pour la crédibilité.",
    avatar: "ID",
    color: "bg-brand-500",
  },
  {
    name: "Fatou Ndiaye",
    company: "FNTP Sénégal — Thiès",
    role: "Directrice administrative",
    rating: 5,
    quote: "Le suivi des situations de travaux était un casse-tête avec nos 12 chantiers. Maintenant tout est traçable, les paiements sont suivis et on n'oublie plus aucune retenue de garantie.",
    avatar: "FN",
    color: "bg-accent-500",
  },
  {
    name: "Moussa Sarr",
    company: "Sarr & Frères BTP — Ziguinchor",
    role: "Entrepreneur",
    rating: 5,
    quote: "J'avais peur que ce soit trop compliqué pour mon équipe. En réalité mes chefs de chantier ont pris en main le pointage terrain en moins d'une journée. Très intuitif.",
    avatar: "MS",
    color: "bg-success-600",
  },
];

const TRUSTED = [
  "EIFFAGE Sénégal", "SOGEA-SATOM", "CSE BTP", "CBAO Construction", "SONES SA", "Groupe Thiossane",
];

const PLANS = [
  {
    name: "Artisan",
    price: "15 000",
    period: "/mois",
    desc: "Pour l'entrepreneur individuel et le petit tâcheron.",
    features: [
      "1 utilisateur", "5 chantiers actifs", "Devis & factures illimités",
      "Situations de travaux", "Support par email",
    ],
    cta: "Démarrer gratuitement",
    highlight: false,
  },
  {
    name: "PME",
    price: "45 000",
    period: "/mois",
    desc: "La solution complète pour les PME BTP en croissance.",
    features: [
      "5 utilisateurs", "Chantiers illimités", "Planning & pointage",
      "Rapports avancés", "Import/export Excel", "Support prioritaire",
    ],
    cta: "Essayer 14 jours gratuit",
    highlight: true,
  },
  {
    name: "Entreprise",
    price: "120 000",
    period: "/mois",
    desc: "Pour les grandes entreprises avec des besoins sur mesure.",
    features: [
      "Utilisateurs illimités", "Multi-sites & multi-projets",
      "API & intégrations", "RH & gestion des contrats",
      "Accompagnement dédié", "SLA garanti",
    ],
    cta: "Contacter notre équipe",
    highlight: false,
  },
];

const STATS = [
  { value: "500+", label: "Chantiers gérés" },
  { value: "200+", label: "Entreprises clientes" },
  { value: "98%",  label: "Satisfaction client" },
  { value: "40%",  label: "De temps gagné en moyenne" },
];

// ── Composant ──────────────────────────────────────────────────────────────────

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <div className="overflow-x-hidden">

      {/* ═══════════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center pt-16 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #F0F6FB 0%, #ffffff 50%, #FFF8F3 100%)" }}
      >
        {/* BG geometric shapes */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute -top-32 -right-32 h-[520px] w-[520px] rounded-full bg-brand-50 opacity-60 blur-3xl" />
          <div className="absolute bottom-0 -left-24 h-[380px] w-[380px] rounded-full bg-accent-50 opacity-50 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full py-20 lg:py-0">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Copy */}
            <div>
              <motion.div {...fadeIn(0.1)} className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-600 shadow-sm mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-500 animate-pulse" />
                ERP BTP · Made in Sénégal 🇸🇳
              </motion.div>

              <motion.h1
                {...fadeUp(0.15)}
                className="text-4xl sm:text-5xl font-extrabold text-brand-500 leading-[1.1] tracking-tight mb-5"
              >
                Gérez vos chantiers,<br />
                devis et équipes —<br />
                <span className="text-accent-500">depuis un seul tableau de bord.</span>
              </motion.h1>

              <motion.p {...fadeUp(0.25)} className="text-lg text-gray-500 leading-relaxed mb-8 max-w-lg">
                TerangaBuild réunit tout ce dont un entrepreneur BTP sénégalais a besoin : devis, situations, facturation, planning, pointage et rapports — en un outil simple et puissant.
              </motion.p>

              <motion.div {...fadeUp(0.35)} className="flex flex-col sm:flex-row gap-3 mb-10">
                <Link
                  to="/demarrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-500 px-6 py-3.5 text-base font-semibold text-white hover:bg-accent-600 transition-colors shadow-md hover:shadow-lg hover:-translate-y-0.5 transform transition-transform"
                >
                  Démarrer gratuitement <ArrowRight size={18} />
                </Link>
                <Link
                  to="/fonctionnalites"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-base font-semibold text-gray-700 hover:border-brand-300 hover:text-brand-600 transition-colors"
                >
                  Voir les fonctionnalités <ChevronRight size={18} />
                </Link>
              </motion.div>

              <motion.div {...fadeIn(0.45)} className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {["ID", "FN", "MS", "AB"].map((i, idx) => (
                    <div
                      key={idx}
                      className="h-8 w-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white"
                      style={{ background: ["#1A3C5E","#E8721C","#12B76A","#1A3C5E"][idx] }}
                    >
                      {i}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex gap-0.5 mb-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} className="fill-warning-400 text-warning-400" />
                    ))}
                  </div>
                  <p className="text-xs text-gray-500">
                    <strong className="text-gray-700">200+ entreprises</strong> nous font confiance
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Mockup with parallax */}
            <motion.div
              style={{ y: heroY }}
              {...fadeUp(0.3)}
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative">
                <DashboardMockup />
                {/* Floating badge 1 */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -left-6 top-20 bg-white rounded-xl shadow-lg border border-gray-100 px-3 py-2.5 flex items-center gap-2"
                >
                  <div className="h-8 w-8 rounded-lg bg-success-50 flex items-center justify-center">
                    <CheckCircle size={16} className="text-success-500" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-gray-700">Situation validée</p>
                    <p className="text-[9px] text-gray-400">SIT-CH001-004</p>
                  </div>
                </motion.div>
                {/* Floating badge 2 */}
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -right-4 bottom-24 bg-white rounded-xl shadow-lg border border-gray-100 px-3 py-2.5"
                >
                  <p className="text-[10px] font-semibold text-gray-700 mb-1">CA du trimestre</p>
                  <p className="text-sm font-bold text-brand-500">38 400 000 FCFA</p>
                  <p className="text-[9px] text-success-500 font-medium">↑ +12% vs trim. préc.</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          TRUSTED BY
      ═══════════════════════════════════════════════════ */}
      <section className="border-y border-gray-100 bg-gray-50 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.p {...fadeIn()} className="text-center text-xs font-semibold uppercase tracking-widest text-gray-400 mb-7">
            Ils nous font confiance
          </motion.p>
          <motion.div {...fadeIn(0.1)} className="flex flex-wrap justify-center items-center gap-x-10 gap-y-5">
            {TRUSTED.map((name) => (
              <span key={name} className="text-sm font-semibold text-gray-400 hover:text-gray-600 transition-colors whitespace-nowrap">
                {name}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          STATS
      ═══════════════════════════════════════════════════ */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((s, i) => (
              <motion.div key={s.label} {...fadeUp(i * 0.08)} className="text-center">
                <p className="text-4xl font-extrabold text-brand-500 mb-1">{s.value}</p>
                <p className="text-sm text-gray-500">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          FEATURES
      ═══════════════════════════════════════════════════ */}
      <section id="fonctionnalites" className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="mb-14 max-w-2xl">
            <span className="inline-block rounded-full bg-accent-100 px-3 py-1 text-xs font-semibold text-accent-600 mb-4">
              Fonctionnalités
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-500 mb-4 leading-tight">
              Tout ce dont vous avez besoin, rien de superflu.
            </h2>
            <p className="text-lg text-gray-500">
              Conçu avec des entrepreneurs BTP sénégalais, TerangaBuild couvre l'ensemble du cycle de vie d'un projet de construction.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              const colorMap = {
                brand:   { bg: "bg-brand-50",   icon: "text-brand-500",   border: "border-brand-100",  hover: "hover:border-brand-300" },
                accent:  { bg: "bg-accent-50",  icon: "text-accent-500",  border: "border-accent-100", hover: "hover:border-accent-300" },
                success: { bg: "bg-success-50", icon: "text-success-600", border: "border-success-100",hover: "hover:border-success-300" },
              }[f.color as "brand" | "accent" | "success"];
              return (
                <motion.div
                  key={f.title}
                  {...fadeUp(i * 0.07)}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className={`rounded-2xl border bg-white p-6 ${colorMap.border} ${colorMap.hover} transition-all duration-200 shadow-sm hover:shadow-md cursor-default`}
                >
                  <div className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl ${colorMap.bg}`}>
                    <Icon size={22} className={colorMap.icon} />
                  </div>
                  <h3 className="text-base font-bold text-gray-800 mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <motion.div {...fadeUp(0.2)} className="mt-10 text-center">
            <Link
              to="/fonctionnalites"
              className="inline-flex items-center gap-2 rounded-xl border border-brand-200 px-6 py-3 text-sm font-semibold text-brand-600 hover:bg-brand-50 transition-colors"
            >
              Voir toutes les fonctionnalités <ChevronRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          HOW IT WORKS
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="mb-16 text-center max-w-2xl mx-auto">
            <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600 mb-4">
              Comment ça marche
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-500 mb-4">
              Opérationnel en moins d'une journée.
            </h2>
            <p className="text-gray-500 text-lg">
              Pas de formation longue, pas de consultant. Vous guidons étape par étape.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-12 left-1/3 right-1/3 h-px border-t-2 border-dashed border-brand-100" />
            <div className="hidden md:block absolute top-12 left-2/3 right-0 h-px border-t-2 border-dashed border-brand-100" />

            {STEPS.map((step, i) => (
              <motion.div key={step.num} {...fadeUp(i * 0.12)} className="relative">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-white font-extrabold text-lg shadow-md">
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-3">{step.desc}</p>
                <p className="text-xs text-brand-400 font-medium">{step.detail}</p>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUp(0.3)} className="mt-14 text-center">
            <Link
              to="/demarrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-7 py-3.5 text-base font-semibold text-white hover:bg-brand-600 transition-colors shadow-md hover:shadow-lg"
            >
              Commencer maintenant <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 bg-brand-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="mb-14 text-center">
            <span className="inline-block rounded-full bg-brand-800 px-3 py-1 text-xs font-semibold text-brand-200 mb-4">
              Témoignages
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Ce qu'en disent nos clients.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                {...fadeUp(i * 0.1)}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="rounded-2xl bg-brand-900 border border-brand-800 p-6 flex flex-col gap-4"
              >
                <div className="flex gap-0.5">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={14} className="fill-warning-400 text-warning-400" />
                  ))}
                </div>
                <p className="text-sm text-brand-100 leading-relaxed flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-brand-800">
                  <div className={`h-9 w-9 rounded-full ${t.color} flex items-center justify-center text-xs font-bold text-white shrink-0`}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-brand-300">{t.role} · {t.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          PRICING
      ═══════════════════════════════════════════════════ */}
      <section id="tarifs" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="mb-14 text-center max-w-xl mx-auto">
            <span className="inline-block rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-600 mb-4">
              Tarifs
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-500 mb-4">
              Des prix adaptés au marché sénégalais.
            </h2>
            <p className="text-gray-500">
              Commencez gratuitement. Passez à l'offre supérieure quand votre activité le demande.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PLANS.map((plan, i) => (
              <motion.div
                key={plan.name}
                {...fadeUp(i * 0.1)}
                className={`rounded-2xl p-7 flex flex-col gap-5 border transition-all ${
                  plan.highlight
                    ? "bg-brand-500 border-brand-400 shadow-2xl scale-[1.03]"
                    : "bg-white border-gray-200 shadow-sm hover:shadow-md hover:border-brand-200"
                }`}
              >
                {plan.highlight && (
                  <div className="inline-flex self-start rounded-full bg-accent-500 px-3 py-0.5 text-xs font-bold text-white">
                    Le plus populaire
                  </div>
                )}
                <div>
                  <h3 className={`text-lg font-bold mb-1 ${plan.highlight ? "text-white" : "text-gray-800"}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-xs ${plan.highlight ? "text-brand-200" : "text-gray-500"}`}>{plan.desc}</p>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className={`text-3xl font-extrabold ${plan.highlight ? "text-white" : "text-brand-500"}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.highlight ? "text-brand-200" : "text-gray-400"}`}>FCFA{plan.period}</span>
                </div>
                <ul className="flex-1 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle size={15} className={`shrink-0 mt-0.5 ${plan.highlight ? "text-accent-300" : "text-success-500"}`} />
                      <span className={`text-sm ${plan.highlight ? "text-brand-100" : "text-gray-600"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/demarrer"
                  className={`mt-2 block rounded-xl py-3 text-center text-sm font-semibold transition-all ${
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

          <motion.p {...fadeIn(0.3)} className="mt-10 text-center text-sm text-gray-400">
            Tous les tarifs HT · TVA 18% applicable · Facturation mensuelle ou annuelle (-20%)
          </motion.p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          CTA FINAL
      ═══════════════════════════════════════════════════ */}
      <section
        className="py-24"
        style={{ background: "linear-gradient(135deg, #1A3C5E 0%, #122A44 100%)" }}
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 {...fadeUp()} className="text-3xl sm:text-4xl font-extrabold text-white mb-5 leading-tight">
            Prêt à transformer la gestion<br className="hidden sm:block" /> de votre entreprise BTP ?
          </motion.h2>
          <motion.p {...fadeUp(0.1)} className="text-lg text-brand-200 mb-10 max-w-2xl mx-auto">
            Rejoignez 200+ entrepreneurs sénégalais qui gèrent déjà leurs chantiers sur TerangaBuild. Essai gratuit 14 jours, sans carte bancaire.
          </motion.p>
          <motion.div {...fadeUp(0.2)} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/demarrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-500 px-8 py-4 text-base font-bold text-white hover:bg-accent-600 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform"
            >
              Démarrer gratuitement <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-400 px-8 py-4 text-base font-semibold text-white hover:bg-brand-800 transition-colors"
            >
              Demander une démo
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
