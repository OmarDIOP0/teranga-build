import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

interface DashboardData {
  totalChantiers: number;
  chantiersEnCours: number;
  chantiersTermines: number;
  [key: string]: unknown;
}

interface Props {
  data: DashboardData | null;
}

export default function RepartitionChantiersChart({ data }: Props) {
  const enCours   = data?.chantiersEnCours ?? 0;
  const termines  = data?.chantiersTermines ?? 0;
  const total     = data?.totalChantiers ?? 0;
  const autres    = Math.max(0, total - enCours - termines);

  const labels  = ["En cours", "Terminés", "Autres"];
  const series  = [enCours, termines, autres];
  const colors  = ["#1A3C5E", "#12B76A", "#F79009"];

  const options: ApexOptions = {
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "donut",
      animations: { enabled: true, speed: 600 },
    },
    colors,
    labels,
    legend: {
      show: true,
      position: "bottom",
      fontFamily: "Outfit, sans-serif",
      fontSize: "13px",
      labels: { colors: "#667085" },
      markers: { size: 8 },
    },
    dataLabels: {
      enabled: true,
      formatter: (val: number) => `${Math.round(val)}%`,
      style: { fontSize: "12px", fontFamily: "Outfit, sans-serif", fontWeight: "500" },
      dropShadow: { enabled: false },
    },
    plotOptions: {
      pie: {
        donut: {
          size: "62%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Total",
              fontSize: "13px",
              fontFamily: "Outfit, sans-serif",
              color: "#667085",
              formatter: (w: { globals: { seriesTotals: number[] } }) => {
                const t = w.globals.seriesTotals.reduce((a, b) => a + b, 0);
                return `${t} chantier${t !== 1 ? "s" : ""}`;
              },
            },
            value: {
              fontSize: "22px",
              fontFamily: "Outfit, sans-serif",
              fontWeight: "700",
              color: "#101828",
            },
          },
        },
      },
    },
    stroke: { width: 2, colors: ["#FFFFFF"] },
    tooltip: {
      theme: "light",
      y: { formatter: (val: number) => `${val} chantier${val !== 1 ? "s" : ""}` },
    },
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
          Répartition des chantiers
        </h3>
        <p className="text-xs text-gray-400 dark:text-gray-500">Par statut — exercice en cours</p>
      </div>
      {total === 0 ? (
        <div className="flex h-[290px] items-center justify-center">
          <p className="text-sm text-gray-400">Aucune donnée disponible</p>
        </div>
      ) : (
        <div className="flex justify-center">
          <Chart options={options} series={series} type="donut" height={290} />
        </div>
      )}
    </div>
  );
}
