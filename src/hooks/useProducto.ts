import { useQuery } from "@tanstack/react-query";
import { getProduct } from "../services/productos.service";

export const useProducto = (id: string | string[] | undefined) => {
  //normalizo el id para asegurarme de que es un string, porque tanstack espera un string para la queryKey
  const productId = Array.isArray(id) ? id[0] : id;

  return useQuery({
    queryKey: ["producto", productId],
    queryFn: () => getProduct(productId as string),
    // si el id esta vacio, tanstack no llama a la api
    enabled: !!productId,

    staleTime: 5 * 60 * 1000, // pone el producto en la cache por 5 minutos
  });
};
