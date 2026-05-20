import { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Search, Filter, FileText, Eye, Trash2, Copy, AlertCircle, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { api, ApiError } from "../../lib/apiClient";
import { STATUT_DEVIS_CONFIG, type StatutDevisApi, type DevisListItem } from "../../types/devis";
import type { PagedResult } from "../../types/chantier";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";

const fmt = (n: number) => new Intl.NumberFormat("fr-FR").format(Math.round(n)) + " FCFA";
const fmtDate = (iso?: string) =>
  iso
    ? new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso))
    : "—";

type FiltreStatut = StatutDevisApi | "tous";

const FILTRES: { value: FiltreStatut; label: string }[] = [
  { value: "tous",          label: "Tous" },
  { value: "Brouillon",     label: "Brouillons" },
  { value: "EnRevision",    label: "En révision" },
  { value: "Soumis",        label: "Soumis" },
  { value: "EnNegociation", label: "En négociation" },
  { value: "Accepte",       label: "Acceptés" },
  { value: "Refuse",        label: "Refusés" },
  { value: "Expire",        label: "Expirés" },
];

export default function DevisListe() {
  const navigate = useNavigate();
  const [search, setSearch]   = useState("");
  const [filtre, setFiltre]   = useState<FiltreStatut>("tous");
  const [items, setItems]     = useState<DevisListItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);
  const [confirmDel, setConfirmDel] = useState<{ open: boolean; id?: string; num?: string }>({ open: false });
  const [deleting, setDeleting] = useState(false);

  const fetchDevis = () => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (filtre !== "tous") params.set("statut", filtre);
    params.set("pageSize", "100");

    setLoading(true);
    setError(null);
    api.get<PagedResult<DevisListItem>>(`/devis?${params}`)
      .then((data) => {
        setItems(data.items ?? []);
        setTotalCount(data.totalCount ?? 0);
      })
      .catch((e) => {
        setError(e instanceof ApiError ? e.message : "Erreur lors du chargement des devis");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchDevis(); }, [search, filtre]);

  const handleDelete = async () => {
    if (!confirmDel.id) return;
    setDeleting(true);
    try {
      await api.delete(`/devis/${confirmDel.id}`);
      setItems((prev) => prev.filter((d) => d.id !== confirmDel.id));
      setTotalCount((n) => n - 1);
      toast.success("Devis supprimé");
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Erreur lors de la suppression");
    } finally {
      setDeleting(false);
      setConfirmDel({ open: false });
    }
  };

  const handleDupliquer = async (d: DevisListItem, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await api.post(`/devis/${d.id}/dupliquer`, {});
      toast.success(`Devis ${d.numero} dupliqué`);
      fetchDevis();
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Erreur lors de la duplication");
    }
  };

  const stats = useMemo(() => ({
    total:   totalCount,
    soumis:  items.filter((d) => d.statut === "Soumis" || d.statut === "EnNegociation").length,
    accepte: items.filter((d) => d.statut === "Accepte").length,
    caTotal: items.filter((d) => d.statut === "Accepte").reduce((s, d) => s + Number(d.montantTTC), 0),
  }), [items, totalCount]);

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white/90">Devis</h1>
          <p className="mt-0.5 text-base text-gray-500 dark:text-gray-400">
            {loading ? "Chargement…" : `${totalCount} devis au total`}
          </p>
        </div>
        <Link
          to="/devis/nouveau"
          className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-accent-600 transition-colors"
        >
          <Plus size={16} /> Nouveau devis
        </Link>
      </div>

      {/* Erreur */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-error-200 bg-error-50 p-4 dark:border-error-500/20 dark:bg-error-500/10">
          <AlertCircle size={18} className="mt-0.5 flex-shrink-0 text-error-500" />
          <p className="text-sm font-medium text-error-700 dark:text-error-400">{error}</p>
        </div>
      )}

      {/* Mini-stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Total",            value: String(stats.total),       color: "text-gray-800 dark:text-white/90",            bg: "bg-white dark:bg-white/[0.03]" },
          { label: "En attente",       value: String(stats.soumis),      color: "text-blue-light-700 dark:text-blue-light-400", bg: "bg-blue-light-50 dark:bg-blue-light-500/10" },
          { label: "Acceptés",         value: String(stats.accepte),     color: "text-success-600 dark:text-success-400",       bg: "bg-success-50 dark:bg-success-500/10" },
          { label: "CA accepté (TTC)", value: fmt(stats.caTotal),        color: "text-brand-600 dark:text-brand-400",           bg: "bg-brand-50 dark:bg-brand-500/10" },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl border border-gray-200 dark:border-gray-800 p-4 ${s.bg}`}>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">{s.label}</p>
            <p className={`mt-1 text-2xl font-bold truncate ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filtres */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher un devis, client, chantier…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-4 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-gray-500"
          />
        </div>
        <div className="relative">
          <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            value={filtre}
            onChange={(e) => setFiltre(e.target.value as FiltreStatut)}
            className="rounded-lg border border-gray-200 bg-white py-2.5 pl-8 pr-8 text-sm text-gray-700 focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300"
          >
            {FILTRES.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        {loading ? (
          <div className="flex items-center justify-center gap-3 py-20 text-gray-400">
            <Loader2 size={22} className="animate-spin text-brand-500" />
            <span className="text-sm">Chargement des devis…</span>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <FileText size={44} className="mb-3 text-gray-200 dark:text-gray-700" />
            <p className="text-base font-medium text-gray-500 dark:text-gray-400">
              {error ? "Impossible de charger les données" : "Aucun devis trouvé"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  {["N° Devis", "Objet / Chantier / Client", "Statut", "Montant TTC", "Validité", ""].map((h, i) => (
                    <th key={i} className="px-5 py-4 first:sm:px-6 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {items.map((d) => {
                  const cfg = STATUT_DEVIS_CONFIG[d.statut] ?? { label: d.statut, className: "bg-gray-100 text-gray-600" };
                  const expired =
                    d.statut !== "Accepte" &&
                    d.statut !== "Refuse" &&
                    d.dateValidite &&
                    new Date(d.dateValidite) < new Date();
                  return (
                    <tr
                      key={d.id}
                      onClick={() => navigate(`/devis/${d.id}`)}
                      className="cursor-pointer hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="px-5 py-4 sm:px-6">
                        <span className="text-sm font-semibold text-brand-600 dark:text-brand-400">{d.numero}</span>
                      </td>
                      <td className="px-5 py-4">
                        <p className="max-w-[220px] truncate text-sm font-medium text-gray-800 dark:text-white/90">{d.objet}</p>
                        <p className="mt-0.5 text-xs text-gray-400">
                          {d.chantierNom ?? "—"} · {d.clientNom}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.className}`}>
                          {cfg.label}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="whitespace-nowrap text-sm font-semibold text-gray-800 dark:text-white/90 tabular-nums">
                          {fmt(Number(d.montantTTC))}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`whitespace-nowrap text-sm ${expired ? "font-semibold text-error-600 dark:text-error-400" : "text-gray-500 dark:text-gray-400"}`}>
                          {fmtDate(d.dateValidite)}
                        </span>
                      </td>
                      <td className="px-3 py-4 pr-5 sm:pr-6">
                        <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                          <Link
                            to={`/devis/${d.id}`}
                            title="Voir"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
                          >
                            <Eye size={15} />
                          </Link>
                          <button
                            title="Dupliquer"
                            onClick={(e) => handleDupliquer(d, e)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20"
                          >
                            <Copy size={15} />
                          </button>
                          <button
                            title="Supprimer"
                            onClick={() => setConfirmDel({ open: true, id: d.id, num: d.numero })}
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
        isOpen={confirmDel.open}
        onClose={() => setConfirmDel({ open: false })}
        onConfirm={handleDelete}
        loading={deleting}
        title="Supprimer le devis"
        message={`Êtes-vous sûr de vouloir supprimer le devis "${confirmDel.num}" ?`}
        confirmLabel="Supprimer"
      />
    </div>
  );
}
