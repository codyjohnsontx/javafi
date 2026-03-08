import type { FreshnessLabel } from "./contracts.js";

const relativeTimeFormatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

export const formatMbps = (value: number | null) => {
  if (value === null) {
    return "No data";
  }

  return `${value.toFixed(1)} Mbps`;
};

export const formatPing = (value: number | null) => {
  if (value === null) {
    return "No data";
  }

  return `${value.toFixed(1)} ms`;
};

export const formatRelativeTime = (value: string | null) => {
  if (!value) {
    return "No reports yet";
  }

  const timestamp = new Date(value).getTime();
  const diffInSeconds = Math.round((timestamp - Date.now()) / 1000);
  const absoluteSeconds = Math.abs(diffInSeconds);

  if (absoluteSeconds < 60) {
    return relativeTimeFormatter.format(diffInSeconds, "second");
  }

  const diffInMinutes = Math.round(diffInSeconds / 60);

  if (Math.abs(diffInMinutes) < 60) {
    return relativeTimeFormatter.format(diffInMinutes, "minute");
  }

  const diffInHours = Math.round(diffInMinutes / 60);

  if (Math.abs(diffInHours) < 24) {
    return relativeTimeFormatter.format(diffInHours, "hour");
  }

  const diffInDays = Math.round(diffInHours / 24);

  return relativeTimeFormatter.format(diffInDays, "day");
};

export const formatFreshness = (value: FreshnessLabel) => {
  if (value === "fresh") {
    return "Fresh";
  }

  if (value === "recent") {
    return "Recent";
  }

  return "Stale";
};

export const formatReportCount = (count: number) => `${count} ${count === 1 ? "report" : "reports"}`;
