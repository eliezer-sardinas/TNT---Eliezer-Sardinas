export type Marca = {
  id: string;
  nombre: string;
  imagen?: string;
};

export const marcas: Marca[] = [
  { id: "nestle", nombre: "nestle", imagen: require("../../assets/logos/marcas/nestle-2.png") },
  { id: "coca-cola", nombre: "coca-cola", imagen: require("../../assets/logos/marcas/coca.png")},
  { id: "pepsi", nombre: "pepsi", imagen: require("../../assets/logos/marcas/pepsi.png") },
  { id: "danone", nombre: "danone", imagen: require("../../assets/logos/marcas/danone.png") },
  { id: "kelloggs", nombre: "kelloggs", imagen: require("../../assets/logos/marcas/kelloggs.png") },
  { id: "unilever", nombre: "unilever", imagen: require("../../assets/logos/marcas/unilever.png") },
  { id: "mondelez", nombre: "mondelez", imagen: require("../../assets/logos/marcas/modelez.png") },
  { id: "mars", nombre: "mars", imagen: require("../../assets/logos/marcas/mars.png") },
  { id: "ferrero", nombre: "ferrero", imagen: require("../../assets/logos/marcas/ferrero.png") },
  { id: "lactalis", nombre: "lactalis", imagen: require("../../assets/logos/marcas/lactalis.png") },
];
