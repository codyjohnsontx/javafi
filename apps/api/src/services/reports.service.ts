import type { CreateSpeedReportResponse } from "../../../../packages/shared/src/report.js";
import { HttpError } from "../lib/http-error.js";
import { reportsRepository } from "../repositories/reports.repository.js";
import { shopsRepository } from "../repositories/shops.repository.js";
import type { CreateSpeedReportBody } from "../schemas/reports.schema.js";
import { shopsService } from "./shops.service.js";

export const reportsService = {
  async create(slug: string, input: CreateSpeedReportBody): Promise<CreateSpeedReportResponse> {
    const shop = await shopsRepository.findBySlug(slug);

    if (!shop) {
      throw new HttpError(404, "SHOP_NOT_FOUND", "Coffee shop not found.");
    }

    const report = await reportsRepository.create(shop.id, input);
    const shopSummary = await shopsService.getSummaryBySlug(slug);

    return {
      report: {
        id: report.id,
        downloadMbps: Number(report.downloadMbps),
        uploadMbps: Number(report.uploadMbps),
        pingMs: report.pingMs,
        note: report.note ?? undefined,
        createdAt: report.createdAt.toISOString(),
      },
      shopSummary,
    };
  },
};
