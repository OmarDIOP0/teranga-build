import { useState, useMemo } from "react";
import { Clock, CheckCircle, ChevronLeft, ChevronRight, Users, Send, CalendarCheck } from "lucide-react";
import toast from "react-hot-toast";
import {
  mockPointages, mockOuvriers,
  TYPE_PERSONNEL_LABEL, ABSENCE_LABEL,
  type LignePointage,
} from "../../types/pointage";

const fmtDate = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
const fmtDateShort = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { weekday: "short", day: "numeric", month: "short" }).format(new Date(iso));
const fmtF = (n: number) => new Intl.NumberFormat("fr-FR").format(Math.round(n)) + " FCFA";

// Retourne les 5 jours (lun–ven) de la semaine contenant `dateStr`
function getWeekDays(dateStr: string): string[] {
  const d = new Date(dateStr);
  const day = d.getDay(); // 0=dim, 1=lun…
  const monday = new Date(d);
  monday.setDate(d.getDate() - ((day === 0 ? 7 : day) - 1));
  return Array.from({ length: 5 }, (_, i) => {
    const dd = new Date(monday);
    dd.setDate(monday.getDate() + i);
    return dd.toISOString().split("T")[0];
  });
}

const CHANTIERS = [
  { id: "1", nom: "Résidence Les Baobabs" },
  { id: "2", nom: "Immeuble Commercial Plateau" },
];

