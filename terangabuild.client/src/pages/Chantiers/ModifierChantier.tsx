import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { ArrowLeft, Save, Loader2, AlertCircle } from "lucide-react";
import { api, ApiError } from "../../lib/apiClient";
import { REGIONS_SENEGAL, STATUT_CHANTIER_CONFIG, type ChantierDetail, type StatutChantierApi } from "../../types/chantier";

const STATUTS_DISPONIBLES: StatutChantierApi[] = [
  "Planifie", "EnPreparation", "EnCours", "Suspendu", "Termine", "Abandonne",
];

const schema = z.object({
  nom:                   z.string().min(3, "Minimum 3 caractères"),
  statut:                z.string().min(1, "Statut requis"),
  description:           z.string().optional(),
  adresse:               z.string().optional(),
  ville:                 z.string().optional(),
  region:                z.string().optional(),
  budgetPrevisionnel:    z.number({ message: "Montant invalide" }).nonnegative("Doit être positif ou zéro"),
  pourcentageAvancement: z.number().min(0).max(100),
  dateDebutPrevue:       z.string().optional(),
  dateFinPrevue:         z.string().optional(),
  dateFinReelle:         z.string().optional(),
  notes:                 z.string().optional(),
});

type FormData = z.infer<typeof schema>;

function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">{title}</h2>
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

function toDateInput(iso?: string) {
  if (!iso) return "";
  return iso.split("T")[0];
}

