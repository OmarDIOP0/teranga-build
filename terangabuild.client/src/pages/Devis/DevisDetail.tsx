import { useState, useEffect, useRef } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Copy, CheckCircle2, XCircle, FileDown, Printer, Loader2, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";
import { api, ApiError } from "../../lib/apiClient";
import { STATUT_DEVIS_CONFIG, type DevisDetail as DevisDetailType } from "../../types/devis";

const fmt = (n: number) => new Intl.NumberFormat("fr-FR").format(Math.round(n)) + " FCFA";
const fmtDate = (iso?: string) =>
  iso
    ? new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso))
    : "—";

export default function DevisDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const printRef = useRef<HTMLDivElement>(null);
  const [devis, setDevis] = useState<DevisDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    api.get<DevisDetailType>(`/devis/${id}`)
      .then(setDevis)
      .catch((e) => setError(e instanceof ApiError ? e.message : "Impossible de charger le devis"))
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

  if (error || !devis) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <AlertCircle size={48} className="mb-4 text-error-300" />
        <p className="text-sm text-gray-500">{error ?? "Devis introuvable."}</p>
        <button onClick={() => navigate("/devis")} className="mt-3 text-sm font-medium text-brand-500 hover:underline">
          ← Retour à la liste
        </button>
      </div>
    );
  }

  const cfg = STATUT_DEVIS_CONFIG[devis.statut] ?? { label: devis.statut, className: "bg-gray-100 text-gray-600" };

  const handlePrint = () => {
    if (printRef.current) printRef.current.classList.add("print-zone");
    window.print();
    setTimeout(() => { if (printRef.current) printRef.current.classList.remove("print-zone"); }, 500);
  };

  const handleDupliquer = async () => {
    try {
      await api.post(`/devis/${id}/dupliquer`, {});
      toast.success("Devis dupliqué avec succès");
      navigate("/devis");
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Erreur lors de la duplication");
    }
  };

  const handleConvertir = async () => {
    try {
      await api.post(`/devis/${id}/convertir-en-facture`, {});
      toast.success("Devis converti en facture !");
      navigate("/facturation");
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Erreur lors de la conversion");
    }
  };

  const handleChangerStatut = async (statut: string) => {
    try {
      await api.put(`/devis/${id}/statut`, { statut });
      const updated = await api.get<DevisDetailType>(`/devis/${id}`);
      setDevis(updated);
      toast.success("Statut mis à jour");
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Erreur lors du changement de statut");
    }
  };

  return (
    <div className="space-y-5 max-w-5xl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 no-print">
        <Link to="/devis" className="hover:text-brand-500 flex items-center gap-1">
          <ArrowLeft size={14} /> Devis
        </Link>
        <span>/</span>
        <span className="text-gray-700 dark:text-gray-300 font-medium">{devis.numero}</span>
      </div>

      {/* En-tête avec actions */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6 no-print">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl font-bold text-gray-800 dark:text-white/90">{devis.numero}</h1>
              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.className}`}>
                {cfg.label}
              </span>
            </div>
            <p className="text-sm text-gray-500">{devis.chantierNom ?? "Sans chantier"} — {devis.clientNom}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button onClick={handlePrint} className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 transition-colors">
              <Printer size={13} /> Imprimer
            </button>
            <button onClick={handlePrint} className="inline-flex items-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50 px-3 py-2 text-xs font-medium text-brand-600 hover:bg-brand-100 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-400 transition-colors">
              <FileDown size={13} /> PDF
            </button>
            <button onClick={handleDupliquer} className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 transition-colors">
              <Copy size={13} /> Dupliquer
            </button>
            {devis.statut === "Soumis" && (
              <>
                <button onClick={() => handleChangerStatut("Accepte")} className="inline-flex items-center gap-1.5 rounded-lg bg-success-500 px-3 py-2 text-xs font-semibold text-white hover:bg-success-600 transition-colors">
                  <CheckCircle2 size={13} /> Accepter
                </button>
                <button onClick={() => handleChangerStatut("Refuse")} className="inline-flex items-center gap-1.5 rounded-lg bg-error-500 px-3 py-2 text-xs font-semibold text-white hover:bg-error-600 transition-colors">
                  <XCircle size={13} /> Refuser
                </button>
              </>
            )}
            {devis.statut === "Accepte" && (
              <button onClick={handleConvertir} className="inline-flex items-center gap-1.5 rounded-lg bg-accent-500 px-3 py-2 text-xs font-semibold text-white hover:bg-accent-600 transition-colors">
                Convertir en facture
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-gray-100 dark:border-gray-800 pt-5 sm:grid-cols-4">
          {[
            { label: "Client",        value: devis.clientNom },
            { label: "Chantier",      value: devis.chantierNom ?? "—" },
            { label: "Date de devis", value: fmtDate(devis.dateDevis) },
            { label: "Validité",      value: fmtDate(devis.dateValidite) },
          ].map((info) => (
            <div key={info.label}>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">{info.label}</p>
              <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">{info.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Zone imprimable ──────────────────────────────────────────────────── */}
      <div ref={printRef} className="bg-white">
        <div style={{ borderTop: "4px solid #465fff", padding: "32px 40px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: "#465fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: "white", fontWeight: 700, fontSize: 14 }}>TB</span>
                </div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 16, color: "#465fff", margin: 0 }}>TerangaBuild</p>
                  <p style={{ fontSize: 10, color: "#6b7280", margin: 0, letterSpacing: 1 }}>BTP SÉNÉGAL</p>
                </div>
              </div>
              <p style={{ fontSize: 11, color: "#6b7280", marginTop: 8, lineHeight: 1.6 }}>
                Dakar, Sénégal<br />
                contact@terangabuild.sn · +221 33 000 00 00
              </p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: 22, fontWeight: 700, color: "#111827", margin: 0 }}>{devis.numero}</p>
              <span style={{ display: "inline-block", marginTop: 6, background: "#f0f4ff", color: "#465fff", borderRadius: 20, padding: "2px 12px", fontSize: 11, fontWeight: 600 }}>
                {cfg.label}
              </span>
              <p style={{ fontSize: 11, color: "#9ca3af", marginTop: 8 }}>
                Émis le {fmtDate(devis.dateDevis)}<br />
                Valable jusqu'au {fmtDate(devis.dateValidite)}
              </p>
            </div>
          </div>
          <div style={{ height: 1, background: "#e5e7eb", margin: "20px 0" }} />
          <div style={{ display: "flex", gap: 40, paddingBottom: 24 }}>
            <div>
              <p style={{ fontSize: 10, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1, margin: "0 0 4px" }}>Client / Maître d'ouvrage</p>
              <p style={{ fontSize: 13, fontWeight: 600, color: "#111827", margin: 0 }}>{devis.clientNom}</p>
            </div>
            {devis.chantierNom && (
              <div>
                <p style={{ fontSize: 10, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1, margin: "0 0 4px" }}>Chantier</p>
                <p style={{ fontSize: 13, fontWeight: 600, color: "#111827", margin: 0 }}>{devis.chantierNom}</p>
              </div>
            )}
          </div>
        </div>

        <div style={{ padding: "0 40px" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ background: "#f9fafb" }}>
                {["Désignation", "Unité", "Qté", "P.U. HT", "Total HT"].map((h, i) => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: i === 0 ? "left" : i === 4 ? "right" : "center", color: "#6b7280", fontWeight: 600, fontSize: 10, textTransform: "uppercase", letterSpacing: 0.5, borderBottom: "1px solid #e5e7eb" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {devis.lignes.map((ligne, i) => (
                <tr key={ligne.id} style={{ background: i % 2 === 1 ? "#fafafa" : "white" }}>
                  <td style={{ padding: "9px 10px", color: "#111827", borderBottom: "1px solid #f3f4f6" }}>{ligne.designation}</td>
                  <td style={{ padding: "9px 10px", textAlign: "center", color: "#6b7280", borderBottom: "1px solid #f3f4f6" }}>{ligne.unite}</td>
                  <td style={{ padding: "9px 10px", textAlign: "right", color: "#374151", borderBottom: "1px solid #f3f4f6" }}>{new Intl.NumberFormat("fr-FR").format(ligne.quantite)}</td>
                  <td style={{ padding: "9px 10px", textAlign: "right", color: "#374151", borderBottom: "1px solid #f3f4f6" }}>{fmt(ligne.prixUnitaire)}</td>
                  <td style={{ padding: "9px 10px", textAlign: "right", fontWeight: 600, color: "#111827", borderBottom: "1px solid #f3f4f6" }}>{fmt(ligne.montantHT)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 16 }}>
            <div style={{ minWidth: 260 }}>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", fontSize: 12, color: "#6b7280" }}>
                <span>Sous-total HT</span>
                <span style={{ fontWeight: 500, color: "#111827" }}>{fmt(devis.montantHT)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", fontSize: 12, color: "#6b7280" }}>
                <span>TVA ({devis.tauxTVA}%)</span>
                <span style={{ fontWeight: 500, color: "#111827" }}>{fmt(devis.montantTVA)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", marginTop: 6, background: "#f0f4ff", borderRadius: 8 }}>
                <span style={{ fontWeight: 700, color: "#111827", fontSize: 13 }}>Total TTC</span>
                <span style={{ fontWeight: 700, color: "#465fff", fontSize: 15 }}>{fmt(devis.montantTTC)}</span>
              </div>
            </div>
          </div>

          {(devis.notes || devis.conditionsPaiement) && (
            <div style={{ marginTop: 24, display: "flex", gap: 20 }}>
              {devis.notes && (
                <div style={{ flex: 1, background: "#f9fafb", borderRadius: 8, padding: "12px 14px" }}>
                  <p style={{ fontSize: 10, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1, margin: "0 0 6px" }}>Notes</p>
                  <p style={{ fontSize: 12, color: "#374151", margin: 0, lineHeight: 1.6 }}>{devis.notes}</p>
                </div>
              )}
              {devis.conditionsPaiement && (
                <div style={{ flex: 1, background: "#f9fafb", borderRadius: 8, padding: "12px 14px" }}>
                  <p style={{ fontSize: 10, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1, margin: "0 0 6px" }}>Conditions de paiement</p>
                  <p style={{ fontSize: 12, color: "#374151", margin: 0, lineHeight: 1.6 }}>{devis.conditionsPaiement}</p>
                </div>
              )}
            </div>
          )}

          <div style={{ marginTop: 32, paddingTop: 16, borderTop: "1px solid #e5e7eb", display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 32 }}>
            <p style={{ fontSize: 10, color: "#9ca3af", margin: 0 }}>Document généré par TerangaBuild · terangabuild.sn</p>
            <p style={{ fontSize: 10, color: "#9ca3af", margin: 0 }}>Page 1/1</p>
          </div>
        </div>
      </div>

      {/* Lignes de poste (vue web) */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] no-print">
        <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 sm:px-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Détail des prestations</h2>
        </div>
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-white/[0.01]">
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 sm:px-6">Désignation</th>
                <th className="px-3 py-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-400">Unité</th>
                <th className="px-3 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-400">Qté</th>
                <th className="px-3 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-400">P.U. HT</th>
                <th className="px-3 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-400 pr-5 sm:pr-6">Total HT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {devis.lignes.map((ligne, i) => (
                <tr key={ligne.id} className={i % 2 === 1 ? "bg-gray-50/40 dark:bg-white/[0.01]" : ""}>
                  <td className="px-5 py-3.5 sm:px-6">
                    <span className="text-sm text-gray-800 dark:text-white/90">{ligne.designation}</span>
                    {ligne.description && <p className="mt-0.5 text-xs text-gray-400">{ligne.description}</p>}
                  </td>
                  <td className="px-3 py-3.5 text-center">
                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{ligne.unite}</span>
                  </td>
                  <td className="px-3 py-3.5 text-right">
                    <span className="text-sm text-gray-700 dark:text-gray-300 tabular-nums">{new Intl.NumberFormat("fr-FR").format(ligne.quantite)}</span>
                  </td>
                  <td className="px-3 py-3.5 text-right">
                    <span className="text-sm text-gray-700 dark:text-gray-300 tabular-nums whitespace-nowrap">{fmt(ligne.prixUnitaire)}</span>
                  </td>
                  <td className="px-3 py-3.5 text-right pr-5 sm:pr-6">
                    <span className="text-sm font-semibold text-gray-800 dark:text-white/90 tabular-nums whitespace-nowrap">{fmt(ligne.montantHT)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-gray-200 dark:border-gray-700 px-5 py-4 sm:px-6">
          <div className="ml-auto max-w-xs space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Sous-total HT</span>
              <span className="font-medium text-gray-800 dark:text-white/90 tabular-nums">{fmt(devis.montantHT)}</span>
            </div>
            {devis.tauxRemise > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Remise ({devis.tauxRemise}%)</span>
                <span className="font-medium text-error-600 tabular-nums">−{fmt(devis.montantRemise)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">TVA ({devis.tauxTVA}%)</span>
              <span className="font-medium text-gray-800 dark:text-white/90 tabular-nums">{fmt(devis.montantTVA)}</span>
            </div>
            <div className="flex justify-between border-t border-gray-200 dark:border-gray-700 pt-2 text-base">
              <span className="font-semibold text-gray-800 dark:text-white/90">Total TTC</span>
              <span className="font-bold text-brand-600 dark:text-brand-400 tabular-nums">{fmt(devis.montantTTC)}</span>
            </div>
          </div>
        </div>
      </div>

      {(devis.notes || devis.conditionsPaiement) && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 no-print">
          {devis.notes && (
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Notes</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">{devis.notes}</p>
            </div>
          )}
          {devis.conditionsPaiement && (
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Conditions de paiement</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">{devis.conditionsPaiement}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
