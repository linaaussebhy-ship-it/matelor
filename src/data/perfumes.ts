export type PerfumePalette = "iris" | "amber" | "rose" | "moss" | "blue";

export interface Perfume {
  id: string;
  name: string;
  description: string;
  size: string;
  notes: readonly string[];
  palette: PerfumePalette;
}

export const perfumes: readonly Perfume[] = [
  {
    id: "velours-iris",
    name: "Velours d’Iris",
    description: "Un floral poudré, doux et enveloppant.",
    size: "50 ml",
    notes: ["Iris", "Poire", "Bois de santal"],
    palette: "iris",
  },
  {
    id: "nuit-ambre",
    name: "Nuit d’Ambre",
    description: "Une chaleur ambrée qui se dépose lentement.",
    size: "50 ml",
    notes: ["Bergamote", "Ambre", "Vanille"],
    palette: "amber",
  },
  {
    id: "fleur-orage",
    name: "Fleur d’Orage",
    description: "Un éclat d’agrumes traversé de fleurs blanches.",
    size: "50 ml",
    notes: ["Pamplemousse", "Jasmin", "Musc"],
    palette: "rose",
  },
  {
    id: "the-minuit",
    name: "Thé de Minuit",
    description: "Un accord profond, épicé et délicatement boisé.",
    size: "50 ml",
    notes: ["Thé noir", "Cardamome", "Cèdre"],
    palette: "moss",
  },
  {
    id: "rose-sauvage",
    name: "Rose Sauvage",
    description: "Une rose libre, relevée d’un fruit rouge velouté.",
    size: "50 ml",
    notes: ["Rose", "Framboise", "Patchouli"],
    palette: "blue",
  },
  {
    id: "cedre-blanc",
    name: "Cèdre Blanc",
    description: "La fraîcheur lumineuse d’un bois doux et clair.",
    size: "50 ml",
    notes: ["Néroli", "Cèdre", "Musc blanc"],
    palette: "iris",
  },
  {
    id: "matin-neroli",
    name: "Matin de Néroli",
    description: "Un souffle solaire aux accents verts et zestés.",
    size: "50 ml",
    notes: ["Petit grain", "Néroli", "Fève tonka"],
    palette: "amber",
  },
  {
    id: "sillage-soie",
    name: "Sillage de Soie",
    description: "Une caresse poudrée, relevée d’une pointe épicée.",
    size: "50 ml",
    notes: ["Poivre rose", "Iris", "Vanille"],
    palette: "rose",
  },
  {
    id: "jardin-secret",
    name: "Jardin Secret",
    description: "Un jardin d’agrumes et de fleurs au cœur ambré.",
    size: "50 ml",
    notes: ["Bergamote", "Fleur d’oranger", "Ambre"],
    palette: "moss",
  },
  {
    id: "lune-ete",
    name: "Lune d’Été",
    description: "Une lumière tendre de mandarine et de bois blond.",
    size: "50 ml",
    notes: ["Mandarine", "Jasmin", "Bois blond"],
    palette: "blue",
  },
];
