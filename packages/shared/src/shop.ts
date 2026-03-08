export type FreshnessLabel = "fresh" | "recent" | "stale";

export type ShopSort = "fastest" | "recent";

export type ShopSummary = {
  id: string;
  name: string;
  slug: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  averageDownloadMbps: number | null;
  averageUploadMbps: number | null;
  averagePingMs: number | null;
  reportCount: number;
  lastReportedAt: string | null;
  freshnessLabel: FreshnessLabel;
};

export type ShopListResponse = {
  items: ShopSummary[];
  page: number;
  limit: number;
  total: number;
};

export type ShopDetail = ShopSummary & {
  latitude: number | null;
  longitude: number | null;
  recentReports: ShopReport[];
  recentNotes: ShopNote[];
};

export type ShopReport = {
  id: string;
  downloadMbps: number;
  uploadMbps: number;
  pingMs: number;
  note?: string;
  createdAt: string;
};

export type ShopNote = {
  id: string;
  note: string;
  createdAt: string;
};
