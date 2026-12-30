-- CreateEnum
CREATE TYPE "ConsultaOrigen" AS ENUM ('FORMULARIO_WEB', 'WHATSAPP', 'TELEFONO', 'EMAIL', 'PRESENCIAL', 'RECOMENDACION', 'OTRO');

-- AlterTable
ALTER TABLE "Consultas" ADD COLUMN "origen" "ConsultaOrigen" NOT NULL DEFAULT 'FORMULARIO_WEB';
ALTER TABLE "Consultas" ADD COLUMN "origenPagina" TEXT;

-- CreateIndex
CREATE INDEX "Consultas_origen_idx" ON "Consultas"("origen");
