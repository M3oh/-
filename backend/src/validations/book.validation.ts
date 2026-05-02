import { BookCondition } from "@prisma/client";
import { z } from "zod";

const conditionSchema = z.enum(["new", "used"]).default("new").transform((value) =>
  value === "new" ? BookCondition.NEW : BookCondition.USED,
);

export const createBookSchema = z.object({
  title: z.string().trim().min(2, "Title must be at least 2 characters"),
  description: z.string().trim().min(10, "Description must be at least 10 characters"),
  price: z.coerce.number().positive("Price must be greater than zero"),
  image: z.string().trim().min(1, "Image is required"),
  condition: conditionSchema,
});

export const updateBookSchema = createBookSchema.partial().refine(
  (value) => Object.keys(value).length > 0,
  "At least one field is required",
);

export type CreateBookInput = z.infer<typeof createBookSchema>;
export type UpdateBookInput = z.infer<typeof updateBookSchema>;
