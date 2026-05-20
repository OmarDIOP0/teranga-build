import { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Search, Building2, Filter, Edit3, Trash2, Eye, AlertCircle, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { api, ApiError } from "../../lib/apiClient";
import {
  STATUT_CHANTIER_CONFIG,
  type StatutChantierApi,
  type ChantierListItem,
  type PagedResult,
} from "../../types/chantier";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";

const formatFCFA = (n: number) =>
  `${new Intl.NumberFormat("fr-FR").format(Math.round(n))} FCFA`;

const formatDate = (iso?: string) =>
  iso
    ? new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso))
    : "—";

type FiltreStatut = StatutChantierApi | "tous";

const STATUTS: { value: FiltreStatut; label: string }[] = [
  { value: "tous",          label: "Tous les statuts" },
  { value: "Prospection",   label: "Prospection" },
  { value: "Planifie",      label: "Planifiés" },
  { value: "EnPreparation", label: "En préparation" },
  { value: "EnCours",       label: "En cours" },
  { value: "Suspendu",      label: "Suspendus" },
  { value: "Termine",       label: "Terminés" },
  { value: "Abandonne",     label: "Abandonnés" },
  { value: "EnGarantie",    label: "En garantie" },
];

export default function ChantiersListe() {
  const navigate = useNavigate();
  const [recherche, setRecherche] = useState("");
  const [filtreStatut, setFiltreStatut] = useState<FiltreStatut>("tous");
  const [items, setItems] = useState<ChantierListItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{ open: boolean; id?: string; label?: string }>({ open: false });
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams();
    if (recherche) params.set("search", recherche);
    if (filtreStatut !== "tous") params.set("statut", filtreStatut);
    params.set("pageSize", "100");

    setLoading(true);
    setError(null);
    api.get<PagedResult<ChantierListItem>>(`/chantier?${params}`)
      .then((data) => {
        setItems(data.items ?? []);
        setTotalCount(data.totalCount ?? 0);
      })
      .catch((e) => {
        setError(e instanceof ApiError ? e.message : "Erreur lors du chargement des chantiers");
      })
      .finally(() => setLoading(false));
  }, [recherche, filtreStatut]);

  const handleDelete = async () => {
    if (!confirmDelete.id) return;
    setDeleting(true);
    try {
      await api.delete(`/chantier/${confirmDelete.id}`);
      setItems((prev) => prev.filter((c) => c.id !== confirmDelete.id));
      setTotalCount((n) => n - 1);
      toast.success("Chantier supprimé");
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Erreur lors de la suppression");
    } finally {
      setDeleting(false);
      setConfirmDelete({ open: false });
    }
  };

  const stats = useMemo(() => ({
    total:    totalCount,
    en_cours: items.filter((c) => c.statut === "EnCours").length,
    suspendu: items.filter((c) => c.statut === "Suspendu").length,
    termine:  items.filter((c) => c.statut === "Termine").length,
  }), [items, totalCount]);

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white/90">Chantiers</h1>
          <p className="mt-0.5 text-base text-gray-500 dark:text-gray-400">
            {loading ? "Chargement…" : `${totalCount} chantier${totalCount !== 1 ? "s" : ""} au total`}
          </p>
        </div>
        <Link
          to="/chantiers/nouveau"
          className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-accent-600 transition-colors"
        >
          <Plus size={16} />
          Nouveau chantier
        </Link>
      </div>

      {/* Erreur */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-error-200 bg-error-50 p-4 dark:border-error-500/20 dark:bg-error-500/10">
          <AlertCircle size={18} className="mt-0.5 flex-shrink-0 text-error-500" />
          <div>
            <p className="text-sm font-medium text-error-700 dark:text-error-400">{error}</p>
            <button
              onClick={() => setError(null)}
              className="mt-1 text-xs text-error-500 underline hover:no-underline"
            >
              Réessayer
            </button>
          </div>
        </div>
      )}

      {/* Mini-stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Total",      value: stats.total,    color: "text-gray-800 dark:text-white/90",       bg: "bg-white dark:bg-white/[0.03]" },
          { label: "En cours",   value: stats.en_cours, color: "text-brand-600 dark:text-brand-400",     bg: "bg-brand-50 dark:bg-brand-500/10" },
          { label: "Suspendus",  value: stats.suspendu, color: "text-warning-700 dark:text-warning-400", bg: "bg-warning-50 dark:bg-warning-500/10" },
          { label: "Terminés",   value: stats.termine,  color: "text-success-600 dark:text-success-400", bg: "bg-success-50 dark:bg-success-500/10" },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl border border-gray-200 dark:border-gray-800 p-4 ${s.bg}`}>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">{s.label}</p>
            <p className={`mt-1 text-3xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filtres */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher un chantier, client, code…"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-4 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-gray-500"
          />
        </div>
        <div className="relative">
          <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            value={filtreStatut}
            onChange={(e) => setFiltreStatut(e.target.value as FiltreStatut)}
            className="rounded-lg border border-gray-200 bg-white py-2.5 pl-8 pr-8 text-sm text-gray-700 focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300"
          >
            {STATUTS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        {loading ? (
          <div className="flex items-center justify-center gap-3 py-20 text-gray-400">
            <Loader2 size={22} className="animate-spin text-brand-500" />
            <span className="text-sm">Chargement des chantiers…</span>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Building2 size={44} className="mb-3 text-gray-200 dark:text-gray-700" />
            <p className="text-base font-medium text-gray-500 dark:text-gray-400">
              {error ? "Impossible de charger les données" : "Aucun chantier trouvé"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 sm:px-6">Chantier</th>
                  <th className="px-3 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">Localisation</th>
                  <th className="px-3 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">Statut</th>
                  <th className="px-3 py-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-400">Budget</th>
                  <th className="px-3 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">Avancement</th>
                  <th className="px-3 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">Fin prévue</th>
                  <th className="px-3 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {items.map((c) => {
                  const cfg = STATUT_CHANTIER_CONFIG[c.statut] ?? {
                    label: c.statut,
                    className: "bg-gray-100 text-gray-600",
                  };
                  const barColor =
                    c.statut === "Suspendu" || c.statut === "Abandonne"
                      ? "bg-error-500"
                      : c.statut === "Termine"
                      ? "bg-success-500"
                      : "bg-brand-500";
                  return (
                    <tr
                      key={c.id}
                      onClick={() => navigate(`/chantiers/${c.id}`)}
                      className="cursor-pointer hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="px-5 py-4 sm:px-6">
                        <p className="text-sm font-semibold text-gray-800 dark:text-white/90">{c.nom}</p>
                        <p className="mt-0.5 text-xs text-gray-400">{c.code} · {c.clientNom}</p>
                      </td>
                      <td className="px-3 py-4">
                        <span className="text-sm text-gray-600 dark:text-gray-300">{c.ville ?? "—"}</span>
                      </td>
                      <td className="px-3 py-4">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.className}`}>
                          {cfg.label}
                        </span>
                      </td>
                      <td className="px-3 py-4 text-right">
                        <span className="whitespace-nowrap text-sm font-medium text-gray-700 dark:text-gray-300 tabular-nums">
                          {formatFCFA(c.budgetPrevisionnel)}
                        </span>
                      </td>
                      <td className="px-3 py-4">
                        <div className="flex items-center gap-2">
                          <div className="relative h-1.5 w-20 flex-shrink-0 rounded-full bg-gray-100 dark:bg-gray-800">
                            <div
                              className={`absolute left-0 top-0 h-full rounded-full ${barColor}`}
                              style={{ width: `${Math.min(100, Number(c.pourcentageAvancement))}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium text-gray-500 dark:text-gray-400 tabular-nums">
                            {Math.round(Number(c.pourcentageAvancement))}%
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-4">
                        <span className="whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {formatDate(c.dateFinPrevue)}
                        </span>
                      </td>
                      <td className="px-3 py-4 pr-5 sm:pr-6">
                        <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                          <Link
                            to={`/chantiers/${c.id}`}
                            title="Voir"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
                          >
                            <Eye size={15} />
                          </Link>
                          <Link
                            to={`/chantiers/${c.id}/modifier`}
                            title="Modifier"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600 transition-colors hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-400 dark:hover:bg-brand-500/20"
                          >
                            <Edit3 size={15} />
                          </Link>
                          <button
                            title="Supprimer"
                            onClick={() => setConfirmDelete({ open: true, id: c.id, label: c.nom })}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-error-50 text-error-600 transition-colors hover:bg-error-100 dark:bg-error-500/10 dark:text-error-400 dark:hover:bg-error-500/20"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={confirmDelete.open}
        onClose={() => setConfirmDelete({ open: false })}
        onConfirm={handleDelete}
        loading={deleting}
        title="Supprimer le chantier"
        message={`Êtes-vous sûr de vouloir supprimer "${confirmDelete.label}" ? Toutes les données associées seront perdues.`}
        confirmLabel="Supprimer"
      />
    </div>
  );
}
