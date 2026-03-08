import request from "supertest";
import { describe, expect, it } from "vitest";

import { app } from "../app.js";
import { testShopSlug, unknownShopSlug, validReportPayload } from "./fixtures.js";

describe("JavaFi API", () => {
  it("returns a healthy status payload", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
  });

  it("returns seeded shops with aggregate fields", async () => {
    const response = await request(app).get("/api/shops");

    expect(response.status).toBe(200);
    expect(response.body.items.length).toBeGreaterThan(0);
    expect(response.body.total).toBe(10);
    expect(response.body.items[0]).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        name: expect.any(String),
        slug: expect.any(String),
        averageDownloadMbps: expect.any(Number),
        averageUploadMbps: expect.any(Number),
        averagePingMs: expect.any(Number),
        reportCount: expect.any(Number),
        freshnessLabel: expect.stringMatching(/fresh|recent|stale/),
      }),
    );
  });

  it("sorts shops by average download speed when requested", async () => {
    const response = await request(app).get("/api/shops?sort=fastest");

    expect(response.status).toBe(200);
    expect(response.body.items[0].slug).toBe("rainline-cafe-seattle");
    expect(response.body.items[0].averageDownloadMbps).toBeGreaterThan(
      response.body.items[1].averageDownloadMbps,
    );
  });

  it("filters shops by city and state", async () => {
    const response = await request(app).get("/api/shops?city=Austin&state=tx");

    expect(response.status).toBe(200);
    expect(response.body.total).toBe(3);
    expect(response.body.items.every((item: { city: string; state: string }) => item.city === "Austin" && item.state === "TX")).toBe(true);
  });

  it("returns shop detail for a known slug", async () => {
    const response = await request(app).get(`/api/shops/${testShopSlug}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(
      expect.objectContaining({
        slug: testShopSlug,
        recentReports: expect.any(Array),
        recentNotes: expect.any(Array),
      }),
    );
    expect(response.body.recentReports.length).toBeGreaterThan(0);
  });

  it("returns 404 for an unknown shop slug", async () => {
    const response = await request(app).get(`/api/shops/${unknownShopSlug}`);

    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe("SHOP_NOT_FOUND");
  });

  it("creates a report and returns the updated shop summary", async () => {
    const before = await request(app).get(`/api/shops/${testShopSlug}`);
    const response = await request(app).post(`/api/shops/${testShopSlug}/reports`).send(validReportPayload);

    expect(response.status).toBe(201);
    expect(response.body.report.note).toBe("Stayed stable through a long call.");
    expect(response.body.shopSummary.slug).toBe(testShopSlug);
    expect(response.body.shopSummary.reportCount).toBe(before.body.reportCount + 1);
  });

  it("rejects invalid report payloads", async () => {
    const response = await request(app).post(`/api/shops/${testShopSlug}/reports`).send({
      downloadMbps: -5,
      uploadMbps: 0,
      pingMs: 12.5,
      note: "ok",
    });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe("VALIDATION_ERROR");
  });

  it("rejects notes longer than 280 characters", async () => {
    const response = await request(app)
      .post(`/api/shops/${testShopSlug}/reports`)
      .send({
        ...validReportPayload,
        note: "x".repeat(281),
      });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe("VALIDATION_ERROR");
  });
});
