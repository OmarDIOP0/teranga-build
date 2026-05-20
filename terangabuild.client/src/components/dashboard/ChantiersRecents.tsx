import { Link } from "react-router-dom";
import { ArrowRight, Building2 } from "lucide-react";
import { STATUT_CHANTIER_CONFIG, type StatutChantierApi } from "../../types/chantier";

interface ChantierKpiItem {
  id: string;
  code: string;
  nom: string;
  avancement: number;
  statut: string;
}

interface Props {
  items: ChantierKpiItem[];
}

const formatFCFA = (n: number) =>
  `${new Intl.NumberFormat("fr-FR").format(n)} FCFA`;

export default function ChantiersRecents({ items }: Props) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-gray-800 sm:px-6">
        <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
          Chantiers en cours
        </h3>
        <Link
          to="/chantiers"
          className="inline-flex items-center gap-1 text-sm font-medium text-brand-500 hover:text-brand-600 dark:text-brand-400"
        >
          Voir tout <ArrowRight size={14} />
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12">
          <Building2 size={36} className="mb-2 text-gray-200 dark:text-gray-700" />
          <p className="text-sm text-gray-400">Aucun chantier en cours</p>
        </div>
      ) : (
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 sm:px-6">Chantier</th>
                <th className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">Statut</th>
                <th className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 pr-5 sm:pr-6">Avancement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {items.map((c) => {
                const statutKey = c.statut as StatutChantierApi;
                const cfg = STATUT_CHANTIER_CONFIG[statutKey] ?? {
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
                    className="hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-5 py-4 sm:px-6">
                      <p className="max-w-[220px] truncate text-sm font-semibold text-gray-800 dark:text-white/90">
                        {c.nom}
                      </p>
                      <p className="mt-0.5 text-xs text-gray-400">{c.code}</p>
                    </td>
                    <td className="px-3 py-4">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.className}`}>
                        {cfg.label}
                      </span>
                    </td>
                    <td className="px-3 py-4 pr-5 sm:pr-6">
                      <div className="flex items-center gap-2">
                        <div className="relative h-1.5 w-24 flex-shrink-0 rounded-full bg-gray-100 dark:bg-gray-800">
                          <div
                            className={`absolute left-0 top-0 h-full rounded-full ${barColor}`}
                            style={{ width: `${Math.min(100, Number(c.avancement))}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-gray-500 dark:text-gray-400 tabular-nums">
                          {Math.round(Number(c.avancement))}%
                        </span>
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
  );
}
