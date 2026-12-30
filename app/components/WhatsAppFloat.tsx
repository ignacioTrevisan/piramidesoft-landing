"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const WHATSAPP_NUMBER = "5493447452943";

// Sufijo que se agrega a todos los mensajes para que el patron sepa
// que el lead vino de la web (y de que pagina especificamente).
const WEB_TAG = "\n\n— Enviado desde la web";

// Mensajes contextuales segun la pagina donde esta el usuario.
const getContextualMessage = (pathname: string): string => {
  let body: string;
  let pageTag = "piramidesoluciones.com";

  if (pathname.startsWith("/productos/")) {
    const slug = pathname.split("/productos/")[1]?.split("/")[0];
    if (slug) {
      const titulo = slug
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
      body = `Hola! Me interesa el producto "${titulo}" que vi en su web. ¿Me podrían dar más info?`;
      pageTag = `piramidesoluciones.com/productos/${slug}`;
    } else {
      body = "Hola! Estoy viendo sus productos en la web y me gustaría más info.";
      pageTag = "piramidesoluciones.com/productos";
    }
  } else if (pathname.startsWith("/soluciones/")) {
    const slug = pathname.split("/soluciones/")[1]?.split("/")[0];
    if (slug) {
      const rubro = slug.charAt(0).toUpperCase() + slug.slice(1);
      body = `Hola! Tengo un negocio de ${rubro} y estoy buscando un sistema. ¿Me pueden asesorar?`;
      pageTag = `piramidesoluciones.com/soluciones/${slug}`;
    } else {
      body = "Hola! Vi su web y quiero saber qué sistema me conviene para mi negocio.";
      pageTag = "piramidesoluciones.com/soluciones";
    }
  } else if (pathname.startsWith("/blogs/")) {
    body = "Hola! Estaba leyendo su blog y me gustaría consultarles sobre sus sistemas.";
    pageTag = `piramidesoluciones.com${pathname}`;
  } else if (pathname.startsWith("/soluciones")) {
    body = "Hola! Vi las soluciones por rubro en su web. ¿Me ayudan a elegir la que me conviene?";
    pageTag = "piramidesoluciones.com/soluciones";
  } else {
    body = "Hola! Me interesa conocer más sobre sus sistemas de gestión. ¿Me pueden asesorar?";
    pageTag = `piramidesoluciones.com${pathname === "/" ? "" : pathname}`;
  }

  return `${body}${WEB_TAG} (${pageTag})`;
};

export const WhatsAppFloat = () => {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Mostrar tooltip 3 segundos despues de cargar, una vez por sesion.
    const alreadyShown = sessionStorage.getItem("wsp_tooltip_shown");
    if (!alreadyShown) {
      const timer = setTimeout(() => {
        setShowTooltip(true);
        sessionStorage.setItem("wsp_tooltip_shown", "true");
        setTimeout(() => setShowTooltip(false), 5000);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  // No mostrar en el panel admin.
  if (!mounted || pathname.startsWith("/admin") || pathname.startsWith("/auth")) {
    return null;
  }

  const message = encodeURIComponent(getContextualMessage(pathname));
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  return (
    <>
      <style jsx>{`
        @keyframes wsp-pulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.6);
          }
          50% {
            box-shadow: 0 0 0 16px rgba(37, 211, 102, 0);
          }
        }
        @keyframes wsp-tooltip-in {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .wsp-fab {
          animation: wsp-pulse 2.5s ease-in-out infinite;
        }
        .wsp-tooltip {
          animation: wsp-tooltip-in 0.3s ease-out;
        }
      `}</style>

      <div className="fixed bottom-5 right-5 z-[9998] flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
        {showTooltip && (
          <div className="wsp-tooltip relative mr-2 max-w-[240px] rounded-xl bg-white dark:bg-gray-800 px-4 py-3 shadow-xl border border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-gray-500 text-white text-xs hover:bg-gray-700 transition-colors"
              aria-label="Cerrar"
            >
              ×
            </button>
            <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
              ¿Alguna consulta?
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
              Respondemos al toque por WhatsApp 👇
            </p>
            <div className="absolute -bottom-2 right-6 h-3 w-3 rotate-45 bg-white dark:bg-gray-800 border-b border-r border-gray-200 dark:border-gray-700"></div>
          </div>
        )}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
          className="wsp-fab flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] hover:bg-[#1ebe5a] text-white shadow-2xl transition-transform hover:scale-110 sm:h-16 sm:w-16"
          onClick={() => {
            // 1) Evento a GA4 (para que se vea en el reporte de Google)
            if (typeof window !== "undefined" && (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag) {
              (window as unknown as { gtag: (...args: unknown[]) => void }).gtag(
                "event",
                "whatsapp_click",
                {
                  event_category: "engagement",
                  event_label: pathname,
                }
              );
            }
            // 2) Guardado automatico en nuestra DB (para que se vea en el admin).
            //    Usamos sendBeacon para que el navegador lo mande incluso si
            //    inmediatamente despues saltamos a WhatsApp.
            try {
              const payload = JSON.stringify({ origen: "WHATSAPP", pagina: pathname });
              if (navigator.sendBeacon) {
                const blob = new Blob([payload], { type: "application/json" });
                navigator.sendBeacon("/api/leads/track", blob);
              } else {
                fetch("/api/leads/track", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: payload,
                  keepalive: true,
                });
              }
            } catch {
              // best-effort, no interrumpimos la navegacion
            }
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-7 w-7 sm:h-8 sm:w-8"
            aria-hidden="true"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
        </a>
      </div>
    </>
  );
};
