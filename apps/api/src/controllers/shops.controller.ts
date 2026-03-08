import type { Request, Response } from "express";

import { createSpeedReportSchema } from "../schemas/reports.schema.js";
import { listShopsQuerySchema, shopSlugParamsSchema } from "../schemas/shops.schema.js";
import { reportsService } from "../services/reports.service.js";
import { shopsService } from "../services/shops.service.js";

export const listShopsHandler = async (request: Request, response: Response) => {
  const query = listShopsQuerySchema.parse(request.query);
  const result = await shopsService.list(query);

  response.json(result);
};

export const getShopDetailHandler = async (request: Request, response: Response) => {
  const params = shopSlugParamsSchema.parse(request.params);
  const result = await shopsService.getDetail(params.slug);

  response.json(result);
};

export const createShopReportHandler = async (request: Request, response: Response) => {
  const params = shopSlugParamsSchema.parse(request.params);
  const body = createSpeedReportSchema.parse(request.body);
  const result = await reportsService.create(params.slug, body);

  response.status(201).json(result);
};
