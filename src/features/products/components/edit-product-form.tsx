"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useProduct } from "../api/use-product";
import { useUpdateProduct } from "../api/use-update-product";

type EditProductFormValues = {
  name: string;
  description: string;
  isPublished: boolean;
  imageUrl: string;
  sku: string;
  price: number;
  stock: number;
};

type EditProductFormProps = {
  id: string;
};

export function EditProductForm({ id }: EditProductFormProps) {
  const router = useRouter();
  const { data, isLoading } = useProduct(id);
  const { mutate, isPending } = useUpdateProduct();

  const { register, handleSubmit, reset } = useForm<EditProductFormValues>({
    defaultValues: {
      name: "",
      description: "",
      isPublished: false,
      imageUrl: "",
      sku: "",
      price: 0,
      stock: 0,
    },
  });

  useEffect(() => {
    if (data) {
      const primaryImage = data.images[0];
      const defaultVariant = data.variants[0];

      reset({
        name: data.name,
        description: data.description,
        isPublished: data.isPublished,
        imageUrl: primaryImage?.url ?? "",
        sku: defaultVariant?.sku ?? "",
        price: Number(defaultVariant?.price ?? 0),
        stock: defaultVariant?.stock ?? 0,
      });
    }
  }, [data, reset]);

  const onSubmit = (values: EditProductFormValues) => {
    mutate(
      {
        id,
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
            price: Number(values.price),
            stock: Number(values.stock),
            isDefault: true,
          },
        ],
      },
      {
        onSuccess: () => {
          router.push("/admin/products");
        },
      },
    );
  };

  if (isLoading) return <div>Loading product...</div>;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-xl space-y-4 rounded-xl border p-4"
    >
      <input
        className="w-full rounded border p-2"
        placeholder="Name"
        {...register("name")}
      />

      <textarea
        className="w-full rounded border p-2"
        placeholder="Description"
        {...register("description")}
      />

      <input
        className="w-full rounded border p-2"
        placeholder="Image URL"
        {...register("imageUrl")}
      />

      <input
        className="w-full rounded border p-2"
        placeholder="SKU"
        {...register("sku")}
      />

      <input
        className="w-full rounded border p-2"
        type="number"
        placeholder="Price"
        {...register("price", { valueAsNumber: true })}
      />

      <input
        className="w-full rounded border p-2"
        type="number"
        placeholder="Stock"
        {...register("stock", { valueAsNumber: true })}
      />

      <label className="flex items-center gap-2">
        <input type="checkbox" {...register("isPublished")} />
        Published
      </label>

      <button
        disabled={isPending}
        className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {isPending ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}
