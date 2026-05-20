// Enum values as returned by the backend (JsonStringEnumConverter)
export type StatutDevisApi =
  | "Brouillon"
  | "EnRevision"
  | "Soumis"
  | "EnNegociation"
  | "Accepte"
  | "Refuse"
  | "Expire"
  | "Annule";

// API list item (DevisListDto)
export interface DevisListItem {
  id: string;
  numero: string;
  objet: string;
  type: string;
  statut: StatutDevisApi;
  dateDevis: string;
  dateValidite?: string;
  montantTTC: number;
  clientNom: string;
  chantierNom?: string;
}

// API detail item (DevisDto)
export interface DevisDetail {
  id: string;
  numero: string;
  objet: string;
  description?: string;
  type: string;
  statut: StatutDevisApi;
  dateDevis: string;
  dateValidite?: string;
  delaiValiditeJours: number;
  montantHT: number;
  tauxTVA: number;
  montantTVA: number;
  montantTTC: number;
  tauxRemise: number;
  montantRemise: number;
  delaiExecutionJours?: number;
  conditionsPaiement?: string;
  numeroRevision: number;
  notes?: string;
  clientId: string;
  clientNom: string;
  chantierId?: string;
  chantierNom?: string;
  lignes: LigneDevisItem[];
  creeLe: string;
}

export interface LigneDevisItem {
  id: string;
  ordre: number;
  designation: string;
  description?: string;
  unite: string;
  quantite: number;
  prixUnitaire: number;
  tauxRemise: number;
  montantHT: number;
}

export const STATUT_DEVIS_CONFIG: Record<StatutDevisApi, { label: string; className: string }> = {
  Brouillon:     { label: "Brouillon",      className: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400" },
  EnRevision:    { label: "En révision",    className: "bg-warning-50 text-warning-700 dark:bg-warning-500/10 dark:text-warning-400" },
  Soumis:        { label: "Soumis",         className: "bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/10 dark:text-blue-light-400" },
  EnNegociation: { label: "En négociation", className: "bg-accent-50 text-accent-600 dark:bg-accent-500/10 dark:text-accent-400" },
  Accepte:       { label: "Accepté",        className: "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400" },
  Refuse:        { label: "Refusé",         className: "bg-error-50 text-error-600 dark:bg-error-500/10 dark:text-error-400" },
  Expire:        { label: "Expiré",         className: "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400" },
  Annule:        { label: "Annulé",         className: "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-500" },
};

export const UNITES_BTP = [
  "m²", "m³", "ml", "forfait", "u", "jour", "kg", "T", "h", "lot",
];
