"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  createProductSchema,
  CreateProductFormValues,
  CreateProductFormInput,
} from "../schemas/create-product.schema";
import { useCreateProduct } from "../api/use-create-product";
import { useRouter } from "next/navigation";

export function CreateProductForm() {
  const { mutate, isPending } = useCreateProduct();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateProductFormInput, unknown, CreateProductFormValues>({
    resolver: zodResolver(createProductSchema),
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

  const onSubmit = (values: CreateProductFormValues) => {
    mutate(values, {
      onSuccess: () => {
        reset();
        router.push("/admin/products");
      },
    });
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mb-8 space-y-4 rounded-xl border p-4"
    >
      <h2 className="text-xl font-semibold">Create Product</h2>

      <input
        className="w-full rounded border p-2"
        placeholder="Name"
        {...register("name")}
      />
      {errors.name && (
        <p className="text-sm text-red-600">{errors.name.message}</p>
      )}

      <textarea
        className="w-full rounded border p-2"
        placeholder="Description"
        {...register("description")}
      />
      {errors.description && (
        <p className="text-sm text-red-600">{errors.description.message}</p>
      )}

      <input
        className="w-full rounded border p-2"
        placeholder="Image URL"
        {...register("imageUrl")}
      />
      {errors.imageUrl && (
        <p className="text-sm text-red-600">{errors.imageUrl.message}</p>
      )}

      <input
        className="w-full rounded border p-2"
        placeholder="SKU"
        {...register("sku")}
      />
      {errors.sku && (
        <p className="text-sm text-red-600">{errors.sku.message}</p>
      )}

      <input
        className="w-full rounded border p-2"
        type="number"
        placeholder="Price"
        {...register("price")}
      />
      {errors.price && (
        <p className="text-sm text-red-600">{errors.price.message}</p>
      )}

      <input
        className="w-full rounded border p-2"
        type="number"
        placeholder="Stock"
        {...register("stock")}
      />
      {errors.stock && (
        <p className="text-sm text-red-600">{errors.stock.message}</p>
      )}

      <label className="flex items-center gap-2">
        <input type="checkbox" {...register("isPublished")} />
        Published
      </label>

      <button
        disabled={isPending}
        className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {isPending ? "Creating..." : "Create Product"}
      </button>
    </form>
  );
}
