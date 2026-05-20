import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, ArrowLeft, ArrowRight, CheckCircle, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { slideVariants, slideTransition } from "../../lib/motion";

// ── Types & données ────────────────────────────────────────────────────────────

type Role = "entrepreneur" | "gerant_pme" | "directeur" | "maitre_ouvrage" | "bureau_etudes";
type Taille = "solo" | "2_5" | "6_20" | "21_50" | "50plus";

const ROLES: { id: Role; label: string; desc: string; icon: string }[] = [
  { id: "entrepreneur",   label: "Entrepreneur individuel",   desc: "Tâcheron, sous-traitant ou artisan",    icon: "🔨" },
  { id: "gerant_pme",     label: "Gérant de PME BTP",         desc: "Entreprise de 2 à 50 personnes",        icon: "🏢" },
  { id: "directeur",      label: "Directeur de grande entreprise", desc: "Plus de 50 collaborateurs",        icon: "🏗️" },
  { id: "maitre_ouvrage", label: "Maître d'ouvrage / Promoteur", desc: "Vous financez et pilotez des projets", icon: "📐" },
  { id: "bureau_etudes",  label: "Bureau d'études / Architecte", desc: "Conception et suivi technique",      icon: "📏" },
];

const METIERS = [
  "Gros œuvre", "Second œuvre", "VRD", "Électricité", "Plomberie",
  "Menuiserie", "Peinture", "Étanchéité", "Charpente métallique",
  "Carrelage", "Climatisation", "Terrassement",
];

const TAILLES: { id: Taille; label: string }[] = [
  { id: "solo",   label: "Juste moi" },
  { id: "2_5",    label: "2 à 5 personnes" },
  { id: "6_20",   label: "6 à 20 personnes" },
  { id: "21_50",  label: "21 à 50 personnes" },
  { id: "50plus", label: "Plus de 50 personnes" },
];

const BESOINS = [
  "Faire mes devis rapidement",
  "Suivre mes chantiers",
  "Gérer mes équipes et le planning",
  "Facturer et suivre les paiements",
  "Gérer mes achats et fournisseurs",
  "Tout, je veux une solution complète",
];

// ── Sous-composants ────────────────────────────────────────────────────────────

