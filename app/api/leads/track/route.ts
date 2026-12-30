import { NextRequest, NextResponse } from "next/server";
import { trackLeadEvent } from "@/app/action/leads/trackLeadEvent";
import { ConsultaOrigen } from "@/app/interfaces/consulta";

const VALID_ORIGENES: ConsultaOrigen[] = [
  "FORMULARIO_WEB",
  "WHATSAPP",
  "TELEFONO",
  "EMAIL",
  "PRESENCIAL",
  "RECOMENDACION",
  "OTRO",
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ ok: false, msg: "bad request" }, { status: 400 });
    }

    const origen = body.origen as ConsultaOrigen;
    const pagina = typeof body.pagina === "string" ? body.pagina : undefined;

    if (!VALID_ORIGENES.includes(origen)) {
      return NextResponse.json({ ok: false, msg: "invalid origen" }, { status: 400 });
    }

    // Filtro bot: si el User-Agent es de un bot conocido, no trackeamos
    // para no inflar los numeros con clicks de crawlers que preview-ean el link.
    const userAgent = request.headers.get("user-agent") || "";
    const { isBotUserAgent } = await import("@/app/lib/botDetection");
    if (isBotUserAgent(userAgent)) {
      return NextResponse.json({ ok: true, msg: "skipped bot" });
    }

    const result = await trackLeadEvent({ origen, pagina });
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error en /api/leads/track:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
