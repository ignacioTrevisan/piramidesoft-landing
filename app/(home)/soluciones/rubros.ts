/**
 * Catalogo de rubros (landing pages SEO por tipo de negocio).
 * Cada rubro genera una landing en /soluciones/[slug] optimizada para
 * busquedas tipo "software para [rubro] entre rios".
 *
 * Para agregar un rubro nuevo: agregar objeto al array y listo.
 * La landing + sitemap + metadata se generan automaticamente.
 */

export interface Rubro {
  slug: string;
  nombre: string;
  nombreCorto: string;
  // Sinonimos/variaciones que se buscan en la descripcion de productos
  // (case-insensitive) para asociar automaticamente un producto al rubro.
  keywords: string[];
  // Icono emoji o label visual
  icono: string;
  // Hero de la landing
  heroTitulo: string;
  heroSubtitulo: string;
  // Lista de problemas tipicos del rubro (seccion "Entendemos tu negocio")
  problemas: string[];
  // Lista de features que necesita (seccion "Lo que te damos")
  features: Array<{ titulo: string; descripcion: string }>;
  // Preguntas frecuentes del rubro (SEO + FAQ Schema)
  faqs: Array<{ pregunta: string; respuesta: string }>;
  // Meta description para SEO
  metaDescripcion: string;
}

