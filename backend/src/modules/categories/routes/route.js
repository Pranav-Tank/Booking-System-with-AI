import { Router } from "express";
import * as controller from "../controllers/controller.js";
import {
  createCategorySchema,
  updateCategorySchema,
  categoryIdParamSchema,
} from "../validations/validation.js";
import { validateBody, validateParams } from "../../../utils/validate.js";

const router = Router();

router.get("/", controller.listCategories);
router.get("/:id", validateParams(categoryIdParamSchema), controller.getCategory);
router.post("/", validateBody(createCategorySchema), controller.createCategory);
router.put(
  "/:id",
  validateParams(categoryIdParamSchema),
  validateBody(updateCategorySchema),
  controller.updateCategory
);
router.delete("/:id", validateParams(categoryIdParamSchema), controller.deleteCategory);

export default router;
