"use server";

import prisma from "@/app/lib/prisma";
import { ConsultaOrigen } from "@/app/interfaces/consulta";

export interface LeadEventStats {
  mesActual: string;
  totalMes: number;
  porOrigen: Record<string, number>;
  topPaginas: Array<{ pagina: string; count: number }>;
}

export async function getLeadEventStats(): Promise<{
  ok: boolean;
  data?: LeadEventStats;
}> {
  try {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const year = now.getFullYear();
    const statsMes = `${month}/${year}`;

    const eventos = await prisma.leadEvent.findMany({
      where: { statsMes },
      select: { origen: true, pagina: true },
    });

    const porOrigen: Record<string, number> = {};
    const paginaCount: Record<string, number> = {};

    for (const ev of eventos) {
      porOrigen[ev.origen] = (porOrigen[ev.origen] || 0) + 1;
      if (ev.pagina) {
        paginaCount[ev.pagina] = (paginaCount[ev.pagina] || 0) + 1;
      }
    }

    const topPaginas = Object.entries(paginaCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([pagina, count]) => ({ pagina, count }));

    return {
      ok: true,
      data: {
        mesActual: statsMes,
        totalMes: eventos.length,
        porOrigen: porOrigen as Record<ConsultaOrigen, number>,
        topPaginas,
      },
    };
  } catch (error) {
    console.error("Error getting lead event stats:", error);
    return { ok: false };
  }
}
