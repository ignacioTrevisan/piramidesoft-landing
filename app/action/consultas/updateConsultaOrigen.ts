"use server";

import prisma from "@/app/lib/prisma";
import {
  ConsultaResponse,
  UpdateConsultaOrigenData,
} from "@/app/interfaces/consulta";

export async function updateConsultaOrigen(
  data: UpdateConsultaOrigenData
): Promise<ConsultaResponse> {
  try {
    const consulta = await prisma.consultas.update({
      where: { id: data.id },
      data: { origen: data.origen },
      include: {
        product: {
          select: {
            id: true,
            titulo: true,
          },
        },
      },
    });

    return {
      ok: true,
      data: {
        ...consulta,
        productId: consulta.productId === null ? undefined : consulta.productId,
        product: consulta.product === null ? undefined : consulta.product,
        origen: consulta.origen,
        origenPagina: consulta.origenPagina,
        createdAt: consulta.createdAt.toISOString(),
        updatedAt: consulta.updatedAt.toISOString(),
      },
    };
  } catch (error) {
    console.error("Error updating consulta origen:", error);
    return {
      ok: false,
      error: "Error al actualizar el origen de la consulta",
    };
  }
}
