/**
 * Contenido del caso Mayrea + Momo Accesorios: dos tiendas del mismo negocio.
 * El texto vive acá para poder editarlo sin tocar el layout.
 *
 * Regla: solo lo que se ve en las tiendas públicas. Nada de métricas ni
 * resultados sin confirmar.
 *
 * El español es la fuente de verdad y trae también imágenes y links; `en`
 * solo lleva texto y se fusiona sobre el español por índice.
 */

import { contenidoPorIdioma } from '../../i18n/fusionar'

const BASE = '/projects/mayrea-momo'

const es = {
  hero: {
    titulo: 'Dos tiendas, un carrito',
    bajada: 'Mayrea vende repuestos para camiones y Momo, accesorios para autos. Cada una tiene su propio carácter, y se compran juntas.',
  },

  mayrea: {
    nombre: 'Mayrea',
    logo: `${BASE}/logo-mayrea.webp`,
    sitio: 'https://mayrea.com.ar/',
    lema: 'Para el camión',
    boton: 'Ver Mayrea',
    fondo: `${BASE}/camion.webp`,
    titulo: 'El repuesto se busca en el camión',
    bajada: 'Cada zona de la foto lleva a su rubro. Si el cliente elige marca, modelo y año, los números pasan a contar solo lo que le sirve. También puede buscar por código o con una foto de la pieza.',
    img: `${BASE}/mayrea.webp`,
    alt: 'Tienda de Mayrea: un camión con los rubros numerados sobre cada parte',
  },

  momo: {
    nombre: 'Momo Accesorios',
    logo: `${BASE}/logo-momo.webp`,
    sitio: 'https://momoaccesorios.com.ar/',
    lema: 'Para el auto',
    boton: 'Ver Momo',
    fondo: `${BASE}/auto.webp`,
    titulo: 'El auto se viste en pantalla',
    bajada: 'El cliente elige cubre volante, fundas y parasoles, y el color de cada uno. El dibujo cambia con lo que va eligiendo y el total se suma solo, con las cuotas.',
    img: `${BASE}/momo.webp`,
    alt: 'Armá tu auto, de Momo: un auto que cambia con los accesorios elegidos',
  },

  carrito: {
    titulo: 'Se carga en una, se paga en la otra',
    bajada: 'Al pasar de Momo a Mayrea, los productos viajan con el cliente: mismo carrito, mismo total, una sola compra.',
    momo: `${BASE}/carrito-momo.webp`,
    altMomo: 'Carrito en Momo con tres accesorios',
    mayrea: `${BASE}/carrito-mayrea.webp`,
    altMayrea: 'El mismo carrito, abierto en Mayrea',
  },
}

const en = {
  hero: {
    titulo: 'Two stores, one cart',
    bajada: 'Mayrea sells truck parts and Momo sells car accessories. Each has its own character, and they are bought together.',
  },

  mayrea: {
    lema: 'For the truck',
    boton: 'Visit Mayrea',
    titulo: 'Find the part on the truck',
    bajada: 'Each area of the photo leads to its category. Once customers pick make, model and year, the numbers count only what fits. They can also search by code or with a photo of the part.',
    alt: 'Mayrea store: a truck with numbered categories over each part',
  },

  momo: {
    lema: 'For the car',
    boton: 'Visit Momo',
    titulo: 'Dress the car on screen',
    bajada: 'Customers choose a steering wheel cover, seat covers and sunshades, and the colour of each. The drawing changes as they choose and the total adds up by itself, instalments included.',
    alt: "Momo's car builder: a car that changes with the chosen accessories",
  },

  carrito: {
    titulo: 'Fill it in one, pay in the other',
    bajada: 'Moving from Momo to Mayrea, the products travel with the customer: same cart, same total, a single purchase.',
    altMomo: 'Cart in Momo with three accessories',
    altMayrea: 'The same cart, opened in Mayrea',
  },
}

export const getContenido = contenidoPorIdioma(es, { en })
