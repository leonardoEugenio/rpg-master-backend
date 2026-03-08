/*
  Warnings:

  - A unique constraint covering the columns `[channel_id]` on the table `Campaign` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Campaign_channel_id_key" ON "Campaign"("channel_id");
