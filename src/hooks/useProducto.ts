import { useQuery } from "@tanstack/react-query";
import { getProductById } from "../services/productos.service";

export const useProducto = (id: string | string[] | undefined) => {
  //normalizo el id para asegurarme de que es un string, porque tanstack espera un string para la queryKey
  const productId = Array.isArray(id) ? id[0] : id;

  return useQuery({
    queryKey: ["producto", productId],
    queryFn: () => getProductById(productId as string),
    // si el id esta vacio, tanstack no llama a la api
    enabled: !!productId, 
  });
};