export const RUBROS: Rubro[] = [
  {
    slug: "kioscos",
    nombre: "Kioscos, almacenes y autoservicios",
    nombreCorto: "Kioscos",
    keywords: [
      "kiosco",
      "quiosco",
      "almacen",
      "almacén",
      "autoservicio",
      "polirubro",
      "maxikiosco",
      "despensa",
    ],
    icono: "🏪",
    heroTitulo: "Software para kioscos y almacenes en Entre Ríos",
    heroSubtitulo:
      "Sistema de caja, stock y facturación electrónica pensado para que vendas rápido en el mostrador y controles tu negocio sin complicarte.",
    problemas: [
      "Perdés tiempo cada vez que tenés que buscar un precio o pasar producto por producto en la caja.",
      "No sabés con exactitud qué te queda de stock de cada cosa hasta que se te agota.",
      "Las compras y ventas se te mezclan y a fin de mes no sabés realmente cuánta ganancia tuviste.",
      "Facturar a quien te pide ticket fiscal te saca de ritmo porque usás un sistema aparte.",
      "Si falta alguno de los dueños, los empleados no pueden operar sin llamar por teléfono.",
    ],
    features: [
      {
        titulo: "Caja rápida con lector de código de barras",
        descripcion:
          "Escaneás el producto y aparece al toque el precio actualizado. Si pasa un cliente apurado, no lo hacés esperar.",
      },
      {
        titulo: "Control de stock en tiempo real",
        descripcion:
          "Cada venta descuenta automáticamente del inventario. Sabés cuándo rellenar góndola antes de quedarte sin un producto estrella.",
      },
      {
        titulo: "Facturación electrónica ARCA integrada",
        descripcion:
          "Emitís factura B o C con un click, sin pasar a otro programa. El sistema conversa directo con ARCA via webservice.",
      },
      {
        titulo: "Múltiples cajas y usuarios",
        descripcion:
          "Dos cajas simultáneas, un turno de la mañana y otro de la tarde, control de quién vendió qué. Cada empleado con su clave.",
      },
      {
        titulo: "Consulta de precios por QR para clientes",
        descripcion:
          "Con Scanner PiramideSoft, tus clientes pueden escanear códigos desde su celular y ver el precio sin pasar por caja.",
      },
    ],
    faqs: [
      {
        pregunta: "¿Funciona si tengo poca conexión a internet?",
        respuesta:
          "Sí. El sistema está diseñado para seguir operando aunque se corte internet por un rato. Las ventas se guardan localmente y se sincronizan cuando vuelve la conexión. La facturación electrónica necesita internet al momento de emitir, pero podés seguir cobrando sin ticket mientras se restablece.",
      },
      {
        pregunta: "¿Puedo manejar varios kioscos desde un mismo sistema?",
        respuesta:
          "Sí. Si tenés más de un local, podés tenerlos todos conectados viendo cada uno su stock y ventas por separado, y vos como dueño ver el consolidado. Ideal para el que tiene 2 o 3 sucursales en pueblos cercanos.",
      },
      {
        pregunta: "¿Qué pasa si vendo sin facturar en algún momento?",
        respuesta:
          "El sistema permite registrar la venta como 'ticket no fiscal' para que te descuente stock y lleve el control interno, aunque no emitas factura. Ideal para la venta rápida de confites o golosinas donde el cliente no pide ticket.",
      },
      {
        pregunta: "¿Cuánto tarda en estar funcionando?",
        respuesta:
          "La instalación básica está lista el mismo día. La carga inicial de productos la podés hacer vos a tu ritmo (nosotros te damos planillas Excel para importar) o te la hacemos nosotros si nos pasás tu lista. En 1 semana ya estás operando al 100%.",
      },
    ],
    metaDescripcion:
      "Software de gestión, caja y facturación electrónica para kioscos, almacenes y autoservicios en Entre Ríos. Control de stock, múltiples cajas y soporte real desde Colón.",
  },
  {
    slug: "restaurantes",
    nombre: "Restaurantes, bares y rotiserías",
    nombreCorto: "Restaurantes",
    keywords: [
      "restaurant",
      "restaurante",
      "bar",
      "rotiseria",
      "rotisería",
      "cafe",
      "café",
      "cafeteria",
      "cafetería",
      "pizzeria",
      "pizzería",
      "gastronomia",
      "gastronomía",
    ],
    icono: "🍽️",
    heroTitulo: "Software para restaurantes, bares y rotiserías en Entre Ríos",
    heroSubtitulo:
      "Comanda desde la mesa, pedidos de delivery, cuentas separadas y facturación. Todo pensado para que el mozo se concentre en atender bien, no en pelearse con la caja.",
    problemas: [
      "El mozo anota en papel, se olvida platos y se cobra mal al final.",
      "Los pedidos de delivery llegan por WhatsApp y tenés que pasarlos a mano al sistema.",
      "Dividir una cuenta entre varios comensales es una pesadilla con la calculadora.",
      "No sabés qué plato se vende más, cuál no da rentabilidad, qué día de la semana es más fuerte.",
      "La cocina recibe los pedidos mal porque el mozo dicta rápido y a los gritos.",
    ],
    features: [
      {
        titulo: "Comanda desde celular o tablet en la mesa",
        descripcion:
          "El mozo toma el pedido en su dispositivo, se imprime directo en cocina y barra. Cero papelitos perdidos.",
      },
      {
        titulo: "Pedidos online y delivery",
        descripcion:
          "Integración con tu propia tienda online o con plataformas de delivery. Los pedidos entran directo al sistema sin cargar a mano.",
      },
      {
        titulo: "Cuentas separadas con un click",
        descripcion:
          "Si son 5 amigos y cada uno paga lo suyo, el sistema te lo divide sin que tengas que calcular nada.",
      },
      {
        titulo: "Reportes de platos y horarios",
        descripcion:
          "Sabés qué plato tiene más margen, cuál sale más y a qué hora del día. Decisiones de carta basadas en datos reales, no en intuición.",
      },
      {
        titulo: "Facturación electrónica ARCA integrada",
        descripcion:
          "Al cierre de la mesa, imprime ticket y emite factura si el cliente la pide. Todo en un mismo flujo.",
      },
    ],
    faqs: [
      {
        pregunta: "¿Puedo manejar reservas también?",
        respuesta:
          "Sí. El sistema tiene un módulo de reservas donde cargás horarios y capacidad de las mesas. También podemos conectarlo con un formulario web para que los clientes reserven online.",
      },
      {
        pregunta: "¿Cuántas mesas puede manejar?",
        respuesta:
          "No hay límite práctico. Lo usamos en bares de 10 mesas y en salones de eventos con 60+. Se configura el plano del salón visualmente y podés ver en qué mesa está cada grupo, cuánto llevan gastado y hace cuánto no los atienden.",
      },
      {
        pregunta: "¿El mozo necesita entender de computadoras?",
        respuesta:
          "No. La interfaz está pensada para que cualquiera pueda usarla en 10 minutos. Botones grandes, tipografía clara, sin menús complicados. Lo manejás con el dedo en una tablet común.",
      },
      {
        pregunta: "¿Qué hago con las propinas?",
        respuesta:
          "Se pueden sumar al total en el momento de pagar, asignarlas al mozo correspondiente, o repartirse según las reglas que definas. El reporte de propinas del día está listo al cierre.",
      },
    ],
    metaDescripcion:
      "Software para restaurantes, bares, rotiserías y cafeterías en Entre Ríos. Comanda electrónica, división de cuentas, delivery y facturación ARCA. Soporte real desde Colón.",
  },
  {
    slug: "ferreterias",
    nombre: "Ferreterías y corralones",
    nombreCorto: "Ferreterías",
    keywords: [
      "ferreteria",
      "ferretería",
      "corralon",
      "corralón",
      "pintureria",
      "pinturería",
      "sanitario",
      "materiales",
    ],
    icono: "🔧",
    heroTitulo: "Software para ferreterías y corralones en Entre Ríos",
    heroSubtitulo:
      "Control de stock de miles de artículos chicos, múltiples proveedores, facturación por cuenta corriente a empresas constructoras. Todo en un solo sistema.",
    problemas: [
      "Tenés 3000 productos y el inventario no coincide con lo que hay en el depósito.",
      "Cada proveedor te manda listas de precios distintas y actualizarlas es un infierno.",
      "Los corralones te piden factura con cuenta corriente mensual y no sabés cuánto te deben.",
      "Los empleados no saben los códigos de memoria y pierden tiempo buscando cada cosa.",
      "Vendés al público minorista y a constructores con descuentos distintos, mezclarlos es un lío.",
    ],
    features: [
      {
        titulo: "Stock con múltiples depósitos",
        descripcion:
          "Si tenés depósito y local a la calle, el sistema te muestra qué hay en cada lugar. Transferencias internas registradas.",
      },
      {
        titulo: "Listas de precios por tipo de cliente",
        descripcion:
          "Precio mayorista, minorista, constructor VIP. El sistema aplica el que corresponda según quién esté comprando.",
      },
      {
        titulo: "Cuentas corrientes con saldo y vencimientos",
        descripcion:
          "Facturás a cuenta corriente, el sistema lleva el saldo, te avisa cuando un cliente se pasó del límite, imprime resumen mensual.",
      },
      {
        titulo: "Actualización masiva de precios",
        descripcion:
          "Importás la lista nueva del proveedor desde Excel y el sistema actualiza todos los productos de ese proveedor con un click.",
      },
      {
        titulo: "Búsqueda rápida por descripción",
        descripcion:
          "El empleado no necesita saber el código. Tipea 'tornillo 6x40' y el sistema le muestra todos los que coinciden con stock y precio.",
      },
    ],
    faqs: [
      {
        pregunta: "¿Puedo importar mi stock actual desde Excel?",
        respuesta:
          "Sí, totalmente. Nos pasás tu planilla con columnas de código, descripción y precio, y la migramos. Si tenés muchos productos, lo hacemos nosotros sin costo extra para que arranques operativo desde el día uno.",
      },
      {
        pregunta: "¿Maneja presupuestos y remitos además de facturas?",
        respuesta:
          "Sí. Podés armar un presupuesto, enviarlo por mail, y después convertirlo en remito o factura con un click. Útil para corralones que trabajan con obras que tardan en decidir.",
      },
      {
        pregunta: "¿Qué pasa si un empleado vende por debajo del precio mínimo?",
        respuesta:
          "Se puede configurar que requiera clave de supervisor para aplicar descuentos mayores a un X% o vender por debajo de costo. Así controlás que no te 'regalen' mercadería.",
      },
      {
        pregunta: "¿Tienen experiencia específica con ferreterías de la zona?",
        respuesta:
          "Sí. Tenemos clientes en Colón, Villaguay y otras localidades de Entre Ríos que son ferreterías y corralones. El sistema está probado con catálogos de miles de artículos y volúmenes diarios altos.",
      },
    ],
    metaDescripcion:
      "Software para ferreterías, corralones y pinturerías en Entre Ríos. Control de stock multi-depósito, cuentas corrientes, listas de precios por cliente y facturación electrónica ARCA.",
  },
  {
    slug: "indumentaria",
    nombre: "Indumentaria, calzado y boutiques",
    nombreCorto: "Indumentaria",
    keywords: [
      "indumentaria",
      "ropa",
      "boutique",
      "calzado",
      "zapateria",
      "zapatería",
      "textil",
      "moda",
    ],
    icono: "👕",
    heroTitulo: "Software para locales de indumentaria y calzado en Entre Ríos",
    heroSubtitulo:
      "Control de stock por talle y color, temporadas, promociones y combinaciones. Pensado para que no tengas que anotar nada en cuadernos.",
    problemas: [
      "El mismo modelo viene en 5 talles y 3 colores y perdés la cuenta de qué combinación te queda.",
      "A fin de temporada no sabés qué liquidar porque no tenés un reporte real de rotación.",
      "Los vendedores aplican descuentos a dedo y no sabés cuánto estás resignando de margen.",
      "El cliente deja seña por un producto y después no te acordás a quién le pertenece.",
      "Las ventas por redes sociales (Instagram) las anotás en papel hasta pasarlas al sistema.",
    ],
    features: [
      {
        titulo: "Variantes por talle y color",
        descripcion:
          "Un producto tiene múltiples SKUs. Vendés 'remera X talle M color azul' y descuenta justo esa variante, no la general.",
      },
      {
        titulo: "Temporadas y colecciones",
        descripcion:
          "Etiquetás productos por temporada (invierno/verano, colección 2026). Al fin de temporada, filtrás lo que no se vendió para liquidar.",
      },
      {
        titulo: "Promociones automáticas",
        descripcion:
          "2x1, 30% off en la segunda prenda, combos. Configurás la regla una vez y el sistema la aplica solo.",
      },
      {
        titulo: "Reserva con seña",
        descripcion:
          "El cliente deja seña por un producto. El sistema lo marca como reservado, te acordás de llamarlo cuando pase X días.",
      },
      {
        titulo: "Integración con e-commerce",
        descripcion:
          "Si vendés online (Tiendanube, propio), el stock se actualiza automáticamente entre el local físico y la tienda.",
      },
    ],
    faqs: [
      {
        pregunta: "¿Puedo imprimir mis propias etiquetas con código de barras?",
        respuesta:
          "Sí. Generás las etiquetas desde el sistema con código de barras, precio y descripción. Las imprimís con una impresora térmica común. Útil para productos que vienen sin código del proveedor.",
      },
      {
        pregunta: "¿Cómo maneja los cambios de prenda?",
        respuesta:
          "Configurás la política (ej: 15 días con ticket, mismo precio o superior). El sistema deja registrado el cambio y actualiza stock de ambas prendas. Si hay diferencia a favor del cliente, genera un crédito interno.",
      },
      {
        pregunta: "¿Funciona si tengo un showroom sin local a la calle?",
        respuesta:
          "Sí, es incluso ideal. Podés operar desde casa, mandar presupuestos por WhatsApp con link al pago, y facturar sin tener punto de venta físico. Muchas marcas pequeñas lo usan así.",
      },
      {
        pregunta: "¿Qué pasa con las prendas de muestra o para sorteos?",
        respuesta:
          "Se pueden registrar como 'salida sin venta' (muestra, sorteo, regalo). Descuentan stock pero no van a ventas, así tu reporte de facturación queda limpio.",
      },
    ],
    metaDescripcion:
      "Software para locales de indumentaria, calzado y boutiques en Entre Ríos. Stock por talle y color, promociones, reservas con seña e integración con e-commerce.",
  },
];

export const getRubroBySlug = (slug: string): Rubro | undefined =>
  RUBROS.find((r) => r.slug === slug);
