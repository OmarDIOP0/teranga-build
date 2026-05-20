import { useState } from "react";
import {
  Building2, Users, CreditCard, Bell, Save, Plus, Trash2,
  Shield, Check, Mail, Globe, Edit3
} from "lucide-react";

type Tab = "entreprise" | "utilisateurs" | "facturation" | "notifications";

interface User {
  id: string;
  nom: string;
  email: string;
  role: "admin" | "conducteur" | "comptable" | "lecture";
  statut: "actif" | "invite";
  initials: string;
  color: string;
}

const ROLES: Record<User["role"], { label: string; desc: string }> = {
  admin:      { label: "Administrateur", desc: "Accès complet" },
  conducteur: { label: "Conducteur de travaux", desc: "Chantiers + planning + achats" },
  comptable:  { label: "Comptable", desc: "Facturation + situations + rapports" },
  lecture:    { label: "Lecture seule", desc: "Consultation uniquement" },
};

const mockUsers: User[] = [
  { id: "u1", nom: "Aliou Diop",    email: "adiop@idconstruction.sn",    role: "admin",      statut: "actif",   initials: "AD", color: "bg-brand-500" },
  { id: "u2", nom: "Marème Fall",   email: "mfall@idconstruction.sn",    role: "comptable",  statut: "actif",   initials: "MF", color: "bg-accent-500" },
  { id: "u3", nom: "Boubacar Sow",  email: "bsow@idconstruction.sn",     role: "conducteur", statut: "actif",   initials: "BS", color: "bg-success-600" },
  { id: "u4", nom: "Sokhna Diallo", email: "sdiallo@idconstruction.sn",  role: "conducteur", statut: "actif",   initials: "SD", color: "bg-warning-500" },
  { id: "u5", nom: "Invité",        email: "invite@example.com",          role: "lecture",    statut: "invite",  initials: "IN", color: "bg-gray-400" },
];

