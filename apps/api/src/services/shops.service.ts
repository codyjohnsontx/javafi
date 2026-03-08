import type { ShopDetail, ShopListResponse, ShopReport, ShopSummary } from "../../../../packages/shared/src/shop.js";
import { HttpError } from "../lib/http-error.js";
import { shopsRepository, type CoffeeShopWithReports } from "../repositories/shops.repository.js";
import type { ListShopsQuery } from "../schemas/shops.schema.js";
import { getFreshnessLabel } from "./freshness.service.js";
import { sortShopSummaries } from "./ranking.service.js";

const roundToOneDecimal = (value: number) => Math.round(value * 10) / 10;

const toNullableNumber = (value: { toString(): string } | number | null) => {
  if (value === null) {
    return null;
  }

  return Number(value);
};

const average = (values: number[]) => {
  if (values.length === 0) {
    return null;
  }

  const total = values.reduce((sum, value) => sum + value, 0);

  return roundToOneDecimal(total / values.length);
};

const toShopReport = (report: CoffeeShopWithReports["speedReports"][number]): ShopReport => ({
  id: report.id,
  downloadMbps: roundToOneDecimal(Number(report.downloadMbps)),
  uploadMbps: roundToOneDecimal(Number(report.uploadMbps)),
  pingMs: report.pingMs,
  note: report.note ?? undefined,
  createdAt: report.createdAt.toISOString(),
});

const buildShopSummary = (shop: CoffeeShopWithReports): ShopSummary => {
  const downloadSpeeds = shop.speedReports.map((report) => Number(report.downloadMbps));
  const uploadSpeeds = shop.speedReports.map((report) => Number(report.uploadMbps));
  const pingValues = shop.speedReports.map((report) => report.pingMs);
  const lastReportedAt = shop.speedReports[0]?.createdAt ?? null;

  return {
    id: shop.id,
    name: shop.name,
    slug: shop.slug,
    address: shop.address,
    city: shop.city,
    state: shop.state,
    postalCode: shop.postalCode,
    averageDownloadMbps: average(downloadSpeeds),
    averageUploadMbps: average(uploadSpeeds),
    averagePingMs: average(pingValues),
    reportCount: shop.speedReports.length,
    lastReportedAt: lastReportedAt?.toISOString() ?? null,
    freshnessLabel: getFreshnessLabel(lastReportedAt),
  };
};

const buildShopDetail = (shop: CoffeeShopWithReports): ShopDetail => {
  const summary = buildShopSummary(shop);

  return {
    ...summary,
    latitude: toNullableNumber(shop.latitude),
    longitude: toNullableNumber(shop.longitude),
    recentReports: shop.speedReports.slice(0, 10).map(toShopReport),
    recentNotes: shop.speedReports
      .filter((report) => report.note)
      .slice(0, 5)
      .map((report) => ({
        id: report.id,
        note: report.note ?? "",
        createdAt: report.createdAt.toISOString(),
      })),
  };
};

export const shopsService = {
  async list(query: ListShopsQuery): Promise<ShopListResponse> {
    const [shops, total] = await Promise.all([
      shopsRepository.findMany(query),
      shopsRepository.count(query),
    ]);

    const summaries = sortShopSummaries(shops.map(buildShopSummary), query.sort);
    const start = (query.page - 1) * query.limit;

    return {
      items: summaries.slice(start, start + query.limit),
      page: query.page,
      limit: query.limit,
      total,
    };
  },

  async getDetail(slug: string): Promise<ShopDetail> {
    const shop = await shopsRepository.findBySlug(slug);

    if (!shop) {
      throw new HttpError(404, "SHOP_NOT_FOUND", "Coffee shop not found.");
    }

    return buildShopDetail(shop);
  },

  async getSummaryBySlug(slug: string): Promise<ShopSummary> {
    const shop = await shopsRepository.findBySlug(slug);

    if (!shop) {
      throw new HttpError(404, "SHOP_NOT_FOUND", "Coffee shop not found.");
    }

    return buildShopSummary(shop);
  },
};
