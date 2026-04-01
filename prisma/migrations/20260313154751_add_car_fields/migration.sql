/*
  Warnings:

  - You are about to drop the column `image` on the `cars` table. All the data in the column will be lost.
  - Added the required column `brand` to the `cars` table without a default value. This is not possible if the table is not empty.
  - Added the required column `email` to the `cars` table without a default value. This is not possible if the table is not empty.
  - Added the required column `location` to the `cars` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `cars` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "cars" DROP COLUMN "image",
ADD COLUMN     "brand" TEXT NOT NULL,
ADD COLUMN     "email" TEXT NOT NULL,
ADD COLUMN     "location" TEXT NOT NULL,
ADD COLUMN     "mileage" INTEGER,
ADD COLUMN     "phone" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "car_images" (
    "id" SERIAL NOT NULL,
    "carId" INTEGER NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "caption" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "car_images_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "car_images" ADD CONSTRAINT "car_images_carId_fkey" FOREIGN KEY ("carId") REFERENCES "cars"("id") ON DELETE CASCADE ON UPDATE CASCADE;
