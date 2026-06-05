import { apiClient } from "@/lib/api/client";
import { CreateProductFormValues } from "../schemas/create-product.schema";

export const createProduct = async (values: CreateProductFormValues) => {
  const response = await apiClient.post("/admin/products", {
    name: values.name,
    description: values.description,
    isPublished: values.isPublished,
    images: [
      {
        url: values.imageUrl,
        altText: values.name,
        sortOrder: 0,
        isPrimary: true,
      },
    ],
    variants: [
      {
        sku: values.sku,
        price: values.price,
        stock: values.stock,
        isDefault: true,
      },
    ],
  });

  return response.data;
};
