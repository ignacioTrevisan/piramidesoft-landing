"use server";
import prisma from "@/app/lib/prisma";
import { ApiResponse } from "@/app/interfaces/apiResponse";
import { StatsResponse } from "@/app/interfaces/stats";

// Fecha a partir de la cual empezamos a marcar bots en UserView.
// Antes de esta fecha, todos los registros tienen isBot=false (sin data),
// así que hay que estimar cuántos eran bots usando el ratio del mes actual.
const BOT_FILTER_START = new Date("2026-12-16T00:00:00.000Z");

const monthFromKey = (mesKey: string): Date => {
  // mesKey formato "MM/YYYY"
  const [mm, yyyy] = mesKey.split("/");
  return new Date(`${yyyy}-${mm}-01T00:00:00.000Z`);
};

export const getStats = async (
  mesaBuscar: string,
  mesAComparar: string
): Promise<ApiResponse<StatsResponse[]>> => {
  try {
    const data1 = await prisma.stats.findFirst({
      where: { mes: mesaBuscar },
      include: {
        userViews: true,
        cantidadDeConsultas: true,
      },
    });
    const data2 = await prisma.stats.findFirst({
      where: { mes: mesAComparar },
      include: {
        userViews: true,
        cantidadDeConsultas: true,
      },
    });

    const result: StatsResponse[] = [];

    // --- Mes actual ---
    // Para meses que ya tienen el filtro activo, usamos directamente isBot.
    // Para meses anteriores al filtro, estimamos bots por heurística simple
    // (visitas con userAgent null o que caen en patrones ya guardados).
    let currentRatioHumans = 1; // fallback: todos humanos si no hay data
    let currentHumans = 0;
    let currentBots = 0;

    if (data1) {
      const views = data1.userViews ?? [];
      const totalRaw = views.length;
      const bots = views.filter((v) => v.isBot).length;
      const humans = totalRaw - bots;
      currentHumans = humans;
      currentBots = bots;
      if (totalRaw > 0) {
        currentRatioHumans = humans / totalRaw;
      }

      result.push({
        ...data1,
        humanVisits: humans,
        botVisits: bots,
        rawVisits: totalRaw,
        isEstimated: false,
      });
    }

    // --- Mes anterior (comparación) ---
    if (data2) {
      const views = data2.userViews ?? [];
      const totalRaw = views.length;
      const bots = views.filter((v) => v.isBot).length;
      const directHumans = totalRaw - bots;

      // Si el mes anterior es previo al filtro de bots, el conteo directo es
      // engañoso (todos cuentan como humanos). En ese caso aplicamos el ratio
      // humans/total del mes actual al total crudo, para comparar manzanas con
      // manzanas: "si hubiésemos filtrado bots también entonces, habríamos
      // tenido ~X humanos".
      const mesStart = monthFromKey(data2.mes);
      const needsEstimation = mesStart < BOT_FILTER_START && bots === 0;

      const adjustedHumans = needsEstimation
        ? Math.round(totalRaw * currentRatioHumans)
        : directHumans;
      const adjustedBots = needsEstimation
        ? totalRaw - adjustedHumans
        : bots;

      result.push({
        ...data2,
        humanVisits: adjustedHumans,
        botVisits: adjustedBots,
        rawVisits: totalRaw,
        isEstimated: needsEstimation,
      });
    }

    // Silencia ESLint: estas variables existen por claridad y para futuros logs.
    void currentHumans;
    void currentBots;

    return { ok: true, data: result };
  } catch (error) {
    console.log(error);
    return {
      ok: false,
      msg: "ocurrio un error al intentar traer las stats",
    };
  }
};
