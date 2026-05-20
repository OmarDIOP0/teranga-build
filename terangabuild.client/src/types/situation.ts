export type StatutSituation =
  | "brouillon"
  | "soumise"
  | "validee"
  | "payee"
  | "contestee";

export interface LigneSituation {
  id: string;
  designation: string;
  unite: string;
  quantite: number;
  prixUnitaireHT: number;
  montantMarcheHT: number;
  avancementPrecedent: number; // % cumulé avant cette situation
  avancementActuel: number;    // % cumulé après cette situation
  cumulPrecedentHT: number;    // montantMarcheHT × avPrecedent / 100
  cumulActuelHT: number;       // montantMarcheHT × avActuel / 100
  periodeHT: number;           // cumulActuelHT − cumulPrecedentHT
}

export interface Situation {
  id: string;
  numero: number;
  reference: string;
  chantierId: string;
  chantierNom: string;
  client: string;
  devisReference: string;
  periode: string;
  dateEmission: string;
  statut: StatutSituation;
  lignes: LigneSituation[];
  montantMarcheHT: number;
  cumulPrecedentHT: number;
  periodeHT: number;
  cumulActuelHT: number;
  tauxTVA: number;
  periodeTVA: number;
  periodeTTC: number;
  retenueGarantiePct: number;
  montantRetenueGarantie: number;
  netAPayer: number;
  notes?: string;
}

export const STATUT_SITUATION_CONFIG: Record<
  StatutSituation,
  { label: string; className: string }
