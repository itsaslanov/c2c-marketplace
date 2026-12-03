-- AlterTable
ALTER TABLE "AdminAction" ADD COLUMN     "reason" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "moderationReason" TEXT;
