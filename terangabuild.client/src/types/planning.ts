export interface Affectation {
  ouvrierId: string;
  chantierId: string;
  chantierNom: string;
  chantierColor: ChantierColor;
  note?: string;
}

// Planning stocké par date ISO → ouvrierId → affectation
export type PlanningData = Record<string, Record<string, Affectation | null>>;

export type ChantierColor = "brand" | "accent" | "success" | "warning" | "purple";

export interface ChantierRef {
  id: string;
  nom: string;
  color: ChantierColor;
}

export const CHANTIER_COLOR_CLASS: Record<ChantierColor, { bg: string; text: string; border: string; dot: string }> = {
  brand:   { bg: "bg-brand-100 dark:bg-brand-500/20",   text: "text-brand-700 dark:text-brand-300",   border: "border-brand-300",   dot: "bg-brand-500" },
  accent:  { bg: "bg-accent-100 dark:bg-accent-500/20", text: "text-accent-700 dark:text-accent-300", border: "border-accent-300", dot: "bg-accent-500" },
  success: { bg: "bg-success-100 dark:bg-success-500/20",text: "text-success-700 dark:text-success-300",border: "border-success-300",dot: "bg-success-500" },
  warning: { bg: "bg-warning-100 dark:bg-warning-500/20",text: "text-warning-700 dark:text-warning-300",border: "border-warning-300",dot: "bg-warning-400" },
  purple:  { bg: "bg-theme-purple-500/10",               text: "text-theme-purple-500",                border: "border-theme-purple-500/40", dot: "bg-theme-purple-500" },
};

export const CHANTIERS_PLANNING: ChantierRef[] = [
  { id: "1", nom: "Résidence Les Baobabs",          color: "brand" },
  { id: "2", nom: "Immeuble Commercial Plateau",    color: "accent" },
  { id: "7", nom: "Résidence Universitaire Ziguinchor", color: "success" },
  { id: "3", nom: "Villas Almadies Phase 2",        color: "warning" },
];

// ── Génération du mock planning ────────────────────────────────────────────────
// Ouvriers importés depuis pointage — on duplique les IDs ici pour éviter
// une dépendance circulaire. Le vrai backend les lierait via FK.
const OUVRIER_IDS = ["o1","o2","o3","o4","o5","o6","o7","o8","o9","o10"];

function isoDate(base: Date, deltaDay: number): string {
  const d = new Date(base);
  d.setDate(d.getDate() + deltaDay);
  return d.toISOString().split("T")[0];
}

function buildMockPlanning(): PlanningData {
  // Semaine du lundi 19 mai 2026 (date actuelle)
  const baseMonday = new Date("2026-05-18"); // lundi
  const data: PlanningData = {};

  const defaultAff: Record<string, { chantierId: string; nom: string; color: ChantierColor }> = {
    o1:  { chantierId: "1", nom: "Résidence Les Baobabs",       color: "brand" },
    o2:  { chantierId: "1", nom: "Résidence Les Baobabs",       color: "brand" },
    o3:  { chantierId: "1", nom: "Résidence Les Baobabs",       color: "brand" },
    o4:  { chantierId: "1", nom: "Résidence Les Baobabs",       color: "brand" },
    o5:  { chantierId: "1", nom: "Résidence Les Baobabs",       color: "brand" },
    o6:  { chantierId: "2", nom: "Immeuble Commercial Plateau", color: "accent" },
    o7:  { chantierId: "2", nom: "Immeuble Commercial Plateau", color: "accent" },
    o8:  { chantierId: "2", nom: "Immeuble Commercial Plateau", color: "accent" },
    o9:  { chantierId: "7", nom: "Résidence Universitaire Ziguinchor", color: "success" },
    o10: { chantierId: "7", nom: "Résidence Universitaire Ziguinchor", color: "success" },
  };

  for (let w = -1; w <= 1; w++) {
    for (let d = 0; d < 6; d++) { // lun–sam
      const base = new Date(baseMonday);
      base.setDate(base.getDate() + w * 7);
      const dateStr = isoDate(base, d);
      data[dateStr] = {};

      OUVRIER_IDS.forEach((oid) => {
        const aff = defaultAff[oid];
        if (!aff) return;
        // Le samedi (d===5), quelques ouvriers ne travaillent pas
        if (d === 5 && ["o5","o9","o10"].includes(oid)) {
          data[dateStr][oid] = null;
          return;
        }
        // Quelques variations aléatoires déterministes
        if (d === 2 && oid === "o6") {
          data[dateStr][oid] = { ouvrierId: oid, chantierId: "1", chantierNom: "Résidence Les Baobabs", chantierColor: "brand" };
          return;
        }
        data[dateStr][oid] = {
          ouvrierId: oid,
          chantierId: aff.chantierId,
          chantierNom: aff.nom,
          chantierColor: aff.color,
        };
      });
    }
  }
  return data;
}

export const mockPlanningData: PlanningData = buildMockPlanning();
