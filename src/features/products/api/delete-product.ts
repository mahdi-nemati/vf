import { apiClient } from "@/lib/api/client";

export const deleteProduct = async (id: string) => {
  await apiClient.delete(`/admin/products/${id}`);
};
