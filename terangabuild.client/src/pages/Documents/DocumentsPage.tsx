import { useState, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import {
  FolderOpen, Upload, Search, Filter, ChevronDown,
  Download, Eye, Clock, User, HardDrive, Edit3, Trash2, Loader2
} from "lucide-react";
import {
  mockDocuments, TYPE_DOCUMENT_CONFIG, fmtTaille,
  type TypeDocument, type Document
} from "../../types/document";
import { api } from "../../lib/apiClient";
import type { PagedResult } from "../../types/chantier";
import { SlideOver } from "../../components/ui/SlideOver";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";

interface ChantierOpt { id: string; code: string; nom: string; }

// ─── Schema ───────────────────────────────────────────────────────────────────
const schema = z.object({
  nom:         z.string().min(3, "Nom requis (min. 3 caractères)"),
  type:        z.enum(["plan","contrat","pv","cctp","permis","facture_four","photo","rapport","autre"] as const),
  extension:   z.enum(["pdf","xlsx","dwg","jpg","png","docx","zip"] as const),
  chantierId:  z.string().optional(),
  taille:      z.number({ message: "Taille invalide" }).min(1),
  description: z.string().optional(),
});
type DocumentForm = z.infer<typeof schema>;

// ─── Helpers ─────────────────────────────────────────────────────────────────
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

function ExtBadge({ ext }: { ext: Document["extension"] }) {
  const colors: Record<Document["extension"], string> = {
    pdf:  "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",
    dwg:  "bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400",
    xlsx: "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400",
    docx: "bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/10 dark:text-blue-light-400",
    jpg:  "bg-theme-purple-500/10 text-theme-purple-500",
    png:  "bg-theme-purple-500/10 text-theme-purple-500",
    zip:  "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
  };
  return <span className={`inline-flex rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${colors[ext]}`}>{ext}</span>;
}

// ─── Document Form ────────────────────────────────────────────────────────────
function DocumentFormContent({ defaultValues, onSave, onCancel, mode }: {
  defaultValues?: Partial<DocumentForm>;
  onSave: (data: DocumentForm) => Promise<void>;
  onCancel: () => void;
  mode: "upload" | "edit";
}) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<DocumentForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      type: "autre",
      extension: "pdf",
      taille: 0,
      ...defaultValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSave)} className="space-y-4" noValidate>
      {mode === "upload" && (
        <div className="rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-700 p-6 text-center bg-gray-50 dark:bg-gray-800/40">
          <Upload size={28} className="mx-auto text-gray-300 dark:text-gray-600 mb-2" />
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Glissez-déposez votre fichier ici,<br />
            <span className="text-brand-500 font-medium cursor-pointer hover:underline">ou cliquez pour choisir</span>
          </p>
          <p className="text-xs text-gray-400 mt-1">PDF, DWG, XLSX, DOCX, JPG, PNG, ZIP</p>
        </div>
      )}

      <Field label="Nom du document *" error={errors.nom?.message}>
        <input {...register("nom")} placeholder="Plan de masse — Résidence v2" className={inputCls(errors.nom?.message)} />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Type de document *" error={errors.type?.message}>
          <select {...register("type")} className={inputCls(errors.type?.message)}>
            {(Object.keys(TYPE_DOCUMENT_CONFIG) as TypeDocument[]).map(t => (
              <option key={t} value={t}>{TYPE_DOCUMENT_CONFIG[t].icon} {TYPE_DOCUMENT_CONFIG[t].label}</option>
            ))}
          </select>
        </Field>
        <Field label="Format (extension) *" error={errors.extension?.message}>
          <select {...register("extension")} className={inputCls(errors.extension?.message)}>
            {(["pdf","xlsx","dwg","jpg","png","docx","zip"] as const).map(e => (
              <option key={e} value={e}>{e.toUpperCase()}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Chantier" error={errors.chantierId?.message}>
        <select {...register("chantierId")} className={inputCls(errors.chantierId?.message)}>
          <option value="">— Document général (hors chantier) —</option>
          {chantiers.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
        </select>
      </Field>

      <Field label="Taille (Ko) *" error={errors.taille?.message}>
        <input
          type="number"
          {...register("taille", { valueAsNumber: true })}
          min={1}
          placeholder="2048"
          className={inputCls(errors.taille?.message)}
        />
      </Field>

      <Field label="Description" error={errors.description?.message}>
        <textarea {...register("description")} rows={3} placeholder="Contexte, version, remarques…" className={`${inputCls()} resize-none`} />
      </Field>

      <div className="flex items-center justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors">
          Annuler
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60 transition-colors"
        >
          {isSubmitting && <Loader2 size={14} className="animate-spin" />}
          {mode === "upload" ? "Déposer" : "Enregistrer"}
        </button>
      </div>
    </form>
  );
}

// ─── Table Row ────────────────────────────────────────────────────────────────
function DocumentRow({ doc, onEdit, onDelete }: { doc: Document; onEdit: () => void; onDelete: () => void }) {
  const typeCfg = TYPE_DOCUMENT_CONFIG[doc.type];
  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-white/[0.02] transition-colors">
      <td className="py-3 pl-5 pr-3">
        <div className="flex items-center gap-3">
          <span className="text-xl">{typeCfg.icon}</span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-[260px]">{doc.nom}</p>
            <div className="flex items-center gap-2 mt-0.5">
              <ExtBadge ext={doc.extension} />
              {doc.version > 1 && <span className="text-xs text-gray-400">v{doc.version}</span>}
            </div>
          </div>
        </div>
      </td>
      <td className="px-3 py-3">
        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${typeCfg.color}`}>{typeCfg.label}</span>
      </td>
      <td className="px-3 py-3">
        {doc.chantierNom
          ? <p className="text-sm text-gray-600 dark:text-gray-300 truncate max-w-[160px]">{doc.chantierNom}</p>
          : <span className="text-xs text-gray-400">—</span>}
      </td>
      <td className="px-3 py-3">
        <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
          <HardDrive size={11} className="text-gray-400 shrink-0" />{fmtTaille(doc.taille)}
        </div>
      </td>
      <td className="px-3 py-3">
        <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
          <Clock size={11} className="text-gray-400 shrink-0" />{doc.dateAjout}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-0.5">
          <User size={11} className="text-gray-300 shrink-0" />{doc.ajoutePar}
        </div>
      </td>
      <td className="py-3 pl-3 pr-5">
        <div className="flex items-center gap-1">
          <button className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-gray-100 text-gray-500 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 transition-colors" title="Aperçu">
            <Eye size={14} />
          </button>
          <button className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-success-50 text-success-600 hover:bg-success-100 dark:bg-success-500/10 dark:text-success-400 dark:hover:bg-success-500/20 transition-colors" title="Télécharger">
            <Download size={14} />
          </button>
          <button onClick={onEdit} className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-brand-50 text-brand-600 hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-400 dark:hover:bg-brand-500/20 transition-colors" title="Modifier">
            <Edit3 size={14} />
          </button>
          <button onClick={onDelete} className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-error-50 text-error-500 hover:bg-error-100 dark:bg-error-500/10 dark:text-error-400 dark:hover:bg-error-500/20 transition-colors" title="Supprimer">
            <Trash2 size={14} />
          </button>
        </div>
      </td>
    </tr>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function DocumentsPage() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<TypeDocument | "">("");
  const [filterChantier, setFilterChantier] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const [docs, setDocs] = useState<Document[]>(mockDocuments);
  const [chantiers, setChantiers] = useState<ChantierOpt[]>([]);

  // Load chantiers from API for the select field
  useEffect(() => {
    api.get<PagedResult<ChantierOpt>>("/chantier?pageSize=200")
      .then(res => setChantiers(res.items))
      .catch(() => setChantiers([]));
  }, []);
  const [slide, setSlide] = useState<{ open: boolean; edit?: Document }>({ open: false });
  const [confirm, setConfirm] = useState<{ open: boolean; id?: string; label?: string }>({ open: false });
  const [deleting, setDeleting] = useState(false);

  const totalTaille = useMemo(() => docs.reduce((s, d) => s + d.taille, 0), [docs]);
  const planCount = useMemo(() => docs.filter(d => d.type === "plan").length, [docs]);
  const contratCount = useMemo(() => docs.filter(d => d.type === "contrat").length, [docs]);

  const filtered = useMemo(() => docs.filter(d => {
    const q = search.toLowerCase();
    const matchQ = !q || d.nom.toLowerCase().includes(q) || (d.chantierNom ?? "").toLowerCase().includes(q) || d.ajoutePar.toLowerCase().includes(q);
    const matchC = !filterChantier || (filterChantier === "__none" ? !d.chantierNom : d.chantierNom === filterChantier);
    return matchQ && (!filterType || d.type === filterType) && matchC;
  }), [docs, search, filterType, filterChantier]);

  const typeCounts = useMemo(() =>
    (Object.keys(TYPE_DOCUMENT_CONFIG) as TypeDocument[]).map(t => ({
      type: t, count: docs.filter(d => d.type === t).length, cfg: TYPE_DOCUMENT_CONFIG[t],
    })).filter(x => x.count > 0),
  [docs]);

  const handleSave = async (data: DocumentForm) => {
    await new Promise(r => setTimeout(r, 600));
    const chantier = data.chantierId
      ? chantiers.find(c => c.id === data.chantierId)
      : undefined;

    if (slide.edit) {
      setDocs(prev => prev.map(d => d.id === slide.edit!.id ? {
        ...d, nom: data.nom, type: data.type, extension: data.extension,
        taille: data.taille,
        chantierId: data.chantierId || undefined,
        chantierNom: chantier?.nom,
        description: data.description || undefined,
        version: d.version + 1,
      } : d));
      toast.success("Document mis à jour");
    } else {
      const newDoc: Document = {
        id: Date.now().toString(),
        nom: data.nom,
        type: data.type,
        extension: data.extension,
        taille: data.taille,
        chantierId: data.chantierId || undefined,
        chantierNom: chantier?.nom,
        dateAjout: new Date().toISOString().slice(0, 10),
        ajoutePar: "Aliou Diop",
        version: 1,
        description: data.description || undefined,
      };
      setDocs(prev => [newDoc, ...prev]);
      toast.success("Document déposé");
    }
    setSlide({ open: false });
  };

  const handleDelete = async () => {
    setDeleting(true);
    await new Promise(r => setTimeout(r, 500));
    setDocs(prev => prev.filter(d => d.id !== confirm.id));
    setDeleting(false);
    setConfirm({ open: false });
    toast.success("Document supprimé");
  };

  const toForm = (d: Document): Partial<DocumentForm> => ({
    nom: d.nom, type: d.type, extension: d.extension,
    chantierId: d.chantierId, taille: d.taille,
    description: d.description,
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Documents & GED</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Gestion électronique des documents de chantier</p>
        </div>
        <button onClick={() => setSlide({ open: true })} className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 transition-colors">
          <Upload size={16} />Déposer un document
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Total documents", value: String(docs.length),   icon: <FolderOpen size={20} />, color: "bg-brand-50 dark:bg-brand-500/10" },
          { label: "Stockage utilisé", value: fmtTaille(totalTaille), icon: <HardDrive size={20} />,  color: "bg-gray-100 dark:bg-gray-800" },
          { label: "Plans",           value: String(planCount),     icon: <span>📐</span>,           color: "bg-brand-50 dark:bg-brand-500/10" },
          { label: "Contrats",        value: String(contratCount),  icon: <span>📋</span>,           color: "bg-accent-50 dark:bg-accent-500/10" },
        ].map(s => (
          <div key={s.label} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{s.label}</p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">{s.value}</p>
              </div>
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${s.color}`}>{s.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Type filter chips */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilterType("")}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${!filterType ? "bg-brand-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"}`}
        >
          Tous ({docs.length})
        </button>
        {typeCounts.map(({ type, count, cfg }) => (
          <button
            key={type}
            onClick={() => setFilterType(filterType === type ? "" : type)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${filterType === type ? "bg-brand-600 text-white" : `${cfg.color} hover:opacity-80`}`}
          >
            <span>{cfg.icon}</span>{cfg.label} ({count})
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-gray-100 dark:border-gray-800 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-xs">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Nom, chantier, auteur…" className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm text-gray-700 placeholder-gray-400 focus:border-brand-400 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200" />
          </div>
          <button onClick={() => setShowFilters(v => !v)} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors">
            <Filter size={14} />Chantier<ChevronDown size={12} className={`transition-transform ${showFilters ? "rotate-180" : ""}`} />
          </button>
        </div>

        {showFilters && (
          <div className="flex flex-wrap gap-3 border-b border-gray-100 dark:border-gray-800 px-4 py-3">
            <select value={filterChantier} onChange={e => setFilterChantier(e.target.value)} className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 focus:outline-none">
              <option value="">Tous les chantiers</option>
              <option value="__none">Sans chantier</option>
              {chantiers.map(c => <option key={c.id} value={c.nom}>{c.nom}</option>)}
            </select>
            {filterChantier && (
              <button onClick={() => setFilterChantier("")} className="text-xs text-brand-500 hover:text-brand-600 font-medium">Réinitialiser</button>
            )}
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                {["Document", "Type", "Chantier", "Taille", "Ajouté le", "Actions"].map(h => (
                  <th key={h} className="py-3 px-3 first:pl-5 last:pr-5 text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="py-12 text-center text-sm text-gray-400">Aucun document trouvé</td></tr>
              ) : filtered.map(d => (
                <DocumentRow
                  key={d.id} doc={d}
                  onEdit={() => setSlide({ open: true, edit: d })}
                  onDelete={() => setConfirm({ open: true, id: d.id, label: d.nom })}
                />
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 dark:border-gray-800 px-5 py-3 flex items-center justify-between">
          <p className="text-xs text-gray-400">{filtered.length} document(s)</p>
          <p className="text-xs text-gray-400">{fmtTaille(filtered.reduce((s, d) => s + d.taille, 0))} sélectionnés</p>
        </div>
      </div>

      {/* SlideOver */}
      <SlideOver
        isOpen={slide.open}
        onClose={() => setSlide({ open: false })}
        title={slide.edit ? "Modifier le document" : "Déposer un document"}
        subtitle={slide.edit ? slide.edit.nom : "Renseignez les métadonnées du fichier"}
      >
        {slide.open && (
          <DocumentFormContent
            key={slide.edit?.id ?? "new"}
            mode={slide.edit ? "edit" : "upload"}
            defaultValues={slide.edit ? toForm(slide.edit) : undefined}
            onSave={handleSave}
            onCancel={() => setSlide({ open: false })}
          />
        )}
      </SlideOver>

      <ConfirmDialog
        isOpen={confirm.open}
        onClose={() => setConfirm({ open: false })}
        onConfirm={handleDelete}
        loading={deleting}
        title="Supprimer le document"
        message={`Êtes-vous sûr de vouloir supprimer "${confirm.label}" ? Cette action est irréversible.`}
        confirmLabel="Supprimer"
      />
    </div>
  );
}
