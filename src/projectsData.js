import { projectsEn } from './i18n/projects.en.js'

// Datos de los proyectos + contenido de caso de estudio.
//
// Este archivo es la fuente de verdad en español. La versión en inglés de los
// textos vive en ./i18n/projects.en.js, indexada por slug; `getProjects(lang)`
// las combina. Los campos que no son texto (slug, image, tags, type, logo) y el
// título, que es un nombre de marca, salen siempre de acá.
// El texto es un placeholder realista: reemplazalo cuando tengas lo real.
// Las capturas usan por ahora la imagen que ya tenés (se repite); subí más a
// /public/projects/ y sumalas al array `gallery` / a cada `case`.

// "Otros proyectos" respeta este orden: el último que se suma va primero.
export const projects = [
  {
    // El caso se arma en components/nuve/, con el link a la tienda.
    slug: 'nuve',
    title: 'Nüve',
    category: 'Perfumería online',
    group: 'E-Commerce',
    type: 'web',
    image: '/projects/nuve/portada.webp',
    tags: [],
    description: 'Tienda online de fragancias originales, con estética de vidriera y más de cien perfumes.',
    lede: 'Una vidriera negra para más de cien perfumes originales.',
    url: 'https://nuvearg.com/',
    duration: '',
    results: '',
    cases: [],
  },
  {
    // El caso se arma en components/invitacion/, con el link a la demo.
    slug: 'tu-invitacion',
    title: 'Tu Invitación',
    category: 'Invitaciones digitales',
    group: 'Web',
    type: 'web',
    image: '/projects/tu-invitacion/portada.webp',
    tags: [],
    description: 'Invitaciones digitales diseñadas para cada evento, con confirmación desde el celular y un panel para quien organiza.',
    lede: 'Invitaciones digitales que se abren como un sobre, con un panel para quien organiza.',
    url: 'https://tuinvitacion.invitinteractivas.workers.dev/demo/',
    duration: '',
    results: '',
    cases: [],
  },
  {
    // El sistema es confidencial: sin capturas ni link al ingreso. Las
    // imágenes son de la landing pública. Se arma en components/seal/.
    slug: 'seal',
    title: 'Seal & Cía',
    category: 'Sistema de gestión aduanera',
    group: 'ERP',
    type: 'web',
    image: '/projects/seal/portada.webp',
    tags: [],
    description: 'Sistema de gestión y landing para una empresa de comercio exterior.',
    lede: 'El sistema con el que organiza su trabajo y la web con la que se presenta.',
    url: 'https://seal.up.railway.app/',
    duration: '',
    results: '',
    cases: [],
  },
  {
    // Dos tiendas del mismo negocio en un solo caso. Se arma en
    // components/mayrea/, con el link a cada sitio.
    slug: 'mayrea-momo',
    title: 'Mayrea + Momo',
    category: 'E-Commerce de repuestos',
    group: 'E-Commerce',
    type: 'web',
    image: '/projects/mayrea-momo/portada.webp',
    tags: [],
    description: 'Dos tiendas online conectadas: repuestos para camiones y accesorios para autos, con un carrito que pasa de una a la otra.',
    lede: 'Dos tiendas con carácter propio, repuestos para camiones y accesorios para autos, y un mismo carrito.',
    url: '',
    duration: '',
    results: '',
    cases: [],
  },
  {
    // El caso completo se arma en components/gaslas/.
    slug: 'gaslas',
    title: 'Distribuidora Gaslas',
    category: 'E-Commerce mayorista',
    group: 'E-Commerce',
    type: 'web',
    image: '/projects/gaslas/portada.webp',
    tags: [],
    description: 'Tienda online de una distribuidora: venta por bulto o por unidad, combos, pedido rápido pegando una lista y envío según la localidad.',
    lede: 'La tienda online de una distribuidora que vende por bulto o por unidad, a familias y a comercios.',
    url: 'https://distribuidoragaslas.com/',
    duration: '',
    results: '',
    cases: [],
  },
  {
    // El caso completo se arma en components/mv/.
    slug: 'mv-automotores',
    title: 'MV Automotores',
    category: 'Agencia de autos',
    group: 'Web',
    type: 'web',
    image: '/projects/mv/portada.webp',
    tags: [],
    description: 'Sitio de una agencia de autos: catálogo con filtros, ficha por vehículo, consulta por WhatsApp y turnos para visitar el local.',
    lede: 'El stock con su precio, la consulta por WhatsApp y el turno para ir a ver el auto, en el mismo sitio.',
    url: 'https://www.mvautomotores.com.ar/',
    duration: '',
    results: '',
    cases: [],
  },
  {
    // El caso completo se arma en components/kabodhi/.
    slug: 'kabodhi',
    title: 'Kabodhi',
    category: 'E-Commerce',
    group: 'E-Commerce',
    type: 'web',
    image: '/projects/kabodhi.webp',
    tags: [],
    description: 'Tienda online de bienestar con adaptógenos, aromas y velas: catálogo por categoría, buscador y carrito.',
    lede: 'Una tienda online de bienestar que se siente como su producto: natural, cálida y simple de recorrer.',
    url: 'https://kabodhi.online/',
    duration: '',
    results: '',
    cases: [],
  },
  {
    // El caso completo se arma en components/orbex/. Acá queda solo lo que
    // usa la tarjeta de la landing. Contenido a nivel producto: sin reglas
    // internas de negocio, por privacidad del cliente.
    slug: 'orbex',
    title: 'ORBEX Desarrollos',
    category: 'Desarrollos Inmobiliarios',
    group: 'CRM',
    type: 'web',
    image: '/projects/orbex-login.png',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Meta API'],
    description: 'Sistema comercial propio para una desarrolladora de lotes: cada oportunidad seguida desde el primer contacto hasta el cierre de la venta.',
    lede: 'Sistema comercial propio para gestionar cada oportunidad desde el primer contacto hasta el cierre de la venta.',
    url: '',
    duration: 'Sistema propio en producción, con desarrollo continuo.',
    results: 'Todo el proceso comercial en una sola plataforma.',
    cases: [],
  },
  {
    slug: 'punto-bella-vista',
    title: 'Punto Bella Vista',
    category: 'Concesionaria',
    group: 'Web',
    type: 'web',
    image: '/projects/puntobellavista.png',
    tags: ['Next.js', 'React', 'PostgreSQL', 'Prisma'],
    description: 'Plataforma web para concesionaria multimarca con catálogo de vehículos, sistema de turnos online y panel de administración.',
    lede: 'Plataforma web y panel de gestión para una concesionaria: catálogo de vehículos, turnos online y administración centralizada, todo en un mismo lugar.',
    url: '',
    duration: '8 semanas — del diseño al deploy en producción.',
    results: '+40% de consultas online y gestión de stock centralizada.',
    cases: [
      { title: 'Catálogo con búsqueda inteligente', text: 'Los clientes filtran por marca, modelo, año y precio en segundos. Cada unidad tiene ficha con galería, datos técnicos y contacto directo por WhatsApp.' },
      { title: 'Turnos online sin llamadas', text: 'Reservas de test drive y service sincronizadas con la agenda del local. Menos idas y vueltas por teléfono, más turnos confirmados.' },
      { title: 'Panel de administración', text: 'Alta y edición de vehículos, gestión de turnos y métricas de consultas en un panel simple que el equipo maneja sin depender de nadie.' },
    ],
  },
  {
    slug: 'comextracker',
    title: 'ComexTracker',
    category: 'Comercio Exterior',
    group: 'SaaS',
    type: 'web',
    image: '/projects/comextracker/login.png',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    description: 'Seguimiento de operaciones de comercio exterior: embarques, documentación y estado de cada operación en un solo panel.',
    lede: 'Seguimiento de operaciones de comercio exterior de punta a punta: embarques, documentación y estado de cada operación en un mismo panel.',
    url: '',
    duration: '',
    results: '',
    cases: [],
  },
  {
    slug: 'handprox',
    title: 'HandProX',
    category: 'SaaS Deportivo',
    group: 'SaaS',
    type: 'web',
    image: '/projects/handprox.png',
    tags: ['Next.js', 'Fastify', 'Prisma', 'Socket.io'],
    description: 'Plataforma SaaS de gestión y análisis de handball con estadísticas en vivo, gestión de equipos y ligas.',
    lede: 'Un SaaS para el mundo del handball: estadísticas en vivo, gestión de equipos, jugadores y ligas en una sola plataforma.',
    url: '',
    duration: '12 semanas de desarrollo continuo.',
    results: 'Estadísticas en tiempo real adoptadas por múltiples equipos.',
    cases: [
      { title: 'Estadísticas en vivo', text: 'Carga de eventos partido a partido con actualización en tiempo real vía websockets. Rankings y métricas que se calculan solos.' },
      { title: 'Gestión de equipos y ligas', text: 'Altas de jugadores, planteles, fixtures y tablas de posiciones. Todo el torneo administrado desde un solo lugar.' },
    ],
  },
  {
    slug: 'fleur-co',
    title: 'Fleur & Co',
    category: 'E-Commerce',
    group: 'E-Commerce',
    type: 'web',
    image: '/projects/flores.png',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'MercadoPago'],
    description: 'E-Commerce premium de flores artificiales con carrito, checkout, MercadoPago integrado y panel admin.',
    lede: 'Una tienda online premium de flores artificiales: catálogo cuidado, carrito, checkout con MercadoPago y panel de administración.',
    url: '',
    duration: '6 semanas.',
    results: 'Ventas online operando de punta a punta.',
    cases: [
      { title: 'Compra sin fricción', text: 'Catálogo con variantes, carrito persistente y checkout con MercadoPago integrado para pagar en segundos.' },
      { title: 'Panel de gestión', text: 'Alta de productos, control de stock y seguimiento de pedidos desde un panel pensado para no-técnicos.' },
    ],
  },
  {
    slug: 'celebria',
    title: 'Celebria',
    category: 'Invitaciones Digitales',
    group: 'Web',
    type: 'web',
    image: '/projects/celebria.png',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Framer Motion'],
    description: 'Plataforma de invitaciones digitales interactivas con templates premium, editor en tiempo real y gestión de RSVP.',
    lede: 'Invitaciones digitales interactivas: templates premium, editor en tiempo real y gestión de confirmaciones (RSVP) para cada evento.',
    url: '',
    duration: '10 semanas.',
    results: 'Invitaciones creadas y enviadas por los propios usuarios.',
    cases: [
      { title: 'Editor en tiempo real', text: 'Los usuarios personalizan su invitación y ven los cambios al instante, sin saber nada de diseño.' },
      { title: 'RSVP y gestión de invitados', text: 'Confirmaciones online, lista de invitados y recordatorios, todo centralizado para el organizador.' },
    ],
  },
  {
    // App de clientes y panel del local, en un solo caso. Se arma en
    // components/bar/. El nombre del bar no se muestra.
    slug: 'bar',
    title: 'Bar App + Admin',
    category: 'Gastronomía',
    group: 'Mobile',
    type: 'mobile',
    image: '/projects/bar/portada.webp',
    tags: ['React', 'Next.js', 'NestJS', 'PostgreSQL', 'Redis'],
    description: 'La app de un bar y el panel que la maneja: pedidos, reservas, billetera, promos y niveles VIP en un mismo sistema.',
    lede: 'Una app para los clientes del bar y un panel para el local, conectados en un mismo sistema.',
    url: '',
    duration: '',
    results: '',
    cases: [],
  },
  {
    slug: 'pintureria',
    title: 'Pinturería',
    category: 'E-Commerce',
    group: 'E-Commerce',
    type: 'web',
    image: '/projects/pintureria.png',
    tags: ['Next.js', 'React', 'Tailwind', 'OpenAI'],
    description: 'E-Commerce de pinturas con asistente IA que calcula materiales, catálogo de +500 productos y buscador de sucursales.',
    lede: 'Un e-commerce de pinturas con un asistente de IA que calcula cuánta pintura necesitás, catálogo de +500 productos y buscador de sucursales.',
    url: '',
    duration: '9 semanas.',
    results: 'Menos consultas repetitivas gracias al asistente IA.',
    cases: [
      { title: 'Asistente con IA', text: 'El cliente ingresa metros y tipo de superficie y la IA le dice cuánta pintura comprar. Menos errores, más ventas.' },
      { title: 'Catálogo grande y buscable', text: 'Más de 500 productos organizados y filtrables, con buscador de sucursales por cercanía.' },
    ],
  },
  {
    slug: 'padelleague',
    title: 'PadelLeague',
    category: 'SaaS Deportivo',
    group: 'SaaS',
    type: 'web',
    image: '/projects/padelleague.png',
    tags: ['Next.js', 'NestJS', 'PostgreSQL', 'Stripe'],
    description: 'Plataforma SaaS para torneos de pádel con fixtures automáticos, rankings en tiempo real y gestión de pagos.',
    lede: 'Un SaaS para organizar torneos de pádel: fixtures automáticos, rankings en tiempo real y cobro de inscripciones con Stripe.',
    url: '',
    duration: '11 semanas.',
    results: 'Torneos gestionados de principio a fin sin planillas.',
    cases: [
      { title: 'Fixtures automáticos', text: 'Se arman los cruces y el calendario solos a partir de los inscriptos. Cero armado manual.' },
      { title: 'Rankings y pagos', text: 'Ranking en vivo y cobro de inscripciones online con Stripe, todo integrado.' },
    ],
  },
  {
    // Contenido a nivel producto, tomado del documento del portal.
    slug: 'aguilasoft',
    title: 'AguilaSoft',
    category: 'Portal B2B para distribuidoras',
    group: 'SaaS',
    type: 'web',
    image: '/projects/aguilasoft/home.png',
    // Si hay logo, la carta destacada lo muestra en lugar del título escrito
    logo: '/projects/aguilasoft/logo.png',
    tags: ['Portal web', 'WhatsApp API', 'Multiempresa', 'IA'],
    description: 'Portal de autogestión para los clientes de una distribuidora: cuenta corriente, catálogo con su propio precio, pedidos y seguimiento, en la web y por WhatsApp.',
    lede: 'El teléfono deja de sonar. Una distribuidora atiende a cientos de comercios y todo el día entran los mismos cuatro llamados: cuánto debo, mandame la lista, tenés stock, en qué anda mi pedido. El portal es la puerta para que el cliente entre solo, a cualquier hora, y vea sus datos sin que nadie los busque por él.',
    url: '',
    duration: 'En producción, con varias distribuidoras activas.',
    results: 'Cuatro llamados menos por día: saldo, precios, stock y pedidos disponibles un domingo a la noche.',
    cases: [
      { title: 'Su precio, no una lista genérica', text: 'Cada cliente ve lo que él paga: su lista, su descuento y los precios acordados, ya aplicados. Busca por código, nombre o descripción —y según la empresa, también por código de fabricante o equivalencia— con fotos y filtros que cada distribuidora define.' },
      { title: 'La cuenta corriente, clara', text: 'Cuánto debe, qué está vencido y qué vence pronto, separado por antigüedad y no en un número suelto. Filtra por fecha y tipo de comprobante, abre el detalle de una factura con sus renglones y se baja el resumen en Excel o PDF.' },
      { title: 'Pedidos de punta a punta', text: 'Arma el pedido desde el catálogo o pegando una lista de códigos, elige fecha de entrega y sucursal, y lo manda. Después sigue en qué etapa está cada uno —enviado, aceptado, en preparación, facturado— con el avance por unidades y un botón para repetir un pedido anterior entero.' },
      { title: 'Un bot de WhatsApp por empresa', text: 'Lo mismo que el portal, por el canal donde la gente ya está, y con el número de cada distribuidora. Responde saldo, precios, stock y estado de pedidos; nunca redacta un número: los datos salen del sistema en el momento. Cuando el cliente lo pide, se calla y la conversación aparece sin leer en el panel del proveedor.' },
      { title: 'El panel del proveedor', text: 'La empresa maneja su portal sin pedirle nada a nadie: define qué ve cada cliente, su logo y su color, el vocabulario de su rubro, y sube las fotos de producto en tanda. Las facturas de proveedor se leen solas del PDF y se revisan antes de entrar al sistema.' },
      { title: 'Lee en vivo, no copia datos', text: 'El portal lee la base del sistema de gestión en el momento: no hay sincronización nocturna ni datos de ayer. Y solo escribe en un lugar —la bandeja de pedidos—; no emite comprobantes, no imputa en cuenta corriente y no mueve stock. La base del cliente no se toca.' },
      { title: 'Un sistema, muchos portales', text: 'Cada empresa entra por su propio subdominio y ve su portal, con su marca y sus reglas. Es el mismo sistema: lo que se arregla o se mejora aparece en todos a la vez. Para el cliente final, es el portal de su proveedor.' },
    ],
  },
  {
    // El caso completo se arma en components/gestio/.
    slug: 'gestio',
    title: 'Gestio',
    category: 'Sistema de Gestión',
    group: 'SaaS',
    type: 'web',
    image: '/projects/gestio/login.png',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    description: 'Panel de gestión para un negocio: pedidos, clientes, mercadería, proveedores, gastos y seguimiento comercial en una sola vista.',
    lede: 'Todo el negocio en una sola vista: pedidos, clientes, mercadería, proveedores, gastos y seguimiento comercial en un mismo panel.',
    url: '',
    duration: '',
    results: '',
    cases: [],
  },
]

// Los casos que van como cartas largas, en este orden. Un null reserva el
// contenedor de un caso todavía por definir.
export const featuredSlugs = ['orbex', 'punto-bella-vista', 'comextracker', 'aguilasoft', 'gestio']

const traducciones = { en: projectsEn }

/** Los proyectos con los textos del idioma pedido (cae a español si falta algo). */
export const getProjects = (lang = 'es') => {
  const overlay = traducciones[lang]
  if (!overlay) return projects
  return projects.map((p) => ({ ...p, ...(overlay[p.slug] ?? {}) }))
}

export const getProject = (slug, lang = 'es') =>
  getProjects(lang).find((p) => p.slug === slug)