> = {
  brouillon: { label: "Brouillon",  className: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400" },
  soumise:   { label: "Soumise",    className: "bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/10 dark:text-blue-light-400" },
  validee:   { label: "Validée",    className: "bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400" },
  payee:     { label: "Payée",      className: "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400" },
  contestee: { label: "Contestée",  className: "bg-error-50 text-error-600 dark:bg-error-500/10 dark:text-error-400" },
};

// Gabarit de lignes par chantier (alimenté par le devis accepté)
export interface TemplateLigne {
  designation: string;
  unite: string;
  quantite: number;
  prixUnitaireHT: number;
  avancementPrecedent: number; // % déjà atteint avant cette situation
}

export const TEMPLATES_SITUATION: Record<
  string,
  { devisRef: string; client: string; chantierNom: string; lignes: TemplateLigne[] }
> = {
  "CH-001": {
    devisRef: "DV-2026-018",
    client: "SCI Dakar Invest",
    chantierNom: "Résidence Les Baobabs",
    lignes: [
      { designation: "Terrassement général et fouilles",        unite: "m³", quantite: 450,   prixUnitaireHT: 8_500,  avancementPrecedent: 100 },
      { designation: "Béton armé fondations (semelles filantes)", unite: "m³", quantite: 120, prixUnitaireHT: 95_000, avancementPrecedent: 85 },
      { designation: "Maçonnerie parpaings 15×20×40",           unite: "m²", quantite: 680,   prixUnitaireHT: 18_500, avancementPrecedent: 70 },
      { designation: "Enduit ciment intérieur",                 unite: "m²", quantite: 1_200, prixUnitaireHT: 4_500,  avancementPrecedent: 40 },
    ],
  },
  "CH-002": {
    devisRef: "DV-2026-019",
    client: "SONES SA",
    chantierNom: "Immeuble Commercial Plateau",
    lignes: [
      { designation: "Structure métallique niveau 1-3",          unite: "forfait", quantite: 1,   prixUnitaireHT: 45_000_000, avancementPrecedent: 30 },
      { designation: "Façade rideau vitrée double vitrage",      unite: "m²",     quantite: 850, prixUnitaireHT: 125_000,    avancementPrecedent: 15 },
      { designation: "Étanchéité toiture terrasse",             unite: "m²",     quantite: 620, prixUnitaireHT: 22_000,     avancementPrecedent: 0 },
    ],
  },
  "CH-007": {
    devisRef: "DV-2026-021",
    client: "Université Assane Seck",
    chantierNom: "Résidence Universitaire Ziguinchor",
    lignes: [
      { designation: "Gros œuvre — bâtiment A",  unite: "forfait", quantite: 1, prixUnitaireHT: 35_000_000, avancementPrecedent: 20 },
      { designation: "Charpente et couverture",  unite: "m²",     quantite: 850, prixUnitaireHT: 28_000,    avancementPrecedent: 0 },
      { designation: "Plomberie sanitaire",      unite: "forfait", quantite: 1, prixUnitaireHT: 8_500_000,  avancementPrecedent: 0 },
    ],
  },
};

// Helper : calcule les montants d'une ligne à partir de l'avancement
export function computeLigne(
  t: TemplateLigne & { avancementActuel: number },
  index: number
): LigneSituation {
  const marche = t.quantite * t.prixUnitaireHT;
  const cumulPrecedent = (marche * t.avancementPrecedent) / 100;
  const cumulActuel    = (marche * t.avancementActuel) / 100;
  return {
    id: String(index + 1),
    designation: t.designation,
    unite: t.unite,
    quantite: t.quantite,
    prixUnitaireHT: t.prixUnitaireHT,
    montantMarcheHT: marche,
    avancementPrecedent: t.avancementPrecedent,
    avancementActuel: t.avancementActuel,
    cumulPrecedentHT: cumulPrecedent,
    cumulActuelHT: cumulActuel,
    periodeHT: cumulActuel - cumulPrecedent,
  };
}

// Helper : calcule les totaux d'une situation à partir de ses lignes
export function computeTotaux(lignes: LigneSituation[], tauxTVA: number, retenueGarantiePct: number) {
  const montantMarcheHT    = lignes.reduce((s, l) => s + l.montantMarcheHT, 0);
  const cumulPrecedentHT   = lignes.reduce((s, l) => s + l.cumulPrecedentHT, 0);
  const periodeHT          = lignes.reduce((s, l) => s + l.periodeHT, 0);
  const cumulActuelHT      = lignes.reduce((s, l) => s + l.cumulActuelHT, 0);
  const periodeTVA         = periodeHT * (tauxTVA / 100);
  const periodeTTC         = periodeHT + periodeTVA;
  const montantRetenue     = periodeTTC * (retenueGarantiePct / 100);
  const netAPayer          = periodeTTC - montantRetenue;
  return { montantMarcheHT, cumulPrecedentHT, periodeHT, cumulActuelHT, periodeTVA, periodeTTC, montantRetenue, netAPayer };
}

// Mock data
const mkLigne = (d: string, u: string, q: number, pu: number, avP: number, avA: number): LigneSituation => {
  const marche = q * pu;
  const cP = marche * avP / 100;
  const cA = marche * avA / 100;
  return { id: d, designation: d, unite: u, quantite: q, prixUnitaireHT: pu, montantMarcheHT: marche, avancementPrecedent: avP, avancementActuel: avA, cumulPrecedentHT: cP, cumulActuelHT: cA, periodeHT: cA - cP };
};

const sit1Lignes: LigneSituation[] = [
  mkLigne("Terrassement général et fouilles",          "m³",     450,   8_500,  0,   100),
  mkLigne("Béton armé fondations (semelles filantes)", "m³",     120,  95_000,  0,    60),
  mkLigne("Maçonnerie parpaings 15×20×40",            "m²",     680,  18_500,  0,    35),
  mkLigne("Enduit ciment intérieur",                  "m²",   1_200,   4_500,  0,     0),
];
const sit2Lignes: LigneSituation[] = [
  mkLigne("Terrassement général et fouilles",          "m³",     450,   8_500, 100, 100),
  mkLigne("Béton armé fondations (semelles filantes)", "m³",     120,  95_000,  60,  85),
  mkLigne("Maçonnerie parpaings 15×20×40",            "m²",     680,  18_500,  35,  70),
  mkLigne("Enduit ciment intérieur",                  "m²",   1_200,   4_500,   0,  40),
];
const sit3Lignes: LigneSituation[] = [
  mkLigne("Structure métallique niveau 1-3",          "forfait",  1, 45_000_000,  0, 30),
  mkLigne("Façade rideau vitrée double vitrage",      "m²",     850,   125_000,   0, 15),
  mkLigne("Étanchéité toiture terrasse",              "m²",     620,    22_000,   0,  0),
];

function buildSituation(
  id: string, numero: number, ref: string,
  chantierId: string, chantierNom: string, client: string,
  devisRef: string, periode: string, date: string,
  statut: StatutSituation, lignes: LigneSituation[],
  tauxTVA: number, retenuePct: number, notes?: string
): Situation {
  const t = computeTotaux(lignes, tauxTVA, retenuePct);
  return {
    id, numero, reference: ref, chantierId, chantierNom, client,
    devisReference: devisRef, periode, dateEmission: date, statut, lignes,
    montantMarcheHT: t.montantMarcheHT, cumulPrecedentHT: t.cumulPrecedentHT,
    periodeHT: t.periodeHT, cumulActuelHT: t.cumulActuelHT,
    tauxTVA, periodeTVA: t.periodeTVA, periodeTTC: t.periodeTTC,
    retenueGarantiePct: retenuePct, montantRetenueGarantie: t.montantRetenue,
    netAPayer: t.netAPayer, notes,
  };
}

export const mockSituations: Situation[] = [
  buildSituation("1", 1, "SIT-CH001-001", "1", "Résidence Les Baobabs",       "SCI Dakar Invest", "DV-2026-018", "Septembre 2025", "2025-09-30", "payee",   sit1Lignes, 18, 5),
  buildSituation("2", 2, "SIT-CH001-002", "1", "Résidence Les Baobabs",       "SCI Dakar Invest", "DV-2026-018", "Novembre 2025",  "2025-11-28", "payee",   sit2Lignes, 18, 5, "Travaux conformes au planning."),
  buildSituation("3", 1, "SIT-CH002-001", "2", "Immeuble Commercial Plateau", "SONES SA",         "DV-2026-019", "Mars 2026",      "2026-03-31", "validee", sit3Lignes, 18, 5),
  buildSituation("4", 3, "SIT-CH001-003", "1", "Résidence Les Baobabs",       "SCI Dakar Invest", "DV-2026-018", "Avril 2026",     "2026-04-30", "soumise", [...sit2Lignes], 18, 5),
  buildSituation("5", 2, "SIT-CH002-002", "2", "Immeuble Commercial Plateau", "SONES SA",         "DV-2026-019", "Mai 2026",       "2026-05-15", "brouillon", sit3Lignes.map((l) => ({ ...l })), 18, 5),
];
