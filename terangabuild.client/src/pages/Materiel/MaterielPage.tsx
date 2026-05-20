import { useState, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import {
  Wrench, Truck, AlertTriangle, XCircle, Plus, Search, Filter,
  ChevronDown, Calendar, Tag, Edit3, Trash2, Loader2, AlertCircle,
} from "lucide-react";
import {
  STATUT_EQUIPEMENT_CONFIG,
  TYPE_EQUIPEMENT_OPTIONS,
  type EquipementApi,
} from "../../types/materiel";
import { api, ApiError } from "../../lib/apiClient";
import type { PagedResult } from "../../types/chantier";
import { SlideOver } from "../../components/ui/SlideOver";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";

// ─── Helpers ──────────────────────────────────────────────────────────────────
const PROPRIETAIRE_OPTIONS = [
  { value: "Propre",               label: "Propriété propre" },
  { value: "Loue",                 label: "Loué" },
  { value: "PreteMisADisposition", label: "Mis à disposition" },
];

// ─── Schema ───────────────────────────────────────────────────────────────────
const schema = z.object({
  designation:           z.string().min(2, "Désignation requise"),
  type:                  z.string().min(1, "Type requis"),
  proprietaire:          z.string().default("Propre"),
  statut:                z.string().optional(),
  marque:                z.string().optional(),
  modele:                z.string().optional(),
  immatriculation:       z.string().optional(),
  anneeAcquisition:      z.number().int().min(1950).max(2030).optional().or(z.nan().transform(() => undefined)),
  valeurAcquisition:     z.number().min(0).optional().or(z.nan().transform(() => undefined)),
  dateProchaineRevision: z.string().optional(),
  notes:                 z.string().optional(),
});

type EquipementForm = z.infer<typeof schema>;

// ─── Field helper ─────────────────────────────────────────────────────────────
function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-error-500">{error}</p>}
    </div>
  );
}

const inputCls = (err?: string) =>
  `w-full rounded-xl border ${err ? "border-error-400" : "border-gray-200 dark:border-gray-700"} bg-white dark:bg-gray-800 px-3.5 py-2.5 text-sm text-gray-700 dark:text-gray-200 placeholder-gray-400 focus:border-brand-400 focus:outline-none transition-colors`;

