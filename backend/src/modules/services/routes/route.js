import { Router } from "express";
import * as controller from "../controllers/controller.js";
import {
  serviceCreateSchema,
  serviceUpdateSchema,
  serviceIdParamSchema,
  serviceListQuerySchema,
  slotQuerySchema,
} from "../validations/validation.js";
import { validateBody, validateParams, validateQuery } from "../../../utils/validate.js";

const router = Router();

router.get("/", validateQuery(serviceListQuerySchema), controller.listServices);
router.get("/top", controller.listTopServices);
router.get("/:id", validateParams(serviceIdParamSchema), controller.getService);
router.get(
  "/:id/slots",
  validateParams(serviceIdParamSchema),
  validateQuery(slotQuerySchema),
  controller.getServiceSlots
);
router.post("/", validateBody(serviceCreateSchema), controller.createService);
router.put(
  "/:id",
  validateParams(serviceIdParamSchema),
  validateBody(serviceUpdateSchema),
  controller.updateService
);
router.delete("/:id", validateParams(serviceIdParamSchema), controller.deleteService);

export default router;
