// Enum values as returned by the backend (JsonStringEnumConverter)
export type StatutChantierApi =
  | "Prospection"
  | "Planifie"
  | "EnPreparation"
  | "EnCours"
  | "Suspendu"
  | "Termine"
  | "Abandonne"
  | "EnGarantie";

// API list item (ChantierListDto)
export interface ChantierListItem {
  id: string;
  code: string;
  nom: string;
  type: string;
  statut: StatutChantierApi;
  priorite: string;
  ville?: string;
  region?: string;
  dateDebutPrevue?: string;
  dateFinPrevue?: string;
  budgetPrevisionnel: number;
  pourcentageAvancement: number;
  clientNom: string;
}

// API detail item (ChantierDto)
export interface ChantierDetail {
  id: string;
  code: string;
  nom: string;
  description?: string;
  type: string;
  statut: StatutChantierApi;
  priorite: string;
  adresse?: string;
  ville?: string;
  region?: string;
  dateDebutPrevue?: string;
  dateFinPrevue?: string;
  dateDebutReelle?: string;
  dateFinReelle?: string;
  budgetPrevisionnel: number;
  montantDepense: number;
  montantFacture: number;
  pourcentageAvancement: number;
  numeroPermis?: string;
  numeroMarche?: string;
  notes?: string;
  clientId: string;
  clientNom: string;
  chefChantierId?: string;
  chefChantierNom?: string;
  creeLe: string;
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export const STATUT_CHANTIER_CONFIG: Record<StatutChantierApi, { label: string; className: string }> = {
  Prospection:   { label: "Prospection",    className: "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400" },
  Planifie:      { label: "Planifié",       className: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400" },
  EnPreparation: { label: "En préparation", className: "bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/10 dark:text-blue-light-400" },
  EnCours:       { label: "En cours",       className: "bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400" },
  Suspendu:      { label: "Suspendu",       className: "bg-warning-50 text-warning-700 dark:bg-warning-500/10 dark:text-warning-400" },
  Termine:       { label: "Terminé",        className: "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400" },
  Abandonne:     { label: "Abandonné",      className: "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-500" },
  EnGarantie:    { label: "En garantie",    className: "bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-400" },
};

export const REGIONS_SENEGAL = [
  "Dakar", "Thiès", "Diourbel", "Saint-Louis", "Louga",
  "Fatick", "Kaolack", "Kaffrine", "Kolda", "Ziguinchor",
  "Sédhiou", "Tambacounda", "Kédougou", "Matam",
];
