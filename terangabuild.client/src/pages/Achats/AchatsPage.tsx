import { useState, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import {
  ShoppingCart, Package, Truck, Users, Search, Plus, Filter,
  ChevronDown, Building2, Phone, Mail, MapPin, Edit3,
  Trash2, Loader2, AlertCircle, Info,
} from "lucide-react";
import {
  STATUT_COMMANDE_CONFIG,
  type BonCommandeApi,
  type FournisseurApi,
} from "../../types/achat";
import { api, ApiError } from "../../lib/apiClient";
import type { PagedResult } from "../../types/chantier";
import { SlideOver } from "../../components/ui/SlideOver";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n: number) =>
  new Intl.NumberFormat("fr-SN", { style: "currency", currency: "XOF", maximumFractionDigits: 0 }).format(n);

const fmtDate = (d?: string) =>
  d ? new Date(d).toLocaleDateString("fr-FR") : "—";

interface ChantierOpt { id: string; code: string; nom: string; statut: string; }

// ─── Schemas ──────────────────────────────────────────────────────────────────
// Create BDC
const createBdcSchema = z.object({
  fournisseurId:       z.string().min(1, "Fournisseur requis"),
  chantierId:          z.string().optional(),
  dateCommande:        z.string().min(1, "Date requise"),
  dateLivraisonPrevue: z.string().optional(),
  tauxTVA:             z.number({ message: "TVA invalide" }).min(0).max(100),
  notes:               z.string().optional(),
});
type CreateBdcForm = z.infer<typeof createBdcSchema>;

// Update BDC (only editable fields per UpdateBonCommandeDto)
const editBdcSchema = z.object({
  dateLivraisonPrevue: z.string().optional(),
  statut:              z.string().optional(),
  notes:               z.string().optional(),
});
type EditBdcForm = z.infer<typeof editBdcSchema>;

// Fournisseur
const fourniSchema = z.object({
  raisonSociale: z.string().min(2, "Raison sociale requise"),
  specialite:    z.string().optional(),
  telephone:     z.string().optional(),
  email:         z.string().email("Email invalide").optional().or(z.literal("")),
  ville:         z.string().optional(),
  contactNom:    z.string().optional(),
  notes:         z.string().optional(),
});
type FourniForm = z.infer<typeof fourniSchema>;

// ─── Shared UI helpers ────────────────────────────────────────────────────────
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

function StatCard({ label, value, sub, icon, color, loading: ld }: {
  label: string; value: string; sub?: string; icon: React.ReactNode; color: string; loading?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
          <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">
            {ld
              ? <span className="inline-block h-7 w-16 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
              : value}
          </p>
          {sub && !ld && <p className="mt-0.5 text-xs text-gray-400">{sub}</p>}
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>{icon}</div>
      </div>
    </div>
  );
}

