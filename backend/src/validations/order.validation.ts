import { OrderStatus } from "@prisma/client";
import { z } from "zod";

const statusSchema = z.enum(["pending", "shipped", "completed"]).transform((value) => {
  if (value === "shipped") return OrderStatus.SHIPPED;
  if (value === "completed") return OrderStatus.COMPLETED;
  return OrderStatus.PENDING;
});

export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        bookId: z.string().uuid("Invalid book id"),
        quantity: z.coerce.number().int().positive("Quantity must be greater than zero"),
      }),
    )
    .min(1, "Order must contain at least one item"),
});

export const updateOrderStatusSchema = z.object({
  status: statusSchema,
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;
