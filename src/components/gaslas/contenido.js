/**
 * Contenido del caso Distribuidora Gaslas. El texto vive acá para poder
 * editarlo sin tocar el layout.
 *
 * Regla: solo lo que se ve en la tienda pública. Nada de métricas ni
 * resultados sin confirmar.
 *
 * El español es la fuente de verdad y trae también las imágenes; `en` solo
 * lleva texto y se fusiona sobre el español por índice.
 */

import { contenidoPorIdioma } from '../../i18n/fusionar'

const es = {
  sitio: 'https://distribuidoragaslas.com/',

  hero: {
    pildora: 'Tienda mayorista de San Justo',
    titulo: ['Por bulto', 'o por unidad'],
    bajada: 'La tienda online de Distribuidora Gaslas: la misma compra sirve para llenar la alacena o para reponer el kiosco.',
    boton: 'Ver la tienda',
    img: '/projects/gaslas/pedido.webp',
    alt: 'Rubro almacén con productos por bulto y por unidad, y el pedido al costado',
    celular: '/projects/gaslas/celular.webp',
    altCelular: 'La tienda de Gaslas en el celular',
  },

  lista: {
    titulo: 'Pegás la lista y aparece el pedido',
    bajada: 'El comercio ya tiene su lista escrita en WhatsApp. La pega tal cual y la tienda encuentra cada producto, con la cantidad y el precio. Si hay más de una opción, pregunta.',
    img: '/projects/gaslas/lista.webp',
    alt: 'Lista de compras escrita a mano en la tienda',
    resultado: '/projects/gaslas/encontrado.webp',
    altResultado: 'Los productos que la tienda encontró a partir de la lista',
  },

  combos: {
    titulo: 'Combos a precio cerrado',
    bajada: 'Varios productos en un solo clic, con el ahorro a la vista y un precio final por todo.',
    img: '/projects/gaslas/combos.webp',
    alt: 'Combos armados con su precio final',
  },

  llega: [
    { titulo: 'En camión', texto: 'El cliente elige su localidad y ve si llega el reparto y cuánto sale.' },
    { titulo: 'En el depósito', texto: 'Retira sin cargo y le avisan por WhatsApp cuando está listo.' },
    { titulo: 'Con su comercio', texto: 'Pide el alta con el CUIT y compra a nombre del negocio.' },
  ],
}

const en = {
  hero: {
    pildora: 'Wholesale store in San Justo, Argentina',
    titulo: ['By the case', 'or by the unit'],
    bajada: "Distribuidora Gaslas's online store: the same purchase works for filling a pantry or restocking a corner shop.",
    boton: 'Visit the store',
    alt: 'Grocery section with products by the case and by the unit, and the order alongside',
    altCelular: 'The Gaslas store on a phone',
  },

  lista: {
    titulo: 'Paste the list, get the order',
    bajada: 'Shops already have their list written on WhatsApp. They paste it as it is and the store finds each product, with quantity and price. If there is more than one option, it asks.',
    alt: 'Shopping list typed into the store',
    altResultado: 'The products the store found from the list',
  },

  combos: {
    titulo: 'Bundles at one closed price',
    bajada: 'Several products in a single click, with the saving in plain sight and one final price for everything.',
    alt: 'Ready-made bundles with their final price',
  },

  llega: [
    { titulo: 'By truck', texto: 'Customers pick their town and see whether delivery reaches them and what it costs.' },
    { titulo: 'At the warehouse', texto: 'They pick it up free of charge and get a WhatsApp message when it is ready.' },
    { titulo: 'As a business', texto: 'They sign up with their tax ID and buy in the name of the shop.' },
  ],
}

export const getContenido = contenidoPorIdioma(es, { en })
