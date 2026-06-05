import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProduct } from "./delete-product";

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
};