function TabBtn({ label, icon, active, onClick }: {
  label: string; icon: React.ReactNode; active: boolean; onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
        active
          ? "border-brand-600 text-brand-600 dark:border-brand-400 dark:text-brand-400"
          : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function Field({ label, type = "text", placeholder, defaultValue, disabled }: {
  label: string; type?: string; placeholder?: string; defaultValue?: string; disabled?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">{label}</label>
      <input
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        disabled={disabled}
        className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:border-brand-400 focus:outline-none disabled:bg-gray-50 disabled:text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:placeholder-gray-500 dark:disabled:bg-gray-800/50"
      />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
      <h3 className="text-sm font-semibold text-gray-800 dark:text-white mb-4">{title}</h3>
      {children}
    </div>
  );
}

export default function ParametresPage() {
  const [tab, setTab] = useState<Tab>("entreprise");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Paramètres</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Configuration de votre espace TerangaBuild
          </p>
        </div>
        {tab !== "utilisateurs" && (
          <button
            onClick={handleSave}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-all ${
              saved ? "bg-success-600" : "bg-brand-600 hover:bg-brand-700"
            }`}
          >
            {saved ? <Check size={16} /> : <Save size={16} />}
            {saved ? "Enregistré !" : "Enregistrer"}
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b border-gray-200 dark:border-gray-800 overflow-x-auto">
        <TabBtn label="Entreprise"    icon={<Building2 size={15} />}  active={tab === "entreprise"}    onClick={() => setTab("entreprise")} />
        <TabBtn label="Utilisateurs"  icon={<Users size={15} />}      active={tab === "utilisateurs"}  onClick={() => setTab("utilisateurs")} />
        <TabBtn label="Facturation"   icon={<CreditCard size={15} />} active={tab === "facturation"}   onClick={() => setTab("facturation")} />
        <TabBtn label="Notifications" icon={<Bell size={15} />}       active={tab === "notifications"} onClick={() => setTab("notifications")} />
      </div>

      {/* Entreprise */}
      {tab === "entreprise" && (
        <div className="space-y-5">
          <Section title="Informations générales">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field label="Raison sociale" defaultValue="ID Construction SARL" placeholder="Raison sociale" />
              </div>
              <Field label="NINEA" defaultValue="00123456-7A8" placeholder="NINEA" />
              <Field label="RCCM" placeholder="RCCM" />
              <Field label="Téléphone principal" defaultValue="+221 33 820 00 00" placeholder="+221…" />
              <Field label="Email" defaultValue="contact@idconstruction.sn" type="email" />
              <div className="sm:col-span-2">
                <Field label="Adresse" defaultValue="15, Avenue Bourguiba, Plateau, Dakar" placeholder="Adresse" />
              </div>
              <Field label="Ville" defaultValue="Dakar" />
              <Field label="Région" defaultValue="Dakar" />
            </div>
          </Section>

          <Section title="Contact & Réseaux">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <Globe size={14} className="text-gray-400 shrink-0" />
                <Field label="Site web" placeholder="https://…" />
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-gray-400 shrink-0" />
                <Field label="Email facturation" placeholder="facturation@…" />
              </div>
            </div>
          </Section>

          <Section title="Logo & Identité visuelle">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-brand-600 text-2xl font-bold text-white shrink-0">
                ID
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Logo actuel — apparaît sur les devis, situations et factures</p>
                <button className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors">
                  <Edit3 size={13} />
                  Changer le logo
                </button>
              </div>
            </div>
          </Section>
        </div>
      )}

      {/* Utilisateurs */}
      {tab === "utilisateurs" && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500 dark:text-gray-400">{mockUsers.length} utilisateurs dans votre espace</p>
            <button className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 transition-colors">
              <Plus size={16} />
              Inviter un utilisateur
            </button>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  {["Utilisateur", "Rôle", "Statut", "Actions"].map(h => (
                    <th key={h} className="py-3 px-4 first:pl-5 last:pr-5 text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mockUsers.map(u => (
                  <tr key={u.id} className="border-b border-gray-100 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 pl-5 pr-4">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${u.color}`}>
                          {u.initials}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{u.nom}</p>
                          <p className="text-xs text-gray-400">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{ROLES[u.role].label}</p>
                        <p className="text-xs text-gray-400">{ROLES[u.role].desc}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        u.statut === "actif"
                          ? "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400"
                          : "bg-warning-50 text-warning-600 dark:bg-warning-500/10 dark:text-warning-400"
                      }`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${u.statut === "actif" ? "bg-success-500" : "bg-warning-400"}`} />
                        {u.statut === "actif" ? "Actif" : "Invitation envoyée"}
                      </span>
                    </td>
                    <td className="py-3 pl-4 pr-5">
                      <div className="flex items-center gap-1">
                        <button className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 transition-colors">
                          <Edit3 size={14} />
                        </button>
                        {u.role !== "admin" && (
                          <button className="rounded-lg p-1.5 text-gray-400 hover:bg-error-50 hover:text-error-500 dark:hover:bg-error-500/10 transition-colors">
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="flex items-center gap-3 mb-3">
              <Shield size={16} className="text-brand-600 dark:text-brand-400" />
              <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Rôles & Permissions</h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {(Object.entries(ROLES) as [User["role"], { label: string; desc: string }][]).map(([role, { label, desc }]) => (
                <div key={role} className="flex items-start gap-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 p-3">
                  <div className="mt-0.5 h-5 w-5 rounded-full bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center shrink-0">
                    <Shield size={10} className="text-brand-600 dark:text-brand-400" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-800 dark:text-white">{label}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Facturation */}
      {tab === "facturation" && (
        <div className="space-y-5">
          <Section title="Paramètres de facturation">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Préfixe factures" defaultValue="FAC" placeholder="FAC" />
              <Field label="Préfixe devis" defaultValue="DEV" placeholder="DEV" />
              <Field label="Préfixe situations de travaux" defaultValue="SIT" placeholder="SIT" />
              <Field label="Numéro de départ" defaultValue="001" placeholder="001" />
            </div>
          </Section>

          <Section title="TVA & Taxes">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Taux TVA par défaut</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    defaultValue="18"
                    className="w-24 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-700 focus:border-brand-400 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
                  />
                  <span className="text-sm text-gray-500">% (Sénégal — TVA standard)</span>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Retenue de garantie</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    defaultValue="5"
                    className="w-24 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-700 focus:border-brand-400 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
                  />
                  <span className="text-sm text-gray-500">% du montant HT</span>
                </div>
              </div>
            </div>
          </Section>

          <Section title="Coordonnées bancaires (pour factures)">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Banque" placeholder="Ex : SGBS, BNDE…" />
              <Field label="Numéro de compte" placeholder="IBAN ou compte local" />
              <div className="sm:col-span-2">
                <Field label="Titulaire du compte" defaultValue="ID Construction SARL" />
              </div>
            </div>
          </Section>

          <Section title="Mentions légales (bas de facture)">
            <div>
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Texte de pied de page</label>
              <textarea
                rows={3}
                defaultValue="En cas de retard de paiement, des pénalités de 1,5% par mois seront appliquées conformément à l'article 14 du contrat."
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:border-brand-400 focus:outline-none resize-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
              />
            </div>
          </Section>
        </div>
      )}

      {/* Notifications */}
      {tab === "notifications" && (
        <div className="space-y-5">
          <Section title="Alertes par email">
            {[
              { label: "Facture arrivant à échéance (J-7)", desc: "Reçus une semaine avant l'échéance", default: true },
              { label: "Facture en retard de paiement", desc: "Dès le premier jour de retard", default: true },
              { label: "Nouveau bon de commande créé", desc: "À chaque création d'un BDC", default: false },
              { label: "Livraison partielle reçue", desc: "À chaque réception partielle de commande", default: true },
              { label: "Maintenance matériel prévue (J-14)", desc: "Deux semaines avant la date de maintenance", default: true },
              { label: "Contrat arrivant à terme (30 jours)", desc: "Pour les CDD et consultants", default: true },
              { label: "Dépassement budgétaire chantier", desc: "Quand les dépenses dépassent l'avancement", default: false },
              { label: "Récapitulatif hebdomadaire", desc: "Résumé des activités chaque lundi matin", default: false },
            ].map(n => (
              <div key={n.label} className="flex items-start justify-between py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-800 dark:text-white">{n.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{n.desc}</p>
                </div>
                <button
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                    n.default ? "bg-brand-600" : "bg-gray-200 dark:bg-gray-700"
                  } focus:outline-none`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
                      n.default ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            ))}
          </Section>
        </div>
      )}
    </div>
  );
}
