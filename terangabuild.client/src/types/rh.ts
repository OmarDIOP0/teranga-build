export type TypeContrat = "cdi" | "cdd" | "journalier" | "stage" | "consultant";
export type StatutPersonnel = "actif" | "conge" | "suspendu" | "quitte";
export type Fonction = "ouvrier" | "chef_equipe" | "conducteur_travaux" | "chef_chantier" | "administratif" | "direction" | "technicien";

export interface Personnel {
  id: string;
  prenom: string;
  nom: string;
  fonction: Fonction;
  typeContrat: TypeContrat;
  statut: StatutPersonnel;
  salaireMensuel: number;
  dateEmbauche: string;
  dateFinContrat?: string;
  telephone: string;
  email?: string;
  chantierId?: string;
  chantierNom?: string;
  adresse?: string;
  cin?: string;
}

export const FONCTION_LABEL: Record<Fonction, string> = {
  ouvrier:            "Ouvrier",
  chef_equipe:        "Chef d'équipe",
  conducteur_travaux: "Conducteur de travaux",
  chef_chantier:      "Chef de chantier",
  administratif:      "Administratif",
  direction:          "Direction",
  technicien:         "Technicien",
};

export const CONTRAT_LABEL: Record<TypeContrat, string> = {
  cdi:        "CDI",
  cdd:        "CDD",
  journalier: "Journalier",
  stage:      "Stage",
  consultant: "Consultant",
};

export const STATUT_PERSONNEL_CONFIG: Record<StatutPersonnel, { label: string; className: string }> = {
  actif:    { label: "Actif",    className: "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400" },
  conge:    { label: "En congé", className: "bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/10 dark:text-blue-light-400" },
  suspendu: { label: "Suspendu", className: "bg-warning-50 text-warning-600 dark:bg-warning-500/10 dark:text-warning-400" },
  quitte:   { label: "A quitté", className: "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400" },
};

const COLORS = ["bg-brand-500","bg-accent-500","bg-success-600","bg-warning-500","bg-error-500","bg-theme-purple-500","bg-brand-400","bg-accent-600"];
const col = (i: number) => COLORS[i % COLORS.length];

export function avatarColor(id: string): string {
  const num = parseInt(id.replace(/\D/g, ""), 10) || 0;
  return col(num);
}

// API-compatible list item (EmployeListDto)
export interface EmployeApi {
  id: string;
  matricule: string;
  nom: string;
  prenom: string;
  poste: string;
  categorie: string; // CategorieEmploye
  typeContrat: string; // TypeContrat (PascalCase: CDI, CDD, Journalier…)
  telephone: string;
  salaireBase: number;
  statut: string; // StatutGeneral (Actif, Inactif, Suspendu, Archive)
}

export const STATUT_EMPLOYE_CONFIG: Record<string, { label: string; className: string }> = {
  Actif:    { label: "Actif",    className: "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400" },
  Inactif:  { label: "Inactif",  className: "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400" },
  Suspendu: { label: "Suspendu", className: "bg-warning-50 text-warning-600 dark:bg-warning-500/10 dark:text-warning-400" },
  Archive:  { label: "Archivé",  className: "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400" },
};

export const TYPE_CONTRAT_API_LABEL: Record<string, string> = {
  CDI:            "CDI",
  CDD:            "CDD",
  Journalier:     "Journalier",
  Stage:          "Stage",
  Interim:        "Intérim",
  Prestation:     "Prestation",
  Apprentissage:  "Apprentissage",
};
