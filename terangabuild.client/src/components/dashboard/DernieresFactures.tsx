import { Link } from "react-router-dom";
import { ArrowRight, Receipt } from "lucide-react";
import { STATUT_FACTURE_CONFIG, type StatutFactureApi } from "../../types/facture";

interface FactureKpiItem {
  id: string;
  numero: string;
  clientNom: string;
  montantTTC: number;
  statut: string;
  dateEcheance: string;
}

interface Props {
  items: FactureKpiItem[];
}

const formatFCFA = (n: number) =>
  `${new Intl.NumberFormat("fr-FR").format(Math.round(n))} FCFA`;

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", year: "numeric" }).format(
    new Date(iso)
  );

export default function DernieresFactures({ items }: Props) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-gray-800 sm:px-6">
        <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
          Dernières factures
        </h3>
        <Link
          to="/facturation"
          className="inline-flex items-center gap-1 text-sm font-medium text-brand-500 hover:text-brand-600 dark:text-brand-400"
        >
          Voir tout <ArrowRight size={14} />
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12">
          <Receipt size={36} className="mb-2 text-gray-200 dark:text-gray-700" />
          <p className="text-sm text-gray-400">Aucune facture récente</p>
        </div>
      ) : (
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 sm:px-6">N° Facture</th>
                <th className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">Client</th>
                <th className="px-3 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-gray-400">Montant TTC</th>
                <th className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">Statut</th>
                <th className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 pr-5 sm:pr-6">Échéance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {items.map((f) => {
                const statutKey = f.statut as StatutFactureApi;
                const cfg = STATUT_FACTURE_CONFIG[statutKey] ?? {
                  label: f.statut,
                  className: "bg-gray-100 text-gray-600",
                };
                const enRetard = f.statut === "EnRetard";
                return (
                  <tr
                    key={f.id}
                    className="hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-5 py-4 sm:px-6">
                      <p className="text-sm font-semibold text-brand-600 dark:text-brand-400">{f.numero}</p>
                    </td>
                    <td className="px-3 py-4">
                      <span className="whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                        {f.clientNom}
                      </span>
                    </td>
                    <td className="px-3 py-4 text-right">
                      <span className="whitespace-nowrap text-sm font-medium text-gray-700 dark:text-gray-300 tabular-nums">
                        {formatFCFA(Number(f.montantTTC))}
                      </span>
                    </td>
                    <td className="px-3 py-4">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.className}`}>
                        {cfg.label}
                      </span>
                    </td>
                    <td className="px-3 py-4 pr-5 sm:pr-6">
                      <span className={`whitespace-nowrap text-sm tabular-nums ${enRetard ? "font-semibold text-error-600 dark:text-error-400" : "text-gray-500 dark:text-gray-400"}`}>
                        {formatDate(f.dateEcheance)}
                      </span>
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
