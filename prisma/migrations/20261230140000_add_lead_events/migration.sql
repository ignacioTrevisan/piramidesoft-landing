-- CreateTable
CREATE TABLE "LeadEvent" (
    "id" TEXT NOT NULL,
    "origen" "ConsultaOrigen" NOT NULL,
    "pagina" TEXT,
    "statsMes" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LeadEvent_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "LeadEvent_statsMes_idx" ON "LeadEvent"("statsMes");

-- CreateIndex
CREATE INDEX "LeadEvent_origen_statsMes_idx" ON "LeadEvent"("origen", "statsMes");

-- CreateIndex
CREATE INDEX "LeadEvent_createdAt_idx" ON "LeadEvent"("createdAt");
