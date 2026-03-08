import { prisma } from "../lib/prisma.js";
import type { ListShopsQuery } from "../schemas/shops.schema.js";
import type { Prisma } from "../generated/prisma/client.js";

const shopInclude = {
  speedReports: {
    orderBy: {
      createdAt: "desc" as const,
    },
  },
};

const buildShopWhere = (filters: Pick<ListShopsQuery, "city" | "state">): Prisma.CoffeeShopWhereInput => {
  const where: Prisma.CoffeeShopWhereInput = {};

  if (filters.city) {
    where.city = {
      equals: filters.city,
      mode: "insensitive",
    };
  }

  if (filters.state) {
    where.state = filters.state;
  }

  return where;
};

export type CoffeeShopWithReports = Prisma.CoffeeShopGetPayload<{
  include: typeof shopInclude;
}>;

export const shopsRepository = {
  count(filters: Pick<ListShopsQuery, "city" | "state">) {
    return prisma.coffeeShop.count({
      where: buildShopWhere(filters),
    });
  },

  findMany(filters: Pick<ListShopsQuery, "city" | "state">) {
    return prisma.coffeeShop.findMany({
      where: buildShopWhere(filters),
      include: shopInclude,
    });
  },

  findBySlug(slug: string) {
    return prisma.coffeeShop.findUnique({
      where: { slug },
      include: shopInclude,
    });
  },
};
