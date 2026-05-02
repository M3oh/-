import { Role } from "@prisma/client";
import { Router } from "express";
import * as bookController from "../controllers/book.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createBookSchema, updateBookSchema } from "../validations/book.validation.js";
import { idParamSchema } from "../validations/common.validation.js";

export const bookRouter = Router();

bookRouter.get("/", bookController.getBooks);
bookRouter.get("/:id", validate({ params: idParamSchema }), bookController.getBookById);

bookRouter.post(
  "/",
  authenticate,
  authorize(Role.ADMIN),
  validate({ body: createBookSchema }),
  bookController.createBook,
);

const adminBookUpdateHandlers = [
  authenticate,
  authorize(Role.ADMIN),
  validate({ params: idParamSchema, body: updateBookSchema }),
  bookController.updateBook,
];

bookRouter.put(
  "/:id",
  adminBookUpdateHandlers,
);

bookRouter.patch(
  "/:id",
  adminBookUpdateHandlers,
);

bookRouter.delete(
  "/:id",
  authenticate,
  authorize(Role.ADMIN),
  validate({ params: idParamSchema }),
  bookController.deleteBook,
);
