import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle, XCircle, FileDown, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";
import { mockSituations, STATUT_SITUATION_CONFIG } from "../../types/situation";

const fmt = (n: number) => new Intl.NumberFormat("fr-FR").format(Math.round(n));
const fmtFCFA = (n: number) => fmt(n) + " FCFA";
const pct = (n: number) => `${n.toFixed(0)} %`;
const fmtDate = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso)
  );

export default function SituationDetail() {
  const { id }     = useParams<{ id: string }>();
  const navigate   = useNavigate();
  const situation  = mockSituations.find((s) => s.id === id);

  if (!situation) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <AlertCircle size={48} className="text-error-300 mb-4" />
        <p className="text-sm text-gray-500">Situation introuvable.</p>
        <button onClick={() => navigate("/situations")} className="mt-3 text-sm font-medium text-brand-500 hover:underline">
          ← Retour à la liste
        </button>
      </div>
    );
  }

  const cfg = STATUT_SITUATION_CONFIG[situation.statut];
  const act = (msg: string) => () => toast.success(`${msg} — connexion API à venir`);

  // Avancement global du marché
  const avancementGlobal = situation.montantMarcheHT > 0
    ? (situation.cumulActuelHT / situation.montantMarcheHT) * 100
    : 0;

  return (
    <div className="space-y-5 max-w-6xl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400">
        <Link to="/situations" className="hover:text-brand-500 flex items-center gap-1">
          <ArrowLeft size={14} /> Situations
        </Link>
        <span>/</span>
        <span className="font-medium text-gray-700 dark:text-gray-300">{situation.reference}</span>
      </div>

      {/* En-tête */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl font-bold text-gray-800 dark:text-white/90">
                Situation N°{situation.numero} — {situation.periode}
              </h1>
              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.className}`}>
                {cfg.label}
              </span>
            </div>
            <p className="text-sm text-gray-500">{situation.chantierNom} · {situation.client}</p>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-2">
            <button onClick={act("PDF généré")} className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 transition-colors">
              <FileDown size={13} /> PDF
            </button>
            {situation.statut === "soumise" && (
              <>
                <button onClick={act("Situation validée")} className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-3 py-2 text-xs font-semibold text-white hover:bg-brand-600 transition-colors">
                  <CheckCircle size={13} /> Valider
                </button>
                <button onClick={act("Situation contestée")} className="inline-flex items-center gap-1.5 rounded-lg bg-error-500 px-3 py-2 text-xs font-semibold text-white hover:bg-error-600 transition-colors">
                  <XCircle size={13} /> Contester
                </button>
              </>
            )}
            {situation.statut === "validee" && (
              <button onClick={act("Facture générée")} className="inline-flex items-center gap-1.5 rounded-lg bg-accent-500 px-3 py-2 text-xs font-semibold text-white hover:bg-accent-600 transition-colors">
                Générer facture
              </button>
            )}
          </div>
        </div>

        {/* Meta grid */}
        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-gray-100 dark:border-gray-800 pt-5 sm:grid-cols-4">
          {[
            { label: "Référence devis",  value: situation.devisReference },
            { label: "Chantier",         value: situation.chantierNom },
            { label: "Date d'émission",  value: fmtDate(situation.dateEmission) },
            { label: "Période",          value: situation.periode },
          ].map((info) => (
            <div key={info.label}>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">{info.label}</p>
              <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">{info.value}</p>
            </div>
          ))}
        </div>

        {/* KPIs */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Kpi label="Montant Marché HT"    value={fmtFCFA(situation.montantMarcheHT)} color="brand" />
          <Kpi label="Cumul précédent HT"   value={fmtFCFA(situation.cumulPrecedentHT)} color="neutral" />
          <Kpi label="Période HT"           value={fmtFCFA(situation.periodeHT)} color="accent" />
          <Kpi label="Avancement global"    value={pct(avancementGlobal)} color="success"
            progress={avancementGlobal} />
        </div>
      </div>

      {/* Tableau des prestations */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 sm:px-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Décomposition par poste
          </h2>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-white/[0.01]">
                <th className="px-5 py-2.5 text-left font-semibold uppercase tracking-wider text-gray-400 sm:px-6">Désignation</th>
                <th className="px-3 py-2.5 text-center font-semibold uppercase tracking-wider text-gray-400 whitespace-nowrap">Unité</th>
                <th className="px-3 py-2.5 text-right font-semibold uppercase tracking-wider text-gray-400 whitespace-nowrap">Qté</th>
                <th className="px-3 py-2.5 text-right font-semibold uppercase tracking-wider text-gray-400 whitespace-nowrap">P.U. HT</th>
                <th className="px-3 py-2.5 text-right font-semibold uppercase tracking-wider text-gray-400 whitespace-nowrap">Montant Marché</th>
                <th className="px-3 py-2.5 text-center font-semibold uppercase tracking-wider text-gray-400 whitespace-nowrap bg-gray-100 dark:bg-gray-800/60">Av. Préc.</th>
                <th className="px-3 py-2.5 text-center font-semibold uppercase tracking-wider text-gray-400 whitespace-nowrap bg-gray-100 dark:bg-gray-800/60">Av. Act.</th>
                <th className="px-3 py-2.5 text-right font-semibold uppercase tracking-wider text-gray-400 whitespace-nowrap bg-brand-50 dark:bg-brand-500/10">Cumul HT</th>
                <th className="px-3 py-2.5 text-right font-semibold uppercase tracking-wider text-accent-600 dark:text-accent-400 whitespace-nowrap bg-accent-50 dark:bg-accent-500/10 pr-5 sm:pr-6">Période HT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {situation.lignes.map((l, i) => (
                <tr key={l.id} className={i % 2 === 1 ? "bg-gray-50/40 dark:bg-white/[0.01]" : ""}>
                  <td className="px-5 py-3 sm:px-6">
                    <span className="text-sm text-gray-800 dark:text-white/90">{l.designation}</span>
                  </td>
                  <td className="px-3 py-3 text-center text-gray-500 dark:text-gray-400">{l.unite}</td>
                  <td className="px-3 py-3 text-right tabular-nums text-gray-700 dark:text-gray-300">{fmt(l.quantite)}</td>
                  <td className="px-3 py-3 text-right tabular-nums text-gray-700 dark:text-gray-300 whitespace-nowrap">{fmt(l.prixUnitaireHT)}</td>
                  <td className="px-3 py-3 text-right tabular-nums font-medium text-gray-800 dark:text-white/90 whitespace-nowrap">{fmt(l.montantMarcheHT)}</td>
                  <td className="px-3 py-3 text-center bg-gray-50 dark:bg-gray-800/30">
                    <AvBadge value={l.avancementPrecedent} />
                  </td>
                  <td className="px-3 py-3 text-center bg-gray-50 dark:bg-gray-800/30">
                    <AvBadge value={l.avancementActuel} highlight />
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums text-brand-600 dark:text-brand-400 whitespace-nowrap bg-brand-50/40 dark:bg-brand-500/5">{fmt(l.cumulActuelHT)}</td>
                  <td className={`px-3 py-3 text-right tabular-nums font-semibold whitespace-nowrap pr-5 sm:pr-6 bg-accent-50/40 dark:bg-accent-500/5 ${l.periodeHT > 0 ? "text-accent-600 dark:text-accent-400" : "text-gray-400"}`}>
                    {fmt(l.periodeHT)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Récapitulatif financier */}
        <div className="border-t border-gray-200 dark:border-gray-700 px-5 py-5 sm:px-6">
          <div className="ml-auto max-w-sm space-y-2.5">
            <Row label={`Sous-total HT période`}       value={fmtFCFA(situation.periodeHT)} />
            <Row label={`TVA ${situation.tauxTVA}%`}   value={fmtFCFA(situation.periodeTVA)} />
            <Row label="Total TTC période"             value={fmtFCFA(situation.periodeTTC)} bold />
            <div className="border-t border-dashed border-gray-200 dark:border-gray-700 pt-2.5">
              <Row
                label={`Retenue de garantie (${situation.retenueGarantiePct}%)`}
                value={`− ${fmtFCFA(situation.montantRetenueGarantie)}`}
                muted
              />
            </div>
            <div className="border-t-2 border-brand-500 pt-2.5">
              <Row label="Net à payer" value={fmtFCFA(situation.netAPayer)} highlight />
            </div>
          </div>
        </div>
      </div>

      {/* Notes */}
      {situation.notes && (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Notes</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">{situation.notes}</p>
        </div>
      )}
    </div>
  );
}

// ── Micro-composants ──────────────────────────────────────────────────────────

function Kpi({ label, value, color, progress }: {
  label: string; value: string; color: "brand" | "neutral" | "accent" | "success"; progress?: number;
}) {
  const bg: Record<typeof color, string> = {
    brand:   "bg-brand-50 dark:bg-brand-500/10",
    neutral: "bg-gray-50 dark:bg-gray-800",
    accent:  "bg-accent-50 dark:bg-accent-500/10",
    success: "bg-success-50 dark:bg-success-500/10",
  };
  const text: Record<typeof color, string> = {
    brand:   "text-brand-700 dark:text-brand-300",
    neutral: "text-gray-700 dark:text-gray-300",
    accent:  "text-accent-600 dark:text-accent-400",
    success: "text-success-600 dark:text-success-400",
  };
  return (
    <div className={`rounded-xl p-3.5 ${bg[color]}`}>
      <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">{label}</p>
      <p className={`text-sm font-bold tabular-nums ${text[color]}`}>{value}</p>
      {progress !== undefined && (
        <div className="mt-2 h-1.5 w-full rounded-full bg-gray-200 dark:bg-gray-700">
          <div className="h-full rounded-full bg-success-500" style={{ width: `${Math.min(progress, 100)}%` }} />
        </div>
      )}
    </div>
  );
}

function AvBadge({ value, highlight }: { value: number; highlight?: boolean }) {
  const cls = highlight
    ? value === 100 ? "bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400"
      : value > 0   ? "bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300"
      : "bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400"
    : "text-gray-400 dark:text-gray-500";
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums ${cls}`}>
      {value}%
    </span>
  );
}

function Row({ label, value, bold, muted, highlight }: {
  label: string; value: string; bold?: boolean; muted?: boolean; highlight?: boolean;
}) {
  return (
    <div className="flex justify-between gap-4">
      <span className={`text-sm ${muted ? "text-gray-400" : "text-gray-600 dark:text-gray-300"}`}>{label}</span>
      <span className={`text-sm tabular-nums whitespace-nowrap ${
        highlight ? "text-base font-bold text-brand-600 dark:text-brand-400"
        : bold    ? "font-semibold text-gray-800 dark:text-white/90"
        : muted   ? "text-gray-400"
        : "font-medium text-gray-700 dark:text-gray-300"
      }`}>
        {value}
      </span>
    </div>
  );
}
