import * as orderService from "../services/order.service.js";
import { asyncHandler } from "../utils/async-handler.js";

export const createOrder = asyncHandler(async (req, res) => {
  const order = await orderService.createOrder(req.user!.id, req.body);

  res.status(201).json({
    message: "Order created successfully",
    data: order,
  });
});

export const getOrders = asyncHandler(async (req, res) => {
  const orders = await orderService.getOrders(req.user!.id, req.user!.role);

  res.status(200).json({
    data: orders,
  });
});

export const getOrderById = asyncHandler(async (req, res) => {
  const order = await orderService.getOrderById(req.params.id as string, req.user!.id, req.user!.role);

  res.status(200).json({
    data: order,
  });
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await orderService.updateOrderStatus(req.params.id as string, req.body.status);

  res.status(200).json({
    message: "Order status updated successfully",
    data: order,
  });
});
