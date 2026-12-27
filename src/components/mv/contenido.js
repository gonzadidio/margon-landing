/**
 * Contenido del caso MV Automotores. El texto vive acá para poder editarlo sin
 * tocar el layout.
 *
 * Regla: solo lo que se ve en el sitio público. Nada de métricas ni resultados
 * sin confirmar.
 *
 * El español es la fuente de verdad y trae también imágenes y tonos; `en` solo
 * lleva texto y se fusiona sobre el español por índice.
 */

import { contenidoPorIdioma } from '../../i18n/fusionar'

const es = {
  sitio: 'https://www.mvautomotores.com.ar/',

  hero: {
    titulo: ['Del catálogo', 'a la visita.'],
    bajada: 'El sitio de una agencia de autos de Pilar: el stock con su precio, la consulta por WhatsApp y el turno para ir a verlo.',
    boton: 'Ver el sitio',
    img: '/projects/mv/home.webp',
    alt: 'Inicio del sitio de MV Automotores',
    celular: '/projects/mv/celular.webp',
    altCelular: 'Catálogo de MV Automotores en el celular',
  },

  pasos: [
    {
      titulo: 'Encontrar el auto',
      texto: 'El comprador busca por marca o modelo y filtra por precio, año, transmisión y combustible. Cada unidad muestra el precio o la cuota sin tener que preguntar.',
      img: '/projects/mv/catalogo.webp',
      alto: 733,
      alt: 'Catálogo con buscador y filtros',
      tono: 'celeste',
    },
    {
      titulo: 'Mirarlo en detalle',
      texto: 'Una ficha por vehículo, con galería de fotos y todos los datos. Desde ahí consulta por WhatsApp, y el mensaje ya dice qué auto está mirando.',
      img: '/projects/mv/ficha.webp',
      alto: 889,
      alt: 'Ficha de un vehículo con fotos, precio y datos técnicos',
      tono: 'azul',
    },
    {
      titulo: 'Agendar la visita',
      texto: 'Elige día y horario en un calendario, deja sus datos y la agencia le confirma por WhatsApp.',
      img: '/projects/mv/visitas.webp',
      alto: 1111,
      alt: 'Calendario para agendar una visita',
      tono: 'rojo',
    },
  ],

  formas: {
    titulo: 'Financiar, permutar o vender',
    bajada: 'Tres caminos más, cada uno con su mensaje de WhatsApp listo para enviar.',
    items: [
      { titulo: 'Financiación', texto: 'Consultar un plan según el anticipo.', tono: 'celeste' },
      { titulo: 'Permuta', texto: 'Cotizar el usado como parte de pago.', tono: 'azul' },
      { titulo: 'Consignación', texto: 'Dejar el auto para que lo venda la agencia.', tono: 'rojo' },
    ],
  },
}

const en = {
  hero: {
    titulo: ['From catalogue', 'to visit.'],
    bajada: 'The website of a car dealership in Pilar, Argentina: the stock with its prices, WhatsApp enquiries and a booking to go and see the car.',
    boton: 'Visit the site',
    alt: 'Home page of the MV Automotores website',
    altCelular: 'MV Automotores catalogue on a phone',
  },

  pasos: [
    {
      titulo: 'Find the car',
      texto: 'Buyers search by make or model and filter by price, year, transmission and fuel. Every unit shows its price or instalment, with no need to ask.',
      alt: 'Catalogue with search and filters',
    },
    {
      titulo: 'Look closer',
      texto: 'One page per vehicle, with a photo gallery and full specs. They enquire over WhatsApp from there, and the message already says which car it is about.',
      alt: 'Vehicle page with photos, price and specs',
    },
    {
      titulo: 'Book a visit',
      texto: 'They pick a day and time on a calendar, leave their details and the dealership confirms over WhatsApp.',
      alt: 'Calendar for booking a visit',
    },
  ],

  formas: {
    titulo: 'Finance, trade in or sell',
    bajada: 'Three more routes, each with its WhatsApp message ready to send.',
    items: [
      { titulo: 'Financing', texto: 'Ask for a plan based on the down payment.' },
      { titulo: 'Trade-in', texto: 'Get a quote for a used car as part payment.' },
      { titulo: 'Consignment', texto: 'Leave the car for the dealership to sell.' },
    ],
  },
}

export const getContenido = contenidoPorIdioma(es, { en })
