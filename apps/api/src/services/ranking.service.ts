import type { ShopSort, ShopSummary } from "../../../../packages/shared/src/shop.js";

const numericDescending = (left: number | null, right: number | null) => {
  if (left === right) {
    return 0;
  }

  if (left === null) {
    return 1;
  }

  if (right === null) {
    return -1;
  }

  return right - left;
};

const numericAscending = (left: number | null, right: number | null) => {
  if (left === right) {
    return 0;
  }

  if (left === null) {
    return 1;
  }

  if (right === null) {
    return -1;
  }

  return left - right;
};

const dateDescending = (left: string | null, right: string | null) => {
  if (left === right) {
    return 0;
  }

  if (left === null) {
    return 1;
  }

  if (right === null) {
    return -1;
  }

  return new Date(right).getTime() - new Date(left).getTime();
};

const compareFastest = (left: ShopSummary, right: ShopSummary) =>
  numericDescending(left.averageDownloadMbps, right.averageDownloadMbps) ||
  numericDescending(left.averageUploadMbps, right.averageUploadMbps) ||
  numericAscending(left.averagePingMs, right.averagePingMs) ||
  dateDescending(left.lastReportedAt, right.lastReportedAt) ||
  left.name.localeCompare(right.name);

const compareRecent = (left: ShopSummary, right: ShopSummary) =>
  dateDescending(left.lastReportedAt, right.lastReportedAt) ||
  numericDescending(left.reportCount, right.reportCount) ||
  left.name.localeCompare(right.name);

export const sortShopSummaries = (items: ShopSummary[], sort: ShopSort) => {
  const sorted = [...items];

  sorted.sort(sort === "recent" ? compareRecent : compareFastest);

  return sorted;
};
