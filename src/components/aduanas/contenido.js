/**
 * Contenido del caso Sistema de aduanas. El texto vive acá para poder
 * editarlo sin tocar el layout.
 *
 * Regla: es un proyecto confidencial. Va en general, sin nombre del cliente,
 * sin link, sin capturas y sin contar cómo trabaja por dentro.
 *
 * El español es la fuente de verdad; `en` se fusiona sobre el español por
 * índice.
 */

import { contenidoPorIdioma } from '../../i18n/fusionar'

const es = {
  hero: {
    titulo: 'Sistema de aduanas',
    bajada: 'Un sistema a medida para una empresa de comercio exterior: las operaciones, el depósito, el transporte y la facturación en un mismo lugar.',
    alt: 'Dibujo de una grúa que baja un contenedor sobre un camión en un puerto',
  },

  partes: {
    titulo: 'Cuatro áreas, una sola carga de datos',
    bajada: 'Lo que se anota en un área queda disponible para las demás. Se usa desde la compu y desde el celular.',
    items: [
      { titulo: 'Operaciones', texto: 'Cada operación con su información y su estado, fácil de encontrar.' },
      { titulo: 'Depósito', texto: 'Qué mercadería hay y qué movimientos tuvo.' },
      { titulo: 'Transporte', texto: 'Los viajes, en el mismo lugar que las operaciones.' },
      { titulo: 'Facturación', texto: 'Parte de lo que ya está cargado, sin volver a escribirlo.' },
    ],
  },

  reserva: {
    titulo: 'Un proyecto confidencial',
    texto: 'Contamos qué resuelve el sistema y nada más. El nombre del cliente y las pantallas quedan entre ellos y nosotros.',
  },
}

const en = {
  hero: {
    titulo: 'Customs system',
    bajada: 'A custom system for a foreign trade company: operations, warehouse, transport and billing in one place.',
    alt: 'Drawing of a crane lowering a container onto a truck at a port',
  },

  partes: {
    titulo: 'Four areas, data entered once',
    bajada: 'What one area records is available to the others. It works on a computer and on a phone.',
    items: [
      { titulo: 'Operations', texto: 'Every operation with its details and its status, easy to find.' },
      { titulo: 'Warehouse', texto: 'What goods are in stock and how they have moved.' },
      { titulo: 'Transport', texto: 'Trips, in the same place as the operations.' },
      { titulo: 'Billing', texto: 'It starts from what is already recorded, with no retyping.' },
    ],
  },

  reserva: {
    titulo: 'A confidential project',
    texto: "We share what the system solves and nothing else. The client's name and the screens stay between them and us.",
  },
}

export const getContenido = contenidoPorIdioma(es, { en })
