import { z } from "zod";

export const bookingIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const bookingCreateSchema = z.object({
  customerName: z.string().min(2),
  email: z.string().email().optional(),
  phone: z.string().min(8).optional(),
  date: z.string().min(8),
  timeSlot: z.string().min(3),
  status: z.enum(["Pending", "Completed", "Canceled"]).optional(),
  totalPrice: z.number().int().positive(),
  notes: z.string().optional(),
  serviceId: z.number().int().positive(),
});

export const bookingUpdateSchema = bookingCreateSchema.partial();

export const bookingStatusSchema = z.object({
  status: z.enum(["Pending", "Completed", "Canceled"]),
});

export const bookingListQuerySchema = z.object({
  status: z.enum(["Pending", "Completed", "Canceled"]).optional(),
  serviceId: z.coerce.number().int().positive().optional(),
  date: z.string().optional(),
  page: z.coerce.number().int().optional(),
  limit: z.coerce.number().int().optional(),
});
