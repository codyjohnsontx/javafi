import { Router } from "express";

import {
  createShopReportHandler,
  getShopDetailHandler,
  listShopsHandler,
} from "../controllers/shops.controller.js";

export const shopsRouter = Router();

shopsRouter.get("/", listShopsHandler);
shopsRouter.get("/:slug", getShopDetailHandler);
shopsRouter.post("/:slug/reports", createShopReportHandler);
