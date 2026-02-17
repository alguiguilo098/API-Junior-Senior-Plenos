/*
  Warnings:

  - You are about to drop the `Cat` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "Cat";

-- CreateTable
CREATE TABLE "Junior" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "age" INTEGER NOT NULL,
    "seniorId" TEXT NOT NULL,

    CONSTRAINT "Junior_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Senior" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "age" INTEGER NOT NULL,
    "breed" TEXT NOT NULL,

    CONSTRAINT "Senior_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Plenos" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "age" INTEGER NOT NULL,

    CONSTRAINT "Plenos_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Junior" ADD CONSTRAINT "Junior_seniorId_fkey" FOREIGN KEY ("seniorId") REFERENCES "Plenos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
