import { useState, useEffect } from "react";
import ReactApexChart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import { TrendingUp, BarChart2, PieChart, Download } from "lucide-react";
import { api } from "../../lib/apiClient";
import type { BonCommandeApi } from "../../types/achat";
import type { EmployeApi } from "../../types/rh";
import type { PagedResult } from "../../types/chantier";

const fmt = (n: number) =>
  new Intl.NumberFormat("fr-SN", { style: "currency", currency: "XOF", maximumFractionDigits: 0 }).format(n);

const CHANTIERS_DATA = [
  { nom: "Résidence Les Baobabs",           avancement: 58, budget: 450_000_000, depense: 261_000_000, statut: "en_cours" },
  { nom: "Immeuble Commercial Plateau",     avancement: 32, budget: 380_000_000, depense: 121_600_000, statut: "en_cours" },
  { nom: "Résidence Universitaire Ziguinchor", avancement: 18, budget: 280_000_000, depense:  50_400_000, statut: "en_cours" },
  { nom: "Villa Almadies Phase 2",          avancement:100, budget: 125_000_000, depense: 125_000_000, statut: "termine" },
];

const CA_MENSUEL = {
  categories: ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun"],
  facture:    [18_500_000, 22_000_000, 31_000_000, 28_500_000, 35_000_000, 42_000_000],
  encaisse:   [15_000_000, 20_500_000, 28_000_000, 25_000_000, 30_000_000, 38_000_000],
};

const DEPENSES_CAT = {
  labels: ["Matériaux", "Main d'œuvre", "Location engins", "Sous-traitance", "Fournitures"],
  values: [145_000_000, 89_000_000, 42_000_000, 35_000_000, 18_000_000],
  colors: ["#1A3C5E", "#E8721C", "#12B76A", "#F79009", "#9E77ED"],
};