// ─── Form ─────────────────────────────────────────────────────────────────────
function EquipementFormContent({ defaultValues, isEdit, onSave, onCancel }: {
  defaultValues?: Partial<EquipementForm>;
  isEdit?: boolean;
  onSave: (data: EquipementForm) => Promise<void>;
  onCancel: () => void;
}) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<EquipementForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      type:         "Pelle",
      proprietaire: "Propre",
      statut:       "Disponible",
      ...defaultValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSave)} className="space-y-4" noValidate>
      <Field label="Désignation *" error={errors.designation?.message}>
        <input
          {...register("designation")}
          placeholder="Pelle hydraulique 20T"
          className={inputCls(errors.designation?.message)}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Type *" error={errors.type?.message}>
          <select {...register("type")} className={inputCls(errors.type?.message)}>
            {TYPE_EQUIPEMENT_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </Field>
        <Field label="Propriétaire" error={errors.proprietaire?.message}>
          <select {...register("proprietaire")} className={inputCls()}>
            {PROPRIETAIRE_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </Field>
      </div>

      {isEdit && (
        <Field label="Statut" error={errors.statut?.message}>
          <select {...register("statut")} className={inputCls()}>
            {Object.entries(STATUT_EQUIPEMENT_CONFIG).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </Field>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Marque" error={errors.marque?.message}>
          <input {...register("marque")} placeholder="CAT, IVECO…" className={inputCls()} />
        </Field>
        <Field label="Modèle" error={errors.modele?.message}>
          <input {...register("modele")} placeholder="320 GC" className={inputCls()} />
        </Field>
        <Field label="Immatriculation" error={errors.immatriculation?.message}>
          <input {...register("immatriculation")} placeholder="DK-1234-AB" className={inputCls()} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Année d'acquisition" error={errors.anneeAcquisition?.message}>
          <input
            type="number"
            {...register("anneeAcquisition", { valueAsNumber: true })}
            placeholder="2022"
            min={1950}
            max={2030}
            className={inputCls(errors.anneeAcquisition?.message)}
          />
        </Field>
        <Field label="Valeur d'acquisition (FCFA)" error={errors.valeurAcquisition?.message}>
          <input
            type="number"
            {...register("valeurAcquisition", { valueAsNumber: true })}
            min={0}
            placeholder="0"
            className={inputCls(errors.valeurAcquisition?.message)}
          />
        </Field>
      </div>

      <Field label="Prochaine révision" error={errors.dateProchaineRevision?.message}>
        <input type="date" {...register("dateProchaineRevision")} className={inputCls()} />
      </Field>

      <Field label="Notes" error={errors.notes?.message}>
        <textarea
          {...register("notes")}
          rows={3}
          placeholder="Observations, état général…"
          className={`${inputCls()} resize-none`}
        />
      </Field>

      <div className="flex items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
        >
          Annuler
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60 transition-colors"
        >
          {isSubmitting && <Loader2 size={14} className="animate-spin" />}
          Enregistrer
        </button>
      </div>
    </form>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
function EquipementCard({ equipement, onEdit, onDelete }: {
  equipement: EquipementApi;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const cfg = STATUT_EQUIPEMENT_CONFIG[equipement.statut] ?? {
    label: equipement.statut,
    className: "bg-gray-100 text-gray-600",
    dot: "bg-gray-400",
  };
  const typeLabel = TYPE_EQUIPEMENT_OPTIONS.find(o => o.value === equipement.type)?.label ?? equipement.type;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="inline-flex rounded-lg bg-brand-50 dark:bg-brand-500/10 px-2 py-0.5 text-xs font-semibold text-brand-600 dark:text-brand-400 font-mono">
              {equipement.code}
            </span>
            {equipement.maintenanceUrgente && (
              <span className="inline-flex items-center gap-1 rounded-full bg-error-50 px-2 py-0.5 text-xs font-semibold text-error-600 dark:bg-error-500/10 dark:text-error-400">
                <AlertTriangle size={10} />Urgent
              </span>
            )}
          </div>
          <p className="text-sm font-semibold text-gray-900 dark:text-white leading-tight">
            {equipement.designation}
          </p>
          {equipement.marque && (
            <p className="text-xs text-gray-400 mt-0.5">{equipement.marque}</p>
          )}
        </div>

        {/* Action buttons — always visible */}
        <div className="flex items-center gap-1 ml-2 shrink-0">
          <button
            onClick={onEdit}
            className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-brand-50 text-brand-600 hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-400 dark:hover:bg-brand-500/20 transition-colors"
            title="Modifier"
          >
            <Edit3 size={14} />
          </button>
          <button
            onClick={onDelete}
            className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-error-50 text-error-500 hover:bg-error-100 dark:bg-error-500/10 dark:text-error-400 dark:hover:bg-error-500/20 transition-colors"
            title="Supprimer"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Status badge */}
      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${cfg.className}`}>
        <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
        {cfg.label}
      </span>

      {/* Details */}
      <div className="mt-3 space-y-1.5 text-xs text-gray-500 dark:text-gray-400">
        <div className="flex items-center gap-1.5">
          <Tag size={11} className="shrink-0" />
          {typeLabel}
        </div>
        {equipement.immatriculation && (
          <div className="flex items-center gap-1.5">
            <Truck size={11} className="shrink-0" />
            {equipement.immatriculation}
          </div>
        )}
        {equipement.dateProchaineRevision && (
          <div className={`flex items-center gap-1.5 ${equipement.maintenanceUrgente ? "text-error-500 font-semibold" : ""}`}>
            <Calendar size={11} className="shrink-0" />
            Révision : {new Date(equipement.dateProchaineRevision).toLocaleDateString("fr-FR")}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function MaterielPage() {
  const [search, setSearch]           = useState("");
  const [filterStatut, setFilterStatut] = useState("");
  const [filterType, setFilterType]   = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const [equipements, setEquipements] = useState<EquipementApi[]>([]);
  const [loading, setLoading]         = useState(true);
  const [loadError, setLoadError]     = useState<string | null>(null);

  const [slide, setSlide]     = useState<{ open: boolean; edit?: EquipementApi }>({ open: false });
  const [confirm, setConfirm] = useState<{ open: boolean; id?: string; label?: string }>({ open: false });
  const [deleting, setDeleting] = useState(false);

  // ─── Fetch ────────────────────────────────────────────────────────────────
  const fetchEquipements = () => {
    setLoading(true);
    setLoadError(null);
    api.get<PagedResult<EquipementApi>>("/equipement?pageSize=200")
      .then(res => setEquipements(res.items))
      .catch(e => setLoadError(e instanceof ApiError ? e.message : "Impossible de charger le parc matériel"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchEquipements(); }, []);

  // ─── Stats ────────────────────────────────────────────────────────────────
  const counts = useMemo(() => ({
    disponible:  equipements.filter(e => e.statut === "Disponible").length,
    en_service:  equipements.filter(e => e.statut === "EnUtilisation" || e.statut === "EnLocation").length,
    maintenance: equipements.filter(e => e.statut === "EnMaintenance" || e.statut === "EnPanne").length,
    hors_service:equipements.filter(e => e.statut === "HorsService").length,
  }), [equipements]);

  // ─── Filter ───────────────────────────────────────────────────────────────
  const filtered = useMemo(() => equipements.filter(e => {
    const q = search.toLowerCase();
    const matchQ = !q
      || e.designation.toLowerCase().includes(q)
      || e.code.toLowerCase().includes(q)
      || (e.marque ?? "").toLowerCase().includes(q)
      || (e.immatriculation ?? "").toLowerCase().includes(q);
    return matchQ && (!filterStatut || e.statut === filterStatut) && (!filterType || e.type === filterType);
  }), [equipements, search, filterStatut, filterType]);

  // ─── Save (create / update) ───────────────────────────────────────────────
  const handleSave = async (data: EquipementForm) => {
    try {
      if (slide.edit) {
        await api.put(`/equipement/${slide.edit.id}`, {
          Designation:           data.designation,
          Type:                  data.type,
          Statut:                data.statut || undefined,
          Marque:                data.marque || undefined,
          Modele:                data.modele || undefined,
          Immatriculation:       data.immatriculation || undefined,
          DateProchaineRevision: data.dateProchaineRevision || undefined,
          Notes:                 data.notes || undefined,
        });
        toast.success("Équipement mis à jour");
      } else {
        await api.post("/equipement", {
          Designation:           data.designation,
          Type:                  data.type,
          Proprietaire:          data.proprietaire,
          Marque:                data.marque || undefined,
          Modele:                data.modele || undefined,
          Immatriculation:       data.immatriculation || undefined,
          AnneeAcquisition:      !isNaN(data.anneeAcquisition as number) ? data.anneeAcquisition : undefined,
          ValeurAcquisition:     !isNaN(data.valeurAcquisition as number) ? data.valeurAcquisition : undefined,
          DateProchaineRevision: data.dateProchaineRevision || undefined,
          Notes:                 data.notes || undefined,
        });
        toast.success("Équipement ajouté");
      }
      setSlide({ open: false });
      fetchEquipements();
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Une erreur est survenue");
      throw e; // keep form open / isSubmitting false
    }
  };

  // ─── Delete ───────────────────────────────────────────────────────────────
  const handleDelete = async () => {
    if (!confirm.id) return;
    setDeleting(true);
    try {
      await api.delete(`/equipement/${confirm.id}`);
      toast.success("Équipement supprimé");
      setConfirm({ open: false });
      fetchEquipements();
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Impossible de supprimer l'équipement");
    } finally {
      setDeleting(false);
    }
  };

  // ─── Map API item → form defaults (for edit) ──────────────────────────────
  const toForm = (e: EquipementApi): Partial<EquipementForm> => ({
    designation:           e.designation,
    type:                  e.type,
    statut:                e.statut,
    proprietaire:          e.proprietaire,
    marque:                e.marque,
    immatriculation:       e.immatriculation,
    dateProchaineRevision: e.dateProchaineRevision
      ? e.dateProchaineRevision.split("T")[0]
      : undefined,
  });

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Parc Matériel</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Inventaire &amp; suivi des équipements · {equipements.length} enregistrement(s)
          </p>
        </div>
        <button
          onClick={() => setSlide({ open: true })}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 transition-colors"
        >
          <Plus size={16} />Ajouter équipement
        </button>
      </div>

      {/* Error banner */}
      {loadError && (
        <div className="flex items-center gap-3 rounded-xl border border-error-200 bg-error-50 px-4 py-3 dark:border-error-500/20 dark:bg-error-500/10">
          <AlertCircle size={18} className="shrink-0 text-error-500" />
          <p className="text-sm text-error-700 dark:text-error-400">{loadError}</p>
          <button
            onClick={fetchEquipements}
            className="ml-auto text-xs font-medium text-error-600 underline hover:no-underline"
          >
            Réessayer
          </button>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Disponible",   value: counts.disponible,   dot: "bg-success-500", icon: <Wrench size={20} className="text-success-600" />,       color: "bg-success-50 dark:bg-success-500/10" },
          { label: "En service",   value: counts.en_service,   dot: "bg-brand-500",   icon: <Truck size={20} className="text-brand-600" />,           color: "bg-brand-50 dark:bg-brand-500/10" },
          { label: "Maintenance",  value: counts.maintenance,  dot: "bg-warning-400", icon: <AlertTriangle size={20} className="text-warning-600" />,  color: "bg-warning-50 dark:bg-warning-500/10" },
          { label: "Hors service", value: counts.hors_service, dot: "bg-error-500",   icon: <XCircle size={20} className="text-error-600" />,         color: "bg-error-50 dark:bg-error-500/10" },
        ].map(s => (
          <div key={s.label} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{s.label}</p>
                <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">
                  {loading
                    ? <span className="inline-block h-7 w-8 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
                    : s.value}
                </p>
              </div>
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.color}`}>
                {s.icon}
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${s.dot}`} />
              <span className="text-xs text-gray-400">{s.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-xs">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Code, désignation, marque…"
            className="w-full rounded-xl border border-gray-200 bg-white py-2 pl-9 pr-3 text-sm text-gray-700 placeholder-gray-400 focus:border-brand-400 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
          />
        </div>

        <button
          onClick={() => setShowFilters(v => !v)}
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
        >
          <Filter size={14} />Filtres
          <ChevronDown size={12} className={`transition-transform ${showFilters ? "rotate-180" : ""}`} />
        </button>

        {showFilters && (
          <>
            <select
              value={filterStatut}
              onChange={e => setFilterStatut(e.target.value)}
              className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 focus:outline-none"
            >
              <option value="">Tous statuts</option>
              {Object.entries(STATUT_EQUIPEMENT_CONFIG).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>

            <select
              value={filterType}
              onChange={e => setFilterType(e.target.value)}
              className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 focus:outline-none"
            >
              <option value="">Tous types</option>
              {TYPE_EQUIPEMENT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </>
        )}

        <p className="text-xs text-gray-400 sm:ml-auto">{filtered.length} équipement(s)</p>
      </div>

      {/* Loading spinner */}
      {loading && (
        <div className="flex items-center justify-center py-20">
          <Loader2 size={32} className="animate-spin text-brand-500" />
        </div>
      )}

      {/* Equipment grid */}
      {!loading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map(e => (
            <EquipementCard
              key={e.id}
              equipement={e}
              onEdit={() => setSlide({ open: true, edit: e })}
              onDelete={() => setConfirm({ open: true, id: e.id, label: e.designation })}
            />
          ))}
          {filtered.length === 0 && !loadError && (
            <div className="col-span-full py-20 text-center text-sm text-gray-400">
              Aucun équipement trouvé
            </div>
          )}
        </div>
      )}

      {/* SlideOver */}
      <SlideOver
        isOpen={slide.open}
        onClose={() => setSlide({ open: false })}
        title={slide.edit ? "Modifier l'équipement" : "Nouvel équipement"}
        subtitle={slide.edit ? slide.edit.code : "Renseignez les informations de l'équipement"}
      >
        {slide.open && (
          <EquipementFormContent
            key={slide.edit?.id ?? "new"}
            isEdit={!!slide.edit}
            defaultValues={slide.edit ? toForm(slide.edit) : undefined}
            onSave={handleSave}
            onCancel={() => setSlide({ open: false })}
          />
        )}
      </SlideOver>

      {/* Confirm delete */}
      <ConfirmDialog
        isOpen={confirm.open}
        onClose={() => setConfirm({ open: false })}
        onConfirm={handleDelete}
        loading={deleting}
        title="Supprimer l'équipement"
        message={`Êtes-vous sûr de vouloir supprimer "${confirm.label}" ? Cette action est irréversible.`}
        confirmLabel="Supprimer"
      />
    </div>
  );
}
