import { z } from "zod";

export const blogIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const blogCreateSchema = z.object({
  title: z.string().min(4),
  excerpt: z.string().min(10),
  imageUrl: z.string().url().optional(),
  author: z.string().min(2),
  publishedAt: z.string().min(8),
});

export const blogUpdateSchema = blogCreateSchema.partial();

export const blogListQuerySchema = z.object({
  search: z.string().optional(),
  page: z.coerce.number().int().optional(),
  limit: z.coerce.number().int().optional(),
});
