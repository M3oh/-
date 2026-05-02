import type { NextFunction, Request, Response } from "express";
import type { ParamsDictionary } from "express-serve-static-core";
import type { ZodTypeAny } from "zod";
import type { ParsedQs } from "qs";

type RequestValidationSchema = {
  body?: ZodTypeAny;
  params?: ZodTypeAny;
  query?: ZodTypeAny;
};

export function validate(schema: RequestValidationSchema) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (schema.body) {
      req.body = schema.body.parse(req.body);
    }

    if (schema.params) {
      req.params = schema.params.parse(req.params) as ParamsDictionary;
    }

    if (schema.query) {
      req.query = schema.query.parse(req.query) as ParsedQs;
    }

    next();
  };
}
