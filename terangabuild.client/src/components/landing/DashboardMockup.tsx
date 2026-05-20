// Stylized mini-dashboard mockup for hero section

export default function DashboardMockup() {
  const bars = [65, 80, 55, 90, 72, 88, 60, 95, 70, 85, 78, 92];

  return (
    <div className="relative w-full max-w-[580px] rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-white select-none">
      {/* Title bar */}
      <div className="flex items-center gap-1.5 bg-gray-100 px-4 py-2.5 border-b border-gray-200">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
        <span className="ml-4 text-[11px] text-gray-400 font-medium">TerangaBuild — Tableau de bord</span>
      </div>

      {/* App shell */}
      <div className="flex bg-gray-50" style={{ height: 380 }}>
        {/* Sidebar mini */}
        <div className="w-12 bg-brand-500 flex flex-col items-center py-3 gap-3 shrink-0">
          {[...Array(7)].map((_, i) => (
            <div key={i} className={`h-6 w-6 rounded-md ${i === 0 ? "bg-white/30" : "bg-white/10"}`} />
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 p-4 overflow-hidden">
          {/* KPI row */}
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[
              { label: "CA du mois",    value: "12,4 M",   sub: "+8%",  color: "brand" },
              { label: "Chantiers",      value: "7",        sub: "actifs", color: "accent" },
              { label: "Équipe",         value: "34",       sub: "ouvriers", color: "success" },
              { label: "Impayés",        value: "3,1 M",    sub: "FCFA", color: "error" },
            ].map((k) => (
              <div key={k.label} className="rounded-xl bg-white border border-gray-100 p-2.5 shadow-sm">
                <p className="text-[8px] font-medium text-gray-400 mb-1">{k.label}</p>
                <p className={`text-sm font-bold ${
                  k.color === "brand"   ? "text-brand-600"   :
                  k.color === "accent"  ? "text-accent-500"  :
                  k.color === "success" ? "text-success-600" :
                  "text-error-500"
                }`}>{k.value}</p>
                <p className="text-[8px] text-gray-400">{k.sub}</p>
              </div>
            ))}
          </div>

          {/* Chart + list row */}
          <div className="grid grid-cols-5 gap-2">
            {/* Bar chart */}
            <div className="col-span-3 rounded-xl bg-white border border-gray-100 p-3 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[9px] font-semibold text-gray-500 uppercase tracking-wider">CA mensuel</p>
                <div className="flex gap-2">
                  <span className="text-[8px] flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-brand-500 inline-block" />Facturé</span>
                  <span className="text-[8px] flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-accent-400 inline-block" />Encaissé</span>
                </div>
              </div>
              <div className="flex items-end gap-1 h-24">
                {bars.map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
                    <div className="w-full flex gap-0.5 items-end">
                      <div
                        className="flex-1 rounded-sm bg-brand-500 transition-all"
                        style={{ height: `${h * 0.7}%` }}
                      />
                      <div
                        className="flex-1 rounded-sm bg-accent-300 transition-all"
                        style={{ height: `${h * 0.5}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chantiers list */}
            <div className="col-span-2 rounded-xl bg-white border border-gray-100 p-3 shadow-sm">
              <p className="text-[9px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Chantiers</p>
              <div className="space-y-2">
                {[
                  { nom: "Résidence Les Baobabs", pct: 72, color: "bg-brand-500" },
                  { nom: "Immeuble Plateau",      pct: 45, color: "bg-accent-500" },
                  { nom: "Résidence Universitaire", pct: 20, color: "bg-success-500" },
                ].map((c) => (
                  <div key={c.nom}>
                    <div className="flex justify-between mb-0.5">
                      <p className="text-[8px] text-gray-600 truncate max-w-[90px]">{c.nom}</p>
                      <p className="text-[8px] font-semibold text-gray-500">{c.pct}%</p>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-gray-100">
                      <div className={`h-full rounded-full ${c.color}`} style={{ width: `${c.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent activity */}
              <p className="text-[9px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5 mt-3">Activité</p>
              <div className="space-y-1.5">
                {[
                  { text: "Facture FACT-001 émise",    dot: "bg-accent-500" },
                  { text: "Situation SIT-004 validée", dot: "bg-success-500" },
                  { text: "Pointage du 19/05 saisi",  dot: "bg-brand-400" },
                ].map((a) => (
                  <div key={a.text} className="flex items-center gap-1.5">
                    <div className={`h-1.5 w-1.5 rounded-full shrink-0 ${a.dot}`} />
                    <p className="text-[8px] text-gray-500 truncate">{a.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gradient overlay at bottom for natural fade */}
      <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-white/60 to-transparent pointer-events-none" />
    </div>
  );
}
