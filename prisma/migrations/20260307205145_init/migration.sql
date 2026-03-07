/*
  Warnings:

  - You are about to drop the column `tema` on the `Campaign` table. All the data in the column will be lost.
  - Added the required column `theme` to the `Campaign` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Campaign" DROP COLUMN "tema",
ADD COLUMN     "theme" TEXT NOT NULL,
ALTER COLUMN "status" SET DEFAULT true;