export default function PointagePage() {
  const today = new Date().toISOString().split("T")[0];
  const [date, setDate]           = useState(today);
  const [chantierId, setChantierId] = useState("1");

  // Clé composite date+chantier → validé ou publié
  const [validatedKeys, setValidatedKeys]   = useState<Set<string>>(new Set());
  const [publishedWeeks, setPublishedWeeks] = useState<Set<string>>(new Set());
  const [saving, setSaving] = useState<"valider" | "publier" | null>(null);

  const key = `${chantierId}::${date}`;
  const weekKey = `${chantierId}::${getWeekDays(date)[0]}`; // clé = lundi de la semaine

  const isValide   = validatedKeys.has(key)  || (mockPointages.find(p => p.date === date && p.chantierId === chantierId)?.valide ?? false);
  const isPublished = publishedWeeks.has(weekKey);

  const chantierNom = CHANTIERS.find((c) => c.id === chantierId)?.nom ?? "";
  const ouvriers    = mockOuvriers.filter((o) => o.chantierId === chantierId);

  const [lignes, setLignes] = useState<LignePointage[]>(() => {
    const pt = mockPointages.find(p => p.date === today && p.chantierId === "1");
    return ouvriers.map(o => pt?.lignes.find(l => l.ouvrierId === o.id) ?? { ouvrierId: o.id, heuresNormales: 8, heuresSup: 0, present: true });
  });

  const computedLignes = useMemo(() => {
    const pt = mockPointages.find(p => p.date === date && p.chantierId === chantierId);
    return ouvriers.map(o => pt?.lignes.find(l => l.ouvrierId === o.id) ?? { ouvrierId: o.id, heuresNormales: 8, heuresSup: 0, present: true });
  }, [date, chantierId, ouvriers]);

  const activeLignes = lignes.length === ouvriers.length && lignes[0]?.ouvrierId === ouvriers[0]?.id
    ? lignes : computedLignes;

  const togglePresent = (idx: number) => {
    setLignes(prev => {
      const next = [...prev];
      const l = { ...next[idx] };
      l.present = !l.present;
      if (!l.present) { l.heuresNormales = 0; l.heuresSup = 0; l.absence = "injustifiee"; }
      else             { l.heuresNormales = 8; l.heuresSup = 0; l.absence = undefined; }
      next[idx] = l;
      return next;
    });
  };

  const setAbsence = (idx: number, val: LignePointage["absence"]) =>
    setLignes(prev => { const n = [...prev]; n[idx] = { ...n[idx], absence: val }; return n; });

  const setHeures = (idx: number, field: "heuresNormales" | "heuresSup", val: number) =>
    setLignes(prev => { const n = [...prev]; n[idx] = { ...n[idx], [field]: val }; return n; });

  const reloadLignes = (newDate: string, newChantierId: string) => {
    const newOuvriers = mockOuvriers.filter(o => o.chantierId === newChantierId);
    const pt = mockPointages.find(p => p.date === newDate && p.chantierId === newChantierId);
    setLignes(newOuvriers.map(o => pt?.lignes.find(l => l.ouvrierId === o.id) ?? { ouvrierId: o.id, heuresNormales: 8, heuresSup: 0, present: true }));
  };

  const changeDate = (delta: number) => {
    const d = new Date(date);
    d.setDate(d.getDate() + delta);
    const nd = d.toISOString().split("T")[0];
    setDate(nd);
    reloadLignes(nd, chantierId);
  };

  const handleChantierChange = (id: string) => {
    setChantierId(id);
    reloadLignes(date, id);
  };

  // ── Valider le pointage du jour ──────────────────────────────────────────────
  const handleValider = async () => {
    // TODO: brancher sur l'API /pointage quand le contrôleur sera disponible
    toast.error("L'API pointage n'est pas encore disponible. Revenez prochainement.");
  };

  // ── Publier la semaine ───────────────────────────────────────────────────────
  const handlePublierSemaine = async () => {
    // TODO: brancher sur l'API /pointage/semaine quand le contrôleur sera disponible
    toast.error("L'API publication de semaine n'est pas encore disponible. Revenez prochainement.");
  };

  const stats = {
    presents:  activeLignes.filter(l => l.present).length,
    absents:   activeLignes.filter(l => !l.present).length,
    totalH:    activeLignes.reduce((s, l) => s + l.heuresNormales + l.heuresSup, 0),
    coutJour:  activeLignes.reduce((s, l, i) => {
      const o = ouvriers[i];
      if (!o || !l.present) return s;
      return s + o.tauxJournalier + (l.heuresSup * (o.tauxJournalier / 8) * 1.25);
    }, 0),
  };

  const weekDays = getWeekDays(date);

  return (
    <div className="space-y-5 max-w-5xl">
      {/* En-tête */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-800 dark:text-white/90">Pointage</h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
            Saisie journalière des présences et heures
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Publier la semaine */}
          <button
            onClick={handlePublierSemaine}
            disabled={isPublished || saving !== null}
            className="inline-flex items-center gap-2 rounded-lg border border-brand-200 bg-white px-4 py-2.5 text-sm font-semibold text-brand-600 hover:bg-brand-50 dark:border-brand-500/30 dark:bg-transparent dark:text-brand-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {saving === "publier"
              ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
              : <CalendarCheck size={16} />}
            {isPublished ? "Semaine publiée" : "Publier la semaine"}
          </button>
          {/* Valider le jour */}
          <button
            onClick={handleValider}
            disabled={isValide || saving !== null}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving === "valider"
              ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              : <CheckCircle size={16} />}
            {isValide ? "Validé" : "Valider le pointage"}
          </button>
        </div>
      </div>

      {/* Indicateur semaine */}
      {(isPublished || weekDays.some(d => validatedKeys.has(`${chantierId}::${d}`))) && (
        <div className="flex items-center gap-2 rounded-xl border border-success-200 bg-success-50 px-4 py-2.5 dark:border-success-500/20 dark:bg-success-500/10">
          <Send size={14} className="text-success-600 dark:text-success-400 flex-shrink-0" />
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-success-700 dark:text-success-400">
              Semaine du {fmtDateShort(weekDays[0])} au {fmtDateShort(weekDays[4])}
            </span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${isPublished ? "bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400" : "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"}`}>
              {isPublished ? "Publiée" : `${weekDays.filter(d => validatedKeys.has(`${chantierId}::${d}`)).length}/5 validés`}
            </span>
          </div>
          {/* Jours de la semaine */}
          <div className="ml-auto hidden sm:flex items-center gap-1">
            {weekDays.map((d) => {
              const validated = validatedKeys.has(`${chantierId}::${d}`) || (mockPointages.find(p => p.date === d && p.chantierId === chantierId)?.valide ?? false);
              const isToday   = d === date;
              return (
                <button
                  key={d}
                  onClick={() => { setDate(d); reloadLignes(d, chantierId); }}
                  className={`rounded-lg px-2 py-1 text-xs font-medium transition-colors ${
                    isToday
                      ? "bg-brand-500 text-white"
                      : validated
                      ? "bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400"
                      : "bg-gray-100 text-gray-500 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400"
                  }`}
                >
                  {fmtDateShort(d).split(" ")[0]}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Sélecteurs date + chantier */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white p-1 dark:border-gray-700 dark:bg-gray-900">
          <button onClick={() => changeDate(-1)} className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <ChevronLeft size={16} className="text-gray-500" />
          </button>
          <input
            type="date"
            value={date}
            onChange={(e) => { setDate(e.target.value); reloadLignes(e.target.value, chantierId); }}
            className="border-none bg-transparent text-sm font-medium text-gray-700 dark:text-gray-300 focus:outline-none"
          />
          <button onClick={() => changeDate(1)} className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <ChevronRight size={16} className="text-gray-500" />
          </button>
        </div>
        <select
          value={chantierId}
          onChange={(e) => handleChantierChange(e.target.value)}
          className="flex-1 rounded-xl border border-gray-200 bg-white py-2.5 px-4 text-sm text-gray-700 focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300"
        >
          {CHANTIERS.map((c) => <option key={c.id} value={c.id}>{c.nom}</option>)}
        </select>
      </div>

      <p className="text-sm font-medium text-gray-600 dark:text-gray-300 capitalize">{fmtDate(date)}</p>

      {/* Stats du jour */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Présents",    value: String(stats.presents),  color: "text-success-600 dark:text-success-400", bg: "bg-success-50 dark:bg-success-500/10" },
          { label: "Absents",     value: String(stats.absents),   color: "text-error-600 dark:text-error-400",     bg: "bg-error-50 dark:bg-error-500/10" },
          { label: "Total heures",value: `${stats.totalH} h`,    color: "text-brand-600 dark:text-brand-400",     bg: "bg-brand-50 dark:bg-brand-500/10" },
          { label: "Coût / jour", value: fmtF(stats.coutJour),   color: "text-accent-600 dark:text-accent-400",   bg: "bg-accent-50 dark:bg-accent-500/10" },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl border border-gray-200 dark:border-gray-800 p-4 ${s.bg}`}>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400">{s.label}</p>
            <p className={`mt-1 text-xl font-bold truncate ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Tableau de pointage */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users size={16} className="text-gray-400" />
            <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">{chantierNom}</h2>
          </div>
          {isValide && (
            <span className="inline-flex items-center gap-1 rounded-full bg-success-50 px-2.5 py-0.5 text-xs font-medium text-success-600 dark:bg-success-500/20 dark:text-success-400">
              <CheckCircle size={11} /> Validé
            </span>
          )}
        </div>

        {ouvriers.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Clock size={40} className="text-gray-200 dark:text-gray-700 mb-3" />
            <p className="text-sm text-gray-400">Aucun ouvrier affecté à ce chantier</p>
          </div>
        ) : (
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-white/[0.01]">
                  <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 sm:px-6">Ouvrier</th>
                  <th className="px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">Poste</th>
                  <th className="px-3 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-gray-400">Présent</th>
                  <th className="px-3 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-gray-400">H. Normales</th>
                  <th className="px-3 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-gray-400">H. Sup.</th>
                  <th className="px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">Absence</th>
                  <th className="px-3 py-2.5 text-right text-xs font-semibold uppercase tracking-wider text-gray-400 pr-5 sm:pr-6">Coût</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {ouvriers.map((o, idx) => {
                  const l = activeLignes[idx] ?? { ouvrierId: o.id, heuresNormales: 8, heuresSup: 0, present: true };
                  const cout = l.present
                    ? o.tauxJournalier + (l.heuresSup * (o.tauxJournalier / 8) * 1.25)
                    : 0;
                  return (
                    <tr key={o.id} className={`${!l.present ? "bg-error-50/30 dark:bg-error-500/5" : idx % 2 === 1 ? "bg-gray-50/40 dark:bg-white/[0.01]" : ""}`}>
                      <td className="px-5 py-3.5 sm:px-6">
                        <p className="font-medium text-gray-800 dark:text-white/90">{o.prenom} {o.nom}</p>
                      </td>
                      <td className="px-3 py-3.5">
                        <span className="text-xs text-gray-500 dark:text-gray-400">{TYPE_PERSONNEL_LABEL[o.type]}</span>
                      </td>
                      <td className="px-3 py-3.5 text-center">
                        <button
                          onClick={() => !isValide && togglePresent(idx)}
                          disabled={isValide}
                          className={`w-6 h-6 rounded-full border-2 transition-colors ${
                            l.present
                              ? "bg-success-500 border-success-500"
                              : "bg-white border-gray-300 dark:bg-gray-800 dark:border-gray-600"
                          } disabled:cursor-not-allowed`}
                          aria-label={l.present ? "Présent" : "Absent"}
                        >
                          {l.present && <span className="text-white text-xs font-bold">✓</span>}
                        </button>
                      </td>
                      <td className="px-3 py-3.5 text-center">
                        <input
                          type="number" min={0} max={12} value={l.heuresNormales}
                          disabled={!l.present || isValide}
                          onChange={(e) => setHeures(idx, "heuresNormales", Number(e.target.value))}
                          className="w-16 rounded-lg border border-gray-200 bg-white py-1 px-2 text-center text-sm tabular-nums focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed"
                        />
                      </td>
                      <td className="px-3 py-3.5 text-center">
                        <input
                          type="number" min={0} max={6} value={l.heuresSup}
                          disabled={!l.present || isValide}
                          onChange={(e) => setHeures(idx, "heuresSup", Number(e.target.value))}
                          className="w-16 rounded-lg border border-gray-200 bg-white py-1 px-2 text-center text-sm tabular-nums focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed"
                        />
                      </td>
                      <td className="px-3 py-3.5">
                        {!l.present ? (
                          <select
                            value={l.absence ?? "injustifiee"} disabled={isValide}
                            onChange={(e) => setAbsence(idx, e.target.value as LignePointage["absence"])}
                            className="rounded-lg border border-gray-200 bg-white py-1 px-2 text-xs text-gray-600 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            {(Object.entries(ABSENCE_LABEL) as [LignePointage["absence"], string][]).map(([k, v]) => (
                              <option key={k} value={k}>{v}</option>
                            ))}
                          </select>
                        ) : (
                          <span className="text-xs text-gray-300 dark:text-gray-600">—</span>
                        )}
                      </td>
                      <td className="px-3 py-3.5 text-right tabular-nums pr-5 sm:pr-6">
                        <span className={`text-sm font-semibold ${l.present ? "text-gray-800 dark:text-white/90" : "text-gray-300 dark:text-gray-600"}`}>
                          {l.present ? fmtF(cout) : "—"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-white/[0.02]">
                  <td colSpan={6} className="px-5 py-3 sm:px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Total journée
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums font-bold text-gray-800 dark:text-white/90 pr-5 sm:pr-6">
                    {fmtF(stats.coutJour)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
