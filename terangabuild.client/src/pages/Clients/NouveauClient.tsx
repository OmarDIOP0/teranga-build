import type { ReactNode } from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import type { TypeClient } from "../../types/client";
import { api, ApiError } from "../../lib/apiClient";

const TYPE_OPTIONS: { value: TypeClient; label: string }[] = [
  { value: "Particulier",    label: "Particulier" },
  { value: "Entreprise",     label: "Entreprise" },
  { value: "Administration", label: "Administration" },
];

const schema = z.object({
  type:          z.enum(["Particulier", "Entreprise", "Administration"]),
  nom:           z.string().min(2, "Nom requis"),
  prenom:        z.string().optional(),
  raisonSociale: z.string().optional(),
  email:         z.string().email("Email invalide").optional().or(z.literal("")),
  telephone:     z.string().optional(),
  adresse:       z.string().optional(),
  ville:         z.string().optional(),
  ninea:         z.string().optional(),
  rc:            z.string().optional(),
  notes:         z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function NouveauClient() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { type: "Particulier" },
  });

  const type = watch("type");

  const onSubmit = handleSubmit(async (data: FormData) => {
    setSaving(true);
    try {
      // Construction du payload selon le type
      const raisonSociale =
        data.type === "Particulier"
          ? [data.prenom, data.nom].filter(Boolean).join(" ")
          : (data.raisonSociale ?? data.nom);

      const payload = {
        RaisonSociale:  raisonSociale,
        TypeClient:     data.type,
        NINEA:          data.ninea     || undefined,
        Adresse:        data.adresse   || undefined,
        Ville:          data.ville     || undefined,
        Telephone:      data.telephone || undefined,
        Email:          data.email     || undefined,
        ContactNom:     data.nom       || undefined,
        ContactPrenom:  data.prenom    || undefined,
        Notes:          data.notes     || undefined,
      };

      await api.post("/client", payload);
      toast.success("Client créé avec succès");
      navigate("/clients");
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Erreur lors de la création du client";
      toast.error(message);
    } finally {
      setSaving(false);
    }
  });

  return (
    <div className="space-y-5 max-w-3xl">
      {/* En-tête */}
      <div className="flex items-center gap-3">
        <Link
          to="/clients"
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800 transition-colors"
        >
          <ArrowLeft size={16} />
        </Link>
        <div>
          <h1 className="text-xl font-semibold text-gray-800 dark:text-white/90">Nouveau client</h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">Renseignez les informations du client</p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        {/* Type */}
        <FormSection title="Type de client">
          <div className="flex flex-wrap gap-3">
            {TYPE_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                className={`flex items-center gap-2.5 cursor-pointer rounded-xl border-2 px-4 py-3 text-sm font-medium transition-colors ${
                  type === opt.value
                    ? "border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400"
                    : "border-gray-200 text-gray-600 hover:border-gray-300 dark:border-gray-700 dark:text-gray-400"
                }`}
              >
                <input {...register("type")} type="radio" value={opt.value} className="hidden" />
                {opt.label}
              </label>
            ))}
          </div>
        </FormSection>

        {/* Identité */}
        <FormSection title="Identité">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {(type === "Entreprise" || type === "Administration") && (
              <div className="sm:col-span-2">
                <Field label="Raison sociale *" error={errors.raisonSociale?.message}>
                  <input
                    {...register("raisonSociale")}
                    placeholder="Ex. Groupe Mansour BTP"
                    className={inp(!!errors.raisonSociale)}
                  />
                </Field>
              </div>
            )}
            <Field label={type === "Particulier" ? "Nom *" : "Nom du responsable *"} error={errors.nom?.message}>
              <input {...register("nom")} placeholder="Diallo" className={inp(!!errors.nom)} />
            </Field>
            <Field label="Prénom" error={errors.prenom?.message}>
              <input {...register("prenom")} placeholder="Aminata" className={inp(false)} />
            </Field>
          </div>
        </FormSection>

        {/* Contact */}
        <FormSection title="Contact">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Email" error={errors.email?.message}>
              <input
                {...register("email")}
                type="email"
                placeholder="contact@exemple.sn"
                className={inp(!!errors.email)}
              />
            </Field>
            <Field label="Téléphone" error={errors.telephone?.message}>
              <input
                {...register("telephone")}
                placeholder="+221 77 000 00 00"
                className={inp(false)}
              />
            </Field>
            <Field label="Adresse" error={errors.adresse?.message}>
              <input {...register("adresse")} placeholder="Rue 10, Plateau" className={inp(false)} />
            </Field>
            <Field label="Ville" error={errors.ville?.message}>
              <input {...register("ville")} placeholder="Dakar" className={inp(false)} />
            </Field>
          </div>
        </FormSection>

        {/* Informations légales (Entreprise / Admin) */}
        {(type === "Entreprise" || type === "Administration") && (
          <FormSection title="Informations légales">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="NINEA" error={undefined}>
                <input
                  {...register("ninea")}
                  placeholder="000 000 000 2A1"
                  className={inp(false)}
                />
              </Field>
              <Field label="Registre du Commerce" error={undefined}>
                <input
                  {...register("rc")}
                  placeholder="SN DKR 2020 B 123"
                  className={inp(false)}
                />
              </Field>
            </div>
          </FormSection>
        )}

        {/* Notes */}
        <FormSection title="Notes internes">
          <Field label="" error={undefined}>
            <textarea
              {...register("notes")}
              rows={3}
              placeholder="Observations, remarques sur ce client…"
              className={`${inp(false)} resize-none`}
            />
          </Field>
        </FormSection>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-1">
          <Link
            to="/clients"
            className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 transition-colors"
          >
            Annuler
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60 transition-colors"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            Enregistrer le client
          </button>
        </div>
      </form>
    </div>
  );
}

function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6">
      {title && (
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          {title}
        </h2>
      )}
      {children}
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      {label && <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>}
      {children}
      {error && <p className="mt-1 text-xs text-error-500 dark:text-error-400">{error}</p>}
    </div>
  );
}

function inp(hasError: boolean) {
  return [
    "w-full rounded-lg border px-3 py-2 text-sm text-gray-800 bg-white",
    "placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-colors",
    "dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-gray-500",
    hasError
      ? "border-error-300 focus:border-error-400 focus:ring-error-500/10 dark:border-error-500/40"
      : "border-gray-200 focus:border-brand-300 focus:ring-brand-500/10 dark:border-gray-700",
  ].join(" ");
}
