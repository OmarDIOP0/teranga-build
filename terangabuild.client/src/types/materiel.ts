export type StatutMateriel = "disponible" | "en_service" | "en_maintenance" | "hors_service";
export type CategorieMateriel = "engin" | "outillage" | "vehicule" | "echafaudage" | "coffrage" | "autre";

export interface Materiel {
  id: string;
  reference: string;
  nom: string;
  categorie: CategorieMateriel;
  marque?: string;
  modele?: string;
  annee?: number;
  statut: StatutMateriel;
  chantierId?: string;
  chantierNom?: string;
  dateAffectation?: string;
  valeurAchat: number;
  prochaineMaintenance?: string;
  notes?: string;
}

export const STATUT_MATERIEL_CONFIG: Record<StatutMateriel, { label: string; className: string; dot: string }> = {
  disponible:      { label: "Disponible",      className: "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400", dot: "bg-success-500" },
  en_service:      { label: "En service",      className: "bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400",         dot: "bg-brand-500" },
  en_maintenance:  { label: "Maintenance",     className: "bg-warning-50 text-warning-600 dark:bg-warning-500/10 dark:text-warning-400", dot: "bg-warning-400" },
  hors_service:    { label: "Hors service",    className: "bg-error-50 text-error-600 dark:bg-error-500/10 dark:text-error-400",         dot: "bg-error-500" },
};

export const CATEGORIE_MATERIEL_LABEL: Record<CategorieMateriel, string> = {
  engin:        "Engin de chantier",
  outillage:    "Outillage",
  vehicule:     "Véhicule",
  echafaudage:  "Échafaudage",
  coffrage:     "Coffrage",
  autre:        "Autre",
};

// API-compatible list item (EquipementListDto)
export interface EquipementApi {
  id: string;
  code: string;
  designation: string;
  type: string;           // TypeEquipement
  statut: string;         // StatutEquipement
  proprietaire: string;   // ProprietaireEquipement
  marque?: string;
  immatriculation?: string;
  dateProchaineRevision?: string;
  maintenanceUrgente: boolean;
}

export const STATUT_EQUIPEMENT_CONFIG: Record<string, { label: string; className: string; dot: string }> = {
  Disponible:    { label: "Disponible",   className: "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400", dot: "bg-success-500" },
  EnUtilisation: { label: "En service",   className: "bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400",         dot: "bg-brand-500" },
  EnMaintenance: { label: "Maintenance",  className: "bg-warning-50 text-warning-600 dark:bg-warning-500/10 dark:text-warning-400", dot: "bg-warning-400" },
  EnPanne:       { label: "En panne",     className: "bg-error-50 text-error-600 dark:bg-error-500/10 dark:text-error-400",         dot: "bg-error-500" },
  HorsService:   { label: "Hors service", className: "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400",              dot: "bg-gray-400" },
  EnLocation:    { label: "En location",  className: "bg-accent-50 text-accent-600 dark:bg-accent-500/10 dark:text-accent-400",    dot: "bg-accent-500" },
};

export const TYPE_EQUIPEMENT_OPTIONS = [
  { value: "Grue",              label: "Grue" },
  { value: "Betonniere",        label: "Bétonnière" },
  { value: "Pelle",             label: "Pelle" },
  { value: "Chargeuse",         label: "Chargeuse" },
  { value: "Compacteur",        label: "Compacteur" },
  { value: "Camion",            label: "Camion" },
  { value: "Echafaudage",       label: "Échafaudage" },
  { value: "GroupeElectrogene", label: "Groupe électrogène" },
  { value: "CompresseurAir",    label: "Compresseur" },
  { value: "VibreurBeton",      label: "Vibreur béton" },
  { value: "NiveauLaser",       label: "Niveau laser" },
  { value: "Pompe",             label: "Pompe" },
  { value: "Vehicule",          label: "Véhicule" },
  { value: "PetitOutillage",    label: "Petit outillage" },
  { value: "Autre",             label: "Autre" },
] as const;
