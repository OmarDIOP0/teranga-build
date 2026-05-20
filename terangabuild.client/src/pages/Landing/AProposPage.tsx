import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Target, Heart, Zap, ArrowRight } from "lucide-react";
import { fadeUp } from "../../lib/motion";

const TEAM = [
  { initials: "MD", nom: "Mamadou Diallo",    poste: "CEO & Co-fondateur",      color: "bg-brand-500",   bio: "Ingénieur génie civil, 12 ans dans le BTP sénégalais. A géré 40+ chantiers avant de créer TerangaBuild." },
  { initials: "FN", nom: "Fatou Ndiaye",      poste: "CTO & Co-fondatrice",     color: "bg-accent-500",  bio: "Développeuse fullstack, ancienne ingénieure chez Orange Sénégal. Passionnée par les solutions tech africaines." },
  { initials: "IS", nom: "Ibrahima Sarr",     poste: "Directeur Produit",       color: "bg-success-600", bio: "Ex-consultant BTP chez CBAO. Obsédé par les interfaces simples qui fonctionnent réellement sur le terrain." },
  { initials: "AD", nom: "Aminata Diouf",     poste: "Responsable Commerciale", color: "bg-brand-400",   bio: "MBA Dakar, 8 ans d'expérience dans la vente SaaS B2B en Afrique de l'Ouest." },
];

const VALEURS = [
  { icon: Target, title: "Praticité avant tout", desc: "Chaque fonctionnalité doit résoudre un vrai problème terrain. Pas de gadgets. Que de l'utile." },
  { icon: Heart,  title: "Fait pour l'Afrique",  desc: "Conçu avec des entrepreneurs sénégalais, pour leurs réalités : facturation en FCFA, TVA locale, équipes mobiles." },
  { icon: Zap,    title: "Simple et rapide",      desc: "Un outil que vos ouvriers et chefs de chantier utilisent sans formation longue. La complexité, c'est notre problème, pas le vôtre." },
];

const TIMELINE = [
  { year: "2023", event: "Constat sur le terrain", desc: "Mamadou Diallo réalise que 90% des PME BTP sénégalaises gèrent encore leurs chantiers sur papier ou Excel." },
  { year: "2024", event: "Création de Lumaya Tech", desc: "L'équipe fondatrice se réunit à Dakar. 12 mois d'interviews terrain avec 50+ entrepreneurs BTP." },
  { year: "2025", event: "Lancement de la bêta", desc: "Premiers clients pilotes à Dakar, Thiès et Ziguinchor. 200 chantiers gérés dès le premier trimestre." },
  { year: "2026", event: "Expansion nationale", desc: "Déploiement dans toutes les régions du Sénégal. Partenariats avec des fédérations BTP." },
];

