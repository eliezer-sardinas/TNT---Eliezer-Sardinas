export type Marca = {
  id: string;
  nombre: string;
  imagen?: string;
};

export const marcas: Marca[] = [
  { id: "nestle", nombre: "nestle", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0sijr7fSt5HKy1n3hC0wbc8invHBWzTdo7A&s" },
  { id: "coca-cola", nombre: "coca-cola", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBKN7ABHqOy11ltRU9wX_plPA_7QUavfU9yQ&s" },
  { id: "pepsi", nombre: "pepsi", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcdkBYRIiY_FsMiJzaUiM_VZwuDKkr-9IQww&s"},
  { id: "danone", nombre: "danone" },
  { id: "kelloggs", nombre: "kelloggs" },
  { id: "unilever", nombre: "unilever" },
  { id: "mondelez", nombre: "mondelez" },
  { id: "mars", nombre: "mars" },
  { id: "ferrero", nombre: "ferrero" },
  { id: "lactalis", nombre: "lactalis" },
];
