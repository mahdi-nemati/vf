export type ProductImage = {
  id: string;
  url: string;
  altText?: string | null;
  sortOrder: number;
  isPrimary: boolean;
};

export type ProductVariant = {
  id: string;
  sku: string;
  price: string;
  stock: number;
  isDefault: boolean;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  isPublished: boolean;
  images: ProductImage[];
  variants: ProductVariant[];
};