export default function RapportsPage() {
  const [periode, setPeriode] = useState<"mois" | "trimestre" | "annee">("mois");

  // Live data from API
  const [employes, setEmployes] = useState<EmployeApi[]>([]);
  const [bdcs, setBdcs] = useState<BonCommandeApi[]>([]);

  useEffect(() => {
    api.get<PagedResult<EmployeApi>>("/employe?pageSize=500")
      .then(r => setEmployes(r.items))
      .catch(() => {});
    api.get<PagedResult<BonCommandeApi>>("/boncommande?pageSize=500")
      .then(r => setBdcs(r.items))
      .catch(() => {});
  }, []);

  const activeEmployes = employes.filter(e => e.statut === "Actif");
  const masseSal = activeEmployes.reduce((s, e) => s + e.salaireBase, 0);
  const totalAchats = bdcs
    .filter(b => b.statut !== "Annulee" && b.statut !== "Brouillon")
    .reduce((s, b) => s + b.montantTTC, 0);
  const totalBudget = CHANTIERS_DATA.reduce((s, c) => s + c.budget, 0);
  const totalDepense = CHANTIERS_DATA.reduce((s, c) => s + c.depense, 0);

  const caChartOptions: ApexOptions = {
    chart: { type: "bar", toolbar: { show: false }, fontFamily: "Inter, sans-serif", background: "transparent" },
    plotOptions: { bar: { columnWidth: "55%", borderRadius: 4 } },
    colors: ["#1A3C5E", "#E8721C"],
    dataLabels: { enabled: false },
    xaxis: {
      categories: CA_MENSUEL.categories,
      labels: { style: { colors: "#9CA3AF", fontSize: "12px" } },
      axisBorder: { show: false }, axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        style: { colors: "#9CA3AF", fontSize: "11px" },
        formatter: (v: number) => v >= 1_000_000 ? `${(v / 1_000_000).toFixed(0)}M` : `${(v / 1000).toFixed(0)}K`,
      },
    },
    grid: { borderColor: "#F3F4F6", strokeDashArray: 4 },
    legend: {
      position: "top", horizontalAlign: "right",
      labels: { colors: "#6B7280" },
      markers: { size: 6 },
    },
    tooltip: {
      theme: "light",
      y: { formatter: (v: number) => fmt(v) },
    },
  };

  const depensesChartOptions: ApexOptions = {
    chart: { type: "donut", fontFamily: "Inter, sans-serif", background: "transparent" },
    colors: DEPENSES_CAT.colors,
    labels: DEPENSES_CAT.labels,
    dataLabels: { enabled: false },
    legend: {
      position: "bottom",
      labels: { colors: "#6B7280" },
    },
    plotOptions: {
      pie: {
        donut: {
          size: "65%",
          labels: {
            show: true,
            total: {
              show: true, label: "Total",
              color: "#374151",
              formatter: () => fmt(DEPENSES_CAT.values.reduce((a, b) => a + b, 0)),
            },
          },
        },
      },
    },
    tooltip: { y: { formatter: (v: number) => fmt(v) } },
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Rapports & Analyses</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Synthèse financière et indicateurs de performance
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-xl bg-gray-100 p-1 dark:bg-gray-800">
            {(["mois", "trimestre", "annee"] as const).map(p => (
              <button
                key={p}
                onClick={() => setPeriode(p)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  periode === p
                    ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white"
                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400"
                }`}
              >
                {p === "mois" ? "Mois" : p === "trimestre" ? "Trimestre" : "Année"}
              </button>
            ))}
          </div>
          <button className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors">
            <Download size={14} />
            Exporter
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Budget total chantiers", value: fmt(totalBudget), sub: "3 chantiers actifs", icon: <BarChart2 size={20} className="text-brand-600" />, color: "bg-brand-50 dark:bg-brand-500/10" },
          { label: "Dépenses engagées", value: fmt(totalDepense), sub: `${Math.round(totalDepense / totalBudget * 100)}% du budget`, icon: <TrendingUp size={20} className="text-accent-600" />, color: "bg-accent-50 dark:bg-accent-500/10" },
          { label: "Masse salariale / mois", value: fmt(masseSal), sub: `${activeEmployes.length} actifs`, icon: <PieChart size={20} className="text-success-600" />, color: "bg-success-50 dark:bg-success-500/10" },
          { label: "Achats engagés", value: fmt(totalAchats), sub: `${bdcs.filter(b => b.statut !== "Annulee").length} BDC`, icon: <BarChart2 size={20} className="text-warning-600" />, color: "bg-warning-50 dark:bg-warning-500/10" },
        ].map(c => (
          <div key={c.label} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{c.label}</p>
                <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white">{c.value}</p>
                <p className="mt-0.5 text-xs text-gray-400">{c.sub}</p>
              </div>
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${c.color}`}>{c.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* CA bar chart */}
        <div className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-gray-800 dark:text-white">Chiffre d'affaires mensuel</h2>
            <p className="text-xs text-gray-400 mt-0.5">Facturé vs Encaissé (FCFA)</p>
          </div>
          <ReactApexChart
            type="bar"
            options={caChartOptions}
            series={[
              { name: "Facturé", data: CA_MENSUEL.facture },
              { name: "Encaissé", data: CA_MENSUEL.encaisse },
            ]}
            height={260}
          />
        </div>

        {/* Dépenses donut */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-gray-800 dark:text-white">Répartition des dépenses</h2>
            <p className="text-xs text-gray-400 mt-0.5">Par catégorie</p>
          </div>
          <ReactApexChart
            type="donut"
            options={depensesChartOptions}
            series={DEPENSES_CAT.values}
            height={260}
          />
        </div>
      </div>

      {/* Avancement chantiers */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-white">Avancement des chantiers</h2>
          <p className="text-xs text-gray-400 mt-0.5">Progression physique et consommation budgétaire</p>
        </div>
        <div className="space-y-5">
          {CHANTIERS_DATA.map(c => {
            const budgetPct = Math.round(c.depense / c.budget * 100);
            const overBudget = budgetPct > c.avancement + 5;
            return (
              <div key={c.nom}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm font-medium text-gray-800 dark:text-white">{c.nom}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Budget : {fmt(c.budget)} · Dépensé : {fmt(c.depense)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-bold ${c.avancement === 100 ? "text-success-600" : "text-brand-600 dark:text-brand-400"}`}>
                      {c.avancement}%
                    </p>
                    {overBudget && (
                      <p className="text-xs text-warning-600 dark:text-warning-400">⚠ Dépassement</p>
                    )}
                  </div>
                </div>
                {/* Avancement physique */}
                <div className="mb-1.5">
                  <div className="flex justify-between text-xs text-gray-400 mb-1">
                    <span>Avancement physique</span>
                    <span>{c.avancement}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${c.avancement === 100 ? "bg-success-500" : "bg-brand-500"}`}
                      style={{ width: `${c.avancement}%` }}
                    />
                  </div>
                </div>
                {/* Budget consommé */}
                <div>
                  <div className="flex justify-between text-xs text-gray-400 mb-1">
                    <span>Budget consommé</span>
                    <span>{budgetPct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${overBudget ? "bg-warning-400" : "bg-accent-500"}`}
                      style={{ width: `${Math.min(budgetPct, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tableau récapitulatif */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] overflow-hidden">
        <div className="border-b border-gray-100 dark:border-gray-800 px-5 py-4">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-white">Récapitulatif financier par chantier</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                {["Chantier", "Budget", "Dépensé", "Reste", "Avancement", "Écart budget/avancement"].map(h => (
                  <th key={h} className="py-3 px-4 first:pl-5 text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CHANTIERS_DATA.map(c => {
                const reste = c.budget - c.depense;
                const budgetPct = Math.round(c.depense / c.budget * 100);
                const ecart = budgetPct - c.avancement;
                return (
                  <tr key={c.nom} className="border-b border-gray-100 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 pl-5 pr-4">
                      <p className="text-sm font-medium text-gray-800 dark:text-white">{c.nom}</p>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">{fmt(c.budget)}</td>
                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">{fmt(c.depense)}</td>
                    <td className="px-4 py-3">
                      <span className={`text-sm font-medium ${reste < 0 ? "text-error-600" : "text-success-600"}`}>
                        {fmt(reste)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                          <div className="h-full bg-brand-500 rounded-full" style={{ width: `${c.avancement}%` }} />
                        </div>
                        <span className="text-sm text-gray-700 dark:text-gray-300">{c.avancement}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-sm font-medium ${ecart > 5 ? "text-warning-600" : ecart < -5 ? "text-success-600" : "text-gray-500"}`}>
                        {ecart > 0 ? `+${ecart}` : ecart}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
