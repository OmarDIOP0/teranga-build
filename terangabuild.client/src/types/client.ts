// API list item (ClientListDto)
export interface ClientListItem {
  id: string;
  code: string;
  raisonSociale: string;
  typeClient?: string;
  telephone?: string;
  email?: string;
  ville?: string;
  statut: string; // "Actif" | "Inactif" | "Suspendu" | "Archive"
  nombreChantiers: number;
}

// API detail item (ClientDto)
export interface ClientDetail {
  id: string;
  code: string;
  raisonSociale: string;
  typeClient?: string;
  ninea?: string;
  adresse?: string;
  ville?: string;
  pays?: string;
  telephone?: string;
  telephoneMobile?: string;
  email?: string;
  contactNom?: string;
  contactPrenom?: string;
  contactFonction?: string;
  contactTelephone?: string;
  contactEmail?: string;
  delaiPaiementJours: number;
  plafondCredit: number;
  notes?: string;
  statut: string;
  nombreChantiers: number;
  creeLe: string;
}

export const TYPE_CLIENT_CONFIG: Record<string, { label: string; className: string }> = {
  Particulier:    { label: "Particulier",    className: "bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/10 dark:text-blue-light-400" },
  Entreprise:     { label: "Entreprise",     className: "bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400" },
  Administration: { label: "Administration", className: "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400" },
};

export function getTypeClientConfig(type?: string) {
  return TYPE_CLIENT_CONFIG[type ?? ""] ?? {
    label: type ?? "—",
    className: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
  };
}
