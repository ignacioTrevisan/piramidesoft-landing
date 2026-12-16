-- AlterTable
ALTER TABLE "UserView" ADD COLUMN "userAgent" TEXT;
ALTER TABLE "UserView" ADD COLUMN "isBot" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "UserView" ADD COLUMN "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateIndex
CREATE INDEX "UserView_statsMes_isBot_idx" ON "UserView"("statsMes", "isBot");
