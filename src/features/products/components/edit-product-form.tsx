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
    },
  });

  useEffect(() => {
    if (data) {
      reset({
        name: data.name,
        description: data.description,
        isPublished: data.isPublished,
      });
    }
  }, [data, reset]);

  const onSubmit = (values: EditProductFormValues) => {
    mutate(
      { id, ...values },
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
      <input className="w-full rounded border p-2" {...register("name")} />

      <textarea
        className="w-full rounded border p-2"
        {...register("description")}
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
