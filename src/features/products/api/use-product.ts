import { useQuery } from "@tanstack/react-query";
import { getProduct } from "./get-product";

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ["products", id],
    queryFn: () => getProduct(id),
    enabled: Boolean(id),
  });
};
