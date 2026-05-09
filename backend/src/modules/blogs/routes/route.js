import { Router } from "express";
import * as controller from "../controllers/controller.js";
import {
  blogCreateSchema,
  blogUpdateSchema,
  blogIdParamSchema,
  blogListQuerySchema,
} from "../validations/validation.js";
import {
  validateBody,
  validateParams,
  validateQuery,
} from "../../../utils/validate.js";

const router = Router();

router.get("/", validateQuery(blogListQuerySchema), controller.listBlogs);
router.get("/:id", validateParams(blogIdParamSchema), controller.getBlog);
router.post("/", validateBody(blogCreateSchema), controller.createBlog);
router.put(
  "/:id",
  validateParams(blogIdParamSchema),
  validateBody(blogUpdateSchema),
  controller.updateBlog,
);
router.delete("/:id", validateParams(blogIdParamSchema), controller.deleteBlog);

export default router;
