import { useState, useMemo, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { ArrowLeft, Save, Send, Loader2 } from "lucide-react";
import { TEMPLATES_SITUATION, computeLigne, computeTotaux } from "../../types/situation";
import { api } from "../../lib/apiClient";
import type { PagedResult } from "../../types/chantier";

// ── Schéma en-tête ────────────────────────────────────────────────────────────

const schema = z.object({
  chantierRef:        z.string().min(1, "Sélectionner un chantier"),
  client:             z.string().min(2, "Client requis"),
  chantierNom:        z.string(),
  periode:            z.string().min(3, "Période requise (ex. Mai 2026)"),
  dateEmission:       z.string().min(1, "Date requise"),
  tauxTVA:            z.number().min(0).max(100),
  retenueGarantiePct: z.number().min(0).max(10),
  notes:              z.string().optional(),
});

type HeaderForm = z.infer<typeof schema>;

// Lignes avec avancement éditable
interface LigneEtat {
  designation: string;
  unite: string;
  quantite: number;
  prixUnitaireHT: number;
  avancementPrecedent: number;
  avancementActuel: number; // seul champ éditable
}

const fmt = (n: number) => new Intl.NumberFormat("fr-FR").format(Math.round(n));

interface ChantierOption { id: string; code: string; nom: string; statut: string; }

export default function NouvelleSituation() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState<"brouillon" | "soumettre" | null>(null);
  const [lignes, setLignes] = useState<LigneEtat[]>([]);
  const [chantiers, setChantiers] = useState<ChantierOption[]>([]);

  useEffect(() => {
    api.get<PagedResult<ChantierOption>>("/chantier?pageSize=200")
      .then((res) => setChantiers(res.items))
      .catch(() => setChantiers([]));
  }, []);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<HeaderForm>({
    resolver: zodResolver(schema),
    defaultValues: { tauxTVA: 18, retenueGarantiePct: 5 },
  });

  const chantierRef        = watch("chantierRef");
  const tauxTVA            = watch("tauxTVA") || 18;
  const retenueGarantiePct = watch("retenueGarantiePct") || 5;

  // Charger les lignes quand le chantier change
  const handleChantierChange = (ref: string) => {
    setValue("chantierRef", ref);
    const tpl = TEMPLATES_SITUATION[ref];
    if (tpl) {
      setValue("client", tpl.client);
      setValue("chantierNom", tpl.chantierNom);
      setLignes(tpl.lignes.map((l) => ({ ...l, avancementActuel: l.avancementPrecedent })));
    } else {
      setValue("client", "");
      setValue("chantierNom", "");
      setLignes([]);
    }
  };

  const updateAvancement = (index: number, val: number) => {
    setLignes((prev) =>
      prev.map((l, i) =>
        i === index ? { ...l, avancementActuel: Math.min(100, Math.max(l.avancementPrecedent, val)) } : l
      )
    );
  };

  // Calculs temps réel
  const lignesCalculees = useMemo(
    () => lignes.map((l, i) => computeLigne(l, i)),
    [lignes]
  );
  const totaux = useMemo(
    () => computeTotaux(lignesCalculees, tauxTVA, retenueGarantiePct),
    [lignesCalculees, tauxTVA, retenueGarantiePct]
  );

  const submit = (statut: "brouillon" | "soumettre") =>
    handleSubmit(async (_data: HeaderForm): Promise<void> => {
      if (lignes.length === 0) {
        toast.error("Sélectionnez un chantier avec un devis associé.");
        return;
      }
      setSaving(statut);
      // TODO: brancher sur l'API /situation quand le contrôleur sera disponible
      toast.error("L'API situations de travaux n'est pas encore disponible. Revenez prochainement.");
      setSaving(null);
    });

  const hasTemplate = !!chantierRef && !!TEMPLATES_SITUATION[chantierRef];

  return (
    <div className="space-y-5 max-w-6xl">
      {/* En-tête */}
      <div className="flex items-center gap-3">
        <Link to="/situations" className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800 transition-colors">
          <ArrowLeft size={16} />
        </Link>
        <div>
          <h1 className="text-xl font-semibold text-gray-800 dark:text-white/90">Nouvelle situation de travaux</h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
            Déclarez l'avancement des travaux par poste et calculez le montant à facturer
          </p>
        </div>
      </div>

      {/* Section — En-tête situation */}
      <Section title="Informations générales">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Chantier */}
          <Field label="Chantier *" error={errors.chantierRef?.message}>
            <select
              value={chantierRef ?? ""}
              onChange={(e) => handleChantierChange(e.target.value)}
              className={inp(!chantierRef && !!errors.chantierRef)}
            >
              <option value="">— Sélectionner un chantier —</option>
              {chantiers
                .filter((c) => c.statut === "EnCours")
                .map((c) => (
                  <option key={c.id} value={c.code}>{c.nom}</option>
                ))}
            </select>
          </Field>

          {/* Client auto-rempli */}
          <Field label="Client" error={errors.client?.message}>
            <input {...register("client")} readOnly className={`${inp(false)} bg-gray-50 dark:bg-gray-800/60 cursor-default`} />
          </Field>

          {/* Période */}
          <Field label="Période *" error={errors.periode?.message}>
            <input {...register("periode")} placeholder="Ex. Mai 2026" className={inp(!!errors.periode)} />
          </Field>

          {/* Date d'émission */}
          <Field label="Date d'émission *" error={errors.dateEmission?.message}>
            <input {...register("dateEmission")} type="date" className={inp(!!errors.dateEmission)} />
          </Field>

          {/* TVA */}
          <Field label="Taux TVA (%)" error={errors.tauxTVA?.message}>
            <input {...register("tauxTVA", { valueAsNumber: true })} type="number" min="0" max="100" step="0.5" className={inp(!!errors.tauxTVA)} />
          </Field>

          {/* Retenue */}
          <Field label="Retenue de garantie (%)" error={errors.retenueGarantiePct?.message}>
            <input {...register("retenueGarantiePct", { valueAsNumber: true })} type="number" min="0" max="10" step="0.5" className={inp(!!errors.retenueGarantiePct)} />
          </Field>
        </div>
      </Section>

      {/* Section — Tableau des prestations */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800 sm:px-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Avancement par poste
          </h2>
          {hasTemplate && (
            <p className="text-xs text-gray-400">Saisissez le % d'avancement cumulé actuel par ligne</p>
          )}
        </div>

        {!hasTemplate ? (
          <div className="flex flex-col items-center justify-center py-14 text-center">
            <p className="text-sm text-gray-400 dark:text-gray-500">
              Sélectionnez un chantier avec un devis pour afficher les postes à déclarer.
            </p>
            {chantierRef && !TEMPLATES_SITUATION[chantierRef] && (
              <p className="mt-1 text-xs text-warning-600 dark:text-warning-400">
                Aucun devis accepté trouvé pour ce chantier.
              </p>
            )}
          </div>
        ) : (
          <>
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-white/[0.01]">
                    <th className="px-5 py-2.5 text-left font-semibold uppercase tracking-wider text-gray-400 sm:px-6">Désignation</th>
                    <th className="px-2 py-2.5 text-center font-semibold uppercase tracking-wider text-gray-400">Unité</th>
                    <th className="px-2 py-2.5 text-right font-semibold uppercase tracking-wider text-gray-400">Montant Marché HT</th>
                    <th className="px-2 py-2.5 text-center font-semibold uppercase tracking-wider text-gray-400 bg-gray-100 dark:bg-gray-800/60">Av. Préc.</th>
                    <th className="px-3 py-2.5 text-center font-semibold uppercase tracking-wider text-brand-500 bg-brand-50 dark:bg-brand-500/10 w-32">Av. Actuel % ✎</th>
                    <th className="px-2 py-2.5 text-right font-semibold uppercase tracking-wider text-gray-400">Cumul actuel HT</th>
                    <th className="px-2 py-2.5 text-right font-semibold uppercase tracking-wider text-accent-600 dark:text-accent-400 bg-accent-50 dark:bg-accent-500/10 pr-5 sm:pr-6">Période HT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {lignes.map((l, i) => {
                    const calc = lignesCalculees[i];
                    return (
                      <tr key={i} className={i % 2 === 1 ? "bg-gray-50/40 dark:bg-white/[0.01]" : ""}>
                        <td className="px-5 py-3 sm:px-6 text-sm text-gray-800 dark:text-white/90">{l.designation}</td>
                        <td className="px-2 py-3 text-center text-gray-500 dark:text-gray-400">{l.unite}</td>
                        <td className="px-2 py-3 text-right tabular-nums font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">
                          {fmt(l.quantite * l.prixUnitaireHT)}
                        </td>
                        <td className="px-2 py-3 text-center bg-gray-50 dark:bg-gray-800/30">
                          <span className="text-gray-400">{l.avancementPrecedent}%</span>
                        </td>
                        <td className="px-3 py-2 bg-brand-50/50 dark:bg-brand-500/5">
                          <div className="flex items-center gap-1.5">
                            <input
                              type="number"
                              min={l.avancementPrecedent}
                              max={100}
                              step={5}
                              value={l.avancementActuel}
                              onChange={(e) => updateAvancement(i, parseFloat(e.target.value) || 0)}
                              className="w-16 rounded-lg border border-brand-200 bg-white px-2 py-1.5 text-xs font-semibold text-brand-600 text-center tabular-nums focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-brand-500/30 dark:bg-gray-800 dark:text-brand-400"
                            />
                            <span className="text-gray-400">%</span>
                          </div>
                        </td>
                        <td className="px-2 py-3 text-right tabular-nums text-brand-600 dark:text-brand-400 whitespace-nowrap">
                          {fmt(calc.cumulActuelHT)}
                        </td>
                        <td className={`px-2 py-3 text-right tabular-nums font-semibold whitespace-nowrap pr-5 sm:pr-6 bg-accent-50/40 dark:bg-accent-500/5 ${calc.periodeHT > 0 ? "text-accent-600 dark:text-accent-400" : "text-gray-300 dark:text-gray-600"}`}>
                          {fmt(calc.periodeHT)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Récapitulatif */}
            <div className="border-t border-gray-200 dark:border-gray-700 px-5 py-5 sm:px-6">
              <div className="ml-auto max-w-sm space-y-2.5">
                <RecapRow label="Montant Marché HT"      value={`${fmt(totaux.montantMarcheHT)} FCFA`} />
                <RecapRow label="Cumul précédent HT"     value={`${fmt(totaux.cumulPrecedentHT)} FCFA`} muted />
                <div className="border-t border-gray-100 dark:border-gray-800 pt-2.5">
                  <RecapRow label="Période HT"           value={`${fmt(totaux.periodeHT)} FCFA`} />
                  <RecapRow label={`TVA (${tauxTVA}%)`}  value={`${fmt(totaux.periodeTVA)} FCFA`} />
                  <RecapRow label="Total TTC période"    value={`${fmt(totaux.periodeTTC)} FCFA`} bold />
                </div>
                <div className="border-t border-dashed border-gray-200 dark:border-gray-700 pt-2.5">
                  <RecapRow label={`Retenue de garantie (${retenueGarantiePct}%)`} value={`− ${fmt(totaux.montantRetenue)} FCFA`} muted />
                </div>
                <div className="border-t-2 border-brand-500 pt-2.5">
                  <RecapRow label="Net à payer" value={`${fmt(totaux.netAPayer)} FCFA`} highlight />
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Notes */}
      <Section title="Notes">
        <textarea
          {...register("notes")}
          rows={3}
          placeholder="Observations, réserves, remarques techniques…"
          className={`${inp(false)} resize-none`}
        />
      </Section>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-1">
        <Link to="/situations" className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 transition-colors">
          Annuler
        </Link>
        <button
          type="button"
          onClick={submit("brouillon")}
          disabled={!!saving}
          className="inline-flex items-center gap-2 rounded-lg border border-brand-200 bg-white px-4 py-2.5 text-sm font-semibold text-brand-600 hover:bg-brand-50 disabled:opacity-60 dark:border-brand-500/30 dark:bg-transparent dark:text-brand-400 transition-colors"
        >
          {saving === "brouillon" ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
          Brouillon
        </button>
        <button
          type="button"
          onClick={submit("soumettre")}
          disabled={!!saving}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60 transition-colors"
        >
          {saving === "soumettre" ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
          Soumettre au maître d'ouvrage
        </button>
      </div>
    </div>
  );
}

// ── Micro-composants ──────────────────────────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-error-500">{error}</p>}
    </div>
  );
}

function inp(hasError: boolean) {
  return [
    "w-full rounded-lg border px-3.5 py-2.5 text-sm text-gray-800 bg-white",
    "placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-colors",
    "dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-gray-500",
    hasError
      ? "border-error-300 focus:border-error-400 focus:ring-error-500/10 dark:border-error-500/40"
      : "border-gray-200 focus:border-brand-300 focus:ring-brand-500/10 dark:border-gray-700",
  ].join(" ");
}

function RecapRow({ label, value, bold, muted, highlight }: {
  label: string; value: string; bold?: boolean; muted?: boolean; highlight?: boolean;
}) {
  return (
    <div className="flex justify-between gap-4 py-0.5">
      <span className={`text-sm ${muted ? "text-gray-400" : "text-gray-600 dark:text-gray-300"}`}>{label}</span>
      <span className={`text-sm tabular-nums whitespace-nowrap ${
        highlight ? "text-base font-bold text-brand-600 dark:text-brand-400"
        : bold    ? "font-semibold text-gray-800 dark:text-white/90"
        : muted   ? "text-gray-400"
        : "font-medium text-gray-700 dark:text-gray-300"
      }`}>{value}</span>
    </div>
  );
}