// ─── Create BDC Form ──────────────────────────────────────────────────────────
function CreateBdcFormContent({ fournisseurs, chantiers, onSave, onCancel }: {
  fournisseurs: FournisseurApi[];
  chantiers: ChantierOpt[];
  onSave: (data: CreateBdcForm) => Promise<void>;
  onCancel: () => void;
}) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CreateBdcForm>({
    resolver: zodResolver(createBdcSchema),
    defaultValues: {
      dateCommande: new Date().toISOString().split("T")[0],
      tauxTVA: 18,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSave)} className="space-y-4" noValidate>
      <Field label="Fournisseur *" error={errors.fournisseurId?.message}>
        <select {...register("fournisseurId")} className={inputCls(errors.fournisseurId?.message)}>
          <option value="">— Sélectionner —</option>
          {fournisseurs.filter(f => f.statut === "Actif").map(f => (
            <option key={f.id} value={f.id}>{f.raisonSociale}</option>
          ))}
        </select>
      </Field>

      <Field label="Chantier" error={errors.chantierId?.message}>
        <select {...register("chantierId")} className={inputCls()}>
          <option value="">— Aucun —</option>
          {chantiers
            .filter(c => c.statut === "EnCours" || c.statut === "Planifie" || c.statut === "EnPreparation")
            .map(c => (
              <option key={c.id} value={c.id}>{c.nom}</option>
            ))}
        </select>
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Date de commande *" error={errors.dateCommande?.message}>
          <input type="date" {...register("dateCommande")} className={inputCls(errors.dateCommande?.message)} />
        </Field>
        <Field label="Livraison prévue" error={errors.dateLivraisonPrevue?.message}>
          <input type="date" {...register("dateLivraisonPrevue")} className={inputCls()} />
        </Field>
      </div>

      <Field label="Taux TVA (%)" error={errors.tauxTVA?.message}>
        <input
          type="number"
          {...register("tauxTVA", { valueAsNumber: true })}
          min={0} max={100} step={0.5}
          className={inputCls(errors.tauxTVA?.message)}
        />
      </Field>

      <Field label="Notes" error={errors.notes?.message}>
        <textarea {...register("notes")} rows={3} placeholder="Informations complémentaires…" className={`${inputCls()} resize-none`} />
      </Field>

      <div className="flex items-start gap-2 rounded-xl bg-blue-light-50 dark:bg-blue-light-500/10 px-4 py-3">
        <Info size={16} className="mt-0.5 shrink-0 text-blue-light-500" />
        <span className="text-sm text-blue-light-700 dark:text-blue-light-300">
          Les lignes de commande seront ajoutées après création via le module stock.
        </span>
      </div>

      <div className="flex items-center justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel}
          className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors">
          Annuler
        </button>
        <button type="submit" disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60 transition-colors">
          {isSubmitting && <Loader2 size={14} className="animate-spin" />}
          Créer le BDC
        </button>
      </div>
    </form>
  );
}

// ─── Edit BDC Form ────────────────────────────────────────────────────────────
function EditBdcFormContent({ defaultValues, onSave, onCancel }: {
  defaultValues?: Partial<EditBdcForm>;
  onSave: (data: EditBdcForm) => Promise<void>;
  onCancel: () => void;
}) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<EditBdcForm>({
    resolver: zodResolver(editBdcSchema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSave)} className="space-y-4" noValidate>
      <Field label="Livraison prévue" error={errors.dateLivraisonPrevue?.message}>
        <input type="date" {...register("dateLivraisonPrevue")} className={inputCls()} />
      </Field>

      <Field label="Statut" error={errors.statut?.message}>
        <select {...register("statut")} className={inputCls()}>
          <option value="">— Inchangé —</option>
          {Object.entries(STATUT_COMMANDE_CONFIG).map(([k, v]) => (
            <option key={k} value={k}>{v.label}</option>
          ))}
        </select>
      </Field>

      <Field label="Notes" error={errors.notes?.message}>
        <textarea {...register("notes")} rows={3} placeholder="Informations complémentaires…" className={`${inputCls()} resize-none`} />
      </Field>

      <div className="flex items-center justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel}
          className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors">
          Annuler
        </button>
        <button type="submit" disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60 transition-colors">
          {isSubmitting && <Loader2 size={14} className="animate-spin" />}
          Enregistrer
        </button>
      </div>
    </form>
  );
}

