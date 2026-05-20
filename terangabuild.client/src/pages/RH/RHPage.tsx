import { useState, useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import {
  Users, TrendingUp, FileText, UserCheck, Plus, Search, Filter,
  ChevronDown, Phone, Building2, Edit3, Trash2, Loader2, AlertCircle
} from "lucide-react";
import {
  avatarColor, STATUT_EMPLOYE_CONFIG, TYPE_CONTRAT_API_LABEL,
  type EmployeApi,
} from "../../types/rh";
import { api, ApiError } from "../../lib/apiClient";
import type { PagedResult } from "../../types/chantier";
import { SlideOver } from "../../components/ui/SlideOver";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";

const fmt = (n: number) =>
  new Intl.NumberFormat("fr-SN", { style: "currency", currency: "XOF", maximumFractionDigits: 0 }).format(n);

// ─── Schema ───────────────────────────────────────────────────────────────────
const POSTES = ["Direction","Administratif","Conducteur de travaux","Chef de chantier","Chef d'équipe","Technicien","Ouvrier","Manœuvre","Autre"] as const;
const CATEGORIES = ["Cadre","AgentMaitrise","Employe","Ouvrier","Manoeuvre","Apprenti"] as const;
const TYPES_CONTRAT = ["CDI","CDD","Journalier","Stage","Interim","Prestation","Apprentissage"] as const;

const schema = z.object({
  prenom:         z.string().min(2, "Prénom requis"),
  nom:            z.string().min(2, "Nom requis"),
  poste:          z.string().min(1, "Poste requis"),
  categorie:      z.enum(CATEGORIES),
  typeContrat:    z.enum(TYPES_CONTRAT),
  salaireBase:    z.number({ message: "Salaire invalide" }).min(0),
  dateEmbauche:   z.string().min(1, "Date requise"),
  dateFinContrat: z.string().optional(),
  telephone:      z.string().min(8, "Téléphone requis"),
  email:          z.string().email("Email invalide").optional().or(z.literal("")),
  adresse:        z.string().optional(),
  numeroCNI:      z.string().optional(),
});

type EmployeForm = z.infer<typeof schema>;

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

// ─── Employe Form ─────────────────────────────────────────────────────────────
function EmployeFormContent({ defaultValues, chantiers, onSave, onCancel }: {
  defaultValues?: Partial<EmployeForm>;
  chantiers: { id: string; nom: string }[];
  onSave: (data: EmployeForm) => Promise<void>;
  onCancel: () => void;
}) {
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<EmployeForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      poste: "Ouvrier",
      categorie: "Ouvrier",
      typeContrat: "CDI",
      salaireBase: 0,
      ...defaultValues,
    },
  });

  const typeContrat = watch("typeContrat");
  const needsFin = typeContrat === "CDD" || typeContrat === "Stage" || typeContrat === "Prestation" || typeContrat === "Interim";

  return (
    <form onSubmit={handleSubmit(onSave)} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Prénom *" error={errors.prenom?.message}>
          <input {...register("prenom")} placeholder="Aliou" className={inputCls(errors.prenom?.message)} />
        </Field>
        <Field label="Nom *" error={errors.nom?.message}>
          <input {...register("nom")} placeholder="Diop" className={inputCls(errors.nom?.message)} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Poste / Fonction *" error={errors.poste?.message}>
          <select {...register("poste")} className={inputCls(errors.poste?.message)}>
            {POSTES.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </Field>
        <Field label="Catégorie *" error={errors.categorie?.message}>
          <select {...register("categorie")} className={inputCls(errors.categorie?.message)}>
            <option value="Cadre">Cadre</option>
            <option value="AgentMaitrise">Agent de maîtrise</option>
            <option value="Employe">Employé</option>
            <option value="Ouvrier">Ouvrier</option>
            <option value="Manoeuvre">Manœuvre</option>
            <option value="Apprenti">Apprenti</option>
          </select>
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Type de contrat *" error={errors.typeContrat?.message}>
          <select {...register("typeContrat")} className={inputCls(errors.typeContrat?.message)}>
            {TYPES_CONTRAT.map(t => <option key={t} value={t}>{TYPE_CONTRAT_API_LABEL[t] ?? t}</option>)}
          </select>
        </Field>
        <Field label="Salaire de base (FCFA) *" error={errors.salaireBase?.message}>
          <input type="number" {...register("salaireBase", { valueAsNumber: true })} min={0} className={inputCls(errors.salaireBase?.message)} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Date d'embauche *" error={errors.dateEmbauche?.message}>
          <input type="date" {...register("dateEmbauche")} className={inputCls(errors.dateEmbauche?.message)} />
        </Field>
        {needsFin && (
          <Field label="Fin de contrat" error={errors.dateFinContrat?.message}>
            <input type="date" {...register("dateFinContrat")} className={inputCls(errors.dateFinContrat?.message)} />
          </Field>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Téléphone *" error={errors.telephone?.message}>
          <input {...register("telephone")} placeholder="+221 77 000 00 00" className={inputCls(errors.telephone?.message)} />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input type="email" {...register("email")} placeholder="email@…" className={inputCls(errors.email?.message)} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="CIN / NIE" error={errors.numeroCNI?.message}>
          <input {...register("numeroCNI")} placeholder="Numéro de pièce" className={inputCls()} />
        </Field>
        <Field label="Adresse" error={errors.adresse?.message}>
          <input {...register("adresse")} placeholder="Quartier, commune…" className={inputCls()} />
        </Field>
      </div>

      <div className="flex items-center justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors">
          Annuler
        </button>
        <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60 transition-colors">
          {isSubmitting && <Loader2 size={14} className="animate-spin" />}
          Enregistrer
        </button>
      </div>
    </form>
  );
}

// ─── Table Row ────────────────────────────────────────────────────────────────
function EmployeRow({ e, onEdit, onDelete }: { e: EmployeApi; onEdit: () => void; onDelete: () => void }) {
  const statCfg = STATUT_EMPLOYE_CONFIG[e.statut] ?? { label: e.statut, className: "bg-gray-100 text-gray-500" };
  const initials = `${e.prenom[0] ?? ""}${e.nom[0] ?? ""}`.toUpperCase();
  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-white/[0.02] transition-colors group">
      <td className="py-3 pl-5 pr-3">
        <div className="flex items-center gap-3">
          <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${avatarColor(e.id)}`}>
            {initials}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">{e.prenom} {e.nom}</p>
            <p className="text-xs text-gray-400 font-mono">{e.matricule}</p>
          </div>
        </div>
      </td>
      <td className="px-3 py-3">
        <p className="text-sm text-gray-700 dark:text-gray-300">{e.poste}</p>
      </td>
      <td className="px-3 py-3">
        <span className="inline-flex rounded-lg bg-gray-100 dark:bg-gray-800 px-2.5 py-1 text-xs font-medium text-gray-600 dark:text-gray-300">
          {TYPE_CONTRAT_API_LABEL[e.typeContrat] ?? e.typeContrat}
        </span>
      </td>
      <td className="px-3 py-3">
        <span className="text-xs text-gray-400 flex items-center gap-1">
          <Building2 size={11} /> {e.categorie}
        </span>
      </td>
      <td className="px-3 py-3">
        <p className="text-sm font-semibold text-gray-800 dark:text-white/90">{fmt(e.salaireBase)}</p>
      </td>
      <td className="px-3 py-3">
        <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
          <Phone size={11} className="text-gray-400 shrink-0" />{e.telephone}
        </div>
      </td>
      <td className="px-3 py-3">
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statCfg.className}`}>{statCfg.label}</span>
      </td>
      <td className="py-3 pl-3 pr-5">
        <div className="flex items-center gap-1">
          <button onClick={onEdit} className="h-8 w-8 flex items-center justify-center rounded-lg bg-brand-50 text-brand-600 hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-400 transition-colors" title="Modifier">
            <Edit3 size={14} />
          </button>
          <button onClick={onDelete} className="h-8 w-8 flex items-center justify-center rounded-lg bg-error-50 text-error-500 hover:bg-error-100 dark:bg-error-500/10 dark:text-error-400 transition-colors" title="Supprimer">
            <Trash2 size={14} />
          </button>
        </div>
      </td>
    </tr>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function RHPage() {
  const [search, setSearch] = useState("");
  const [filterStatut, setFilterStatut] = useState("");
  const [filterContrat, setFilterContrat] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const [employes, setEmployes] = useState<EmployeApi[]>([]);
  const [chantiers, setChantiers] = useState<{ id: string; nom: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [slide, setSlide] = useState<{ open: boolean; edit?: EmployeApi }>({ open: false });
  const [confirm, setConfirm] = useState<{ open: boolean; id?: string; label?: string }>({ open: false });
  const [deleting, setDeleting] = useState(false);

  const fetchEmployes = () => {
    setLoading(true);
    api.get<PagedResult<EmployeApi>>("/employe?pageSize=200")
      .then((res) => { setEmployes(res.items); setLoadError(null); })
      .catch((e) => setLoadError(e instanceof ApiError ? e.message : "Impossible de charger les employés"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchEmployes();
    api.get<PagedResult<{ id: string; nom: string }>>("/chantier?pageSize=200")
      .then((res) => setChantiers(res.items))
      .catch(() => setChantiers([]));
  }, []);

  const actifs = useMemo(() => employes.filter(e => e.statut === "Actif"), [employes]);
  const masseSalariale = useMemo(() => actifs.reduce((s, e) => s + e.salaireBase, 0), [actifs]);

  const filtered = useMemo(() => employes.filter(e => {
    const q = search.toLowerCase();
    const matchQ = !q || `${e.prenom} ${e.nom}`.toLowerCase().includes(q) || e.matricule.toLowerCase().includes(q) || e.poste.toLowerCase().includes(q);
    return matchQ && (!filterStatut || e.statut === filterStatut) && (!filterContrat || e.typeContrat === filterContrat);
  }), [employes, search, filterStatut, filterContrat]);

  const handleSave = async (data: EmployeForm) => {
    try {
      if (slide.edit) {
        await api.put(`/employe/${slide.edit.id}`, {
          Nom:            data.nom,
          Prenom:         data.prenom,
          Telephone:      data.telephone,
          Email:          data.email || undefined,
          Poste:          data.poste,
          Categorie:      data.categorie,
          TypeContrat:    data.typeContrat,
          DateFinContrat: data.dateFinContrat || undefined,
          SalaireBase:    data.salaireBase,
          Adresse:        data.adresse || undefined,
          NumeroCNI:      data.numeroCNI || undefined,
        });
        toast.success("Employé mis à jour");
      } else {
        await api.post("/employe", {
          Nom:            data.nom,
          Prenom:         data.prenom,
          Telephone:      data.telephone,
          Email:          data.email || undefined,
          Poste:          data.poste,
          Categorie:      data.categorie,
          TypeContrat:    data.typeContrat,
          DateEmbauche:   data.dateEmbauche,
          DateFinContrat: data.dateFinContrat || undefined,
          SalaireBase:    data.salaireBase,
          Adresse:        data.adresse || undefined,
          NumeroCNI:      data.numeroCNI || undefined,
        });
        toast.success("Employé ajouté");
      }
      setSlide({ open: false });
      fetchEmployes();
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Erreur lors de l'enregistrement");
    }
  };

  const handleDelete = async () => {
    if (!confirm.id) return;
    setDeleting(true);
    try {
      await api.delete(`/employe/${confirm.id}`);
      toast.success("Employé supprimé");
      setConfirm({ open: false });
      fetchEmployes();
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Erreur lors de la suppression");
    } finally {
      setDeleting(false);
    }
  };

  const toForm = (e: EmployeApi): Partial<EmployeForm> => ({
    prenom:      e.prenom,
    nom:         e.nom,
    poste:       e.poste,
    typeContrat: e.typeContrat as typeof TYPES_CONTRAT[number],
    salaireBase: e.salaireBase,
    telephone:   e.telephone,
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Ressources Humaines</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Effectif, contrats et masse salariale</p>
        </div>
        <button onClick={() => setSlide({ open: true })} className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 transition-colors">
          <Plus size={16} /> Nouvel employé
        </button>
      </div>

      {/* Error */}
      {loadError && (
        <div className="flex items-start gap-3 rounded-xl border border-error-200 bg-error-50 p-4 dark:border-error-500/20 dark:bg-error-500/10">
          <AlertCircle size={18} className="mt-0.5 flex-shrink-0 text-error-500" />
          <p className="text-sm font-medium text-error-700 dark:text-error-400">{loadError}</p>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Effectif total",  value: String(employes.length),  sub: `${actifs.length} actifs`,                                                                             icon: <Users size={20} className="text-brand-600" />,    color: "bg-brand-50 dark:bg-brand-500/10" },
          { label: "Masse salariale", value: fmt(masseSalariale),       sub: "actifs / mois",                                                                                      icon: <TrendingUp size={20} className="text-success-600" />, color: "bg-success-50 dark:bg-success-500/10" },
          { label: "CDI",             value: String(employes.filter(e => e.typeContrat === "CDI").length),  sub: `${employes.filter(e => e.typeContrat === "CDD").length} CDD`,   icon: <FileText size={20} className="text-accent-600" />, color: "bg-accent-50 dark:bg-accent-500/10" },
          { label: "Journaliers",     value: String(employes.filter(e => e.typeContrat === "Journalier").length), sub: `${employes.filter(e => e.typeContrat === "Stage").length} stagiaires`, icon: <UserCheck size={20} className="text-warning-600" />, color: "bg-warning-50 dark:bg-warning-500/10" },
        ].map(s => (
          <div key={s.label} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{s.label}</p>
                <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">{s.value}</p>
                {s.sub && <p className="mt-0.5 text-xs text-gray-400">{s.sub}</p>}
              </div>
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.color}`}>{s.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-gray-100 dark:border-gray-800 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-xs">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Nom, matricule, poste…" className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm text-gray-700 placeholder-gray-400 focus:border-brand-400 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200" />
          </div>
          <button onClick={() => setShowFilters(v => !v)} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors">
            <Filter size={14} /> Filtres <ChevronDown size={12} className={`transition-transform ${showFilters ? "rotate-180" : ""}`} />
          </button>
        </div>

        {showFilters && (
          <div className="flex flex-wrap gap-3 border-b border-gray-100 dark:border-gray-800 px-4 py-3">
            <select value={filterStatut} onChange={e => setFilterStatut(e.target.value)} className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 focus:outline-none">
              <option value="">Tous statuts</option>
              {Object.entries(STATUT_EMPLOYE_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
            <select value={filterContrat} onChange={e => setFilterContrat(e.target.value)} className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 focus:outline-none">
              <option value="">Tous contrats</option>
              {TYPES_CONTRAT.map(t => <option key={t} value={t}>{TYPE_CONTRAT_API_LABEL[t] ?? t}</option>)}
            </select>
            {(filterStatut || filterContrat) && (
              <button onClick={() => { setFilterStatut(""); setFilterContrat(""); }} className="text-xs text-brand-500 hover:text-brand-600 font-medium">Réinitialiser</button>
            )}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center gap-3 py-16">
            <Loader2 size={22} className="animate-spin text-brand-500" />
            <span className="text-sm text-gray-400">Chargement…</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  {["Employé", "Poste", "Contrat", "Catégorie", "Salaire", "Contact", "Statut", ""].map(h => (
                    <th key={h} className="py-3 px-3 first:pl-5 last:pr-5 text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={8} className="py-12 text-center text-sm text-gray-400">Aucun employé trouvé</td></tr>
                ) : filtered.map(e => (
                  <EmployeRow
                    key={e.id} e={e}
                    onEdit={() => setSlide({ open: true, edit: e })}
                    onDelete={() => setConfirm({ open: true, id: e.id, label: `${e.prenom} ${e.nom}` })}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* SlideOver */}
      <SlideOver
        open={slide.open}
        onClose={() => setSlide({ open: false })}
        title={slide.edit ? "Modifier l'employé" : "Nouvel employé"}
      >
        <EmployeFormContent
          defaultValues={slide.edit ? toForm(slide.edit) : undefined}
          chantiers={chantiers}
          onSave={handleSave}
          onCancel={() => setSlide({ open: false })}
        />
      </SlideOver>

      {/* ConfirmDialog */}
      <ConfirmDialog
        open={confirm.open}
        title="Supprimer l'employé"
        message={`Supprimer "${confirm.label}" ? Cette action est irréversible.`}
        confirmLabel="Supprimer"
        onConfirm={handleDelete}
        onCancel={() => setConfirm({ open: false })}
        loading={deleting}
        danger
      />
    </div>
  );
}
