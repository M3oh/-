import { Role } from "@prisma/client";
import { Router } from "express";
import * as orderController from "../controllers/order.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { idParamSchema } from "../validations/common.validation.js";
import { createOrderSchema, updateOrderStatusSchema } from "../validations/order.validation.js";

export const orderRouter = Router();

orderRouter.use(authenticate);

orderRouter.post("/", validate({ body: createOrderSchema }), orderController.createOrder);
orderRouter.get("/", orderController.getOrders);
orderRouter.get("/:id", validate({ params: idParamSchema }), orderController.getOrderById);

orderRouter.patch(
  "/:id/status",
  authorize(Role.ADMIN),
  validate({ params: idParamSchema, body: updateOrderStatusSchema }),
  orderController.updateOrderStatus,
);
