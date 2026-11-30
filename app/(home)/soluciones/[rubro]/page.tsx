import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { RUBROS, getRubroBySlug } from "../rubros";
import { getProducts } from "@/app/action/products/products";
import { isVideoUrl, isEmbedVideoUrl } from "@/app/lib/mediaUtils";
import { ContactButton } from "@/app/components/ContactButton";

const SITE_URL = "https://piramidesoluciones.com";

interface Props {
  params: Promise<{ rubro: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return RUBROS.map((r) => ({ rubro: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { rubro: slug } = await params;
  const rubro = getRubroBySlug(slug);
  if (!rubro) return { title: "Soluciones por rubro" };

  const title = `${rubro.heroTitulo} | Piramide Soft`;
  return {
    title,
    description: rubro.metaDescripcion,
    alternates: { canonical: `/soluciones/${rubro.slug}` },
    openGraph: {
      title,
      description: rubro.metaDescripcion,
      url: `${SITE_URL}/soluciones/${rubro.slug}`,
      type: "website",
      locale: "es_AR",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: rubro.metaDescripcion,
    },
  };
}

export default async function SolucionRubroPage({ params }: Props) {
  const { rubro: slug } = await params;
  const rubro = getRubroBySlug(slug);
  if (!rubro) notFound();

  // Buscar productos asociados al rubro.
  // Primero por el campo rubros[] (si fue configurado desde el admin).
  // Como fallback (productos legacy sin rubros cargados), hacemos match
  // por keywords en titulo/descripcion/tipo.
  const resp = await getProducts();
  const productos =
    resp.ok && resp.data
      ? resp.data
          .filter((p) => p.visible)
          .filter((p) => {
            // Si el producto tiene rubros marcados, respetamos esa seleccion
            const productRubros = (p as { rubros?: string[] }).rubros ?? [];
            if (productRubros.length > 0) {
              return productRubros.includes(rubro.slug);
            }
            // Fallback: productos legacy sin rubros -> match por keywords
            const haystack =
              `${p.titulo} ${p.descripcion} ${p.tipo.titulo}`.toLowerCase();
            return rubro.keywords.some((kw) =>
              haystack.includes(kw.toLowerCase())
            );
          })
          .sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0))
      : [];

  const rubroUrl = `${SITE_URL}/soluciones/${rubro.slug}`;

  // JSON-LD BreadcrumbList
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Soluciones",
        item: `${SITE_URL}/soluciones`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: rubro.nombreCorto,
        item: rubroUrl,
      },
    ],
  };

  // JSON-LD FAQPage (rich snippets de FAQ en Google)
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: rubro.faqs.map((f) => ({
      "@type": "Question",
      name: f.pregunta,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.respuesta,
      },
    })),
  };

  return (
    <div className="w-full py-8 px-4 max-w-full mt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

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
            <li>
              <Link
                href="/soluciones"
                className="hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
              >
                Soluciones
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li
              className="text-gray-800 dark:text-gray-200 font-medium"
              aria-current="page"
            >
              {rubro.nombreCorto}
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="text-center mb-16">
          <div className="text-6xl md:text-7xl mb-4" aria-hidden="true">
            {rubro.icono}
          </div>
          <span className="inline-block text-xs font-semibold tracking-widest text-[#2563EB] dark:text-blue-400 uppercase mb-3">
            Soluciones por rubro
          </span>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-gray-100">
            {rubro.heroTitulo}
          </h1>
          <div className="w-16 h-1 bg-[#2563EB] dark:bg-blue-400 rounded-full mx-auto mb-5" />
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-600 dark:text-gray-400 leading-relaxed">
            {rubro.heroSubtitulo}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <ContactButton
              productId="Ninguno en particular"
              productTitle={`Consulta: ${rubro.nombreCorto}`}
              className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-semibold px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all"
            >
              Pedir una demo gratis
            </ContactButton>
            <Link
              href="#productos"
              className="inline-flex items-center justify-center gap-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100 font-semibold px-6 py-3 rounded-xl border border-gray-200 dark:border-gray-700 transition-all"
            >
              Ver productos
            </Link>
          </div>
        </section>

        {/* Problemas tipicos del rubro */}
        <section className="mb-16 max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 text-gray-900 dark:text-gray-100">
            Entendemos tu día a día
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-8">
            Estas son las trabas que escuchamos todo el tiempo de dueños de{" "}
            {rubro.nombreCorto.toLowerCase()} en Entre Ríos:
          </p>
          <ul className="space-y-3">
            {rubro.problemas.map((p, i) => (
              <li
                key={i}
                className="flex items-start gap-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4"
              >
                <span className="flex-shrink-0 w-8 h-8 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center font-bold text-sm">
                  ✕
                </span>
                <span className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {p}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Lo que te damos (features) */}
        <section className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 text-gray-900 dark:text-gray-100">
              Lo que te damos
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Un sistema integral pensado para{" "}
              {rubro.nombreCorto.toLowerCase()}, no un sistema genérico
              adaptado con dolor.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rubro.features.map((f, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-3 mb-2">
                  <span className="flex-shrink-0 w-8 h-8 bg-blue-50 dark:bg-blue-950/40 text-[#2563EB] dark:text-blue-400 rounded-full flex items-center justify-center font-bold text-sm">
                    ✓
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                    {f.titulo}
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed pl-11">
                  {f.descripcion}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Productos relacionados */}
        {productos.length > 0 && (
          <section id="productos" className="mb-16 scroll-mt-24">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-3 text-gray-900 dark:text-gray-100">
                Productos recomendados para {rubro.nombreCorto.toLowerCase()}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Nuestras soluciones que mejor se adaptan a este rubro.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {productos.map((p) => {
                const primer = p.imagenes?.[0];
                return (
                  <Link
                    key={p.id}
                    href={`/productos/${p.id}`}
                    className="h-full block"
                  >
                    <article className="h-full flex flex-col bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-200/70 dark:border-gray-800 shadow-sm hover:shadow-xl hover:border-[#2563EB]/30 hover:-translate-y-1 transition-all duration-300 group">
                      <div className="relative h-40 bg-gray-50 dark:bg-gray-800 flex-shrink-0 overflow-hidden">
                        {primer ? (
                          isVideoUrl(primer) || isEmbedVideoUrl(primer) ? (
                            isVideoUrl(primer) && !isEmbedVideoUrl(primer) ? (
                              <video
                                src={primer}
                                muted
                                loop
                                autoPlay
                                playsInline
                                preload="metadata"
                                className="absolute inset-0 w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-black">
                                <svg
                                  className="w-10 h-10 text-white/90"
                                  fill="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path d="M8 5v14l11-7z" />
                                </svg>
                              </div>
                            )
                          ) : (
                            <Image
                              src={primer}
                              alt={p.titulo}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                              sizes="(max-width: 768px) 100vw, 33vw"
                            />
                          )
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900" />
                        )}
                        <div className="absolute top-3 left-3">
                          <span className="inline-flex items-center bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm text-[#2563EB] dark:text-blue-300 px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                            {p.tipo.titulo}
                          </span>
                        </div>
                      </div>
                      <div className="flex-1 flex flex-col p-5">
                        <h3 className="text-lg font-bold mb-2 text-gray-800 dark:text-gray-100 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors line-clamp-2 min-h-[3.5rem]">
                          {p.titulo}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3 min-h-[3.75rem]">
                          {p.descripcion}
                        </p>
                        <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] dark:text-blue-400 group-hover:gap-2 transition-all">
                          Ver detalle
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
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="mb-16 max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-900 dark:text-gray-100">
            Preguntas frecuentes
          </h2>
          <div className="space-y-3">
            {rubro.faqs.map((faq, i) => (
              <details
                key={i}
                className="group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between p-5 font-semibold text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <span className="pr-4">{faq.pregunta}</span>
                  <span className="flex-shrink-0 text-[#2563EB] dark:text-blue-400 group-open:rotate-45 transition-transform text-2xl font-light">
                    +
                  </span>
                </summary>
                <div className="px-5 pb-5 text-gray-600 dark:text-gray-400 leading-relaxed">
                  {faq.respuesta}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* CTA final */}
        <section className="bg-gradient-to-br from-[#2563EB] via-[#1e40af] to-[#1e3a8a] rounded-2xl p-8 md:p-12 text-center text-white mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            ¿Querés ver cómo funciona en tu {rubro.nombreCorto.toLowerCase().replace(/s$/, "")}?
          </h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Pedinos una demo sin compromiso. Te mostramos el sistema con datos
            reales de tu rubro y te asesoramos sin vueltas.
          </p>
          <ContactButton
            productId="Ninguno en particular"
            productTitle={`Demo: ${rubro.nombreCorto}`}
            className="inline-flex items-center gap-2 bg-white text-[#2563EB] hover:bg-blue-50 font-bold px-8 py-3 rounded-xl shadow-lg transition-all"
          >
            Hablar con un asesor
          </ContactButton>
        </section>

        {/* Otros rubros */}
        <section className="mb-16">
          <h2 className="text-xl font-bold text-center mb-6 text-gray-900 dark:text-gray-100">
            ¿Tu rubro es otro? Mirá las demás soluciones
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {RUBROS.filter((r) => r.slug !== rubro.slug).map((r) => (
              <Link
                key={r.slug}
                href={`/soluciones/${r.slug}`}
                className="inline-flex items-center gap-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-[#2563EB] dark:hover:border-blue-500 text-gray-800 dark:text-gray-100 px-4 py-2 rounded-full text-sm font-medium transition-colors"
              >
                <span aria-hidden="true">{r.icono}</span>
                {r.nombreCorto}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
