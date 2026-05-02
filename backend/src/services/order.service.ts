import { OrderStatus, Prisma, Role } from "@prisma/client";
import { prisma } from "../config/prisma.js";
import { ApiError } from "../utils/api-error.js";
import type { CreateOrderInput } from "../validations/order.validation.js";

const orderInclude = {
  items: {
    include: {
      book: {
        select: {
          id: true,
          title: true,
          price: true,
          image: true,
          condition: true,
        },
      },
    },
  },
} satisfies Prisma.OrderInclude;

type OrderRecord = Prisma.OrderGetPayload<{ include: typeof orderInclude }>;

function serializeOrder(order: OrderRecord) {
  return {
    ...order,
    totalPrice: Number(order.totalPrice),
    status: order.status.toLowerCase(),
    items: order.items.map((item) => ({
      id: item.id,
      orderId: item.orderId,
      bookId: item.bookId,
      quantity: item.quantity,
      book: {
        ...item.book,
        price: Number(item.book.price),
        condition: item.book.condition.toLowerCase(),
      },
    })),
  };
}

function mergeOrderItems(items: CreateOrderInput["items"]) {
  const quantities = new Map<string, number>();

  for (const item of items) {
    quantities.set(item.bookId, (quantities.get(item.bookId) ?? 0) + item.quantity);
  }

  return Array.from(quantities.entries()).map(([bookId, quantity]) => ({
    bookId,
    quantity,
  }));
}

export async function createOrder(userId: string, input: CreateOrderInput) {
  const items = mergeOrderItems(input.items);

  return prisma.$transaction(async (tx) => {
    const books = await tx.book.findMany({
      where: {
        id: {
          in: items.map((item) => item.bookId),
        },
      },
      select: {
        id: true,
        price: true,
      },
    });

    if (books.length !== items.length) {
      throw new ApiError(404, "One or more books were not found");
    }

    const priceByBookId = new Map(books.map((book) => [book.id, Number(book.price)]));
    const totalPrice = items.reduce(
      (sum, item) => sum + (priceByBookId.get(item.bookId) ?? 0) * item.quantity,
      0,
    );

    const order = await tx.order.create({
      data: {
        userId,
        totalPrice,
        items: {
          create: items,
        },
      },
      include: orderInclude,
    });

    return serializeOrder(order);
  });
}

export async function getOrders(userId: string, role: Role) {
  const orders = await prisma.order.findMany({
    where: role === Role.ADMIN ? undefined : { userId },
    orderBy: { createdAt: "desc" },
    include: orderInclude,
  });

  return orders.map(serializeOrder);
}

export async function getOrderById(id: string, userId: string, role: Role) {
  const order = await prisma.order.findUnique({
    where: { id },
    include: orderInclude,
  });

  if (!order) {
    throw new ApiError(404, "Order not found");
  }

  if (role !== Role.ADMIN && order.userId !== userId) {
    throw new ApiError(403, "You do not have permission to access this order");
  }

  return serializeOrder(order);
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  const order = await prisma.order.update({
    where: { id },
    data: { status },
    include: orderInclude,
  });

  return serializeOrder(order);
}
