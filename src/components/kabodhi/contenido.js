/**
 * Contenido del caso Kabodhi. El texto vive acá para poder editarlo sin tocar
 * el layout.
 *
 * Regla: solo se nombra lo que se ve en la tienda publicada. No van
 * resultados sin confirmar ni los porcentajes de las promos, que cambian.
 *
 * El español es la fuente de verdad y trae también las imágenes; `en` solo
 * lleva texto y se fusiona sobre el español por índice.
 */

import { contenidoPorIdioma } from '../../i18n/fusionar'

const IMG = '/projects/kabodhi'

const es = {
  hero: {
    logo: `${IMG}/logo.webp`,
    titulo: 'Una tienda natural,',
    destacado: 'de principio a fin.',
    bajada: 'Tienda online de adaptógenos, aromas y velas, diseñada con la misma calma que sus productos.',
    boton: 'Visitar la tienda',
    url: 'https://kabodhi.online/',
    captura: `${IMG}/inicio.webp`,
    alt: 'Inicio de la tienda online de Kabodhi',
    celular: `${IMG}/celular.webp`,
    altCelular: 'Un producto de Kabodhi visto en el celular',
  },

  productos: {
    titulo: 'El producto es el protagonista',
    bajada: 'Cada adaptógeno tiene su lugar en el inicio, con su ilustración y para qué momento del día se piensa.',
    items: [
      { nombre: 'Reishi', momento: 'Equilibrio y calma', img: `${IMG}/reishi.webp` },
      { nombre: 'Cordyceps', momento: 'Energía y vitalidad', img: `${IMG}/cordyceps.webp` },
      { nombre: 'Ashwagandha', momento: 'Equilibrio y resistencia', img: `${IMG}/ashwagandha.webp` },
      { nombre: 'Melena de león', momento: 'Enfoque y claridad', img: `${IMG}/melena.webp` },
    ],
  },

  catalogo: {
    titulo: 'Encontrar sin buscar de más',
    bajada: 'Todo el catálogo en una sola página, separado por categoría.',
    puntos: ['Adaptógenos, aromas y velas a un toque', 'Buscador por nombre', 'Orden por precio, nombre o novedad'],
    img: `${IMG}/catalogo.webp`,
    alt: 'Catálogo de velas de Kabodhi',
  },

  ficha: {
    titulo: 'Todo claro antes de comprar',
    puntos: [
      { titulo: 'La fragancia, a la vista', texto: 'Cada opción se elige con su foto y su nombre.' },
      { titulo: 'El precio, completo', texto: 'Las cuotas y el descuento por transferencia están al lado del precio.' },
      { titulo: 'Una duda, un mensaje', texto: 'WhatsApp está a mano mientras se eligen los productos.' },
    ],
    img: `${IMG}/ficha.webp`,
    alt: 'Página de un producto de Kabodhi con selector de fragancia',
  },
}

const en = {
  hero: {
    titulo: 'A natural store,',
    destacado: 'from start to finish.',
    bajada: 'An online store for adaptogens, scents and candles, designed to feel as calm as its products.',
    boton: 'Visit the store',
    alt: 'Home page of the Kabodhi online store',
    altCelular: 'A Kabodhi product seen on a phone',
  },

  productos: {
    titulo: 'The product takes the lead',
    bajada: 'Each adaptogen has its own place on the home page, with its illustration and the moment of the day it is meant for.',
    items: [
      { nombre: 'Reishi', momento: 'Balance and calm' },
      { nombre: 'Cordyceps', momento: 'Energy and vitality' },
      { nombre: 'Ashwagandha', momento: 'Balance and endurance' },
      { nombre: "Lion's mane", momento: 'Focus and clarity' },
    ],
  },

  catalogo: {
    titulo: 'Easy to find, easy to browse',
    bajada: 'The whole catalogue on a single page, split by category.',
    puntos: ['Adaptogens, scents and candles one tap away', 'Search by name', 'Sort by price, name or newest'],
    alt: 'Kabodhi candle catalogue',
  },

  ficha: {
    titulo: 'Everything clear before buying',
    puntos: [
      { titulo: 'Scents in plain sight', texto: 'Each option is chosen by its photo and name.' },
      { titulo: 'The full price', texto: 'Instalments and the bank transfer discount sit right next to the price.' },
      { titulo: 'A question, a message', texto: 'WhatsApp is at hand while choosing products.' },
    ],
    alt: 'A Kabodhi product page with its scent picker',
  },
}

export const getContenido = contenidoPorIdioma(es, { en })
