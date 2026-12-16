export interface StatsResponse {
  mes: string;
  cantidadDeProductos: number;
  cantidadDeBlogs: number;
  userViews: UserView[];
  cantidadDeConsultas: Consultas[];
  // Totales ya calculados en el servidor (filtrando bots y aplicando corrección retroactiva).
  humanVisits?: number;
  botVisits?: number;
  rawVisits?: number;
  // true si el valor viene estimado por ratio (p.ej. mes previo al filtro de bots).
  isEstimated?: boolean;
}

interface UserView {
  id: string;
  ip: string;
  statsMes: string;
  isBot?: boolean;
}

interface Consultas {
  id: string;
  descripcion: string;
  email: string;
  numero: string;
  createdAt: Date;
  statsMes: string;
}
