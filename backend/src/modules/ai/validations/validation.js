import { z } from "zod";

export const aiChatSchema = z.object({
  message: z.string().min(1),
  context: z
    .object({
      bookingsCount: z.number().optional(),
      onServicePage: z.boolean().optional(),
    })
    .optional(),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant", "system"]),
        content: z.string().min(1),
      }),
    )
    .optional(),
});
