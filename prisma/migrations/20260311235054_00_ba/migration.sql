-- AlterTable
ALTER TABLE "users" ADD COLUMN "ban_expires" DATETIME;
ALTER TABLE "users" ADD COLUMN "ban_reason" TEXT;
ALTER TABLE "users" ADD COLUMN "banned" BOOLEAN DEFAULT false;
