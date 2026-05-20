import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { ArrowLeft, Plus, Trash2, Save, Loader2, Send, Check } from "lucide-react";
import { UNITES_BTP } from "../../types/devis";
import { api, ApiError } from "../../lib/apiClient";
import type { PagedResult } from "../../types/chantier";

// ── Palette de couleurs ────────────────────────────────────────────────────────

const COULEURS_DEVIS = [
  { id: "bleu",    hex: "#2563EB", label: "Bleu"    },
  { id: "teal",    hex: "#0D9488", label: "Teal"    },
  { id: "orange",  hex: "#F97316", label: "Orange"  },
  { id: "vert",    hex: "#16A34A", label: "Vert"    },
  { id: "violet",  hex: "#7C3AED", label: "Violet"  },
  { id: "rouge",   hex: "#DC2626", label: "Rouge"   },
  { id: "ardoise", hex: "#475569", label: "Ardoise" },
  { id: "ambre",   hex: "#D97706", label: "Ambre"   },
] as const;

type CouleurId = typeof COULEURS_DEVIS[number]["id"];

// ── Types backend ──────────────────────────────────────────────────────────────

interface ClientItem  { id: string; raisonSociale?: string; nom?: string; prenom?: string }
interface ChantierItem { id: string; nom: string; reference: string }

type TypeDevis =
  | "Estimatif"
  | "Quantitatif"
  | "QuantitatifEstimatif"
  | "Forfaitaire"
  | "SurBordereau";

const TYPE_DEVIS_OPTIONS: { value: TypeDevis; label: string }[] = [
  { value: "QuantitatifEstimatif", label: "Quantitatif estimatif" },
  { value: "Quantitatif",          label: "Quantitatif" },
  { value: "Estimatif",            label: "Estimatif" },
  { value: "Forfaitaire",          label: "Forfaitaire" },
  { value: "SurBordereau",         label: "Sur bordereau" },
];

// Mapping vers la valeur numérique de l'enum C# TypeDevis
const TYPE_DEVIS_INT: Record<TypeDevis, number> = {
  Estimatif:            0,
  Quantitatif:          1,
  QuantitatifEstimatif: 2,
  Forfaitaire:          3,
  SurBordereau:         4,
};

// ── Schéma Zod (aligné sur CreateDevisDto) ────────────────────────────────────

const ligneSchema = z.object({
  designation:  z.string().min(2, "Désignation requise"),
  description:  z.string().optional(),
  unite:        z.string().min(1, "Unité requise"),
  quantite:     z.number().min(0.01, "Quantité invalide"),
  prixUnitaire: z.number().min(0, "Prix invalide"),
  tauxRemise:   z.number().min(0).max(100),
});

const schema = z.object({
  objet:               z.string().min(3, "Objet du devis requis"),
  description:         z.string().optional(),
  type:                z.string().min(1) as z.ZodType<TypeDevis>,
  clientId:            z.string().min(1, "Client requis"),
  chantierId:          z.string().optional(),
  delaiValiditeJours:  z.number().int().min(1, "Délai de validité requis"),
  tauxTVA:             z.number().min(0).max(100),
  tauxRemise:          z.number().min(0).max(100),
  delaiExecutionJours: z.number().int().optional().or(z.nan().transform(() => undefined)),
  conditionsPaiement:  z.string().optional(),
  notes:               z.string().optional(),
  conditionsParticulieres: z.string().optional(),
  lignes: z.array(ligneSchema).min(1, "Au moins une ligne requise"),
});

type FormData = z.infer<typeof schema>;

// ── Composant ─────────────────────────────────────────────────────────────────

