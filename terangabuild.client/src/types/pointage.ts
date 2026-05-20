export type TypePersonnel =
  | "maçon"
  | "ferrailleur"
  | "coffreur"
  | "carreleur"
  | "plombier"
  | "électricien"
  | "conducteur_engin"
  | "manœuvre"
  | "chef_equipe";

export interface Ouvrier {
  id: string;
  prenom: string;
  nom: string;
  type: TypePersonnel;
  tauxJournalier: number; // FCFA/jour
  chantierId: string;
  chantierNom: string;
  actif: boolean;
}

export interface LignePointage {
  ouvrierId: string;
  heuresNormales: number;
  heuresSup: number;
  present: boolean;
  absence?: "maladie" | "conge" | "injustifiee";
}

export interface Pointage {
  id: string;
  date: string;
  chantierId: string;
  chantierNom: string;
  lignes: LignePointage[];
  valide: boolean;
}

export const TYPE_PERSONNEL_LABEL: Record<TypePersonnel, string> = {
  maçon:            "Maçon",
  ferrailleur:      "Ferrailleur",
  coffreur:         "Coffreur",
  carreleur:        "Carreleur",
  plombier:         "Plombier",
  électricien:      "Électricien",
  conducteur_engin: "Conducteur d'engin",
  manœuvre:         "Manœuvre",
  chef_equipe:      "Chef d'équipe",
};

export const ABSENCE_LABEL: Record<NonNullable<LignePointage["absence"]>, string> = {
  maladie:     "Maladie",
  conge:       "Congé",
  injustifiee: "Injustifiée",
};

// ── Mock data ──────────────────────────────────────────────────────────────────

export const mockOuvriers: Ouvrier[] = [
  { id: "o1",  prenom: "Mamadou",   nom: "Diallo",    type: "chef_equipe",    tauxJournalier: 25_000, chantierId: "1", chantierNom: "Résidence Les Baobabs",       actif: true },
  { id: "o2",  prenom: "Ibrahima",  nom: "Sow",       type: "maçon",          tauxJournalier: 18_000, chantierId: "1", chantierNom: "Résidence Les Baobabs",       actif: true },
  { id: "o3",  prenom: "Ousmane",   nom: "Ndiaye",    type: "ferrailleur",    tauxJournalier: 20_000, chantierId: "1", chantierNom: "Résidence Les Baobabs",       actif: true },
  { id: "o4",  prenom: "Cheikh",    nom: "Mbaye",     type: "coffreur",       tauxJournalier: 19_000, chantierId: "1", chantierNom: "Résidence Les Baobabs",       actif: true },
  { id: "o5",  prenom: "Abdoulaye", nom: "Fall",      type: "manœuvre",       tauxJournalier: 12_000, chantierId: "1", chantierNom: "Résidence Les Baobabs",       actif: true },
  { id: "o6",  prenom: "Modou",     nom: "Gueye",     type: "manœuvre",       tauxJournalier: 12_000, chantierId: "1", chantierNom: "Résidence Les Baobabs",       actif: true },
  { id: "o7",  prenom: "Alioune",   nom: "Diop",      type: "chef_equipe",    tauxJournalier: 25_000, chantierId: "2", chantierNom: "Immeuble Commercial Plateau", actif: true },
  { id: "o8",  prenom: "Pape",      nom: "Sarr",      type: "conducteur_engin",tauxJournalier: 28_000, chantierId: "2", chantierNom: "Immeuble Commercial Plateau", actif: true },
  { id: "o9",  prenom: "Lamine",    nom: "Ba",        type: "maçon",          tauxJournalier: 18_000, chantierId: "2", chantierNom: "Immeuble Commercial Plateau", actif: true },
  { id: "o10", prenom: "Serigne",   nom: "Toure",     type: "électricien",    tauxJournalier: 22_000, chantierId: "2", chantierNom: "Immeuble Commercial Plateau", actif: true },
];

export const mockPointages: Pointage[] = [
  {
    id: "pt1", date: "2026-05-19", chantierId: "1", chantierNom: "Résidence Les Baobabs",
    valide: false,
    lignes: [
      { ouvrierId: "o1", heuresNormales: 8, heuresSup: 0, present: true },
      { ouvrierId: "o2", heuresNormales: 8, heuresSup: 2, present: true },
      { ouvrierId: "o3", heuresNormales: 8, heuresSup: 0, present: true },
      { ouvrierId: "o4", heuresNormales: 0, heuresSup: 0, present: false, absence: "maladie" },
      { ouvrierId: "o5", heuresNormales: 8, heuresSup: 0, present: true },
      { ouvrierId: "o6", heuresNormales: 8, heuresSup: 1, present: true },
    ],
  },
  {
    id: "pt2", date: "2026-05-18", chantierId: "1", chantierNom: "Résidence Les Baobabs",
    valide: true,
    lignes: [
      { ouvrierId: "o1", heuresNormales: 8, heuresSup: 0, present: true },
      { ouvrierId: "o2", heuresNormales: 8, heuresSup: 0, present: true },
      { ouvrierId: "o3", heuresNormales: 8, heuresSup: 0, present: true },
      { ouvrierId: "o4", heuresNormales: 8, heuresSup: 0, present: true },
      { ouvrierId: "o5", heuresNormales: 8, heuresSup: 0, present: true },
      { ouvrierId: "o6", heuresNormales: 0, heuresSup: 0, present: false, absence: "conge" },
    ],
  },
  {
    id: "pt3", date: "2026-05-19", chantierId: "2", chantierNom: "Immeuble Commercial Plateau",
    valide: false,
    lignes: [
      { ouvrierId: "o7",  heuresNormales: 8, heuresSup: 0, present: true },
      { ouvrierId: "o8",  heuresNormales: 8, heuresSup: 2, present: true },
      { ouvrierId: "o9",  heuresNormales: 8, heuresSup: 0, present: true },
      { ouvrierId: "o10", heuresNormales: 8, heuresSup: 0, present: true },
    ],
  },
];
