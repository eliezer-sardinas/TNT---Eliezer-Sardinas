export type Categoria = {
  id: string;
  nombre: string;
  imagen?: string;
  bg_color?: string;
  text_color?: string;
  icon?: any;
};

export const categorias: Categoria[] = [
  { id: "beverages", nombre: "beverages", bg_color: "#2a93d5", text_color: "#ffffff", icon: "wine-outline"},
  { id: "dairies", nombre: "dairies", bg_color: "#fde073", text_color: "#1e293b", icon: "egg-outline"},
  { id: "snacks", nombre: "snacks", bg_color: "#e74276", text_color: "#ffffff", icon: "fast-food-outline" },
  { id: "breakfasts", nombre: "breakfasts", bg_color: "#fba026", text_color: "#ffffff", icon: "cafe-outline" },
  { id: "desserts", nombre: "desserts", bg_color: "#8B5CF6", text_color: "#ffffff", icon: "ice-cream-outline" },
  { id: "chocolates", nombre: "chocolates", bg_color: "#383332", text_color: "#ffffff", icon: "grid-outline" },
  { id: "biscuits-and-cakes", nombre: "biscuits-and-cakes", bg_color: "#B2651D", text_color: "#ffffff", icon: "disc-outline" },
  { id: "cereals-and-potatoes", nombre: "cereals-and-potatoes", bg_color: "#27B394", text_color: "#ffffff", icon: "nutrition-outline" },
  { id: "meals", nombre: "meals", bg_color: "#D9422B", text_color: "#ffffff", icon: "restaurant-outline" },
  { id: "plant-based-foods", nombre: "plant-based-foods", bg_color: "#34BA5E", text_color: "#ffffff", icon: "leaf-outline" },
];
