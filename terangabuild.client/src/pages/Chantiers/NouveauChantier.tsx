import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import { REGIONS_SENEGAL } from "../../types/chantier";
import { api, ApiError } from "../../lib/apiClient";
import type { PagedResult } from "../../types/chantier";

// ── Types locaux ───────────────────────────────────────────────────────────────

interface ClientOption { id: string; raisonSociale: string; }

const TYPE_CHANTIER_OPTIONS = [
  { value: "ConstructionNeuve", label: "Construction neuve" },
  { value: "Rehabilitation",    label: "Réhabilitation" },
  { value: "Extension",         label: "Extension" },
  { value: "Demolition",        label: "Démolition" },
  { value: "VRD",               label: "VRD (Voirie & Réseaux)" },
  { value: "GenieCivil",        label: "Génie civil" },
  { value: "Amenagement",       label: "Aménagement" },
  { value: "Maintenance",       label: "Maintenance" },
  { value: "Etanchéite",        label: "Étanchéité" },
] as const;

// ── Schéma de validation ──────────────────────────────────────────────────────

const schema = z
  .object({
    nom:               z.string().min(3, "Minimum 3 caractères"),
    clientId:          z.string().min(1, "Client requis"),
    type:              z.string().min(1, "Type requis"),
    description:       z.string().optional(),
    adresse:           z.string().optional(),
    ville:             z.string().optional(),
    region:            z.string().optional(),
    budgetHT:          z.number({ message: "Montant invalide" }).positive("Le budget doit être positif"),
    dateDebut:         z.string().min(1, "Date de démarrage requise"),
    dateFinPrevue:     z.string().min(1, "Date de fin prévue requise"),
  })
  .refine(
    (d) => !d.dateFinPrevue || !d.dateDebut || d.dateFinPrevue >= d.dateDebut,
    { message: "La date de fin doit être après le début", path: ["dateFinPrevue"] }
  );

type FormData = z.infer<typeof schema>;

// ── Composant ─────────────────────────────────────────────────────────────────

export default function NouveauChantier() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [clients, setClients] = useState<ClientOption[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    api.get<PagedResult<ClientOption>>("/client?pageSize=200")
      .then((res) => setClients(res.items))
      .catch(() => setLoadError("Impossible de charger la liste des clients"));
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { region: "Dakar", type: "ConstructionNeuve" },
  });

  const onSubmit = handleSubmit(async (data: FormData): Promise<void> => {
    setIsSubmitting(true);
    try {
      await api.post("/chantier", {
        Nom:               data.nom,
        ClientId:          data.clientId,
        Type:              data.type,
        Description:       data.description    || undefined,
        Adresse:           data.adresse        || undefined,
        Ville:             data.ville          || undefined,
        Region:            data.region         || undefined,
        BudgetPrevisionnel: data.budgetHT,
        DateDebutPrevue:   data.dateDebut      ? new Date(data.dateDebut).toISOString()   : undefined,
        DateFinPrevue:     data.dateFinPrevue  ? new Date(data.dateFinPrevue).toISOString() : undefined,
        Priorite:          "Normale",
      });
      toast.success("Chantier créé avec succès !");
      navigate("/chantiers");
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Erreur lors de la création du chantier";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <div className="space-y-6 max-w-4xl">
      {/* En-tête */}
      <div className="flex items-center gap-3">
        <Link
          to="/chantiers"
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800 transition-colors"
        >
          <ArrowLeft size={16} />
        </Link>
        <div>
          <h1 className="text-xl font-semibold text-gray-800 dark:text-white/90">Nouveau chantier</h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
            Remplissez les informations pour créer un nouveau chantier
          </p>
        </div>
      </div>

      {loadError && (
        <div className="rounded-lg border border-warning-200 bg-warning-50 px-4 py-3 text-sm text-warning-700 dark:bg-warning-500/10 dark:border-warning-500/30 dark:text-warning-400">
          {loadError}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-5">
        {/* Section — Informations générales */}
        <FormSection title="Informations générales">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Field label="Nom du chantier *" error={errors.nom?.message}>
                <input
                  {...register("nom")}
                  placeholder="Ex. Résidence Les Baobabs Phase 3"
                  className={inputCls(!!errors.nom)}
                />
              </Field>
            </div>
            <Field label="Client / Maître d'ouvrage *" error={errors.clientId?.message}>
              <select {...register("clientId")} className={inputCls(!!errors.clientId)}>
                <option value="">— Sélectionner un client —</option>
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>{c.raisonSociale}</option>
                ))}
              </select>
            </Field>
            <Field label="Type de chantier *" error={errors.type?.message}>
              <select {...register("type")} className={inputCls(!!errors.type)}>
                {TYPE_CHANTIER_OPTIONS.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </Field>
            <div className="sm:col-span-2">
              <Field label="Description" error={errors.description?.message}>
                <textarea
                  {...register("description")}
                  rows={3}
                  placeholder="Décrivez brièvement les travaux à réaliser…"
                  className={`${inputCls(false)} resize-none`}
                />
              </Field>
            </div>
          </div>
        </FormSection>

        {/* Section — Localisation */}
        <FormSection title="Localisation">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-3">
              <Field label="Adresse" error={errors.adresse?.message}>
                <input
                  {...register("adresse")}
                  placeholder="Ex. Route des Almadies, Lot 47"
                  className={inputCls(!!errors.adresse)}
                />
              </Field>
            </div>
            <Field label="Ville / Commune" error={errors.ville?.message}>
              <input
                {...register("ville")}
                placeholder="Ex. Almadies"
                className={inputCls(!!errors.ville)}
              />
            </Field>
            <Field label="Région" error={errors.region?.message}>
              <select {...register("region")} className={inputCls(!!errors.region)}>
                <option value="">— Sélectionner —</option>
                {REGIONS_SENEGAL.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </Field>
          </div>
        </FormSection>

        {/* Section — Budget & Planning */}
        <FormSection title="Budget & Planning">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Field label="Budget HT (FCFA) *" error={errors.budgetHT?.message}>
              <input
                {...register("budgetHT", { valueAsNumber: true })}
                type="number"
                min="0"
                step="1000"
                placeholder="Ex. 185000000"
                className={inputCls(!!errors.budgetHT)}
              />
            </Field>
            <Field label="Date de démarrage *" error={errors.dateDebut?.message}>
              <input
                {...register("dateDebut")}
                type="date"
                className={inputCls(!!errors.dateDebut)}
              />
            </Field>
            <Field label="Date de fin prévue *" error={errors.dateFinPrevue?.message}>
              <input
                {...register("dateFinPrevue")}
                type="date"
                className={inputCls(!!errors.dateFinPrevue)}
              />
            </Field>
          </div>
        </FormSection>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Link
            to="/chantiers"
            className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors"
          >
            Annuler
          </Link>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <Save size={15} />
            )}
            Enregistrer le chantier
          </button>
        </div>
      </form>
    </div>
  );
}

// ── Sous-composants locaux ─────────────────────────────────────────────────────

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
      <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-error-500 dark:text-error-400">{error}</p>}
    </div>
  );
}

function inputCls(hasError: boolean) {
  return [
    "w-full rounded-lg border px-3.5 py-2.5 text-sm text-gray-800 bg-white",
    "placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-colors",
    "dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-gray-500",
    hasError
      ? "border-error-300 focus:border-error-400 focus:ring-error-500/10 dark:border-error-500/40"
      : "border-gray-200 focus:border-brand-300 focus:ring-brand-500/10 dark:border-gray-700 dark:focus:border-brand-500/40",
  ].join(" ");
}
