-- CreateTable
CREATE TABLE "CoffeeShop" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "postalCode" TEXT NOT NULL,
    "latitude" DECIMAL(65,30),
    "longitude" DECIMAL(65,30),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CoffeeShop_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SpeedReport" (
    "id" TEXT NOT NULL,
    "coffeeShopId" TEXT NOT NULL,
    "downloadMbps" DECIMAL(65,30) NOT NULL,
    "uploadMbps" DECIMAL(65,30) NOT NULL,
    "pingMs" INTEGER NOT NULL,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SpeedReport_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CoffeeShop_slug_key" ON "CoffeeShop"("slug");

-- CreateIndex
CREATE INDEX "CoffeeShop_city_idx" ON "CoffeeShop"("city");

-- CreateIndex
CREATE INDEX "CoffeeShop_state_idx" ON "CoffeeShop"("state");

-- CreateIndex
CREATE INDEX "CoffeeShop_city_state_idx" ON "CoffeeShop"("city", "state");

-- CreateIndex
CREATE INDEX "SpeedReport_coffeeShopId_idx" ON "SpeedReport"("coffeeShopId");

-- CreateIndex
CREATE INDEX "SpeedReport_createdAt_idx" ON "SpeedReport"("createdAt");

-- CreateIndex
CREATE INDEX "SpeedReport_coffeeShopId_createdAt_idx" ON "SpeedReport"("coffeeShopId", "createdAt");

-- AddForeignKey
ALTER TABLE "SpeedReport" ADD CONSTRAINT "SpeedReport_coffeeShopId_fkey" FOREIGN KEY ("coffeeShopId") REFERENCES "CoffeeShop"("id") ON DELETE CASCADE ON UPDATE CASCADE;
