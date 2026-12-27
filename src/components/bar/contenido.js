/**
 * Contenido del caso Bar (app de clientes + panel del local). El texto vive
 * acá para poder editarlo sin tocar el layout.
 *
 * Regla: el nombre del bar no se muestra, y no van métricas ni resultados sin
 * confirmar. Solo se nombran funciones que se ven en las capturas.
 *
 * El español es la fuente de verdad y trae también imágenes e íconos; `en`
 * solo lleva texto y se fusiona sobre el español por índice.
 */

import { contenidoPorIdioma } from '../../i18n/fusionar'

const es = {
  hero: {
    eyebrow: 'Gastronomía · App y panel',
    titulo: 'Un bar, de los dos lados',
    destacado: 'de la barra.',
    bajada: 'Una app para el que sale a tomar algo y un panel para el que atiende. Un solo sistema.',
    panel: '/projects/bar/panel.webp',
    altPanel: 'Panel de administración del bar',
    app: '/projects/bar/app.webp',
    altApp: 'Pantalla de inicio de la app del bar',
  },

  app: {
    titulo: 'Del lado del cliente',
    bajada: 'Todo lo de la noche en el celular, desde la reserva hasta la próxima ronda.',
    items: [
      { titulo: 'Reservar', texto: 'La mesa se pide desde la app.', icono: 'reservar' },
      { titulo: 'Mi QR', texto: 'Cada cliente se identifica con su código.', icono: 'qr' },
      { titulo: 'Pedir', texto: 'La carta y el estado del pedido, en pantalla.', icono: 'pedir' },
      { titulo: 'Billetera', texto: 'Saldo propio y saldo de promo, por separado.', icono: 'billetera' },
      { titulo: 'Promos', texto: 'Lo que hay hoy en el bar, apenas se abre.', icono: 'promos' },
      { titulo: 'Niveles VIP', texto: 'Beneficios según la categoría del cliente.', icono: 'vip' },
    ],
  },

  barra: {
    titulo: 'Lo que pasa de un lado se maneja del otro',
    ladoApp: 'En la app',
    ladoPanel: 'En el panel',
    pares: [
      { app: 'Reservar', panel: 'Reservas y horarios' },
      { app: 'Pedir', panel: 'Pedidos y productos' },
      { app: 'Mi QR', panel: 'Scanner QR' },
      { app: 'Billetera', panel: 'Cargas y consumos' },
      { app: 'Promos', panel: 'Promociones y eventos' },
      { app: 'Nivel VIP', panel: 'Niveles y gamificación' },
    ],
  },

  panel: {
    titulo: 'Del lado del local',
    bajada: 'Ingresos, ventas, clientes y reservas se leen de un vistazo. Lo demás está a un clic, en el mismo panel.',
    img: '/projects/bar/metricas.webp',
    alt: 'Métricas del panel: ingresos, ventas, clientes activos y reservas',
  },
}

const en = {
  hero: {
    eyebrow: 'Hospitality · App and panel',
    titulo: 'One bar, from both sides',
    destacado: 'of the counter.',
    bajada: 'An app for the people going out and a panel for the people serving them. One single system.',
    altPanel: "The bar's admin panel",
    altApp: "Home screen of the bar's app",
  },

  app: {
    titulo: "On the customer's side",
    bajada: 'The whole night on their phone, from the booking to the next round.',
    items: [
      { titulo: 'Book', texto: 'Tables are requested from the app.' },
      { titulo: 'My QR', texto: 'Every customer has their own code.' },
      { titulo: 'Order', texto: 'The menu and the order status, on screen.' },
      { titulo: 'Wallet', texto: 'Own balance and promo balance, kept apart.' },
      { titulo: 'Promos', texto: "What's on at the bar today, right on opening." },
      { titulo: 'VIP tiers', texto: "Perks based on the customer's tier." },
    ],
  },

  barra: {
    titulo: 'What happens on one side is managed on the other',
    ladoApp: 'In the app',
    ladoPanel: 'In the panel',
    pares: [
      { app: 'Book', panel: 'Bookings and hours' },
      { app: 'Order', panel: 'Orders and products' },
      { app: 'My QR', panel: 'QR scanner' },
      { app: 'Wallet', panel: 'Top-ups and spending' },
      { app: 'Promos', panel: 'Promotions and events' },
      { app: 'VIP tier', panel: 'Tiers and gamification' },
    ],
  },

  panel: {
    titulo: "On the venue's side",
    bajada: 'Income, sales, customers and bookings at a glance. Everything else is one click away, in the same panel.',
    alt: 'Panel metrics: income, sales, active customers and bookings',
  },
}

export const getContenido = contenidoPorIdioma(es, { en })
