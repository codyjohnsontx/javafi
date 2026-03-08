import { z } from "zod";

export const createSpeedReportSchema = z.object({
  downloadMbps: z.number().positive(),
  uploadMbps: z.number().positive(),
  pingMs: z.number().int().positive(),
  note: z
    .string()
    .trim()
    .max(280)
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined)),
});

export type CreateSpeedReportBody = z.infer<typeof createSpeedReportSchema>;
