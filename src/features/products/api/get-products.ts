import { apiClient } from "@/lib/api/client";
import { Product } from "../types/product.types";

export const getProducts = async () => {
  const response = await apiClient.get<Product[]>("/admin/products");

  return response.data;
};