export default function ModifierChantier() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [chantier, setChantier] = useState<ChantierDetail | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loadingData, setLoadingData] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (!id) return;
    setLoadingData(true);
    api.get<ChantierDetail>(`/chantier/${id}`)
      .then((data) => {
        setChantier(data);
        reset({
          nom:                   data.nom,
          statut:                data.statut,
          description:           data.description ?? "",
          adresse:               data.adresse ?? "",
          ville:                 data.ville ?? "",
          region:                data.region ?? "",
          budgetPrevisionnel:    Number(data.budgetPrevisionnel),
          pourcentageAvancement: Number(data.pourcentageAvancement),
          dateDebutPrevue:       toDateInput(data.dateDebutPrevue),
          dateFinPrevue:         toDateInput(data.dateFinPrevue),
          dateFinReelle:         toDateInput(data.dateFinReelle),
          notes:                 data.notes ?? "",
        });
      })
      .catch((e) => setLoadError(e instanceof ApiError ? e.message : "Impossible de charger le chantier"))
      .finally(() => setLoadingData(false));
  }, [id, reset]);

  const onSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await api.put(`/chantier/${id}`, {
        nom:                   formData.nom,
        statut:                formData.statut,
        description:           formData.description || null,
        adresse:               formData.adresse || null,
        ville:                 formData.ville || null,
        region:                formData.region || null,
        budgetPrevisionnel:    formData.budgetPrevisionnel,
        pourcentageAvancement: formData.pourcentageAvancement,
        dateDebutPrevue:       formData.dateDebutPrevue || null,
        dateFinPrevue:         formData.dateFinPrevue || null,
        dateFinReelle:         formData.dateFinReelle || null,
        notes:                 formData.notes || null,
      });
      toast.success("Chantier mis à jour avec succès !");
      navigate(`/chantiers/${id}`);
    } catch (e) {
      setSubmitError(e instanceof ApiError ? e.message : "Erreur lors de la mise à jour");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loadingData) {
    return (
      <div className="flex items-center justify-center gap-3 py-24">
        <Loader2 size={24} className="animate-spin text-brand-500" />
        <span className="text-base text-gray-400">Chargement…</span>
      </div>
    );
  }

  if (loadError || !chantier) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <AlertCircle size={48} className="mb-4 text-error-300" />
        <p className="text-base font-medium text-gray-700 dark:text-gray-300">{loadError ?? "Chantier introuvable"}</p>
        <button onClick={() => navigate("/chantiers")} className="mt-4 text-sm font-medium text-brand-500 hover:underline">
          ← Retour à la liste
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          to={`/chantiers/${id}`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800"
        >
          <ArrowLeft size={16} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white/90">Modifier le chantier</h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
            {chantier.code} · {chantier.nom}
          </p>
        </div>
      </div>

      {/* Erreur de soumission */}
      {submitError && (
        <div className="flex items-start gap-3 rounded-xl border border-error-200 bg-error-50 p-4 dark:border-error-500/20 dark:bg-error-500/10">
          <AlertCircle size={18} className="mt-0.5 flex-shrink-0 text-error-500" />
          <p className="text-sm font-medium text-error-700 dark:text-error-400">{submitError}</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Informations générales */}
        <FormSection title="Informations générales">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Field label="Nom du chantier *" error={errors.nom?.message}>
                <input {...register("nom")} placeholder="Résidence Les Baobabs" className={inputCls(!!errors.nom)} />
              </Field>
            </div>
            <Field label="Statut" error={errors.statut?.message}>
              <select {...register("statut")} className={inputCls(!!errors.statut)}>
                {STATUTS_DISPONIBLES.map((s) => (
                  <option key={s} value={s}>{STATUT_CHANTIER_CONFIG[s]?.label ?? s}</option>
                ))}
              </select>
            </Field>
            <Field label="Avancement (%)" error={errors.pourcentageAvancement?.message}>
              <input
                {...register("pourcentageAvancement", { valueAsNumber: true })}
                type="number" min="0" max="100" step="1"
                className={inputCls(!!errors.pourcentageAvancement)}
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Description" error={errors.description?.message}>
                <textarea
                  {...register("description")}
                  rows={3}
                  placeholder="Décrivez brièvement les travaux…"
                  className={`${inputCls(false)} resize-none`}
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="Notes" error={errors.notes?.message}>
                <textarea
                  {...register("notes")}
                  rows={2}
                  placeholder="Notes internes…"
                  className={`${inputCls(false)} resize-none`}
                />
              </Field>
            </div>
          </div>
        </FormSection>

        {/* Localisation */}
        <FormSection title="Localisation">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-3">
              <Field label="Adresse" error={errors.adresse?.message}>
                <input {...register("adresse")} placeholder="Route des Almadies, Lot 47" className={inputCls(!!errors.adresse)} />
              </Field>
            </div>
            <Field label="Ville / Commune" error={errors.ville?.message}>
              <input {...register("ville")} placeholder="Almadies" className={inputCls(!!errors.ville)} />
            </Field>
            <Field label="Région" error={errors.region?.message}>
              <select {...register("region")} className={inputCls(!!errors.region)}>
                <option value="">— Sélectionner —</option>
                {REGIONS_SENEGAL.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </Field>
          </div>
        </FormSection>

        {/* Budget & Planning */}
        <FormSection title="Budget & Planning">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Field label="Budget prévisionnel (FCFA)" error={errors.budgetPrevisionnel?.message}>
              <input
                {...register("budgetPrevisionnel", { valueAsNumber: true })}
                type="number" min="0" step="1000"
                className={inputCls(!!errors.budgetPrevisionnel)}
              />
            </Field>
            <Field label="Date de démarrage" error={errors.dateDebutPrevue?.message}>
              <input {...register("dateDebutPrevue")} type="date" className={inputCls(!!errors.dateDebutPrevue)} />
            </Field>
            <Field label="Date de fin prévue" error={errors.dateFinPrevue?.message}>
              <input {...register("dateFinPrevue")} type="date" className={inputCls(!!errors.dateFinPrevue)} />
            </Field>
            <Field label="Date de fin réelle" error={errors.dateFinReelle?.message}>
              <input {...register("dateFinReelle")} type="date" className={inputCls(!!errors.dateFinReelle)} />
            </Field>
          </div>
        </FormSection>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Link
            to={`/chantiers/${id}`}
            className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
          >
            Annuler
          </Link>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
            Enregistrer les modifications
          </button>
        </div>
      </form>
    </div>
  );
}
