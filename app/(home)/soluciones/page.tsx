import Link from "next/link";
import type { Metadata } from "next";
import { RUBROS } from "./rubros";

const SITE_URL = "https://piramidesoluciones.com";

export const metadata: Metadata = {
  title: "Soluciones por rubro | Piramide Soft",
  description:
    "Software de gestión, facturación electrónica y stock pensado por rubro: kioscos, restaurantes, ferreterías, indumentaria y más. Soluciones para pymes de Entre Ríos.",
  alternates: { canonical: "/soluciones" },
  openGraph: {
    title: "Soluciones de software por rubro en Entre Ríos | Piramide Soft",
    description:
      "Encontrá el sistema que necesita tu tipo de negocio: kioscos, restaurantes, ferreterías, indumentaria y más.",
    url: `${SITE_URL}/soluciones`,
    type: "website",
    locale: "es_AR",
  },
};

export default function SolucionesIndexPage() {
  return (
    <div className="w-full py-8 px-4 max-w-full mt-20">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 text-sm">
          <ol className="flex items-center gap-2 flex-wrap text-gray-500 dark:text-gray-400">
            <li>
              <Link
                href="/"
                className="hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
              >
                Inicio
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li
              className="text-gray-800 dark:text-gray-200 font-medium"
              aria-current="page"
            >
              Soluciones
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest text-[#2563EB] dark:text-blue-400 uppercase mb-3">
            Soluciones por rubro
          </span>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-gray-100">
            Software pensado para <span className="text-[#2563EB] dark:text-blue-400">tu rubro</span>
          </h1>
          <div className="w-16 h-1 bg-[#2563EB] dark:bg-blue-400 rounded-full mx-auto mb-5" />
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Cada negocio tiene su propia lógica. Elegí tu rubro y mirá cómo
            resolvemos los problemas específicos del día a día.
          </p>
        </section>

        {/* Grid de rubros */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {RUBROS.map((r) => (
            <Link
              key={r.slug}
              href={`/soluciones/${r.slug}`}
              className="h-full block"
            >
              <article className="h-full flex flex-col bg-white dark:bg-gray-900 rounded-2xl p-6 md:p-8 border border-gray-200/70 dark:border-gray-800 shadow-sm hover:shadow-xl hover:border-[#2563EB]/30 dark:hover:border-blue-500/30 hover:-translate-y-1 transition-all duration-300 group">
                <div className="text-5xl mb-4" aria-hidden="true">
                  {r.icono}
                </div>
                <h2 className="text-xl md:text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
                  {r.nombre}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 flex-1">
                  {r.metaDescripcion}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] dark:text-blue-400 group-hover:gap-2 transition-all">
                  Ver solución
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </article>
            </Link>
          ))}
        </section>

        {/* Fallback para rubros no listados */}
        <section className="mt-14 text-center max-w-2xl mx-auto">
          <h2 className="text-xl font-bold mb-3 text-gray-900 dark:text-gray-100">
            ¿Tu rubro no está?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Trabajamos con muchos más rubros de los que figuran acá.
            Contanos qué necesitás y armamos la solución para tu caso específico.
          </p>
          <Link
            href="/#contacto"
            className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-semibold px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all"
          >
            Contactanos
          </Link>
        </section>
      </div>
    </div>
  );
}