// ─── Fournisseur Form ──────────────────────────────────────────────────────────
function FourniFormContent({ defaultValues, onSave, onCancel }: {
  defaultValues?: Partial<FourniForm>;
  onSave: (data: FourniForm) => Promise<void>;
  onCancel: () => void;
}) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FourniForm>({
    resolver: zodResolver(fourniSchema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSave)} className="space-y-4" noValidate>
      <Field label="Raison sociale *" error={errors.raisonSociale?.message}>
        <input {...register("raisonSociale")} placeholder="SONACIB, CIMENTS DU SAHEL…" className={inputCls(errors.raisonSociale?.message)} />
      </Field>
      <Field label="Spécialité" error={errors.specialite?.message}>
        <input {...register("specialite")} placeholder="Matériaux de construction, Ferraillage…" className={inputCls()} />
      </Field>
      <Field label="Contact principal" error={errors.contactNom?.message}>
        <input {...register("contactNom")} placeholder="Nom du contact" className={inputCls()} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Téléphone" error={errors.telephone?.message}>
          <input {...register("telephone")} placeholder="+221 77 000 00 00" className={inputCls()} />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input type="email" {...register("email")} placeholder="contact@…" className={inputCls(errors.email?.message)} />
        </Field>
        <Field label="Ville" error={errors.ville?.message}>
          <input {...register("ville")} placeholder="Dakar" className={inputCls()} />
        </Field>
      </div>
      <Field label="Notes" error={errors.notes?.message}>
        <textarea {...register("notes")} rows={2} placeholder="Observations…" className={`${inputCls()} resize-none`} />
      </Field>
      <div className="flex items-center justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel}
          className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors">
          Annuler
        </button>
        <button type="submit" disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60 transition-colors">
          {isSubmitting && <Loader2 size={14} className="animate-spin" />}
          Enregistrer
        </button>
      </div>
    </form>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function AchatsPage() {
  const [tab, setTab]                   = useState<"bdc" | "fournisseurs">("bdc");
  const [search, setSearch]             = useState("");
  const [filterStatut, setFilterStatut] = useState("");
  const [showFilters, setShowFilters]   = useState(false);

  // ── API data ──
  const [bdcs, setBdcs]         = useState<BonCommandeApi[]>([]);
  const [fournis, setFournis]   = useState<FournisseurApi[]>([]);
  const [chantiers, setChantiers] = useState<ChantierOpt[]>([]);
  const [loading, setLoading]   = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // ── Slide-overs ──
  const [bdcSlide, setBdcSlide]       = useState<{ open: boolean; edit?: BonCommandeApi }>({ open: false });
  const [bdcDelete, setBdcDelete]     = useState<{ open: boolean; id?: string; label?: string }>({ open: false });
  const [bdcDeleting, setBdcDeleting] = useState(false);

  const [fourniSlide, setFourniSlide]       = useState<{ open: boolean; edit?: FournisseurApi }>({ open: false });
  const [fourniDelete, setFourniDelete]     = useState<{ open: boolean; id?: string; label?: string }>({ open: false });
  const [fourniDeleting, setFourniDeleting] = useState(false);

  // ── Fetch ──
  const fetchAll = () => {
    setLoading(true);
    setLoadError(null);
    Promise.all([
      api.get<PagedResult<BonCommandeApi>>("/boncommande?pageSize=200"),
      api.get<PagedResult<FournisseurApi>>("/fournisseur?pageSize=200"),
      api.get<PagedResult<ChantierOpt>>("/chantier?pageSize=200"),
    ])
      .then(([bdcRes, fourniRes, chantierRes]) => {
        setBdcs(bdcRes.items);
        setFournis(fourniRes.items);
        setChantiers(chantierRes.items);
      })
      .catch(e => setLoadError(e instanceof ApiError ? e.message : "Impossible de charger les données"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchAll(); }, []);

  // ── Stats ──
  const totalEngage = useMemo(() =>
    bdcs.filter(b => b.statut !== "Annulee" && b.statut !== "Brouillon")
        .reduce((s, b) => s + b.montantTTC, 0),
  [bdcs]);

  const enAttente     = bdcs.filter(b => b.statut === "Envoyee" || b.statut === "Validee").length;
  const recus         = bdcs.filter(b => b.statut === "Recue").length;
  const fourniActifs  = fournis.filter(f => f.statut === "Actif").length;

  // ── Filtered lists ──
  const bdcFiltered = useMemo(() => bdcs.filter(b => {
    const q = search.toLowerCase();
    const matchQ = !q
      || b.fournisseurNom.toLowerCase().includes(q)
      || b.numero.toLowerCase().includes(q)
      || (b.chantierNom ?? "").toLowerCase().includes(q);
    return matchQ && (!filterStatut || b.statut === filterStatut);
  }), [bdcs, search, filterStatut]);

  const fourniFiltered = useMemo(() => fournis.filter(f => {
    const q = search.toLowerCase();
    return !q
      || f.raisonSociale.toLowerCase().includes(q)
      || f.code.toLowerCase().includes(q)
      || (f.specialite ?? "").toLowerCase().includes(q)
      || (f.ville ?? "").toLowerCase().includes(q);
  }), [fournis, search]);

  // ── BDC handlers ──
  const handleCreateBdc = async (data: CreateBdcForm) => {
    try {
      await api.post("/boncommande", {
        FournisseurId:       data.fournisseurId,
        ChantierId:          data.chantierId || undefined,
        DateCommande:        data.dateCommande,
        DateLivraisonPrevue: data.dateLivraisonPrevue || undefined,
        TauxTVA:             data.tauxTVA,
        Notes:               data.notes || undefined,
        Lignes:              [],
      });
      toast.success("Bon de commande créé");
      setBdcSlide({ open: false });
      fetchAll();
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Une erreur est survenue");
      throw e;
    }
  };

  const handleEditBdc = async (data: EditBdcForm) => {
    try {
      await api.put(`/boncommande/${bdcSlide.edit!.id}`, {
        DateLivraisonPrevue: data.dateLivraisonPrevue || undefined,
        Statut:              data.statut || undefined,
        Notes:               data.notes || undefined,
      });
      toast.success("Bon de commande mis à jour");
      setBdcSlide({ open: false });
      fetchAll();
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Une erreur est survenue");
      throw e;
    }
  };

  const handleBdcDelete = async () => {
    if (!bdcDelete.id) return;
    setBdcDeleting(true);
    try {
      await api.delete(`/boncommande/${bdcDelete.id}`);
      toast.success("Bon de commande supprimé");
      setBdcDelete({ open: false });
      fetchAll();
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Impossible de supprimer");
    } finally {
      setBdcDeleting(false);
    }
  };

  // ── Fournisseur handlers ──
  const handleFourniSave = async (data: FourniForm) => {
    const payload = {
      RaisonSociale: data.raisonSociale,
      Specialite:    data.specialite || undefined,
      Telephone:     data.telephone  || undefined,
      Email:         data.email      || undefined,
      Ville:         data.ville      || undefined,
      ContactNom:    data.contactNom || undefined,
      Notes:         data.notes      || undefined,
    };
    try {
      if (fourniSlide.edit) {
        await api.put(`/fournisseur/${fourniSlide.edit.id}`, payload);
        toast.success("Fournisseur mis à jour");
      } else {
        await api.post("/fournisseur", payload);
        toast.success("Fournisseur ajouté");
      }
      setFourniSlide({ open: false });
      fetchAll();
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Une erreur est survenue");
      throw e;
    }
  };

  const handleFourniDelete = async () => {
    if (!fourniDelete.id) return;
    setFourniDeleting(true);
    try {
      await api.delete(`/fournisseur/${fourniDelete.id}`);
      toast.success("Fournisseur supprimé");
      setFourniDelete({ open: false });
      fetchAll();
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Impossible de supprimer");
    } finally {
      setFourniDeleting(false);
    }
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Achats & Fournisseurs</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Bons de commande, réceptions et gestion des fournisseurs
          </p>
        </div>
        <button
          onClick={() => tab === "bdc" ? setBdcSlide({ open: true }) : setFourniSlide({ open: true })}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 transition-colors"
        >
          <Plus size={16} />
          {tab === "bdc" ? "Nouveau BDC" : "Nouveau fournisseur"}
        </button>
      </div>

      {/* Error banner */}
      {loadError && (
        <div className="flex items-center gap-3 rounded-xl border border-error-200 bg-error-50 px-4 py-3 dark:border-error-500/20 dark:bg-error-500/10">
          <AlertCircle size={18} className="shrink-0 text-error-500" />
          <p className="text-sm text-error-700 dark:text-error-400">{loadError}</p>
          <button onClick={fetchAll} className="ml-auto text-xs font-medium text-error-600 underline hover:no-underline">
            Réessayer
          </button>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Total BDC"
          value={String(bdcs.length)}
          sub={`${recus} reçu(s)`}
          icon={<ShoppingCart size={20} className="text-brand-600" />}
          color="bg-brand-50 dark:bg-brand-500/10"
          loading={loading}
        />
        <StatCard
          label="Engagé (TTC)"
          value={fmt(totalEngage)}
          sub="hors brouillons & annulés"
          icon={<Package size={20} className="text-accent-600" />}
          color="bg-accent-50 dark:bg-accent-500/10"
          loading={loading}
        />
        <StatCard
          label="En attente livr."
          value={String(enAttente)}
          sub="envoyés + validés"
          icon={<Truck size={20} className="text-warning-600" />}
          color="bg-warning-50 dark:bg-warning-500/10"
          loading={loading}
        />
        <StatCard
          label="Fournisseurs actifs"
          value={String(fourniActifs)}
          sub={`/ ${fournis.length} au total`}
          icon={<Users size={20} className="text-success-600" />}
          color="bg-success-50 dark:bg-success-500/10"
          loading={loading}
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-xl bg-gray-100 p-1 dark:bg-gray-800 w-fit">
        {(["bdc", "fournisseurs"] as const).map(t => (
          <button
            key={t}
            onClick={() => { setTab(t); setSearch(""); setFilterStatut(""); }}
            className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
              tab === t
                ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white"
                : "text-gray-500 hover:text-gray-700 dark:text-gray-400"
            }`}
          >
            {t === "bdc"
              ? `Bons de commande (${bdcs.length})`
              : `Fournisseurs (${fournis.length})`}
          </button>
        ))}
      </div>

      {/* ── BDC TAB ── */}
      {tab === "bdc" && (
        <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] overflow-hidden">
          {/* Toolbar */}
          <div className="flex flex-col gap-3 border-b border-gray-100 dark:border-gray-800 p-4 sm:flex-row sm:items-center">
            <div className="relative flex-1 max-w-xs">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="N°, fournisseur, chantier…"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm text-gray-700 placeholder-gray-400 focus:border-brand-400 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
              />
            </div>
            <button
              onClick={() => setShowFilters(v => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
            >
              <Filter size={14} />Filtres
              <ChevronDown size={12} className={`transition-transform ${showFilters ? "rotate-180" : ""}`} />
            </button>
          </div>

          {showFilters && (
            <div className="flex flex-wrap items-center gap-3 border-b border-gray-100 dark:border-gray-800 px-4 py-3">
              <select
                value={filterStatut}
                onChange={e => setFilterStatut(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 focus:outline-none"
              >
                <option value="">Tous statuts</option>
                {Object.entries(STATUT_COMMANDE_CONFIG).map(([k, v]) => (
                  <option key={k} value={k}>{v.label}</option>
                ))}
              </select>
              {filterStatut && (
                <button onClick={() => setFilterStatut("")} className="text-xs text-brand-500 hover:text-brand-600 font-medium">
                  Réinitialiser
                </button>
              )}
            </div>
          )}

          {/* Table */}
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 size={28} className="animate-spin text-brand-500" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    {["N°", "Fournisseur", "Chantier", "Commande", "Livraison", "Montant TTC", "Statut", "Actions"].map(h => (
                      <th key={h} className="py-3 px-3 first:pl-5 last:pr-5 text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500 whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bdcFiltered.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-16 text-center text-sm text-gray-400">
                        Aucun bon de commande trouvé
                      </td>
                    </tr>
                  ) : bdcFiltered.map(b => {
                    const cfg = STATUT_COMMANDE_CONFIG[b.statut] ?? { label: b.statut, className: "bg-gray-100 text-gray-600" };
                    return (
                      <tr key={b.id} className="border-b border-gray-100 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-white/[0.02] transition-colors">
                        <td className="py-3 pl-5 pr-3">
                          <p className="text-sm font-semibold text-brand-600 dark:text-brand-400">{b.numero}</p>
                        </td>
                        <td className="px-3 py-3">
                          <p className="text-sm font-medium text-gray-800 dark:text-white/90 whitespace-nowrap">
                            {b.fournisseurNom}
                          </p>
                        </td>
                        <td className="px-3 py-3">
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {b.chantierNom ?? <span className="text-gray-400">—</span>}
                          </p>
                        </td>
                        <td className="px-3 py-3">
                          <p className="text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">{fmtDate(b.dateCommande)}</p>
                        </td>
                        <td className="px-3 py-3">
                          <p className="text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
                            {b.dateLivraisonPrevue ? fmtDate(b.dateLivraisonPrevue) : <span className="text-gray-400">—</span>}
                          </p>
                        </td>
                        <td className="px-3 py-3 text-right">
                          <p className="text-sm font-semibold text-gray-900 dark:text-white tabular-nums whitespace-nowrap">
                            {fmt(b.montantTTC)}
                          </p>
                        </td>
                        <td className="px-3 py-3">
                          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${cfg.className}`}>
                            {cfg.label}
                          </span>
                        </td>
                        <td className="py-3 pl-3 pr-5">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => setBdcSlide({ open: true, edit: b })}
                              className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-brand-50 text-brand-600 hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-400 dark:hover:bg-brand-500/20 transition-colors"
                              title="Modifier"
                            >
                              <Edit3 size={14} />
                            </button>
                            <button
                              onClick={() => setBdcDelete({ open: true, id: b.id, label: b.numero })}
                              className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-error-50 text-error-500 hover:bg-error-100 dark:bg-error-500/10 dark:text-error-400 dark:hover:bg-error-500/20 transition-colors"
                              title="Supprimer"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <div className="border-t border-gray-100 dark:border-gray-800 px-5 py-3">
            <p className="text-xs text-gray-400">{bdcFiltered.length} bon(s) de commande</p>
          </div>
        </div>
      )}

      {/* ── FOURNISSEURS TAB ── */}
      {tab === "fournisseurs" && (
        <>
          {/* Search bar */}
          <div className="relative max-w-xs">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Raison sociale, ville…"
              className="w-full rounded-xl border border-gray-200 bg-white py-2 pl-9 pr-3 text-sm text-gray-700 placeholder-gray-400 focus:border-brand-400 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
            />
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 size={28} className="animate-spin text-brand-500" />
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {fourniFiltered.map(f => (
                <div key={f.id} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 dark:bg-brand-500/10">
                        <Building2 size={18} className="text-brand-600 dark:text-brand-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{f.raisonSociale}</p>
                        <p className="text-xs text-gray-400 font-mono">{f.code}</p>
                      </div>
                    </div>
                    {/* Always-visible action buttons */}
                    <div className="flex items-center gap-1 ml-2 shrink-0">
                      <button
                        onClick={() => setFourniSlide({ open: true, edit: f })}
                        className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-brand-50 text-brand-600 hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-400 dark:hover:bg-brand-500/20 transition-colors"
                        title="Modifier"
                      >
                        <Edit3 size={13} />
                      </button>
                      <button
                        onClick={() => setFourniDelete({ open: true, id: f.id, label: f.raisonSociale })}
                        className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-error-50 text-error-500 hover:bg-error-100 dark:bg-error-500/10 dark:text-error-400 dark:hover:bg-error-500/20 transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    {f.specialite && (
                      <p className="text-xs font-medium text-gray-600 dark:text-gray-300">{f.specialite}</p>
                    )}
                    {f.telephone && (
                      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <Phone size={11} className="text-gray-400 shrink-0" />{f.telephone}
                      </div>
                    )}
                    {f.email && (
                      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <Mail size={11} className="text-gray-400 shrink-0" />{f.email}
                      </div>
                    )}
                    {f.ville && (
                      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <MapPin size={11} className="text-gray-400 shrink-0" />{f.ville}
                      </div>
                    )}
                  </div>

                  <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      f.statut === "Actif"
                        ? "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400"
                        : "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
                    }`}>
                      {f.statut}
                    </span>
                  </div>
                </div>
              ))}

              {/* Add button tile */}
              <button
                onClick={() => setFourniSlide({ open: true })}
                className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-gray-200 p-5 text-gray-400 hover:border-brand-300 hover:text-brand-500 dark:border-gray-700 dark:hover:border-brand-600 transition-colors min-h-[180px]"
              >
                <Plus size={24} />
                <span className="text-sm font-medium">Ajouter un fournisseur</span>
              </button>

              {fourniFiltered.length === 0 && !loadError && (
                <div className="col-span-full py-12 text-center text-sm text-gray-400">
                  Aucun fournisseur trouvé
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* ── SLIDE-OVERS ── */}

      {/* BDC — Create */}
      <SlideOver
        isOpen={bdcSlide.open && !bdcSlide.edit}
        onClose={() => setBdcSlide({ open: false })}
        title="Nouveau bon de commande"
        subtitle="Renseignez les informations de la commande"
        size="lg"
      >
        {bdcSlide.open && !bdcSlide.edit && (
          <CreateBdcFormContent
            key="bdc-create"
            fournisseurs={fournis}
            chantiers={chantiers}
            onSave={handleCreateBdc}
            onCancel={() => setBdcSlide({ open: false })}
          />
        )}
      </SlideOver>

      {/* BDC — Edit */}
      <SlideOver
        isOpen={bdcSlide.open && !!bdcSlide.edit}
        onClose={() => setBdcSlide({ open: false })}
        title="Modifier le bon de commande"
        subtitle={bdcSlide.edit?.numero}
      >
        {bdcSlide.open && bdcSlide.edit && (
          <EditBdcFormContent
            key={bdcSlide.edit.id}
            defaultValues={{
              dateLivraisonPrevue: bdcSlide.edit.dateLivraisonPrevue?.split("T")[0],
              statut:              bdcSlide.edit.statut,
            }}
            onSave={handleEditBdc}
            onCancel={() => setBdcSlide({ open: false })}
          />
        )}
      </SlideOver>

      {/* Fournisseur — Create / Edit */}
      <SlideOver
        isOpen={fourniSlide.open}
        onClose={() => setFourniSlide({ open: false })}
        title={fourniSlide.edit ? "Modifier le fournisseur" : "Nouveau fournisseur"}
        subtitle={fourniSlide.edit ? fourniSlide.edit.code : undefined}
      >
        {fourniSlide.open && (
          <FourniFormContent
            key={fourniSlide.edit?.id ?? "new"}
            defaultValues={fourniSlide.edit ? {
              raisonSociale: fourniSlide.edit.raisonSociale,
              specialite:    fourniSlide.edit.specialite,
              telephone:     fourniSlide.edit.telephone,
              email:         fourniSlide.edit.email ?? "",
              ville:         fourniSlide.edit.ville,
            } : undefined}
            onSave={handleFourniSave}
            onCancel={() => setFourniSlide({ open: false })}
          />
        )}
      </SlideOver>

      {/* ── CONFIRM DIALOGS ── */}
      <ConfirmDialog
        isOpen={bdcDelete.open}
        onClose={() => setBdcDelete({ open: false })}
        onConfirm={handleBdcDelete}
        loading={bdcDeleting}
        title="Supprimer le bon de commande"
        message={`Êtes-vous sûr de vouloir supprimer le BDC "${bdcDelete.label}" ? Cette action est irréversible.`}
        confirmLabel="Supprimer"
      />
      <ConfirmDialog
        isOpen={fourniDelete.open}
        onClose={() => setFourniDelete({ open: false })}
        onConfirm={handleFourniDelete}
        loading={fourniDeleting}
        title="Supprimer le fournisseur"
        message={`Êtes-vous sûr de vouloir supprimer "${fourniDelete.label}" ?`}
        confirmLabel="Supprimer"
      />
    </div>
  );
}