export default function AProposPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-brand-500 to-brand-700 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.span
              {...fadeUp()}
              className="inline-block rounded-full bg-brand-400/40 px-3 py-1 text-xs font-semibold text-brand-100 mb-5"
            >
              Notre histoire
            </motion.span>
            <motion.h1 {...fadeUp(0.1)} className="text-4xl sm:text-5xl font-extrabold mb-6 leading-tight">
              Nous avons vécu le problème avant de le résoudre.
            </motion.h1>
            <motion.p {...fadeUp(0.2)} className="text-xl text-brand-100 leading-relaxed max-w-2xl">
              TerangaBuild est né d'une frustration réelle : impossible de trouver un outil de gestion BTP adapté aux réalités sénégalaises. Alors on l'a créé.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp()}>
              <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600 mb-4">Notre mission</span>
              <h2 className="text-3xl font-extrabold text-brand-500 mb-5">
                Permettre à chaque entrepreneur BTP sénégalais de piloter son activité avec les mêmes outils que les grandes entreprises.
              </h2>
              <p className="text-gray-500 leading-relaxed mb-4">
                En Afrique de l'Ouest, le secteur BTP représente des milliards de FCFA de travaux chaque année. Pourtant, la majorité des PME naviguent encore avec des carnets de bord papier, des fichiers Excel qui se perdent et des devis écrits à la main.
              </p>
              <p className="text-gray-500 leading-relaxed">
                TerangaBuild change ça. Avec un outil pensé pour la réalité locale — facturation en FCFA, TVA 18%, retenue de garantie, pointage terrain — nous donnons aux entrepreneurs sénégalais les moyens de professionnaliser et faire croître leur activité.
              </p>
            </motion.div>

            <motion.div {...fadeUp(0.1)} className="grid grid-cols-2 gap-4">
              {[
                { value: "500+", label: "Chantiers gérés",    color: "bg-brand-50 text-brand-500" },
                { value: "200+", label: "Entreprises clientes", color: "bg-accent-50 text-accent-500" },
                { value: "14",   label: "Régions couvertes",  color: "bg-success-50 text-success-600" },
                { value: "98%",  label: "Satisfaction client", color: "bg-gray-50 text-gray-600" },
              ].map((s) => (
                <div key={s.label} className={`rounded-2xl p-6 ${s.color.split(" ")[0]}`}>
                  <p className={`text-4xl font-extrabold mb-1 ${s.color.split(" ")[1]}`}>{s.value}</p>
                  <p className="text-sm text-gray-500">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.h2 {...fadeUp()} className="text-3xl font-extrabold text-brand-500 mb-12 text-center">Notre parcours</motion.h2>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-brand-100" />
            <div className="space-y-8">
              {TIMELINE.map((item, i) => (
                <motion.div key={item.year} {...fadeUp(i * 0.08)} className="flex gap-6 pl-8 relative">
                  <div className="absolute left-0 top-3 h-4 w-4 rounded-full bg-brand-500 ring-4 ring-brand-50 -translate-x-1/2 shrink-0" />
                  <div className="pt-1">
                    <span className="text-xs font-bold text-accent-500 uppercase tracking-widest">{item.year}</span>
                    <h3 className="text-base font-bold text-gray-800 mb-1 mt-0.5">{item.event}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h2 {...fadeUp()} className="text-3xl font-extrabold text-brand-500 mb-12 text-center">Nos valeurs</motion.h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {VALEURS.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div key={v.title} {...fadeUp(i * 0.08)} className="rounded-2xl border border-gray-200 p-6">
                  <div className="h-11 w-11 rounded-xl bg-brand-50 flex items-center justify-center mb-4">
                    <Icon size={22} className="text-brand-500" />
                  </div>
                  <h3 className="text-base font-bold text-gray-800 mb-2">{v.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h2 {...fadeUp()} className="text-3xl font-extrabold text-brand-500 mb-3 text-center">L'équipe</motion.h2>
          <motion.p {...fadeUp(0.05)} className="text-gray-500 text-center mb-12">
            Une équipe dakaroise — ingénieurs, tech et BTP confondus.
          </motion.p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((m, i) => (
              <motion.div key={m.nom} {...fadeUp(i * 0.07)} className="rounded-2xl border border-gray-200 bg-white p-6 text-center">
                <div className={`mx-auto mb-4 h-16 w-16 rounded-full ${m.color} flex items-center justify-center text-xl font-extrabold text-white`}>
                  {m.initials}
                </div>
                <h3 className="text-sm font-bold text-gray-800">{m.nom}</h3>
                <p className="text-xs text-accent-500 font-semibold mb-3">{m.poste}</p>
                <p className="text-xs text-gray-500 leading-relaxed">{m.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-500 text-center">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <motion.h2 {...fadeUp()} className="text-3xl font-extrabold text-white mb-4">
            Rejoignez l'aventure TerangaBuild.
          </motion.h2>
          <motion.p {...fadeUp(0.1)} className="text-brand-200 mb-8">
            Essai gratuit 14 jours. Sans carte bancaire. Sans engagement.
          </motion.p>
          <motion.div {...fadeUp(0.15)} className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/demarrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-500 px-7 py-3.5 text-base font-bold text-white hover:bg-accent-600 transition-colors"
            >
              Commencer gratuitement <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-brand-400 px-7 py-3.5 text-base font-semibold text-white hover:bg-brand-600 transition-colors"
            >
              Nous contacter
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
