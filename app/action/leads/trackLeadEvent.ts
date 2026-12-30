"use server";

import prisma from "@/app/lib/prisma";
import { ConsultaOrigen } from "@/app/interfaces/consulta";

interface TrackLeadEventInput {
  origen: ConsultaOrigen;
  pagina?: string;
}

export async function trackLeadEvent(
  data: TrackLeadEventInput
): Promise<{ ok: boolean }> {
  try {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const year = now.getFullYear();
    const statsMes = `${month}/${year}`;

    await prisma.leadEvent.create({
      data: {
        origen: data.origen,
        pagina: data.pagina ?? null,
        statsMes,
      },
    });

    return { ok: true };
  } catch (error) {
    console.error("Error tracking lead event:", error);
    return { ok: false };
  }
}
