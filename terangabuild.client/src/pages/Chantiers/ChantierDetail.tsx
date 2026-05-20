import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft, Pencil, MapPin, Calendar, Users, TrendingUp,
  Wallet, AlertCircle, CheckCircle2, ClipboardList, Loader2,
} from "lucide-react";
import { api, ApiError } from "../../lib/apiClient";
import { STATUT_CHANTIER_CONFIG, type ChantierDetail as ChantierDetailType } from "../../types/chantier";

type Tab = "general" | "situations" | "facturation" | "equipe" | "documents";

const TABS: { id: Tab; label: string }[] = [
  { id: "general",     label: "Général" },
  { id: "situations",  label: "Situations de travaux" },
  { id: "facturation", label: "Facturation" },
  { id: "equipe",      label: "Équipe" },
  { id: "documents",   label: "Documents" },
];

const formatFCFA = (n: number) =>
  `${new Intl.NumberFormat("fr-FR").format(Math.round(n))} FCFA`;

const formatDate = (iso?: string) =>
  iso
    ? new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso))
    : "—";

const diffJours = (iso?: string) => {
  if (!iso) return 0;
  const diff = new Date(iso).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

function InfoBlock({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
        <span>{icon}</span> {label}
      </div>
      <div className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">{children}</div>
    </div>
  );
}

export default function ChantierDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("general");
  const [chantier, setChantier] = useState<ChantierDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);
    api.get<ChantierDetailType>(`/chantier/${id}`)
      .then(setChantier)
      .catch((e) => setError(e instanceof ApiError ? e.message : "Impossible de charger le chantier"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-3 py-24">
        <Loader2 size={24} className="animate-spin text-brand-500" />
        <span className="text-base text-gray-400">Chargement…</span>
      </div>
    );
  }

  if (error || !chantier) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <AlertCircle size={48} className="mb-4 text-error-300" />
        <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Chantier introuvable</h2>
        <p className="mt-1 text-sm text-gray-400">{error ?? "Cet identifiant ne correspond à aucun chantier."}</p>
        <button
          onClick={() => navigate("/chantiers")}
          className="mt-4 text-sm font-medium text-brand-500 hover:underline"
        >
          ← Retour à la liste
        </button>
      </div>
    );
  }

  const cfg = STATUT_CHANTIER_CONFIG[chantier.statut] ?? { label: chantier.statut, className: "bg-gray-100 text-gray-600" };
  const resteADepenser = chantier.budgetPrevisionnel - chantier.montantDepense;
  const joursRestants = diffJours(chantier.dateFinPrevue);
  const avancement = Number(chantier.pourcentageAvancement);
  const barColor =
    chantier.statut === "Suspendu" || chantier.statut === "Abandonne"
      ? "bg-error-500"
      : chantier.statut === "Termine"
      ? "bg-success-500"
      : "bg-brand-500";

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400">
        <Link to="/chantiers" className="flex items-center gap-1 transition-colors hover:text-brand-500">
          <ArrowLeft size={14} /> Chantiers
        </Link>
        <span>/</span>
        <span className="max-w-[260px] truncate font-medium text-gray-700 dark:text-gray-300">{chantier.nom}</span>
      </div>

      {/* En-tête */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">{chantier.code}</span>
              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.className}`}>
                {cfg.label}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white/90">{chantier.nom}</h1>
            <p className="mt-1 text-base text-gray-500 dark:text-gray-400">{chantier.clientNom}</p>
          </div>
          <Link
            to={`/chantiers/${chantier.id}/modifier`}
            className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
          >
            <Pencil size={14} /> Modifier
          </Link>
        </div>

        {/* KPI row */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <div className="rounded-xl bg-brand-50 p-3.5 dark:bg-brand-500/10">
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-brand-600 dark:text-brand-400">
              <Wallet size={13} /> Budget
            </div>
            <p className="text-sm font-bold leading-tight text-brand-700 tabular-nums dark:text-brand-300">
              {formatFCFA(chantier.budgetPrevisionnel)}
            </p>
          </div>
          <div className="rounded-xl bg-gray-50 p-3.5 dark:bg-gray-800">
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">
              <Wallet size={13} /> Dépensé
            </div>
            <p className="text-sm font-bold leading-tight text-gray-700 tabular-nums dark:text-gray-300">
              {formatFCFA(chantier.montantDepense)}
            </p>
          </div>
          <div className="rounded-xl bg-gray-50 p-3.5 dark:bg-gray-800">
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">
              <Wallet size={13} /> Reste
            </div>
            <p className={`text-sm font-bold leading-tight tabular-nums ${resteADepenser < 0 ? "text-error-600 dark:text-error-400" : "text-gray-700 dark:text-gray-300"}`}>
              {formatFCFA(resteADepenser)}
            </p>
          </div>
          <div className="rounded-xl bg-gray-50 p-3.5 dark:bg-gray-800">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">
              <TrendingUp size={13} /> Avancement
            </div>
            <div className="flex items-center gap-2">
              <div className="relative h-1.5 flex-1 rounded-full bg-gray-200 dark:bg-gray-700">
                <div className={`absolute left-0 top-0 h-full rounded-full ${barColor}`} style={{ width: `${Math.min(100, avancement)}%` }} />
              </div>
              <span className="flex-shrink-0 text-sm font-bold text-gray-700 tabular-nums dark:text-gray-300">{Math.round(avancement)}%</span>
            </div>
          </div>
          <div className={`rounded-xl p-3.5 ${joursRestants < 0 ? "bg-error-50 dark:bg-error-500/10" : joursRestants < 30 ? "bg-warning-50 dark:bg-warning-500/10" : "bg-gray-50 dark:bg-gray-800"}`}>
            <div className={`mb-1.5 flex items-center gap-1.5 text-xs font-medium ${joursRestants < 0 ? "text-error-600 dark:text-error-400" : joursRestants < 30 ? "text-warning-700 dark:text-warning-400" : "text-gray-500 dark:text-gray-400"}`}>
              <Calendar size={13} /> Jours
            </div>
            <p className={`text-sm font-bold leading-tight tabular-nums ${joursRestants < 0 ? "text-error-600 dark:text-error-400" : joursRestants < 30 ? "text-warning-700 dark:text-warning-400" : "text-gray-700 dark:text-gray-300"}`}>
              {chantier.dateFinPrevue
                ? joursRestants < 0
                  ? `${Math.abs(joursRestants)}j de retard`
                  : `${joursRestants}j restants`
                : "—"}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="no-scrollbar flex overflow-x-auto border-b border-gray-100 dark:border-gray-800">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 border-b-2 px-5 py-3.5 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "border-brand-500 text-brand-600 dark:text-brand-400"
                  : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-5 sm:p-6">
          {activeTab === "general" && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <InfoBlock icon={<ClipboardList size={16} />} label="Description">
                {chantier.description ?? "—"}
              </InfoBlock>
              <InfoBlock icon={<MapPin size={16} />} label="Localisation">
                {[chantier.adresse, chantier.ville, chantier.region].filter(Boolean).join(", ") || "—"}
              </InfoBlock>
              <InfoBlock icon={<Calendar size={16} />} label="Planning">
                <span className="text-xs text-gray-400">Début :</span> {formatDate(chantier.dateDebutPrevue)}
                <br />
                <span className="text-xs text-gray-400">Fin prévue :</span> {formatDate(chantier.dateFinPrevue)}
                {chantier.dateFinReelle && (
                  <>
                    <br />
                    <span className="text-xs text-gray-400">Fin réelle :</span>{" "}
                    <span className="inline-flex items-center gap-1 text-success-600 dark:text-success-400">
                      <CheckCircle2 size={12} /> {formatDate(chantier.dateFinReelle)}
                    </span>
                  </>
                )}
              </InfoBlock>
              <InfoBlock icon={<Users size={16} />} label="Équipe">
                {chantier.chefChantierNom
                  ? <p><span className="text-xs text-gray-400">Chef de chantier :</span> {chantier.chefChantierNom}</p>
                  : "—"}
              </InfoBlock>
              {chantier.notes && (
                <InfoBlock icon={<ClipboardList size={16} />} label="Notes">
                  {chantier.notes}
                </InfoBlock>
              )}
            </div>
          )}
          {activeTab !== "general" && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <p className="text-sm text-gray-400 dark:text-gray-500">
                Module <strong>{TABS.find((t) => t.id === activeTab)?.label}</strong> en cours de développement.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
