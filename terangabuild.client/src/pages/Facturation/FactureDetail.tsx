import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, FileDown, CheckCircle, AlertCircle, Send, Banknote, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { api, ApiError } from "../../lib/apiClient";
import { STATUT_FACTURE_CONFIG, MODE_PAIEMENT_LABEL, type FactureDetail as FactureDetailType } from "../../types/facture";

const fmt  = (n: number) => new Intl.NumberFormat("fr-FR").format(Math.round(n));
const fmtF = (n: number) => fmt(n) + " FCFA";
const fmtDate = (iso?: string) =>
  iso
    ? new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso))
    : "—";

export default function FactureDetail() {
  const { id }   = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [facture, setFacture]   = useState<FactureDetailType | null>(null);
  const [loading, setLoading]   = useState(true);
  const [error,   setError]     = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    api.get<FactureDetailType>(`/facture/${id}`)
      .then(setFacture)
      .catch((e) => setError(e instanceof ApiError ? e.message : "Impossible de charger la facture"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-3 py-24">
        <Loader2 size={24} className="animate-spin text-brand-500" />
        <span className="text-base text-gray-400">Chargement…</span>
      </div>
    );
  }

  if (error || !facture) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <AlertCircle size={48} className="text-error-300 mb-4" />
        <p className="text-sm text-gray-500">{error ?? "Facture introuvable."}</p>
        <button onClick={() => navigate("/facturation")} className="mt-3 text-sm font-medium text-brand-500 hover:underline">
          ← Retour à la liste
        </button>
      </div>
    );
  }

  const cfg = STATUT_FACTURE_CONFIG[facture.statut] ?? { label: facture.statut, className: "bg-gray-100 text-gray-600" };
  const pctPaye = facture.montantNetAPayer > 0 ? (facture.montantPaye / facture.montantNetAPayer) * 100 : 0;

  const handleChangerStatut = async (statut: string) => {
    try {
      await api.put(`/facture/${id}/statut`, { statut });
      const updated = await api.get<FactureDetailType>(`/facture/${id}`);
      setFacture(updated);
      toast.success("Statut mis à jour");
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Erreur lors du changement de statut");
    }
  };

  return (
    <div className="space-y-5 max-w-6xl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400">
        <Link to="/facturation" className="hover:text-brand-500 flex items-center gap-1">
          <ArrowLeft size={14} /> Facturation
        </Link>
        <span>/</span>
        <span className="font-medium text-gray-700 dark:text-gray-300">{facture.numero}</span>
      </div>

      {/* En-tête */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl font-bold text-gray-800 dark:text-white/90">
                Facture {facture.numero}
              </h1>
              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.className}`}>
                {cfg.label}
              </span>
            </div>
            <p className="text-sm text-gray-500">{facture.chantierNom ?? "Sans chantier"} · {facture.clientNom}</p>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => toast.success("PDF — fonctionnalité à venir")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 transition-colors"
            >
              <FileDown size={13} /> PDF
            </button>
            {facture.statut === "Brouillon" && (
              <button
                onClick={() => handleChangerStatut("Emise")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-3 py-2 text-xs font-semibold text-white hover:bg-brand-600 transition-colors"
              >
                <Send size={13} /> Émettre
              </button>
            )}
            {(facture.statut === "Emise" || facture.statut === "PartielementPayee" || facture.statut === "EnRetard") && (
              <button
                onClick={() => toast.success("Paiement — fonctionnalité à venir")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-success-500 px-3 py-2 text-xs font-semibold text-white hover:bg-success-600 transition-colors"
              >
                <Banknote size={13} /> Enregistrer paiement
              </button>
            )}
            {facture.statut === "Emise" && (
              <button
                onClick={() => toast.success("Avoir — fonctionnalité à venir")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-error-500 px-3 py-2 text-xs font-semibold text-white hover:bg-error-600 transition-colors"
              >
                Créer avoir
              </button>
            )}
          </div>
        </div>

        {/* Meta grid */}
        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-gray-100 dark:border-gray-800 pt-5 sm:grid-cols-4">
          {[
            { label: "Date d'émission", value: fmtDate(facture.dateFacture) },
            { label: "Date d'échéance", value: fmtDate(facture.dateEcheance) },
            { label: "Chantier",        value: facture.chantierNom ?? "—" },
            { label: "Situation liée",  value: facture.numeroSituation ? `Situation n°${facture.numeroSituation}` : "—" },
          ].map((info) => (
            <div key={info.label}>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">{info.label}</p>
              <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">{info.value}</p>
            </div>
          ))}
        </div>

        {/* Barre d'encaissement */}
        <div className="mt-5 rounded-xl bg-gray-50 dark:bg-white/[0.02] p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Encaissement</span>
            <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{pctPaye.toFixed(0)}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700">
            <div className="h-full rounded-full bg-success-500 transition-all" style={{ width: `${Math.min(pctPaye, 100)}%` }} />
          </div>
          <div className="mt-2 flex justify-between text-xs text-gray-500">
            <span>Payé : <strong className="text-success-600 dark:text-success-400">{fmtF(facture.montantPaye)}</strong></span>
            <span>Solde : <strong className={facture.resteAPayer > 0 ? "text-error-600 dark:text-error-400" : "text-success-600"}>{fmtF(facture.resteAPayer)}</strong></span>
          </div>
        </div>
      </div>

      {/* Lignes de facturation */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 sm:px-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Détail des prestations</h2>
        </div>
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-white/[0.01]">
                <th className="px-5 py-2.5 text-left font-semibold uppercase tracking-wider text-gray-400 sm:px-6">Désignation</th>
                <th className="px-3 py-2.5 text-center font-semibold uppercase tracking-wider text-gray-400">Unité</th>
                <th className="px-3 py-2.5 text-right font-semibold uppercase tracking-wider text-gray-400">Qté</th>
                <th className="px-3 py-2.5 text-right font-semibold uppercase tracking-wider text-gray-400">P.U. HT</th>
                <th className="px-3 py-2.5 text-right font-semibold uppercase tracking-wider text-gray-400 pr-5 sm:pr-6">Montant HT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {facture.lignes.map((l, i) => (
                <tr key={l.id} className={i % 2 === 1 ? "bg-gray-50/40 dark:bg-white/[0.01]" : ""}>
                  <td className="px-5 py-3 sm:px-6 text-sm text-gray-800 dark:text-white/90">{l.designation}</td>
                  <td className="px-3 py-3 text-center text-gray-500">{l.unite}</td>
                  <td className="px-3 py-3 text-right tabular-nums text-gray-700 dark:text-gray-300">{fmt(l.quantite)}</td>
                  <td className="px-3 py-3 text-right tabular-nums text-gray-700 dark:text-gray-300 whitespace-nowrap">{fmt(l.prixUnitaire)}</td>
                  <td className="px-3 py-3 text-right tabular-nums font-medium text-gray-800 dark:text-white/90 whitespace-nowrap pr-5 sm:pr-6">{fmt(l.montantHT)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Récapitulatif financier */}
        <div className="border-t border-gray-200 dark:border-gray-700 px-5 py-5 sm:px-6">
          <div className="ml-auto max-w-sm space-y-2.5">
            <Row label="Sous-total HT"                                   value={fmtF(facture.montantHT)} />
            <Row label={`TVA ${facture.tauxTVA}%`}                       value={fmtF(facture.montantTVA)} />
            <Row label="Total TTC"                                        value={fmtF(facture.montantTTC)} bold />
            <div className="border-t border-dashed border-gray-200 dark:border-gray-700 pt-2.5">
              <Row
                label={`Retenue de garantie (${facture.tauxRetenueGarantie}%)`}
                value={`− ${fmtF(facture.montantRetenueGarantie)}`}
                muted
              />
            </div>
            <div className="border-t-2 border-brand-500 pt-2.5">
              <Row label="Net à payer" value={fmtF(facture.montantNetAPayer)} highlight />
            </div>
          </div>
        </div>
      </div>

      {/* Timeline paiements */}
      {facture.paiements.length > 0 && (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">
            Historique des paiements
          </h2>
          <div className="space-y-3">
            {facture.paiements.map((p, idx) => (
              <div key={p.id} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-success-100 dark:bg-success-500/20 flex items-center justify-center">
                    <CheckCircle size={16} className="text-success-600 dark:text-success-400" />
                  </div>
                  {idx < facture.paiements.length - 1 && (
                    <div className="w-px flex-1 bg-gray-200 dark:bg-gray-700 mt-1 min-h-[16px]" />
                  )}
                </div>
                <div className="flex-1 pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <div>
                      <p className="text-sm font-semibold text-gray-800 dark:text-white/90">{fmtF(p.montant)}</p>
                      <p className="text-xs text-gray-400">{MODE_PAIEMENT_LABEL[p.mode]}{p.reference ? ` · ${p.reference}` : ""}</p>
                    </div>
                    <span className="text-xs text-gray-400 whitespace-nowrap">{fmtDate(p.datePaiement)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notes */}
      {facture.notes && (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Notes</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">{facture.notes}</p>
        </div>
      )}
    </div>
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
