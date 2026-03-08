import { prisma } from "../lib/prisma.js";
import type { CreateSpeedReportBody } from "../schemas/reports.schema.js";

export const reportsRepository = {
  create(coffeeShopId: string, input: CreateSpeedReportBody) {
    return prisma.speedReport.create({
      data: {
        coffeeShopId,
        downloadMbps: input.downloadMbps,
        uploadMbps: input.uploadMbps,
        pingMs: input.pingMs,
        note: input.note ?? null,
      },
    });
  },
};