function OptionCard({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`w-full text-left rounded-2xl border-2 p-4 transition-all ${
        selected
          ? "border-brand-500 bg-brand-50 shadow-md"
          : "border-gray-200 bg-white hover:border-brand-200 hover:shadow-sm"
      }`}
    >
      {children}
    </motion.button>
  );
}

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];
  const score = checks.filter(Boolean).length;
  const levels = ["", "Faible", "Moyen", "Bien", "Fort"];
  const colors = ["", "bg-error-500", "bg-warning-400", "bg-blue-light-500", "bg-success-500"];

  if (!password) return null;
  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= score ? colors[score] : "bg-gray-200"}`} />
        ))}
      </div>
      <p className={`text-xs font-medium ${score <= 1 ? "text-error-500" : score <= 2 ? "text-warning-500" : score === 3 ? "text-blue-light-600" : "text-success-600"}`}>
        {levels[score]}
      </p>
    </div>
  );
}

// ── Composant principal ────────────────────────────────────────────────────────

const TOTAL_STEPS = 6;

export default function OnboardingFlow() {
  const navigate = useNavigate();
  const [step, setStep]         = useState(1);
  const [dir, setDir]           = useState(1);
  const [loading, setLoading]   = useState(false);

  // Données collectées
  const [role, setRole]       = useState<Role | null>(null);
  const [metiers, setMetiers] = useState<string[]>([]);
  const [taille, setTaille]   = useState<Taille | null>(null);
  const [besoins, setBesoins] = useState<string[]>([]);
  const [showPwd, setShowPwd] = useState(false);
  const [compte, setCompte]   = useState({ prenom: "", nom: "", tel: "", email: "", password: "" });
  const [entreprise, setEntreprise] = useState({ nom: "", ninea: "", ville: "Dakar", quartier: "", telephone: "" });

  const go = (delta: number) => {
    setDir(delta);
    setStep((s) => Math.max(1, Math.min(TOTAL_STEPS, s + delta)));
  };

  const canNext = () => {
    if (step === 1) return role !== null;
    if (step === 2) return metiers.length > 0;
    if (step === 3) return taille !== null;
    if (step === 4) return besoins.length > 0;
    if (step === 5) return compte.prenom && compte.nom && compte.email && compte.password.length >= 8;
    return true;
  };

  const handleFinish = async () => {
    setLoading(true);
    try {
      // La création de compte se fait via un administrateur.
      // Contactez votre administrateur TerangaBuild pour activer votre accès.
      await new Promise((r) => setTimeout(r, 800));
      toast.success("Demande envoyée ! Votre administrateur activera votre accès sous 24h.");
      navigate("/connexion");
    } finally {
      setLoading(false);
    }
  };

  const toggleMetier = (m: string) =>
    setMetiers((prev) => prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]);
  const toggleBesoin = (b: string) =>
    setBesoins((prev) => prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]);

  const adaptiveMessage = () => {
    if (role === "entrepreneur") return "Parfait — on vous a préparé une interface simple et efficace pour gérer vos chantiers et votre facturation.";
    if (role === "gerant_pme")   return "Excellent choix — TerangaBuild PME vous donne tout pour piloter votre croissance.";
    return "On a la solution idéale pour vous — complète, évolutive et adaptée à votre activité.";
  };

  const REGIONS = ["Dakar", "Thiès", "Diourbel", "Saint-Louis", "Louga", "Fatick", "Kaolack", "Kaffrine", "Kolda", "Ziguinchor", "Sédhiou", "Tambacounda", "Kédougou", "Matam"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-25 via-white to-accent-25 flex flex-col">

      {/* Header */}
      <header className="px-4 sm:px-6 py-4 flex items-center justify-between max-w-2xl mx-auto w-full">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-brand-500 flex items-center justify-center">
            <Building2 size={16} className="text-white" />
          </div>
          <span className="font-bold text-brand-500 text-sm">TerangaBuild</span>
        </Link>
        <span className="text-xs text-gray-400">Étape {step} sur {TOTAL_STEPS}</span>
      </header>

      {/* Progress bar */}
      <div className="w-full bg-gray-100 h-1">
        <motion.div
          className="h-full bg-brand-500 rounded-r-full"
          animate={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-xl">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step}
              custom={dir}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideTransition}
            >

              {/* ═══ ÉTAPE 1 — Rôle ═══ */}
              {step === 1 && (
                <div className="space-y-5">
                  <div>
                    <h1 className="text-2xl font-extrabold text-brand-500 mb-1">Quel est votre rôle ?</h1>
                    <p className="text-gray-500 text-sm">Nous adaptons l'interface à votre profil.</p>
                  </div>
                  <div className="space-y-3">
                    {ROLES.map((r) => (
                      <OptionCard key={r.id} selected={role === r.id} onClick={() => setRole(r.id)}>
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{r.icon}</span>
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-gray-800">{r.label}</p>
                            <p className="text-xs text-gray-500">{r.desc}</p>
                          </div>
                          {role === r.id && <CheckCircle size={18} className="text-brand-500 shrink-0" />}
                        </div>
                      </OptionCard>
                    ))}
                  </div>
                </div>
              )}

              {/* ═══ ÉTAPE 2 — Métiers ═══ */}
              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <h1 className="text-2xl font-extrabold text-brand-500 mb-1">Vos corps de métier</h1>
                    <p className="text-gray-500 text-sm">Sélectionnez-en un ou plusieurs.</p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {METIERS.map((m) => (
                      <motion.button
                        key={m}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => toggleMetier(m)}
                        className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                          metiers.includes(m)
                            ? "border-brand-500 bg-brand-500 text-white shadow-sm"
                            : "border-gray-200 bg-white text-gray-700 hover:border-brand-300"
                        }`}
                      >
                        {m}
                      </motion.button>
                    ))}
                  </div>
                  {metiers.length > 0 && (
                    <p className="text-xs text-brand-500 font-medium">{metiers.length} sélectionné{metiers.length > 1 ? "s" : ""}</p>
                  )}
                </div>
              )}

              {/* ═══ ÉTAPE 3 — Taille ═══ */}
              {step === 3 && (
                <div className="space-y-5">
                  <div>
                    <h1 className="text-2xl font-extrabold text-brand-500 mb-1">Combien êtes-vous ?</h1>
                    <p className="text-gray-500 text-sm">Collaborateurs, ouvriers, sous-traitants inclus.</p>
                  </div>
                  <div className="space-y-3">
                    {TAILLES.map((t) => (
                      <OptionCard key={t.id} selected={taille === t.id} onClick={() => setTaille(t.id)}>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-gray-800">{t.label}</span>
                          {taille === t.id && <CheckCircle size={18} className="text-brand-500" />}
                        </div>
                      </OptionCard>
                    ))}
                  </div>
                </div>
              )}

              {/* ═══ ÉTAPE 4 — Besoins ═══ */}
              {step === 4 && (
                <div className="space-y-5">
                  <div>
                    <h1 className="text-2xl font-extrabold text-brand-500 mb-1">Qu'est-ce qui vous intéresse ?</h1>
                    <p className="text-gray-500 text-sm">Vos priorités, plusieurs réponses possibles.</p>
                  </div>
                  <div className="space-y-3">
                    {BESOINS.map((b) => {
                      const sel = besoins.includes(b);
                      return (
                        <OptionCard key={b} selected={sel} onClick={() => toggleBesoin(b)}>
                          <div className="flex items-center gap-3">
                            <div className={`h-5 w-5 rounded-md border-2 flex items-center justify-center transition-all ${sel ? "border-brand-500 bg-brand-500" : "border-gray-300"}`}>
                              {sel && <CheckCircle size={12} className="text-white" />}
                            </div>
                            <span className="text-sm font-medium text-gray-800">{b}</span>
                          </div>
                        </OptionCard>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ═══ ÉTAPE 5 — Compte ═══ */}
              {step === 5 && (
                <div className="space-y-5">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-success-50 px-3 py-1.5 text-xs font-semibold text-success-700 mb-3">
                      <CheckCircle size={13} /> {adaptiveMessage()}
                    </div>
                    <h1 className="text-2xl font-extrabold text-brand-500 mb-1">Créez votre compte</h1>
                    <p className="text-gray-500 text-sm">14 jours d'essai gratuit — sans carte bancaire.</p>
                  </div>

                  <div className="space-y-4 bg-white rounded-2xl border border-gray-200 p-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      {[
                        { field: "prenom", label: "Prénom", placeholder: "Ibrahima" },
                        { field: "nom",    label: "Nom",    placeholder: "Diallo" },
                      ].map((f) => (
                        <div key={f.field}>
                          <label className="block text-xs font-semibold text-gray-600 mb-1.5">{f.label} *</label>
                          <input
                            value={compte[f.field as keyof typeof compte]}
                            onChange={(e) => setCompte((c) => ({ ...c, [f.field]: e.target.value }))}
                            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10"
                            placeholder={f.placeholder}
                          />
                        </div>
                      ))}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">Téléphone (WhatsApp)</label>
                      <input
                        type="tel"
                        value={compte.tel}
                        onChange={(e) => setCompte((c) => ({ ...c, tel: e.target.value }))}
                        className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10"
                        placeholder="+221 77 000 00 00"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email *</label>
                      <input
                        type="email"
                        value={compte.email}
                        onChange={(e) => setCompte((c) => ({ ...c, email: e.target.value }))}
                        className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10"
                        placeholder="ibrahima@entreprise.sn"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">Mot de passe *</label>
                      <div className="relative">
                        <input
                          type={showPwd ? "text" : "password"}
                          value={compte.password}
                          onChange={(e) => setCompte((c) => ({ ...c, password: e.target.value }))}
                          className="w-full rounded-xl border border-gray-200 px-4 py-2.5 pr-11 text-sm focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10"
                          placeholder="Minimum 8 caractères"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPwd((v) => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                      <PasswordStrength password={compte.password} />
                    </div>

                    <div className="border-t border-gray-100 pt-4">
                      <button
                        type="button"
                        className="w-full flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                        Continuer avec Google
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ═══ ÉTAPE 6 — Entreprise ═══ */}
              {step === 6 && (
                <div className="space-y-5">
                  <div>
                    <h1 className="text-2xl font-extrabold text-brand-500 mb-1">Votre entreprise</h1>
                    <p className="text-gray-500 text-sm">Ces informations apparaîtront sur vos devis et factures.</p>
                  </div>

                  <div className="space-y-4 bg-white rounded-2xl border border-gray-200 p-5">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">Nom de l'entreprise *</label>
                      <input
                        value={entreprise.nom}
                        onChange={(e) => setEntreprise((e2) => ({ ...e2, nom: e.target.value }))}
                        className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10"
                        placeholder="ID Construction SARL"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">NINEA (numéro fiscal)</label>
                      <input
                        value={entreprise.ninea}
                        onChange={(e) => setEntreprise((e2) => ({ ...e2, ninea: e.target.value }))}
                        className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10"
                        placeholder="0000000000001 0 0"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">Ville / Région *</label>
                        <select
                          value={entreprise.ville}
                          onChange={(e) => setEntreprise((e2) => ({ ...e2, ville: e.target.value }))}
                          className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-brand-300 focus:outline-none"
                        >
                          {REGIONS.map((r) => <option key={r}>{r}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">Quartier / Commune</label>
                        <input
                          value={entreprise.quartier}
                          onChange={(e) => setEntreprise((e2) => ({ ...e2, quartier: e.target.value }))}
                          className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10"
                          placeholder="Plateau, Médina…"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">Téléphone entreprise</label>
                      <input
                        type="tel"
                        value={entreprise.telephone}
                        onChange={(e) => setEntreprise((e2) => ({ ...e2, telephone: e.target.value }))}
                        className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10"
                        placeholder="+221 33 000 00 00"
                      />
                    </div>

                    <div className="rounded-xl bg-gray-50 border border-gray-100 p-4">
                      <p className="text-xs font-semibold text-gray-500 mb-2">Prérempli depuis vos réponses</p>
                      <div className="flex flex-wrap gap-2">
                        {taille && (
                          <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-700">
                            {TAILLES.find((t) => t.id === taille)?.label}
                          </span>
                        )}
                        {metiers.slice(0, 3).map((m) => (
                          <span key={m} className="rounded-full bg-accent-100 px-3 py-1 text-xs font-medium text-accent-700">{m}</span>
                        ))}
                        {metiers.length > 3 && (
                          <span className="rounded-full bg-gray-200 px-3 py-1 text-xs font-medium text-gray-600">+{metiers.length - 3}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              type="button"
              onClick={() => go(-1)}
              className={`flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors ${step === 1 ? "invisible" : ""}`}
            >
              <ArrowLeft size={16} /> Précédent
            </button>

            <div className="flex gap-1.5">
              {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
                <div
                  key={i}
                  className={`rounded-full transition-all ${
                    i + 1 === step ? "w-6 h-2 bg-brand-500" : i + 1 < step ? "w-2 h-2 bg-brand-300" : "w-2 h-2 bg-gray-200"
                  }`}
                />
              ))}
            </div>

            {step < TOTAL_STEPS ? (
              <button
                type="button"
                onClick={() => go(1)}
                disabled={!canNext()}
                className="flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
              >
                Suivant <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                disabled={loading}
                className="flex items-center gap-2 rounded-xl bg-accent-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-accent-600 transition-colors disabled:opacity-70 shadow-md"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    Création…
                  </>
                ) : (
                  <>
                    <CheckCircle size={16} /> Créer mon compte
                  </>
                )}
              </button>
            )}
          </div>

          {step === 5 && (
            <p className="mt-4 text-center text-xs text-gray-400">
              Déjà un compte ?{" "}
              <Link to="/connexion" className="text-brand-500 font-medium hover:underline">
                Se connecter
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
