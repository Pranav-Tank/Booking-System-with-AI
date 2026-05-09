import { z } from "zod";

export const serviceIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const serviceCreateSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  imageUrl: z.string().url().optional(),
  price: z.number().int().positive(),
  originalPrice: z.number().int().positive().optional(),
  rating: z.number().min(0).max(5).optional(),
  reviewCount: z.number().int().nonnegative().optional(),
  location: z.string().optional(),
  distanceKm: z.number().nonnegative().optional(),
  isOpen: z.boolean().optional(),
  categoryId: z.number().int().positive().optional(),
});

export const serviceUpdateSchema = serviceCreateSchema.partial();

export const serviceListQuerySchema = z.object({
  search: z.string().optional(),
  categoryId: z.coerce.number().int().positive().optional(),
  minPrice: z.coerce.number().int().optional(),
  maxPrice: z.coerce.number().int().optional(),
  sort: z.enum(["price_asc", "price_desc", "rating_desc", "newest"]).optional(),
  page: z.coerce.number().int().optional(),
  limit: z.coerce.number().int().optional(),
});

export const slotQuerySchema = z.object({
  date: z.string().optional(),
});
