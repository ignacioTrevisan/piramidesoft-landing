export type ConsultaOrigen =
  | "FORMULARIO_WEB"
  | "WHATSAPP"
  | "TELEFONO"
  | "EMAIL"
  | "PRESENCIAL"
  | "RECOMENDACION"
  | "OTRO";

export const ORIGEN_LABELS: Record<ConsultaOrigen, { label: string; icon: string; color: string }> = {
  FORMULARIO_WEB: { label: "Formulario web", icon: "🌐", color: "bg-blue-100 text-blue-700 border-blue-200" },
  WHATSAPP: { label: "WhatsApp", icon: "💬", color: "bg-green-100 text-green-700 border-green-200" },
  TELEFONO: { label: "Teléfono", icon: "📞", color: "bg-purple-100 text-purple-700 border-purple-200" },
  EMAIL: { label: "Email", icon: "✉️", color: "bg-indigo-100 text-indigo-700 border-indigo-200" },
  PRESENCIAL: { label: "Presencial", icon: "🤝", color: "bg-amber-100 text-amber-700 border-amber-200" },
  RECOMENDACION: { label: "Recomendación", icon: "⭐", color: "bg-pink-100 text-pink-700 border-pink-200" },
  OTRO: { label: "Otro", icon: "📌", color: "bg-gray-100 text-gray-700 border-gray-200" },
};

export interface Consulta {
  id: string;
  nombre: string;
  descripcion: string;
  email: string;
  numero: string;
  productId?: string;
  product?: {
    id: string;
    titulo: string;
  };
  status: 'PENDIENTE' | 'ATENDIDA';
  origen: ConsultaOrigen;
  origenPagina?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateConsultaData {
  nombre: string;
  descripcion: string;
  email: string;
  numero: string;
  productId?: string;
  origen?: ConsultaOrigen;
  origenPagina?: string;
}

export interface UpdateConsultaStatusData {
  id: string;
  status: 'PENDIENTE' | 'ATENDIDA';
}

export interface UpdateConsultaOrigenData {
  id: string;
  origen: ConsultaOrigen;
}

export interface ConsultaResponse {
  ok: boolean;
  data?: Consulta;
  error?: string;
}

export interface ConsultasListResponse {
  ok: boolean;
  data?: Consulta[];
  error?: string;
}

export interface ConsultaStats {
  total: number;
  pendientes: number;
  atendidas: number;
}
