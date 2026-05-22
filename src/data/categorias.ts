export type Categoria = {
  id: string;
  nombre: string;
  imagen?: string;
};

export const categorias: Categoria[] = [
  { id: "beverages", nombre: "beverages" },
  { id: "dairies", nombre: "dairies", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg_3Z43Fvq2mo91PX5CfQy0YiFfMT6vjs6hw&s" },
  { id: "snacks", nombre: "snacks" },
  { id: "breakfasts", nombre: "breakfasts" },
  { id: "desserts", nombre: "desserts" },
  { id: "chocolates", nombre: "chocolates" },
  { id: "biscuits-and-cakes", nombre: "biscuits-and-cakes" },
  { id: "cereals-and-potatoes", nombre: "cereals-and-potatoes" },
  { id: "meals", nombre: "meals" },
  { id: "plant-based-foods", nombre: "plant-based-foods" },
  { id: "Título", nombre: "Título" },
];
