/**
 * Contenido del caso Seal & Cía. El texto vive acá para poder editarlo sin
 * tocar el layout.
 *
 * Regla: el sistema de gestión es confidencial. Se cuenta en general, sin
 * capturas, sin link al ingreso y sin explicar cómo trabaja por dentro. Las
 * imágenes son todas de la landing pública.
 *
 * El español es la fuente de verdad y trae también las imágenes; `en` solo
 * lleva texto y se fusiona sobre el español por índice.
 */

import { contenidoPorIdioma } from '../../i18n/fusionar'

const es = {
  sitio: 'https://seal.up.railway.app/',

  hero: {
    logo: '/projects/seal/logo.webp',
    titulo: 'Sistema de gestión y landing',
    bajada: 'Seal & Cía es una empresa de comercio exterior. Le hicimos el sistema con el que organiza su trabajo y la web con la que se presenta.',
    boton: 'Ver la landing',
  },

  bajada: {
    titulo: 'La web baja hasta el puerto',
    texto: 'Arranca entre las nubes y se va acercando a medida que uno se desplaza, hasta quedar sobre los contenedores.',
    pasos: [
      { img: '/projects/seal/puerto-1.webp', alt: 'La landing al abrir: el puerto visto entre las nubes' },
      { img: '/projects/seal/puerto-2.webp', alt: 'La vista más cerca, con los contenedores a la vista' },
      { img: '/projects/seal/puerto-3.webp', alt: 'La vista sobre los contenedores, con el botón para cotizar' },
    ],
  },

  sello: {
    titulo: 'El despacho se sella con un botón',
    texto: 'La landing explica el recorrido de una carga paso a paso. Al mantener apretado el botón, cae el sello de despachado.',
    img: '/projects/seal/sello.webp',
    alt: 'Los pasos de un despacho y el sello de despachado',
    celular: '/projects/seal/celular.webp',
    altCelular: 'La landing de Seal en el celular',
  },

  sistema: {
    titulo: 'El sistema de gestión',
    texto: 'Cuatro áreas en un mismo lugar, desde la compu y desde el celular. Es de uso interno y confidencial, por eso no mostramos pantallas.',
    areas: [
      { titulo: 'Operaciones', texto: 'Cada operación con su información y su estado, fácil de encontrar.' },
      { titulo: 'Depósito', texto: 'Qué mercadería hay y qué movimientos tuvo.' },
      { titulo: 'Transporte', texto: 'Los viajes, en el mismo lugar que las operaciones.' },
      { titulo: 'Facturación', texto: 'Parte de lo que ya está cargado, sin volver a escribirlo.' },
    ],
  },
}

const en = {
  hero: {
    titulo: 'Management system and landing page',
    bajada: 'Seal & Cía is a foreign trade company. We built the system that organises its work and the website that introduces it.',
    boton: 'Visit the landing page',
  },

  bajada: {
    titulo: 'The site descends to the port',
    texto: 'It starts among the clouds and moves closer as you scroll, until you are right above the containers.',
    pasos: [
      { alt: 'The landing page on opening: the port seen through the clouds' },
      { alt: 'A closer view, with the containers in sight' },
      { alt: 'The view above the containers, with the quote button' },
    ],
  },

  sello: {
    titulo: 'Clearance stamped with a button',
    texto: "The landing page walks through a shipment's journey step by step. Hold the button down and the cleared stamp drops.",
    alt: 'The steps of a customs clearance and the cleared stamp',
    altCelular: 'The Seal landing page on a phone',
  },

  sistema: {
    titulo: 'The management system',
    texto: 'Four areas in one place, on a computer and on a phone. It is internal and confidential, so we do not show screens.',
    areas: [
      { titulo: 'Operations', texto: 'Every operation with its details and its status, easy to find.' },
      { titulo: 'Warehouse', texto: 'What goods are in stock and how they have moved.' },
      { titulo: 'Transport', texto: 'Trips, in the same place as the operations.' },
      { titulo: 'Billing', texto: 'It starts from what is already recorded, with no retyping.' },
    ],
  },
}

export const getContenido = contenidoPorIdioma(es, { en })
