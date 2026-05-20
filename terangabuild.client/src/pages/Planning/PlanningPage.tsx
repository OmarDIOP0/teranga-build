import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, CalendarDays, Users, X, Check } from "lucide-react";
import toast from "react-hot-toast";
import { mockOuvriers, TYPE_PERSONNEL_LABEL } from "../../types/pointage";
import {
  mockPlanningData, CHANTIERS_PLANNING, CHANTIER_COLOR_CLASS,
  type PlanningData, type Affectation, type ChantierColor,
} from "../../types/planning";

// ── Helpers date ───────────────────────────────────────────────────────────────

const JOURS_COURT = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
const MOIS = ["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."];

function getMonday(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function addDays(date: Date, n: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

function toISO(date: Date): string {
  return date.toISOString().split("T")[0];
}

function isToday(date: Date): boolean {
  const today = new Date();
  return date.toDateString() === today.toDateString();
}

// ── Composant Tooltip/Popover d'affectation ────────────────────────────────────

function AffectationPopover({
  ouvrierId, ouvrierNom, dateISO, current, onClose, onSave,
}: {
  ouvrierId: string; ouvrierNom: string; dateISO: string;
  current: Affectation | null;
  onClose: () => void;
  onSave: (aff: Affectation | null) => void;
}) {
  const [selected, setSelected] = useState<string | null>(current?.chantierId ?? null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    setTimeout(() => document.addEventListener("mousedown", handler), 0);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  const handleSave = () => {
    if (selected === null) {
      onSave(null);
    } else {
      const ch = CHANTIERS_PLANNING.find((c) => c.id === selected);
      if (!ch) return;
      onSave({ ouvrierId, chantierId: ch.id, chantierNom: ch.nom, chantierColor: ch.color });
    }
    onClose();
    toast.success("Planning mis à jour");
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95, y: -4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -4 }}
      transition={{ duration: 0.15 }}
      className="absolute z-50 top-full mt-1 left-0 w-56 rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-900 overflow-hidden"
    >
      <div className="px-3 py-2.5 border-b border-gray-100 dark:border-gray-800">
        <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 truncate">{ouvrierNom}</p>
        <p className="text-[10px] text-gray-400">{dateISO}</p>
      </div>
      <div className="p-2 space-y-1">
        {/* Option "non affecté" */}
        <button
          onClick={() => setSelected(null)}
          className={`w-full flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-left transition-colors ${
            selected === null
              ? "bg-gray-100 dark:bg-gray-800 font-semibold text-gray-700 dark:text-gray-200"
              : "text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800"
          }`}
        >
          <span className="h-2.5 w-2.5 rounded-full border-2 border-gray-300 shrink-0" />
          Non affecté / Repos
        </button>

        {CHANTIERS_PLANNING.map((ch) => {
          const cls = CHANTIER_COLOR_CLASS[ch.color];
          const isSel = selected === ch.id;
          return (
            <button
              key={ch.id}
              onClick={() => setSelected(ch.id)}
              className={`w-full flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-left transition-colors ${
                isSel ? `${cls.bg} font-semibold` : "hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
            >
              <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${cls.dot}`} />
              <span className={`truncate ${isSel ? cls.text : "text-gray-600 dark:text-gray-300"}`}>{ch.nom}</span>
            </button>
          );
        })}
      </div>
      <div className="flex gap-2 px-3 py-2 border-t border-gray-100 dark:border-gray-800">
        <button onClick={onClose} className="flex-1 rounded-lg border border-gray-200 py-1.5 text-xs text-gray-500 hover:bg-gray-50 transition-colors">
          <X size={12} className="mx-auto" />
        </button>
        <button onClick={handleSave} className="flex-1 rounded-lg bg-brand-500 py-1.5 text-xs text-white hover:bg-brand-600 transition-colors">
          <Check size={12} className="mx-auto" />
        </button>
      </div>
    </motion.div>
  );
}

// ── Cellule planning ───────────────────────────────────────────────────────────

function PlanningCell({
  ouvrierId, ouvrierNom, dateISO, aff, onUpdate,
}: {
  ouvrierId: string; ouvrierNom: string; dateISO: string;
  aff: Affectation | null | undefined;
  onUpdate: (aff: Affectation | null) => void;
}) {
  const [open, setOpen] = useState(false);

  const cls = aff ? CHANTIER_COLOR_CLASS[aff.chantierColor] : null;

  return (
    <td className="px-1.5 py-1.5 relative" style={{ minWidth: 110 }}>
      <div className="relative">
        <button
          onClick={() => setOpen((o) => !o)}
          className={`w-full text-left rounded-xl px-2.5 py-2 text-[11px] font-medium transition-all border ${
            aff && cls
              ? `${cls.bg} ${cls.text} ${cls.border} hover:opacity-90`
              : "border-dashed border-gray-200 dark:border-gray-700 text-gray-300 dark:text-gray-600 hover:border-brand-300 hover:bg-brand-50 dark:hover:bg-brand-500/5 hover:text-brand-400"
          }`}
        >
          {aff ? (
            <span className="flex items-center gap-1.5">
              <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${cls?.dot}`} />
              <span className="truncate leading-tight">{aff.chantierNom.split(" ")[0]}&nbsp;{aff.chantierNom.split(" ")[1] ?? ""}</span>
            </span>
          ) : (
            <span className="block text-center">+</span>
          )}
        </button>
        <AnimatePresence>
          {open && (
            <AffectationPopover
              ouvrierId={ouvrierId}
              ouvrierNom={ouvrierNom}
              dateISO={dateISO}
              current={aff ?? null}
              onClose={() => setOpen(false)}
              onSave={onUpdate}
            />
          )}
        </AnimatePresence>
      </div>
    </td>
  );
}

// ── Page principale ────────────────────────────────────────────────────────────

export default function PlanningPage() {
  const [weekStart, setWeekStart] = useState<Date>(() => getMonday(new Date("2026-05-19")));
  const [planning, setPlanning]   = useState<PlanningData>(mockPlanningData);
  const [filterChantier, setFilterChantier] = useState<string>("tous");

  const weekDays = useMemo(
    () => Array.from({ length: 6 }, (_, i) => addDays(weekStart, i)),
    [weekStart]
  );

  const weekLabel = useMemo(() => {
    const start = weekDays[0];
    const end   = weekDays[5];
    if (start.getMonth() === end.getMonth()) {
      return `${start.getDate()} – ${end.getDate()} ${MOIS[start.getMonth()]} ${start.getFullYear()}`;
    }
    return `${start.getDate()} ${MOIS[start.getMonth()]} – ${end.getDate()} ${MOIS[end.getMonth()]} ${start.getFullYear()}`;
  }, [weekDays]);

  const changeWeek = (delta: number) => setWeekStart((w) => addDays(w, delta * 7));
  const goToday    = () => setWeekStart(getMonday(new Date("2026-05-19")));

  // Filtrer ouvriers selon le chantier sélectionné pour la semaine
  const ouvriers = useMemo(() => {
    if (filterChantier === "tous") return mockOuvriers;
    // Garder les ouvriers qui ont au moins une affectation sur ce chantier cette semaine
    return mockOuvriers.filter((o) =>
      weekDays.some((d) => {
        const aff = planning[toISO(d)]?.[o.id];
        return aff?.chantierId === filterChantier;
      })
    );
  }, [filterChantier, weekDays, planning]);

  const updateAff = (ouvrierId: string, dateISO: string, aff: Affectation | null) => {
    setPlanning((prev) => ({
      ...prev,
      [dateISO]: { ...(prev[dateISO] ?? {}), [ouvrierId]: aff },
    }));
  };

  // Stats de la semaine
  const stats = useMemo(() => {
    const affectations = weekDays.flatMap((d) =>
      mockOuvriers.map((o) => planning[toISO(d)]?.[o.id] ?? null)
    );
    const assigned = affectations.filter(Boolean).length;
    const total    = affectations.length;
    const chantierSet = new Set(affectations.filter(Boolean).map((a) => a!.chantierId));
    const tauxOcc = total > 0 ? Math.round((assigned / total) * 100) : 0;
    return { assigned, total, chantiers: chantierSet.size, tauxOcc };
  }, [weekDays, planning]);

  // Charge hebdo par ouvrier (nb jours affectés)
  const ouvrierCharge = (ouvrierId: string) =>
    weekDays.filter((d) => planning[toISO(d)]?.[ouvrierId] !== null && planning[toISO(d)]?.[ouvrierId] !== undefined).length;

  return (
    <div className="space-y-5">

      {/* En-tête */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-800 dark:text-white/90">Planning équipes</h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
            Affectation hebdomadaire des ouvriers par chantier
          </p>
        </div>
        <button
          onClick={() => toast.success("Planning publié — connexion API à venir")}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 transition-colors shadow-sm"
        >
          <CalendarDays size={15} /> Publier la semaine
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Ouvriers",      value: String(mockOuvriers.length), color: "text-brand-600 dark:text-brand-400",     bg: "bg-brand-50 dark:bg-brand-500/10" },
          { label: "Chantiers",     value: String(stats.chantiers),     color: "text-accent-600 dark:text-accent-400",   bg: "bg-accent-50 dark:bg-accent-500/10" },
          { label: "Jours-ouvrier", value: String(stats.assigned),      color: "text-success-600 dark:text-success-400", bg: "bg-success-50 dark:bg-success-500/10" },
          { label: "Taux d'occu.",  value: `${stats.tauxOcc}%`,         color: "text-gray-800 dark:text-white/90",       bg: "bg-white dark:bg-white/[0.03]" },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl border border-gray-200 dark:border-gray-800 p-4 ${s.bg}`}>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400">{s.label}</p>
            <p className={`mt-1 text-2xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Contrôles */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Navigateur de semaine */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => changeWeek(-1)}
            className="rounded-lg border border-gray-200 p-2 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800 transition-colors"
          >
            <ChevronLeft size={16} className="text-gray-500" />
          </button>
          <div className="rounded-lg border border-gray-200 dark:border-gray-700 px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 min-w-[200px] text-center">
            {weekLabel}
          </div>
          <button
            onClick={() => changeWeek(1)}
            className="rounded-lg border border-gray-200 p-2 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800 transition-colors"
          >
            <ChevronRight size={16} className="text-gray-500" />
          </button>
          <button
            onClick={goToday}
            className="rounded-lg border border-brand-200 px-3 py-2 text-xs font-semibold text-brand-600 hover:bg-brand-50 dark:border-brand-800 dark:text-brand-400 dark:hover:bg-brand-500/10 transition-colors"
          >
            Aujourd'hui
          </button>
        </div>

        {/* Filtre chantier */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setFilterChantier("tous")}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              filterChantier === "tous"
                ? "bg-brand-500 text-white"
                : "border border-gray-200 text-gray-600 hover:border-brand-300 dark:border-gray-700 dark:text-gray-400"
            }`}
          >
            Tous
          </button>
          {CHANTIERS_PLANNING.map((ch) => {
            const cls = CHANTIER_COLOR_CLASS[ch.color];
            const isSel = filterChantier === ch.id;
            return (
              <button
                key={ch.id}
                onClick={() => setFilterChantier(ch.id)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all border ${
                  isSel ? `${cls.bg} ${cls.text} ${cls.border}` : "border-gray-200 text-gray-600 hover:border-gray-300 dark:border-gray-700 dark:text-gray-400"
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${cls.dot}`} />
                {ch.nom.split(" ").slice(0, 2).join(" ")}
              </button>
            );
          })}
        </div>
      </div>

      {/* Légende */}
      <div className="flex flex-wrap gap-3 items-center">
        <span className="text-xs text-gray-400 font-medium">Légende :</span>
        {CHANTIERS_PLANNING.map((ch) => {
          const cls = CHANTIER_COLOR_CLASS[ch.color as ChantierColor];
          return (
            <span key={ch.id} className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${cls.bg} ${cls.text}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${cls.dot}`} />
              {ch.nom}
            </span>
          );
        })}
        <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-gray-300 px-2.5 py-1 text-xs text-gray-400">
          + Non affecté / Repos
        </span>
      </div>

      {/* Grille planning */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        {ouvriers.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Users size={40} className="text-gray-200 dark:text-gray-700 mb-3" />
            <p className="text-sm text-gray-400">Aucun ouvrier correspondant au filtre sélectionné.</p>
          </div>
        ) : (
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  {/* Colonne ouvrier */}
                  <th className="sticky left-0 z-10 bg-gray-50 dark:bg-gray-900 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 border-r border-gray-100 dark:border-gray-800" style={{ minWidth: 170 }}>
                    Ouvrier
                  </th>
                  {weekDays.map((d, i) => (
                    <th
                      key={i}
                      className={`px-1.5 py-3 text-center font-semibold uppercase tracking-wider ${
                        isToday(d)
                          ? "text-brand-600 dark:text-brand-400 bg-brand-25 dark:bg-brand-500/5"
                          : "text-gray-400 bg-gray-50 dark:bg-white/[0.01]"
                      }`}
                      style={{ minWidth: 110 }}
                    >
                      <span className="block">{JOURS_COURT[(d.getDay() + 6) % 7]}</span>
                      <span className={`block text-base font-extrabold ${isToday(d) ? "text-brand-500" : "text-gray-700 dark:text-gray-200"}`}>
                        {d.getDate()}
                      </span>
                    </th>
                  ))}
                  <th className="px-3 py-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-400 bg-gray-50 dark:bg-white/[0.01] whitespace-nowrap">
                    Charge
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {ouvriers.map((o, rowIdx) => {
                  const charge = ouvrierCharge(o.id);
                  const chargePct = Math.round((charge / 6) * 100);
                  return (
                    <tr
                      key={o.id}
                      className={rowIdx % 2 === 1 ? "bg-gray-50/40 dark:bg-white/[0.01]" : ""}
                    >
                      {/* Ouvrier info (sticky) */}
                      <td className="sticky left-0 z-10 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 px-4 py-2.5" style={{ minWidth: 170 }}>
                        <div className="flex items-center gap-2.5">
                          <div className="h-7 w-7 rounded-full bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center text-[10px] font-bold text-brand-600 dark:text-brand-300 shrink-0">
                            {o.prenom[0]}{o.nom[0]}
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-gray-800 dark:text-white/90 truncate text-xs">
                              {o.prenom} {o.nom}
                            </p>
                            <p className="text-[10px] text-gray-400 truncate">
                              {TYPE_PERSONNEL_LABEL[o.type]}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Cellules jours */}
                      {weekDays.map((d) => {
                        const dateISO = toISO(d);
                        const aff = planning[dateISO]?.[o.id];
                        return (
                          <PlanningCell
                            key={dateISO}
                            ouvrierId={o.id}
                            ouvrierNom={`${o.prenom} ${o.nom}`}
                            dateISO={dateISO}
                            aff={aff}
                            onUpdate={(newAff) => updateAff(o.id, dateISO, newAff)}
                          />
                        );
                      })}

                      {/* Charge hebdo */}
                      <td className="px-3 py-2.5 text-center">
                        <div className="flex flex-col items-center gap-1">
                          <span className={`text-xs font-bold ${charge >= 5 ? "text-brand-600 dark:text-brand-400" : charge >= 3 ? "text-warning-600 dark:text-warning-400" : "text-error-500"}`}>
                            {charge}j
                          </span>
                          <div className="w-10 h-1.5 rounded-full bg-gray-200 dark:bg-gray-700">
                            <div
                              className={`h-full rounded-full transition-all ${
                                chargePct >= 80 ? "bg-brand-500" : chargePct >= 50 ? "bg-warning-400" : "bg-error-400"
                              }`}
                              style={{ width: `${chargePct}%` }}
                            />
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>

              {/* Récapitulatif par jour */}
              <tfoot>
                <tr className="border-t-2 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-white/[0.02]">
                  <td className="sticky left-0 z-10 bg-gray-50 dark:bg-gray-800 px-4 py-2.5 text-xs font-semibold text-gray-500 border-r border-gray-100 dark:border-gray-800">
                    Présents / jour
                  </td>
                  {weekDays.map((d) => {
                    const dateISO = toISO(d);
                    const count = ouvriers.filter((o) => planning[dateISO]?.[o.id] !== null && planning[dateISO]?.[o.id] !== undefined).length;
                    return (
                      <td key={dateISO} className={`py-2.5 text-center ${isToday(d) ? "bg-brand-25 dark:bg-brand-500/5" : ""}`}>
                        <span className={`text-xs font-bold ${count > 0 ? "text-success-600 dark:text-success-400" : "text-gray-300"}`}>
                          {count}/{ouvriers.length}
                        </span>
                      </td>
                    );
                  })}
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </div>

      {/* Vue rapide par chantier */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {CHANTIERS_PLANNING.map((ch) => {
          const cls = CHANTIER_COLOR_CLASS[ch.color as ChantierColor];
          // Nb ouvriers affectés cette semaine sur ce chantier (au moins 1 jour)
          const ouvriersAff = mockOuvriers.filter((o) =>
            weekDays.some((d) => planning[toISO(d)]?.[o.id]?.chantierId === ch.id)
          );
          // Total jours-ouvrier
          const totalJours = ouvriersAff.reduce((s, o) =>
            s + weekDays.filter((d) => planning[toISO(d)]?.[o.id]?.chantierId === ch.id).length, 0
          );
          return (
            <motion.div
              key={ch.id}
              whileHover={{ y: -2, transition: { duration: 0.15 } }}
              className={`rounded-2xl border p-4 ${cls.bg} ${cls.border}`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`h-2.5 w-2.5 rounded-full ${cls.dot}`} />
                <p className={`text-xs font-semibold truncate ${cls.text}`}>{ch.nom}</p>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className={`text-2xl font-extrabold ${cls.text}`}>{ouvriersAff.length}</p>
                  <p className="text-[11px] text-gray-500">ouvriers</p>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-bold ${cls.text}`}>{totalJours}</p>
                  <p className="text-[11px] text-gray-500">jours-ouvrier</p>
                </div>
              </div>
              {ouvriersAff.length > 0 && (
                <div className="mt-3 flex -space-x-1.5">
                  {ouvriersAff.slice(0, 5).map((o) => (
                    <div
                      key={o.id}
                      title={`${o.prenom} ${o.nom}`}
                      className="h-6 w-6 rounded-full border-2 border-white dark:border-gray-800 bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-[8px] font-bold text-gray-600 dark:text-gray-300"
                    >
                      {o.prenom[0]}{o.nom[0]}
                    </div>
                  ))}
                  {ouvriersAff.length > 5 && (
                    <div className="h-6 w-6 rounded-full border-2 border-white dark:border-gray-800 bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-[8px] font-semibold text-gray-500">
                      +{ouvriersAff.length - 5}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
