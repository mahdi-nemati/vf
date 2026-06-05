import { apiClient } from "@/lib/api/client";

export type UpdateProductRequest = {
  id: string;
  name?: string;
  description?: string;
  isPublished?: boolean;
};

export const updateProduct = async ({
  id,
  ...values
}: UpdateProductRequest) => {
  const response = await apiClient.put(`/admin/products/${id}`, values);
  return response.data;
};
