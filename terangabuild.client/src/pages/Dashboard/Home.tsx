import { useEffect, useState } from "react";
import { Building2, BarChart3, AlertTriangle, TrendingUp, Loader2, AlertCircle } from "lucide-react";
import PageMeta from "../../components/common/PageMeta";
import KpiCard from "../../components/dashboard/KpiCard";
import CaMensuelChart from "../../components/dashboard/CaMensuelChart";
import RepartitionChantiersChart from "../../components/dashboard/RepartitionChantiersChart";
import ChantiersRecents from "../../components/dashboard/ChantiersRecents";
import DernieresFactures from "../../components/dashboard/DernieresFactures";
import { api, ApiError } from "../../lib/apiClient";

interface ChantierKpiItem {
  id: string;
  code: string;
  nom: string;
  avancement: number;
  statut: string;
}

interface FactureKpiItem {
  id: string;
  numero: string;
  clientNom: string;
  montantTTC: number;
  statut: string;
  dateEcheance: string;
}

interface DashboardData {
  totalChantiers: number;
  chantiersEnCours: number;
  chantiersTermines: number;
  budgetTotalChantiers: number;
  montantFactureTotalMois: number;
  montantRecouvreTotal: number;
  totalClients: number;
  totalEmployes: number;
  totalFournisseurs: number;
  devisEnAttente: number;
  facturesEnRetard: number;
  alertesStock: number;
  equipementsEnMaintenance: number;
  tresorerieDisponible: number;
  topChantiers: ChantierKpiItem[];
  dernièresFactures: FactureKpiItem[];
}

const formatFCFA = (n: number) =>
  new Intl.NumberFormat("fr-FR").format(Math.round(n));

export default function Home() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.get<DashboardData>("/dashboard")
      .then(setData)
      .catch((e) => setError(e instanceof ApiError ? e.message : "Erreur lors du chargement du tableau de bord"))
      .finally(() => setLoading(false));
  }, []);

  const kpis = data
    ? [
        {
          title: "CA du mois",
          value: formatFCFA(data.montantFactureTotalMois),
          subtitle: "FCFA",
          icon: <BarChart3 size={22} />,
          iconBg: "bg-brand-50 dark:bg-brand-500/10",
          iconColor: "text-brand-500",
          badge: { type: "neutral" as const, text: "Mois en cours" },
        },
        {
          title: "Chantiers actifs",
          value: String(data.chantiersEnCours),
          subtitle: "en cours",
          icon: <Building2 size={22} />,
          iconBg: "bg-accent-50 dark:bg-accent-500/10",
          iconColor: "text-accent-500",
          badge: { type: "neutral" as const, text: `${data.totalChantiers} au total` },
        },
        {
          title: "Factures en retard",
          value: String(data.facturesEnRetard),
          subtitle: "impayées",
          icon: <AlertTriangle size={22} />,
          iconBg: "bg-error-50 dark:bg-error-500/10",
          iconColor: "text-error-500",
          badge: { type: data.facturesEnRetard > 0 ? ("warning" as const) : ("up" as const), text: data.facturesEnRetard > 0 ? "À traiter" : "Aucun retard" },
        },
        {
          title: "CA encaissé",
          value: formatFCFA(data.montantRecouvreTotal),
          subtitle: "FCFA total",
          icon: <TrendingUp size={22} />,
          iconBg: "bg-success-50 dark:bg-success-500/10",
          iconColor: "text-success-500",
          badge: { type: "up" as const, text: `${data.totalClients} clients` },
        },
      ]
    : [];

  const now = new Date();
  const moisAnnee = now.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });

  return (
    <>
      <PageMeta
        title="Tableau de bord — TerangaBuild BTP"
        description="Vue d'ensemble de vos chantiers, chiffre d'affaires et facturation"
      />

      {/* En-tête */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white/90">
          Tableau de bord
        </h1>
        <p className="mt-1 text-base text-gray-500 dark:text-gray-400">
          Vue d'ensemble — {moisAnnee}
        </p>
      </div>

      {/* Erreur */}
      {error && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-error-200 bg-error-50 p-4 dark:border-error-500/20 dark:bg-error-500/10">
          <AlertCircle size={18} className="mt-0.5 flex-shrink-0 text-error-500" />
          <p className="text-sm font-medium text-error-700 dark:text-error-400">{error}</p>
        </div>
      )}

      {/* Chargement initial */}
      {loading && (
        <div className="flex items-center justify-center gap-3 py-24 text-gray-400">
          <Loader2 size={28} className="animate-spin text-brand-500" />
          <span className="text-base">Chargement du tableau de bord…</span>
        </div>
      )}

      {!loading && (
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {/* KPI Cards */}
          <div className="col-span-12 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
            {kpis.map((kpi) => (
              <KpiCard key={kpi.title} {...kpi} />
            ))}
          </div>

          {/* CA Mensuel + Répartition */}
          <div className="col-span-12 xl:col-span-8">
            <CaMensuelChart />
          </div>
          <div className="col-span-12 xl:col-span-4">
            <RepartitionChantiersChart data={data} />
          </div>

          {/* Chantiers récents */}
          <div className="col-span-12">
            <ChantiersRecents items={data?.topChantiers ?? []} />
          </div>

          {/* Dernières factures */}
          <div className="col-span-12">
            <DernieresFactures items={data?.dernièresFactures ?? []} />
          </div>
        </div>
      )}
    </>
  );
}
