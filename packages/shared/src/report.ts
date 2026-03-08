import type { ShopReport, ShopSummary } from "./shop.js";

export type CreateSpeedReportInput = {
  downloadMbps: number;
  uploadMbps: number;
  pingMs: number;
  note?: string;
};

export type CreateSpeedReportResponse = {
  report: ShopReport;
  shopSummary: ShopSummary;
};
