import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

const mois = ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc"];

const formatMillions = (val: number) => {
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(0)}M`;
  if (val >= 1_000) return `${(val / 1_000).toFixed(0)}K`;
  return `${val}`;
};

const formatFCFA = (val: number) =>
  `${new Intl.NumberFormat("fr-FR").format(val)} FCFA`;

export default function CaMensuelChart() {
  // Séries vides — les données mensuelles seront intégrées
  // lorsque l'API fournira un endpoint de statistiques mensuelles
  const series = [
    { name: "Facturé",   data: Array(12).fill(0) },
    { name: "Encaissé",  data: Array(12).fill(0) },
  ];

  const options: ApexOptions = {
    colors: ["#1A3C5E", "#E8721C"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "bar",
      height: 240,
      toolbar: { show: false },
      animations: { enabled: true, speed: 600 },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "42%",
        borderRadius: 4,
        borderRadiusApplication: "end",
      },
    },
    dataLabels: { enabled: false },
    stroke: { show: true, width: 3, colors: ["transparent"] },
    xaxis: {
      categories: mois,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: { fontSize: "12px", fontFamily: "Outfit, sans-serif", colors: "#667085" },
      },
    },
    yaxis: {
      labels: {
        style: { fontSize: "12px", fontFamily: "Outfit, sans-serif", colors: "#667085" },
        formatter: formatMillions,
      },
    },
    legend: {
      show: true,
      position: "top",
      horizontalAlign: "left",
      fontFamily: "Outfit, sans-serif",
      fontSize: "13px",
      labels: { colors: "#667085" },
    },
    grid: {
      borderColor: "#F2F4F7",
      strokeDashArray: 4,
      yaxis: { lines: { show: true } },
    },
    fill: { opacity: 1 },
    tooltip: {
      theme: "light",
      y: { formatter: formatFCFA },
    },
    noData: {
      text: "Données mensuelles à venir",
      align: "center",
      verticalAlign: "middle",
      style: { fontSize: "13px", color: "#667085" },
    },
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
      <div className="mb-1">
        <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
          Chiffre d'affaires mensuel
        </h3>
        <p className="text-xs text-gray-400 dark:text-gray-500">Facturé vs Encaissé — FCFA</p>
      </div>
      <div className="max-w-full overflow-x-auto custom-scrollbar">
        <div className="min-w-[580px] xl:min-w-full">
          <Chart options={options} series={series} type="bar" height={240} />
        </div>
      </div>
    </div>
  );
}
