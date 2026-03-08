import { z } from "zod";

export const shopSlugParamsSchema = z.object({
  slug: z.string().trim().min(1),
});

export const listShopsQuerySchema = z.object({
  sort: z.enum(["fastest", "recent"]).default("fastest"),
  city: z.string().trim().min(1).optional(),
  state: z.string().trim().length(2).transform((value) => value.toUpperCase()).optional(),
  limit: z.coerce.number().int().min(1).max(50).default(20),
  page: z.coerce.number().int().min(1).default(1),
});

export type ListShopsQuery = z.infer<typeof listShopsQuerySchema>;
