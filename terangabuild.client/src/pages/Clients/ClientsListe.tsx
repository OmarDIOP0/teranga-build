import { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Search, Filter, Users, Eye, Edit3, Trash2, Phone, Mail, Building2, AlertCircle, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { api, ApiError } from "../../lib/apiClient";
import { getTypeClientConfig, type ClientListItem } from "../../types/client";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";
import type { PagedResult } from "../../types/chantier";

const fmtDate = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));

const TYPE_FILTRES = [
  { value: "tous",          label: "Tous les types" },
  { value: "Particulier",   label: "Particuliers" },
  { value: "Entreprise",    label: "Entreprises" },
  { value: "Administration",label: "Administrations" },
];

export default function ClientsListe() {
  const navigate = useNavigate();
  const [search, setSearch]   = useState("");
  const [filtre, setFiltre]   = useState("tous");
  const [items, setItems]     = useState<ClientListItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);
  const [confirmDel, setConfirmDel] = useState<{ open: boolean; id?: string; label?: string }>({ open: false });
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (filtre !== "tous") params.set("typeClient", filtre);
    params.set("pageSize", "100");

    setLoading(true);
    setError(null);
    api.get<PagedResult<ClientListItem>>(`/client?${params}`)
      .then((data) => {
        setItems(data.items ?? []);
        setTotalCount(data.totalCount ?? 0);
      })
      .catch((e) => {
        setError(e instanceof ApiError ? e.message : "Erreur lors du chargement des clients");
      })
      .finally(() => setLoading(false));
  }, [search, filtre]);

  const handleDelete = async () => {
    if (!confirmDel.id) return;
    setDeleting(true);
    try {
      await api.delete(`/client/${confirmDel.id}`);
      setItems((prev) => prev.filter((c) => c.id !== confirmDel.id));
      setTotalCount((n) => n - 1);
      toast.success("Client supprimé");
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Erreur lors de la suppression");
    } finally {
      setDeleting(false);
      setConfirmDel({ open: false });
    }
  };

  const stats = useMemo(() => ({
    total:      totalCount,
    entreprise: items.filter((c) => c.typeClient === "Entreprise").length,
    particulier:items.filter((c) => c.typeClient === "Particulier").length,
    admin:      items.filter((c) => c.typeClient === "Administration").length,
  }), [items, totalCount]);

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white/90">Clients</h1>
          <p className="mt-0.5 text-base text-gray-500 dark:text-gray-400">
            {loading ? "Chargement…" : `${totalCount} client${totalCount !== 1 ? "s" : ""} au total`}
          </p>
        </div>
        <Link
          to="/clients/nouveau"
          className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-accent-600 transition-colors"
        >
          <Plus size={16} /> Nouveau client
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
          { label: "Total",          value: stats.total,      color: "text-gray-800 dark:text-white/90",            bg: "bg-white dark:bg-white/[0.03]" },
          { label: "Entreprises",    value: stats.entreprise, color: "text-brand-600 dark:text-brand-400",          bg: "bg-brand-50 dark:bg-brand-500/10" },
          { label: "Particuliers",   value: stats.particulier,color: "text-blue-light-700 dark:text-blue-light-400",bg: "bg-blue-light-50 dark:bg-blue-light-500/10" },
          { label: "Administrations",value: stats.admin,      color: "text-violet-700 dark:text-violet-400",        bg: "bg-violet-50 dark:bg-violet-500/10" },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl border border-gray-200 dark:border-gray-800 p-4 ${s.bg}`}>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">{s.label}</p>
            <p className={`mt-1 text-3xl font-bold truncate ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filtres */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher un client, email, ville…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-4 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-gray-500"
          />
        </div>
        <div className="relative">
          <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            value={filtre}
            onChange={(e) => setFiltre(e.target.value)}
            className="rounded-lg border border-gray-200 bg-white py-2.5 pl-8 pr-8 text-sm text-gray-700 focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300"
          >
            {TYPE_FILTRES.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        {loading ? (
          <div className="flex items-center justify-center gap-3 py-20 text-gray-400">
            <Loader2 size={22} className="animate-spin text-brand-500" />
            <span className="text-sm">Chargement des clients…</span>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Users size={44} className="mb-3 text-gray-200 dark:text-gray-700" />
            <p className="text-base font-medium text-gray-500 dark:text-gray-400">
              {error ? "Impossible de charger les données" : "Aucun client trouvé"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  {["Client", "Contact", "Type", "Chantiers", "Depuis", ""].map((h, i) => (
                    <th key={i} className="px-4 py-4 first:sm:px-6 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {items.map((c) => {
                  const cfg = getTypeClientConfig(c.typeClient);
                  const nom = c.raisonSociale;
                  const initiales = nom.split(" ").slice(0, 2).map((w) => w[0] ?? "").join("").toUpperCase();
                  return (
                    <tr
                      key={c.id}
                      onClick={() => navigate(`/clients/${c.id}`)}
                      className="cursor-pointer hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="px-4 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-600 dark:bg-brand-500/20 dark:text-brand-400">
                            {initiales}
                          </div>
                          <div>
                            <p className="max-w-[180px] truncate text-sm font-semibold text-gray-800 dark:text-white/90">{nom}</p>
                            {c.ville && <p className="mt-0.5 text-xs text-gray-400">{c.ville}</p>}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="space-y-0.5">
                          {c.email && (
                            <p className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                              <Mail size={11} /> {c.email}
                            </p>
                          )}
                          {c.telephone && (
                            <p className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                              <Phone size={11} /> {c.telephone}
                            </p>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.className}`}>
                          {cfg.label}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1.5">
                          <Building2 size={13} className="text-gray-400" />
                          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{c.nombreChantiers}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">—</span>
                      </td>
                      <td className="px-3 py-4 pr-5 sm:pr-6">
                        <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                          <Link
                            to={`/clients/${c.id}`}
                            title="Voir"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
                          >
                            <Eye size={15} />
                          </Link>
                          <Link
                            to={`/clients/${c.id}/modifier`}
                            title="Modifier"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600 transition-colors hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-400 dark:hover:bg-brand-500/20"
                          >
                            <Edit3 size={15} />
                          </Link>
                          <button
                            title="Supprimer"
                            onClick={() => setConfirmDel({ open: true, id: c.id, label: nom })}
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
        title="Supprimer le client"
        message={`Êtes-vous sûr de vouloir supprimer "${confirmDel.label}" ?`}
        confirmLabel="Supprimer"
      />
    </div>
  );
}
