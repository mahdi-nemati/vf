import { apiClient } from "@/lib/api/client";

export type UpdateProductRequest = {
  id: string;
  name?: string;
  description?: string;
  isPublished?: boolean;
  images?: {
    id?: string;
    url: string;
    altText?: string | null;
    sortOrder: number;
    isPrimary: boolean;
  }[];
  variants?: {
    id?: string;
    sku: string;
    price: number;
    stock: number;
    isDefault: boolean;
  }[];
};

export const updateProduct = async ({
  id,
  ...values
}: UpdateProductRequest) => {
  const response = await apiClient.put(`/admin/products/${id}`, values);
  return response.data;
};
