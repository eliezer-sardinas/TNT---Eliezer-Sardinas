import { useInfiniteQuery } from "@tanstack/react-query";
import { searchProductsByQuery } from "../services/productos.service";
import { transformSearchProductsResponse } from "../transformers/search-products.transformer";

export function useInfiniteProductosByQuery(query: string) {
  return useInfiniteQuery({
    queryKey: ["products-infinite-query", query],
    staleTime: 2_000,
    initialPageParam: 1,
    queryFn: async ({ pageParam }) => {
      const response = await searchProductsByQuery(query, pageParam);
      return transformSearchProductsResponse(response);
    },
    getNextPageParam: (lastPage) => {
        console.log("page:", lastPage.page, "page_count:", lastPage.page_count);
        const nextPage = lastPage.page + 1;
        return nextPage <= lastPage.page_count ? nextPage : undefined;
    },
    enabled: query.length > 0,
  });
}