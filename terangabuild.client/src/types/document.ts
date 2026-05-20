export type TypeDocument =
  | "plan"          // Plans d'architecte
  | "contrat"       // Contrats et marchés
  | "pv"            // PV de réception / chantier
  | "cctp"          // Cahier des clauses
  | "permis"        // Permis de construire
  | "facture_four"  // Factures fournisseurs
  | "photo"         // Photos chantier
  | "rapport"       // Rapports
  | "autre";

export interface Document {
  id: string;
  nom: string;
  type: TypeDocument;
  chantierId?: string;
  chantierNom?: string;
  taille: number; // Ko
  dateAjout: string;
  ajoutePar: string;
  version: number;
  description?: string;
  extension: "pdf" | "xlsx" | "dwg" | "jpg" | "png" | "docx" | "zip";
}

export const TYPE_DOCUMENT_CONFIG: Record<TypeDocument, { label: string; color: string; icon: string }> = {
  plan:        { label: "Plan",              color: "text-brand-600 bg-brand-50 dark:bg-brand-500/10 dark:text-brand-400",       icon: "📐" },
  contrat:     { label: "Contrat",           color: "text-accent-600 bg-accent-50 dark:bg-accent-500/10 dark:text-accent-400",   icon: "📋" },
  pv:          { label: "PV",               color: "text-success-600 bg-success-50 dark:bg-success-500/10 dark:text-success-400",icon: "✅" },
  cctp:        { label: "CCTP",             color: "text-brand-600 bg-brand-50 dark:bg-brand-500/10 dark:text-brand-400",        icon: "📖" },
  permis:      { label: "Permis",           color: "text-warning-600 bg-warning-50 dark:bg-warning-500/10 dark:text-warning-400",icon: "🏛️" },
  facture_four:{ label: "Facture four.",    color: "text-gray-600 bg-gray-100 dark:bg-gray-800 dark:text-gray-400",              icon: "🧾" },
  photo:       { label: "Photo",            color: "text-theme-purple-500 bg-theme-purple-500/10",                               icon: "📸" },
  rapport:     { label: "Rapport",          color: "text-gray-600 bg-gray-100 dark:bg-gray-800 dark:text-gray-400",              icon: "📊" },
  autre:       { label: "Autre",            color: "text-gray-500 bg-gray-50 dark:bg-gray-800 dark:text-gray-400",               icon: "📄" },
};

const fmt = (n: number) => n >= 1024 ? `${(n / 1024).toFixed(1)} Mo` : `${n} Ko`;

export function fmtTaille(ko: number): string { return fmt(ko); }

export const mockDocuments: Document[] = [
  { id:"d1",  nom:"Plan de masse — Résidence Les Baobabs v3",        type:"plan",         chantierId:"1", chantierNom:"Résidence Les Baobabs",       taille:4_820, dateAjout:"2025-08-10", ajoutePar:"Boubacar Sow",  version:3, extension:"pdf" },
  { id:"d2",  nom:"Plan RDC — Résidence Les Baobabs",                type:"plan",         chantierId:"1", chantierNom:"Résidence Les Baobabs",       taille:8_100, dateAjout:"2025-08-12", ajoutePar:"Boubacar Sow",  version:2, extension:"dwg" },
  { id:"d3",  nom:"Marché — Résidence Les Baobabs — SCI Dakar Invest",type:"contrat",     chantierId:"1", chantierNom:"Résidence Les Baobabs",       taille:2_240, dateAjout:"2025-07-15", ajoutePar:"Aliou Diop",    version:1, extension:"pdf" },
  { id:"d4",  nom:"CCTP Gros Œuvre — Résidence Les Baobabs",         type:"cctp",         chantierId:"1", chantierNom:"Résidence Les Baobabs",       taille:1_850, dateAjout:"2025-07-20", ajoutePar:"Boubacar Sow",  version:1, extension:"pdf" },
  { id:"d5",  nom:"Permis de construire — Résidence Les Baobabs",    type:"permis",       chantierId:"1", chantierNom:"Résidence Les Baobabs",       taille:980,   dateAjout:"2025-06-01", ajoutePar:"Marème Fall",   version:1, extension:"pdf" },
  { id:"d6",  nom:"PV réunion chantier 14 mai 2026",                 type:"pv",           chantierId:"1", chantierNom:"Résidence Les Baobabs",       taille:320,   dateAjout:"2026-05-14", ajoutePar:"Boubacar Sow",  version:1, extension:"pdf" },
  { id:"d7",  nom:"Photos chantier mai 2026",                        type:"photo",        chantierId:"1", chantierNom:"Résidence Les Baobabs",       taille:42_500,dateAjout:"2026-05-15", ajoutePar:"Mamadou Diallo",version:1, extension:"zip" },
  { id:"d8",  nom:"Plan structure — Immeuble Commercial Plateau",    type:"plan",         chantierId:"2", chantierNom:"Immeuble Commercial Plateau", taille:12_300,dateAjout:"2026-01-10", ajoutePar:"Sokhna Diallo", version:1, extension:"dwg" },
  { id:"d9",  nom:"Marché — Immeuble Commercial — SONES SA",         type:"contrat",      chantierId:"2", chantierNom:"Immeuble Commercial Plateau", taille:3_100, dateAjout:"2026-01-05", ajoutePar:"Aliou Diop",    version:2, extension:"pdf" },
  { id:"d10", nom:"Rapport mensuel avril 2026",                      type:"rapport",      taille:1_250,   dateAjout:"2026-05-02", ajoutePar:"Aliou Diop",    version:1, extension:"pdf" },
  { id:"d11", nom:"Facture CIMENTS DU SAHEL — BDC-001",              type:"facture_four", chantierId:"1", chantierNom:"Résidence Les Baobabs",       taille:450,   dateAjout:"2026-03-18", ajoutePar:"Marème Fall",   version:1, extension:"pdf" },
  { id:"d12", nom:"Plan façade — Résidence Universitaire Ziguinchor",type:"plan",         chantierId:"7", chantierNom:"Résidence Universitaire Ziguinchor", taille:6_700, dateAjout:"2026-02-20", ajoutePar:"Aminata Badji", version:1, extension:"pdf" },
];
