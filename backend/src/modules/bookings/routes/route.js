import { Router } from "express";
import * as controller from "../controllers/controller.js";
import {
  bookingCreateSchema,
  bookingUpdateSchema,
  bookingIdParamSchema,
  bookingListQuerySchema,
  bookingStatusSchema,
} from "../validations/validation.js";
import { validateBody, validateParams, validateQuery } from "../../../utils/validate.js";

const router = Router();

router.get("/", validateQuery(bookingListQuerySchema), controller.listBookings);
router.get("/:id", validateParams(bookingIdParamSchema), controller.getBooking);
router.post("/", validateBody(bookingCreateSchema), controller.createBooking);
router.put(
  "/:id",
  validateParams(bookingIdParamSchema),
  validateBody(bookingUpdateSchema),
  controller.updateBooking
);
router.patch(
  "/:id/status",
  validateParams(bookingIdParamSchema),
  validateBody(bookingStatusSchema),
  controller.updateBookingStatus
);
router.delete("/:id", validateParams(bookingIdParamSchema), controller.deleteBooking);

export default router;
