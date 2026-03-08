import type {
  ApiErrorResponse,
  CreateSpeedReportInput,
  CreateSpeedReportResponse,
  ShopDetail,
  ShopListResponse,
  ShopSort,
} from "./contracts.js";

export type ListShopsParams = {
  sort?: ShopSort;
  city?: string;
  state?: string;
  limit?: number;
  page?: number;
};

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3001").replace(/\/$/, "");

class ApiRequestError extends Error {
  readonly status: number;
  readonly code?: string;
  readonly details?: unknown;

  constructor(status: number, message: string, code?: string, details?: unknown) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

const buildQueryString = (params: Record<string, string | number | undefined>) => {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      searchParams.set(key, String(value));
    }
  });

  const queryString = searchParams.toString();

  return queryString ? `?${queryString}` : "";
};

const request = async <T>(path: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!response.ok) {
    let payload: ApiErrorResponse | null = null;

    try {
      payload = (await response.json()) as ApiErrorResponse;
    } catch {
      payload = null;
    }

    throw new ApiRequestError(
      response.status,
      payload?.error.message ?? "Something went wrong while talking to JavaFi.",
      payload?.error.code,
      payload?.error.details,
    );
  }

  return (await response.json()) as T;
};

export const api = {
  getShops(params: ListShopsParams = {}) {
    return request<ShopListResponse>(`/api/shops${buildQueryString(params)}`);
  },

  getShop(slug: string) {
    return request<ShopDetail>(`/api/shops/${slug}`);
  },

  submitReport(slug: string, input: CreateSpeedReportInput) {
    return request<CreateSpeedReportResponse>(`/api/shops/${slug}/reports`, {
      method: "POST",
      body: JSON.stringify(input),
    });
  },
};

export { ApiRequestError };
