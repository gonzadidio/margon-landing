/**
 * Contenido del caso Nüve. El texto vive acá para poder editarlo sin tocar
 * el layout.
 *
 * Regla: solo lo que se ve en la tienda pública. Nada de métricas ni
 * resultados sin confirmar.
 *
 * El español es la fuente de verdad y trae también las imágenes; `en` solo
 * lleva texto y se fusiona sobre el español por índice.
 */

import { contenidoPorIdioma } from '../../i18n/fusionar'

const es = {
  sitio: 'https://nuvearg.com/',

  hero: {
    img: '/projects/nuve/vidriera.webp',
    alt: 'Vidriera de Nüve: cuatro perfumes iluminados sobre una piedra negra',
    titulo: 'Una vidriera negra para más de cien perfumes',
    bajada: 'Nüve es una perfumería online de fragancias originales. La tienda baja las luces y deja que se vean los frascos.',
    boton: 'Ver la tienda',
  },

  vendidos: {
    titulo: 'Los más vendidos, apenas se entra',
    bajada: 'El inicio lleva directo a los perfumes que más salen, con su precio y el botón para sumarlos al carrito.',
    img: '/projects/nuve/vendidos.webp',
    alt: 'Los perfumes más vendidos en el inicio de la tienda',
    celular: '/projects/nuve/celular.webp',
    altCelular: 'El catálogo de Nüve en el celular',
  },

  lados: {
    titulo: 'Cada uno entra por su lado',
    bajada: 'El catálogo se filtra por femeninos, masculinos o testers, se ordena por precio y tiene buscador.',
    imagenes: [
      { img: '/projects/nuve/hombre.webp', alt: 'Nüve Hombre: dos perfumes masculinos' },
      { img: '/projects/nuve/mujer.webp', alt: 'Nüve Mujer: dos perfumes femeninos' },
    ],
  },

  ficha: {
    titulo: 'La ficha cuenta a qué huele',
    bajada: 'Se abre al costado, sin salir del catálogo: las notas de la fragancia, su descripción, las fotos y la cantidad.',
    img: '/projects/nuve/ficha.webp',
    alt: 'Ficha de un perfume abierta al costado del catálogo',
  },
}

const en = {
  hero: {
    alt: "Nüve's display: four perfumes lit on black stone",
    titulo: 'A black display for over a hundred perfumes',
    bajada: 'Nüve is an online perfume store selling original fragrances. The store dims the lights and lets the bottles show.',
    boton: 'Visit the store',
  },

  vendidos: {
    titulo: 'Best sellers, right as you walk in',
    bajada: 'The home page goes straight to the most popular perfumes, with the price and a button to add them to the cart.',
    alt: 'Best-selling perfumes on the store home page',
    altCelular: 'The Nüve catalogue on a phone',
  },

  lados: {
    titulo: 'Everyone has their own way in',
    bajada: "The catalogue filters by women's, men's or testers, sorts by price and has a search box.",
    imagenes: [
      { alt: "Nüve Hombre: two men's perfumes" },
      { alt: "Nüve Mujer: two women's perfumes" },
    ],
  },

  ficha: {
    titulo: 'The product panel tells you how it smells',
    bajada: 'It opens to the side without leaving the catalogue: the fragrance notes, a description, photos and the quantity.',
    alt: 'A perfume panel open beside the catalogue',
  },
}

export const getContenido = contenidoPorIdioma(es, { en })
