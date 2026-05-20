export type StatutBdc = "brouillon" | "envoye" | "confirme" | "recu_partiel" | "recu" | "annule";
export type CategorieAchat = "materiaux" | "outillage" | "location" | "sous_traitance" | "fournitures" | "autre";

export interface LigneBdc {
  id: string;
  designation: string;
  unite: string;
  quantite: number;
  prixUnitaire: number;
  montantHT: number;
  quantiteRecue: number;
}

export interface Fournisseur {
  id: string;
  nom: string;
  contact: string;
  telephone: string;
  email?: string;
  ville: string;
  categorie: CategorieAchat;
  actif: boolean;
}

export interface BonDeCommande {
  id: string;
  numero: string;
  reference: string;
  fournisseurId: string;
  fournisseurNom: string;
  chantierId: string;
  chantierNom: string;
  dateCommande: string;
  dateLivraisonPrevue: string;
  statut: StatutBdc;
  categorie: CategorieAchat;
  lignes: LigneBdc[];
  montantHT: number;
  tauxTVA: number;
  montantTVA: number;
  montantTTC: number;
  notes?: string;
}

export const STATUT_BDC_CONFIG: Record<StatutBdc, { label: string; className: string }> = {
  brouillon:      { label: "Brouillon",      className: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400" },
  envoye:         { label: "Envoyé",         className: "bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/10 dark:text-blue-light-400" },
  confirme:       { label: "Confirmé",       className: "bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400" },
  recu_partiel:   { label: "Reçu partiel.",  className: "bg-warning-50 text-warning-600 dark:bg-warning-500/10 dark:text-warning-400" },
  recu:           { label: "Reçu",           className: "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400" },
  annule:         { label: "Annulé",         className: "bg-error-50 text-error-600 dark:bg-error-500/10 dark:text-error-400" },
};

export const CATEGORIE_LABEL: Record<CategorieAchat, string> = {
  materiaux:       "Matériaux",
  outillage:       "Outillage",
  location:        "Location d'engins",
  sous_traitance:  "Sous-traitance",
  fournitures:     "Fournitures",
  autre:           "Autre",
};

// API-compatible types

// BonCommandeListDto
export interface BonCommandeApi {
  id: string;
  numero: string;
  statut: string;         // StatutCommande (PascalCase: Brouillon, Validee, Envoyee, …)
  dateCommande: string;
  dateLivraisonPrevue?: string;
  montantTTC: number;
  fournisseurNom: string;
  chantierNom?: string;
}

// FournisseurListDto
export interface FournisseurApi {
  id: string;
  code: string;
  raisonSociale: string;
  specialite?: string;
  telephone?: string;
  email?: string;
  ville?: string;
  statut: string;        // StatutGeneral
}

export const STATUT_COMMANDE_CONFIG: Record<string, { label: string; className: string }> = {
  Brouillon:         { label: "Brouillon",       className: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400" },
  Validee:           { label: "Validé",          className: "bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400" },
  Envoyee:           { label: "Envoyé",          className: "bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/10 dark:text-blue-light-400" },
  PartielementRecue: { label: "Reçu partiel.",   className: "bg-warning-50 text-warning-600 dark:bg-warning-500/10 dark:text-warning-400" },
  Recue:             { label: "Reçu",            className: "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400" },
  Annulee:           { label: "Annulé",          className: "bg-error-50 text-error-600 dark:bg-error-500/10 dark:text-error-400" },
  Litige:            { label: "Litige",          className: "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400" },
};
