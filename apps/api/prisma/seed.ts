import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "../src/generated/prisma/client.js";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL ?? "",
});

const prisma = new PrismaClient({
  adapter,
});

const now = new Date();

const daysAgo = (days: number, hours = 0) =>
  new Date(now.getTime() - (days * 24 + hours) * 60 * 60 * 1000);

const shops = [
  {
    name: "Luma Coffee House",
    slug: "luma-coffee-house-austin",
    address: "1201 South Lamar Blvd",
    city: "Austin",
    state: "TX",
    postalCode: "78704",
    latitude: 30.2545,
    longitude: -97.7638,
    reports: [
      [182.4, 41.2, 11, "Fast enough for back-to-back Zoom calls.", daysAgo(0, 2)],
      [174.8, 39.7, 12, "Quiet at 9am and speeds held up.", daysAgo(1, 5)],
      [168.1, 37.3, 14, "Upload stayed solid during file sync.", daysAgo(2, 4)],
      [160.5, 35.8, 13, "", daysAgo(4, 6)],
      [171.2, 38.4, 12, "Best WiFi I have found south of downtown.", daysAgo(6, 2)],
      [165.7, 34.9, 15, "Music was loud but internet was excellent.", daysAgo(9, 3)],
    ],
  },
  {
    name: "Pine Street Roasters",
    slug: "pine-street-roasters-austin",
    address: "410 W 2nd St",
    city: "Austin",
    state: "TX",
    postalCode: "78701",
    latitude: 30.2652,
    longitude: -97.7479,
    reports: [
      [92.6, 18.4, 19, "Good enough for calls, not amazing.", daysAgo(1, 1)],
      [88.1, 20.2, 18, "", daysAgo(3, 6)],
      [97.3, 19.8, 17, "Stable through a two hour work block.", daysAgo(5, 2)],
      [85.9, 16.7, 21, "Slight dip around lunch.", daysAgo(8, 4)],
      [90.4, 17.3, 20, "No issues on Slack and Figma.", daysAgo(12, 3)],
      [87.5, 18.1, 22, "", daysAgo(16, 1)],
    ],
  },
  {
    name: "Mile High Brew Lab",
    slug: "mile-high-brew-lab-denver",
    address: "2550 Blake St",
    city: "Denver",
    state: "CO",
    postalCode: "80205",
    latitude: 39.7565,
    longitude: -104.9864,
    reports: [
      [148.9, 29.7, 14, "Video calls were clean.", daysAgo(0, 4)],
      [151.5, 31.2, 13, "", daysAgo(1, 2)],
      [145.7, 28.9, 15, "Very solid for a busy room.", daysAgo(2, 5)],
      [139.8, 26.1, 16, "", daysAgo(6, 4)],
      [142.2, 27.4, 15, "Would work here again.", daysAgo(7, 3)],
      [137.4, 25.8, 17, "", daysAgo(11, 2)],
      [141.6, 26.9, 15, "Upload was better than expected.", daysAgo(13, 6)],
    ],
  },
  {
    name: "Union Station Coffee",
    slug: "union-station-coffee-denver",
    address: "1701 Wynkoop St",
    city: "Denver",
    state: "CO",
    postalCode: "80202",
    latitude: 39.7528,
    longitude: -105.0003,
    reports: [
      [61.2, 12.5, 29, "Usable, but train crowds made it inconsistent.", daysAgo(1, 7)],
      [58.9, 11.8, 31, "", daysAgo(2, 3)],
      [64.4, 13.1, 27, "Fine for email, not ideal for heavy uploads.", daysAgo(4, 1)],
      [55.7, 10.4, 35, "", daysAgo(9, 5)],
      [59.6, 11.2, 33, "Ping jumped during lunch.", daysAgo(14, 3)],
      [57.1, 10.8, 34, "", daysAgo(22, 2)],
    ],
  },
  {
    name: "Rainline Cafe",
    slug: "rainline-cafe-seattle",
    address: "509 Pine St",
    city: "Seattle",
    state: "WA",
    postalCode: "98101",
    latitude: 47.6116,
    longitude: -122.3357,
    reports: [
      [203.1, 44.8, 9, "Fast enough for dev containers and video.", daysAgo(0, 1)],
      [198.7, 42.9, 10, "", daysAgo(1, 4)],
      [207.3, 46.1, 8, "Best cafe WiFi I have seen in Seattle.", daysAgo(2, 1)],
      [194.9, 41.6, 10, "", daysAgo(3, 7)],
      [201.5, 45.0, 9, "Large tables and excellent internet.", daysAgo(5, 2)],
      [189.6, 39.8, 11, "", daysAgo(7, 5)],
      [196.4, 40.7, 10, "Could push a big Git pull without issues.", daysAgo(10, 6)],
    ],
  },
  {
    name: "Harborlight Espresso",
    slug: "harborlight-espresso-seattle",
    address: "1415 1st Ave",
    city: "Seattle",
    state: "WA",
    postalCode: "98101",
    latitude: 47.6072,
    longitude: -122.3401,
    reports: [
      [72.2, 15.8, 24, "Fine for email and docs.", daysAgo(2, 2)],
      [69.5, 14.9, 25, "", daysAgo(6, 3)],
      [74.8, 16.4, 22, "Crowded but stable.", daysAgo(8, 5)],
      [68.1, 13.7, 27, "", daysAgo(13, 2)],
      [70.4, 14.5, 26, "Good enough for one call.", daysAgo(17, 4)],
      [66.9, 13.1, 29, "", daysAgo(24, 1)],
    ],
  },
  {
    name: "Crescent & Steam",
    slug: "crescent-and-steam-nashville",
    address: "905 8th Ave S",
    city: "Nashville",
    state: "TN",
    postalCode: "37203",
    latitude: 36.1473,
    longitude: -86.7833,
    reports: [
      [128.7, 24.6, 16, "Solid mid-morning speeds.", daysAgo(1, 3)],
      [124.9, 22.8, 17, "", daysAgo(2, 4)],
      [130.4, 25.1, 15, "Comfortable place to work for a few hours.", daysAgo(4, 6)],
      [118.6, 21.7, 18, "", daysAgo(6, 1)],
      [122.7, 22.1, 17, "Upload dipped a little on a big file.", daysAgo(9, 2)],
      [126.2, 23.4, 16, "", daysAgo(12, 5)],
      [119.5, 22.0, 19, "Still reliable enough for meetings.", daysAgo(15, 3)],
    ],
  },
  {
    name: "Vinyl Bean",
    slug: "vinyl-bean-nashville",
    address: "1024 Gallatin Ave",
    city: "Nashville",
    state: "TN",
    postalCode: "37206",
    latitude: 36.1994,
    longitude: -86.7397,
    reports: [
      [52.8, 9.4, 38, "Better for heads-down work than calls.", daysAgo(0, 6)],
      [49.6, 8.7, 41, "", daysAgo(3, 2)],
      [55.1, 10.1, 35, "Ping was a little rough.", daysAgo(7, 6)],
      [47.8, 8.2, 43, "", daysAgo(11, 3)],
      [50.3, 9.1, 39, "Would avoid for large uploads.", daysAgo(18, 4)],
      [46.5, 7.8, 44, "", daysAgo(27, 1)],
    ],
  },
  {
    name: "North Loop Coffee Works",
    slug: "north-loop-coffee-works-austin",
    address: "5405 Duval St",
    city: "Austin",
    state: "TX",
    postalCode: "78751",
    latitude: 30.3175,
    longitude: -97.7215,
    reports: [
      [111.2, 26.8, 17, "Reliable enough for a half-day session.", daysAgo(2, 6)],
      [108.9, 25.5, 19, "", daysAgo(5, 1)],
      [114.7, 27.6, 16, "Good backup spot when others are full.", daysAgo(8, 6)],
      [106.4, 24.8, 20, "", daysAgo(13, 1)],
      [109.6, 25.1, 18, "Stable on VPN.", daysAgo(19, 2)],
      [105.3, 23.9, 21, "", daysAgo(29, 3)],
    ],
  },
  {
    name: "Capitol Grind",
    slug: "capitol-grind-seattle",
    address: "601 E Pike St",
    city: "Seattle",
    state: "WA",
    postalCode: "98122",
    latitude: 47.6146,
    longitude: -122.3231,
    reports: [
      [83.4, 17.5, 23, "Usable and quiet in the afternoon.", daysAgo(16, 2)],
      [79.8, 16.3, 24, "", daysAgo(19, 1)],
      [81.2, 16.7, 22, "No recent reports before mine.", daysAgo(23, 5)],
      [77.9, 15.9, 25, "", daysAgo(28, 3)],
      [80.5, 16.1, 24, "Data is getting stale but still helpful.", daysAgo(33, 2)],
      [76.8, 15.4, 27, "", daysAgo(39, 4)],
    ],
  },
] as const;

async function main() {
  await prisma.speedReport.deleteMany();
  await prisma.coffeeShop.deleteMany();

  for (const shop of shops) {
    const createdShop = await prisma.coffeeShop.create({
      data: {
        name: shop.name,
        slug: shop.slug,
        address: shop.address,
        city: shop.city,
        state: shop.state,
        postalCode: shop.postalCode,
        latitude: shop.latitude,
        longitude: shop.longitude,
      },
    });

    await prisma.speedReport.createMany({
      data: shop.reports.map(([downloadMbps, uploadMbps, pingMs, note, createdAt]) => ({
        coffeeShopId: createdShop.id,
        downloadMbps,
        uploadMbps,
        pingMs,
        note: note || null,
        createdAt,
      })),
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
