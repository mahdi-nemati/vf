import { apiClient } from "@/lib/api/client";
import { Product } from "../types/product.types";

export const getProduct = async (id: string) => {
  const response = await apiClient.get<Product>(`/admin/products/${id}`);
  return response.data;
};
