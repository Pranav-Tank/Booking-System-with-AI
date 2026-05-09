import { ZodError } from "zod";

const formatError = (error) => {
  if (error instanceof ZodError) {
    return error.errors.map((item) => item.message).join(", ");
  }
  return "Invalid request";
};

export const validateBody = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (error) {
    next({ status: 400, message: formatError(error) });
  }
};

export const validateQuery = (schema) => (req, res, next) => {
  try {
    req.query = schema.parse(req.query);
    next();
  } catch (error) {
    next({ status: 400, message: formatError(error) });
  }
};

export const validateParams = (schema) => (req, res, next) => {
  try {
    req.params = schema.parse(req.params);
    next();
  } catch (error) {
    next({ status: 400, message: formatError(error) });
  }
};