export default function NouveauDevis() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState<"brouillon" | "envoyer" | null>(null);
  const [clients,   setClients]   = useState<ClientItem[]>([]);
  const [chantiers, setChantiers] = useState<ChantierItem[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [couleur, setCouleur] = useState<CouleurId>("bleu");

  useEffect(() => {
    Promise.all([
      api.get<PagedResult<ClientItem>>("/client?pageSize=200"),
      api.get<PagedResult<{ id: string; code: string; nom: string }>>("/chantier?pageSize=200"),
    ])
      .then(([clientsRes, chantiersRes]) => {
        setClients(clientsRes.items);
        setChantiers(
          chantiersRes.items.map((c) => ({ id: c.id, nom: c.nom, reference: c.code })),
        );
      })
      .catch((e) =>
        setLoadError(e instanceof ApiError ? e.message : "Impossible de charger les données"),
      );
  }, []);

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      type:               "QuantitatifEstimatif",
      delaiValiditeJours: 30,
      tauxTVA:            18,
      tauxRemise:         0,
      lignes: [{ designation: "", unite: "forfait", quantite: 1, prixUnitaire: 0, tauxRemise: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "lignes" });

  const lignes     = watch("lignes");
  const tauxTVA    = watch("tauxTVA");
  const tauxRemise = watch("tauxRemise");

  const totalBrut = lignes.reduce(
    (s, l) => s + (l.quantite || 0) * (l.prixUnitaire || 0) * (1 - (l.tauxRemise || 0) / 100),
    0,
  );
  const totalHT  = totalBrut * (1 - (tauxRemise || 0) / 100);
  const totalTVA = totalHT * ((tauxTVA || 0) / 100);
  const totalTTC = totalHT + totalTVA;
  const fmt = (n: number) => new Intl.NumberFormat("fr-FR").format(Math.round(n));

  const couleurHex = COULEURS_DEVIS.find(c => c.id === couleur)?.hex ?? "#2563EB";

  const buildPayload = (data: FormData, statut: "Brouillon" | "Envoye") => ({
    Objet:                   data.objet,
    Couleur:                 couleurHex,
    Description:             data.description || undefined,
    Type:                    TYPE_DEVIS_INT[data.type],
    DateDevis:               new Date().toISOString(),
    DelaiValiditeJours:      data.delaiValiditeJours,
    TauxTVA:                 data.tauxTVA,
    TauxRemise:              data.tauxRemise,
    DelaiExecutionJours:     data.delaiExecutionJours || undefined,
    ConditionsPaiement:      data.conditionsPaiement || undefined,
    Notes:                   data.notes || undefined,
    ConditionsParticulieres: data.conditionsParticulieres || undefined,
    ClientId:                data.clientId,
    ChantierId:              data.chantierId || undefined,
    Statut:                  statut,
    Lignes: data.lignes.map((l, i) => ({
      Ordre:        i + 1,
      Designation:  l.designation,
      Description:  l.description || undefined,
      Unite:        l.unite,
      Quantite:     l.quantite,
      PrixUnitaire: l.prixUnitaire,
      TauxRemise:   l.tauxRemise,
    })),
  });

  const submit = (statut: "brouillon" | "envoyer") =>
    handleSubmit(async (data: FormData): Promise<void> => {
      setSaving(statut);
      try {
        await api.post<unknown>(
          "/devis",
          buildPayload(data, statut === "envoyer" ? "Envoye" : "Brouillon"),
        );
        toast.success(
          statut === "envoyer"
            ? "Devis créé et envoyé au client !"
            : "Devis enregistré en brouillon.",
        );
        navigate("/devis");
      } catch (err) {
        const msg = err instanceof ApiError ? err.message : "Une erreur est survenue";
        toast.error(msg);
      } finally {
        setSaving(null);
      }
    });

  return (
    <div className="space-y-5 max-w-5xl">
      {/* En-tête */}
      <div className="flex items-center gap-3">
        <Link
          to="/devis"
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800 transition-colors"
        >
          <ArrowLeft size={16} />
        </Link>
        <div>
          <h1 className="text-xl font-semibold text-gray-800 dark:text-white/90">Nouveau devis</h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
            Créez un devis et ajoutez vos lignes de poste
          </p>
        </div>
      </div>

      {loadError && (
        <div className="rounded-lg border border-warning-200 bg-warning-50 px-4 py-3 text-sm text-warning-700 dark:bg-warning-500/10 dark:border-warning-500/30 dark:text-warning-400">
          {loadError}
        </div>
      )}

      {/* Section — Informations */}
      <FormSection title="Informations générales">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field label="Objet du devis *" error={errors.objet?.message}>
              <input
                {...register("objet")}
                placeholder="Ex. Travaux de construction — Résidence Les Baobabs"
                className={inp(!!errors.objet)}
              />
            </Field>
          </div>
          <Field label="Client / Maître d'ouvrage *" error={errors.clientId?.message}>
            <select {...register("clientId")} className={inp(!!errors.clientId)}>
              <option value="">— Sélectionner un client —</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.raisonSociale ?? `${c.prenom ?? ""} ${c.nom ?? ""}`.trim()}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Chantier associé" error={errors.chantierId?.message}>
            <select {...register("chantierId")} className={inp(!!errors.chantierId)}>
              <option value="">— Aucun / Hors chantier —</option>
              {chantiers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.reference} · {c.nom}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Type de devis" error={errors.type?.message}>
            <select {...register("type")} className={inp(!!errors.type)}>
              {TYPE_DEVIS_OPTIONS.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </Field>
          <Field label="Validité (jours) *" error={errors.delaiValiditeJours?.message}>
            <input
              {...register("delaiValiditeJours", { valueAsNumber: true })}
              type="number"
              min="1"
              className={inp(!!errors.delaiValiditeJours)}
            />
          </Field>
          <Field label="Taux TVA (%)" error={errors.tauxTVA?.message}>
            <input
              {...register("tauxTVA", { valueAsNumber: true })}
              type="number"
              min="0"
              max="100"
              step="0.5"
              className={inp(!!errors.tauxTVA)}
            />
          </Field>
          <Field label="Remise globale (%)" error={errors.tauxRemise?.message}>
            <input
              {...register("tauxRemise", { valueAsNumber: true })}
              type="number"
              min="0"
              max="100"
              step="0.5"
              className={inp(!!errors.tauxRemise)}
            />
          </Field>
          <Field label="Délai d'exécution (jours)" error={errors.delaiExecutionJours?.message}>
            <input
              {...register("delaiExecutionJours", { valueAsNumber: true })}
              type="number"
              min="1"
              placeholder="Ex. 90"
              className={inp(!!errors.delaiExecutionJours)}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Description" error={errors.description?.message}>
              <textarea
                {...register("description")}
                rows={2}
                placeholder="Description générale des travaux…"
                className={`${inp(false)} resize-none`}
              />
            </Field>
          </div>
        </div>
      </FormSection>

      {/* Section — Couleur du devis */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Couleur du devis
        </h2>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          {/* Swatches */}
          <div className="flex flex-wrap gap-3">
            {COULEURS_DEVIS.map((c) => (
              <button
                key={c.id}
                type="button"
                title={c.label}
                onClick={() => setCouleur(c.id)}
                className="relative w-9 h-9 rounded-full ring-2 ring-offset-2 transition-transform hover:scale-110 focus:outline-none"
                style={{
                  backgroundColor: c.hex,
                  ringColor: couleur === c.id ? c.hex : "transparent",
                  boxShadow: couleur === c.id ? `0 0 0 2px white, 0 0 0 4px ${c.hex}` : "none",
                }}
              >
                {couleur === c.id && (
                  <Check size={16} className="absolute inset-0 m-auto text-white drop-shadow" />
                )}
              </button>
            ))}
          </div>

          {/* Aperçu du bandeau */}
          <div className="flex-1 min-w-0">
            <p className="mb-2 text-xs font-medium text-gray-400 uppercase tracking-wider">Aperçu de l'en-tête</p>
            <div
              className="rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700"
              style={{ borderTopColor: couleurHex, borderTopWidth: 4 }}
            >
              <div
                className="px-5 py-4 flex items-center justify-between"
                style={{ background: `linear-gradient(135deg, ${couleurHex}18 0%, ${couleurHex}08 100%)` }}
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest" style={{ color: couleurHex }}>
                    DEVIS N° DEV-2026-XXX
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-gray-800 dark:text-white/90 truncate">
                    {watch("objet") || "Objet du devis…"}
                  </p>
                </div>
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-white shadow-md flex-shrink-0"
                  style={{ backgroundColor: couleurHex }}
                >
                  TB
                </div>
              </div>
              <div className="flex gap-4 px-5 py-2.5 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
                {[
                  { label: "Total TTC", value: `${fmt(totalTTC)} FCFA` },
                  { label: "TVA",       value: `${watch("tauxTVA") || 0}%` },
                  { label: "Validité",  value: `${watch("delaiValiditeJours") || 30} j` },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">{item.label}</p>
                    <p className="text-xs font-bold" style={{ color: couleurHex }}>{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section — Lignes de poste */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800 sm:px-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Lignes de poste
          </h2>
          <button
            type="button"
            onClick={() =>
              append({ designation: "", unite: "forfait", quantite: 1, prixUnitaire: 0, tauxRemise: 0 })
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-50 dark:bg-brand-500/10 px-3 py-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:bg-brand-100 dark:hover:bg-brand-500/20 transition-colors"
          >
            <Plus size={13} /> Ajouter une ligne
          </button>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-white/[0.01]">
                <th className="px-5 py-2.5 text-left   text-xs font-semibold uppercase tracking-wider text-gray-400 sm:px-6">Désignation *</th>
                <th className="px-2 py-2.5 w-24 text-center text-xs font-semibold uppercase tracking-wider text-gray-400">Unité</th>
                <th className="px-2 py-2.5 w-24 text-right  text-xs font-semibold uppercase tracking-wider text-gray-400">Qté *</th>
                <th className="px-2 py-2.5 w-36 text-right  text-xs font-semibold uppercase tracking-wider text-gray-400">P.U. HT (FCFA) *</th>
                <th className="px-2 py-2.5 w-20 text-right  text-xs font-semibold uppercase tracking-wider text-gray-400">Rem. %</th>
                <th className="px-2 py-2.5 w-36 text-right  text-xs font-semibold uppercase tracking-wider text-gray-400">Total HT</th>
                <th className="px-3 py-2.5 w-10" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {fields.map((field, index) => {
                const qte = lignes[index]?.quantite     || 0;
                const pu  = lignes[index]?.prixUnitaire || 0;
                const rem = lignes[index]?.tauxRemise   || 0;
                const tot = qte * pu * (1 - rem / 100);
                const errs = errors.lignes?.[index];
                return (
                  <tr key={field.id}>
                    <td className="px-5 py-2.5 sm:px-6">
                      <input
                        {...register(`lignes.${index}.designation`)}
                        placeholder="Ex. Terrassement général"
                        className={inp(!!errs?.designation, "text-xs")}
                      />
                      {errs?.designation && (
                        <p className="mt-0.5 text-xs text-error-500">{errs.designation.message}</p>
                      )}
                    </td>
                    <td className="px-2 py-2.5">
                      <select
                        {...register(`lignes.${index}.unite`)}
                        className={inp(false, "text-xs text-center")}
                      >
                        {UNITES_BTP.map((u) => <option key={u} value={u}>{u}</option>)}
                      </select>
                    </td>
                    <td className="px-2 py-2.5">
                      <input
                        {...register(`lignes.${index}.quantite`, { valueAsNumber: true })}
                        type="number" min="0" step="0.01"
                        className={inp(!!errs?.quantite, "text-xs text-right tabular-nums")}
                      />
                    </td>
                    <td className="px-2 py-2.5">
                      <input
                        {...register(`lignes.${index}.prixUnitaire`, { valueAsNumber: true })}
                        type="number" min="0" step="1000"
                        className={inp(!!errs?.prixUnitaire, "text-xs text-right tabular-nums")}
                      />
                    </td>
                    <td className="px-2 py-2.5">
                      <input
                        {...register(`lignes.${index}.tauxRemise`, { valueAsNumber: true })}
                        type="number" min="0" max="100" step="0.5"
                        className={inp(false, "text-xs text-right tabular-nums")}
                      />
                    </td>
                    <td className="px-2 py-2.5 text-right">
                      <span className="text-sm font-semibold text-gray-800 dark:text-white/90 tabular-nums whitespace-nowrap">
                        {fmt(tot)} FCFA
                      </span>
                    </td>
                    <td className="px-3 py-2.5">
                      <button
                        type="button"
                        onClick={() => remove(index)}
                        disabled={fields.length === 1}
                        className="p-1.5 rounded-md text-gray-400 hover:text-error-500 hover:bg-error-50 dark:hover:bg-error-500/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {errors.lignes && typeof errors.lignes.message === "string" && (
          <p className="px-5 pb-3 text-xs text-error-500 sm:px-6">{errors.lignes.message}</p>
        )}

        {/* Récapitulatif */}
        <div className="border-t border-gray-200 dark:border-gray-700 px-5 py-4 sm:px-6">
          <div className="ml-auto max-w-xs space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Sous-total HT brut</span>
              <span className="font-medium text-gray-800 dark:text-white/90 tabular-nums">{fmt(totalBrut)} FCFA</span>
            </div>
            {(watch("tauxRemise") || 0) > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Remise ({watch("tauxRemise")}%)</span>
                <span className="font-medium text-error-600 tabular-nums">− {fmt(totalBrut - totalHT)} FCFA</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Total HT net</span>
              <span className="font-medium text-gray-800 dark:text-white/90 tabular-nums">{fmt(totalHT)} FCFA</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">TVA ({watch("tauxTVA") || 0}%)</span>
              <span className="font-medium text-gray-800 dark:text-white/90 tabular-nums">{fmt(totalTVA)} FCFA</span>
            </div>
            <div className="flex justify-between border-t border-gray-200 dark:border-gray-700 pt-2">
              <span className="font-semibold text-gray-800 dark:text-white/90">Total TTC</span>
              <span className="text-lg font-bold text-brand-600 dark:text-brand-400 tabular-nums">
                {fmt(totalTTC)} FCFA
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Section — Notes & Conditions */}
      <FormSection title="Notes & conditions">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Conditions de paiement" error={undefined}>
            <textarea
              {...register("conditionsPaiement")}
              rows={3}
              placeholder="Ex. 30% à la commande, solde à réception…"
              className={`${inp(false)} resize-none`}
            />
          </Field>
          <Field label="Notes internes" error={undefined}>
            <textarea
              {...register("notes")}
              rows={3}
              placeholder="Observations, remarques…"
              className={`${inp(false)} resize-none`}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Conditions particulières" error={undefined}>
              <textarea
                {...register("conditionsParticulieres")}
                rows={2}
                placeholder="Clauses spécifiques au marché…"
                className={`${inp(false)} resize-none`}
              />
            </Field>
          </div>
        </div>
      </FormSection>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-1">
        <Link
          to="/devis"
          className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors"
        >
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
          onClick={submit("envoyer")}
          disabled={!!saving}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60 transition-colors"
        >
          {saving === "envoyer" ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
          Envoyer au client
        </button>
      </div>
    </div>
  );
}

// ── Helpers ────────────────────────────────────────────────────────────────────

function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
        {title}
      </h2>
      {children}
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-error-500 dark:text-error-400">{error}</p>}
    </div>
  );
}

function inp(hasError: boolean, extra = "") {
  return [
    "w-full rounded-lg border px-3 py-2 text-sm text-gray-800 bg-white",
    "placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-colors",
    "dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-gray-500",
    hasError
      ? "border-error-300 focus:border-error-400 focus:ring-error-500/10 dark:border-error-500/40"
      : "border-gray-200 focus:border-brand-300 focus:ring-brand-500/10 dark:border-gray-700",
    extra,
  ].join(" ");
}
