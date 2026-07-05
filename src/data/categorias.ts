export type Categoria = {
  id: string;
  nombre: string;
  gradientColors: [string, string];
  textColor: string;
  icon?: any;
};

export const categorias: Categoria[] = [
  {
    id: "beverages",
    nombre: "Bebidas",
    gradientColors: ["#60a5fa", "#06b6d4"],
    textColor: "#ffffff",
    icon: "wine-outline",
  },
  {
    id: "dairies",
    nombre: "Lácteos",
    gradientColors: ["#fed7aa", "#fde047"],
    textColor: "#191c1d",
    icon: "egg-outline",
  },
  {
    id: "snacks",
    nombre: "Snacks",
    gradientColors: ["#fb7185", "#db2777"],
    textColor: "#ffffff",
    icon: "fast-food-outline",
  },
  {
    id: "breakfasts",
    nombre: "Desayunos",
    gradientColors: ["#fcd34d", "#f97316"],
    textColor: "#ffffff",
    icon: "cafe-outline",
  },
  {
    id: "desserts",
    nombre: "Postres",
    gradientColors: ["#a78bfa", "#4f46e5"],
    textColor: "#ffffff",
    icon: "ice-cream-outline",
  },
  {
    id: "chocolates",
    nombre: "Chocolates",
    gradientColors: ["#57534e", "#0c0a09"],
    textColor: "#ffffff",
    icon: "grid-outline",
  },
  {
    id: "biscuits-and-cakes",
    nombre: "Masas y Pasteles",
    gradientColors: ["#ca8a04", "#92400e"],
    textColor: "#ffffff",
    icon: "disc-outline",
  },
  {
    id: "cereals-and-potatoes",
    nombre: "Cereales y Papas",
    gradientColors: ["#34d399", "#0d9488"],
    textColor: "#ffffff",
    icon: "nutrition-outline",
  },
  {
    id: "meals",
    nombre: "Comidas",
    gradientColors: ["#ef4444", "#c2410c"],
    textColor: "#ffffff",
    icon: "restaurant-outline",
  },
  {
    id: "plant-based-foods",
    nombre: "Alimentos Basados en Plantas",
    gradientColors: ["#4ade80", "#16a34a"],
    textColor: "#ffffff",
    icon: "leaf-outline",
  },
];