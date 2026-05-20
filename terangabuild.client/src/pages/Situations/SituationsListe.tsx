import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Search, Filter, ClipboardList } from "lucide-react";
import { mockSituations, STATUT_SITUATION_CONFIG, type StatutSituation } from "../../types/situation";

const fmt = (n: number) => new Intl.NumberFormat("fr-FR").format(n) + " FCFA";
const fmtDate = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));

const FILTRES: { value: StatutSituation | "tous"; label: string }[] = [
  { value: "tous",      label: "Toutes" },
  { value: "brouillon", label: "Brouillons" },
  { value: "soumise",   label: "Soumises" },
  { value: "validee",   label: "Validées" },
  { value: "payee",     label: "Payées" },
  { value: "contestee", label: "Contestées" },
];

export default function SituationsListe() {
  const navigate = useNavigate();
  const [search, setSearch]   = useState("");
  const [filtre, setFiltre]   = useState<StatutSituation | "tous">("tous");

  const filtered = useMemo(() =>
    mockSituations.filter((s) => {
      const q = search.toLowerCase();
      const matchQ = !q || s.reference.toLowerCase().includes(q)
        || s.chantierNom.toLowerCase().includes(q)
        || s.client.toLowerCase().includes(q)
        || s.periode.toLowerCase().includes(q);
      return matchQ && (filtre === "tous" || s.statut === filtre);
    }),
    [search, filtre]
  );

  const stats = {
    total:      mockSituations.length,
    soumises:   mockSituations.filter((s) => s.statut === "soumise").length,
    aValider:   mockSituations.filter((s) => ["soumise", "brouillon"].includes(s.statut)).length,
    caValide:   mockSituations.filter((s) => ["validee", "payee"].includes(s.statut))
                  .reduce((sum, s) => sum + s.netAPayer, 0),
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-800 dark:text-white/90">
            Situations de travaux
          </h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
            {mockSituations.length} situations au total
          </p>
        </div>
        <Link
          to="/situations/nouvelle"
          className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-600 transition-colors shadow-sm"
        >
          <Plus size={16} /> Nouvelle situation
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Total",        value: stats.total,              color: "text-gray-800 dark:text-white/90",             bg: "bg-white dark:bg-white/[0.03]" },
          { label: "En attente",   value: stats.aValider,           color: "text-blue-light-700 dark:text-blue-light-400", bg: "bg-blue-light-50 dark:bg-blue-light-500/10" },
          { label: "Soumises",     value: stats.soumises,           color: "text-brand-600 dark:text-brand-400",           bg: "bg-brand-50 dark:bg-brand-500/10" },
          { label: "CA net validé",value: fmt(stats.caValide),      color: "text-success-600 dark:text-success-400",       bg: "bg-success-50 dark:bg-success-500/10" },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl border border-gray-200 dark:border-gray-800 p-4 ${s.bg}`}>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400">{s.label}</p>
            <p className={`mt-1 text-xl font-bold truncate ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filtres */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Chantier, client, référence, période…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-4 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-gray-500"
          />
        </div>
        <div className="relative">
          <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            value={filtre}
            onChange={(e) => setFiltre(e.target.value as StatutSituation | "tous")}
            className="rounded-lg border border-gray-200 bg-white py-2.5 pl-8 pr-8 text-sm text-gray-700 focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300"
          >
            {FILTRES.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <ClipboardList size={40} className="text-gray-200 dark:text-gray-700 mb-3" />
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Aucune situation trouvée</p>
          </div>
        ) : (
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  {["Référence", "Chantier / Client", "Période", "Montant HT période", "Net à payer TTC", "Statut", "Date"].map((h) => (
                    <th key={h} className="px-5 py-3.5 first:sm:px-6 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {filtered.map((s) => {
                  const cfg = STATUT_SITUATION_CONFIG[s.statut];
                  return (
                    <tr
                      key={s.id}
                      onClick={() => navigate(`/situations/${s.id}`)}
                      className="cursor-pointer hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="px-5 py-4 sm:px-6">
                        <p className="text-sm font-semibold text-brand-600 dark:text-brand-400">{s.reference}</p>
                        <p className="text-xs text-gray-400 mt-0.5">N° {s.numero} — {s.devisReference}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-gray-800 dark:text-white/90 truncate max-w-[190px]">{s.chantierNom}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{s.client}</p>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">{s.periode}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300 tabular-nums whitespace-nowrap">{fmt(s.periodeHT)}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-sm font-bold text-gray-800 dark:text-white/90 tabular-nums whitespace-nowrap">{fmt(s.netAPayer)}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.className}`}>
                          {cfg.label}
                        </span>
                      </td>
                      <td className="px-5 py-4 pr-5 sm:pr-6">
                        <span className="text-sm text-gray-400 whitespace-nowrap">{fmtDate(s.dateEmission)}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
