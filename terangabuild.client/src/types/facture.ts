// Enum values as returned by the backend (JsonStringEnumConverter)
export type StatutFactureApi =
  | "Brouillon"
  | "Emise"
  | "Envoyee"
  | "PartielementPayee"
  | "Payee"
  | "EnRetard"
  | "Contentieux"
  | "Annulee";

export type ModePaiementApi =
  | "Especes"
  | "Cheque"
  | "VirementBancaire"
  | "MobileMoney"
  | "Lettre_Change"
  | "Compensation";

// API list item (FactureListDto)
export interface FactureListItem {
  id: string;
  numero: string;
  objet: string;
  type: string;
  statut: StatutFactureApi;
  dateFacture: string;
  dateEcheance: string;
  montantTTC: number;
  montantPaye: number;
  resteAPayer: number;
  clientNom: string;
  chantierNom?: string;
  estEnRetard: boolean;
}

// API detail item (FactureDto)
export interface FactureDetail {
  id: string;
  numero: string;
  objet: string;
  type: string;
  statut: StatutFactureApi;
  dateFacture: string;
  dateEcheance: string;
  numeroSituation?: number;
  montantHT: number;
  tauxTVA: number;
  montantTVA: number;
  montantTTC: number;
  tauxRetenueGarantie: number;
  montantRetenueGarantie: number;
  montantNetAPayer: number;
  montantPaye: number;
  resteAPayer: number;
  montantPenalites: number;
  notes?: string;
  clientId: string;
  clientNom: string;
  chantierId?: string;
  chantierNom?: string;
  devisId?: string;
  devisNumero?: string;
  lignes: LigneFactureItem[];
  paiements: PaiementItem[];
  creeLe: string;
}

export interface LigneFactureItem {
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

export interface PaiementItem {
  id: string;
  factureId: string;
  factureNumero: string;
  montant: number;
  datePaiement: string;
  mode: ModePaiementApi;
  reference?: string;
  notes?: string;
  creeLe: string;
}

export const STATUT_FACTURE_CONFIG: Record<StatutFactureApi, { label: string; className: string }> = {
  Brouillon:         { label: "Brouillon",    className: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400" },
  Emise:             { label: "Émise",        className: "bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/10 dark:text-blue-light-400" },
  Envoyee:           { label: "Envoyée",      className: "bg-blue-light-50 text-blue-light-600 dark:bg-blue-light-500/10 dark:text-blue-light-300" },
  PartielementPayee: { label: "Part. payée",  className: "bg-accent-50 text-accent-600 dark:bg-accent-500/10 dark:text-accent-400" },
  Payee:             { label: "Payée",        className: "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400" },
  EnRetard:          { label: "En retard",    className: "bg-error-50 text-error-600 dark:bg-error-500/10 dark:text-error-400" },
  Contentieux:       { label: "Contentieux",  className: "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400" },
  Annulee:           { label: "Annulée",      className: "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-500" },
};

export const MODE_PAIEMENT_LABEL: Record<ModePaiementApi, string> = {
  Especes:         "Espèces",
  Cheque:          "Chèque",
  VirementBancaire:"Virement bancaire",
  MobileMoney:     "Mobile Money",
  Lettre_Change:   "Lettre de change",
  Compensation:    "Compensation",
};
