/**
 * Contenido del caso Tu Invitación. El texto vive acá para poder editarlo
 * sin tocar el layout.
 *
 * Regla: solo lo que se ve en la demo pública, que usa datos de ejemplo.
 * Nada de métricas ni resultados sin confirmar.
 *
 * El español es la fuente de verdad y trae también las imágenes; `en` solo
 * lleva texto y se fusiona sobre el español por índice.
 */

import { contenidoPorIdioma } from '../../i18n/fusionar'

const es = {
  sitio: 'https://tuinvitacion.invitinteractivas.workers.dev/demo/',

  hero: {
    titulo: 'Una invitación',
    resaltado: 'que se abre como un sobre',
    bajada: 'Tu Invitación diseña invitaciones digitales desde cero para cada evento. El invitado la recibe en el celular, rompe el lacre y confirma ahí mismo.',
    boton: 'Ver la demo',
    abrir: 'Tocá el sobre para abrirlo',
    cerrar: 'Volver a cerrarlo',
    cerrado: '/projects/tu-invitacion/cerrado.webp',
    altCerrado: 'Sobre verde cerrado con lacre',
    abierto: '/projects/tu-invitacion/abierto.webp',
    altAbierto: 'El sobre abierto, con la foto y los datos del casamiento',
  },

  invitado: {
    titulo: 'Todo lo que el invitado necesita saber',
    bajada: 'Sin buscar mensajes viejos ni preguntar la dirección: está todo en el mismo link.',
    pantallas: [
      {
        texto: 'La cuenta regresiva, el cronograma de la fiesta y los colores del dress code.',
        img: '/projects/tu-invitacion/fecha.webp',
        alt: 'Cuenta regresiva, cronograma y dress code de la invitación',
      },
      {
        texto: 'La confirmación con el menú de cada uno, las canciones y las fotos.',
        img: '/projects/tu-invitacion/confirmar.webp',
        alt: 'Confirmación de asistencia, canciones y fotos',
      },
    ],
  },

  panel: {
    titulo: 'Y del otro lado, la lista al día',
    bajada: 'Quien organiza ve en su panel quién va, quién falta responder y qué come cada uno. Carga los invitados, les manda su link por WhatsApp y descarga todo en Excel.',
    img: '/projects/tu-invitacion/panel.webp',
    alt: 'Panel con los confirmados y los que faltan responder',
    nota: 'Las pantallas son de la demo, con datos de ejemplo.',
  },
}

const en = {
  hero: {
    titulo: 'An invitation',
    resaltado: 'that opens like an envelope',
    bajada: 'Tu Invitación designs digital invitations from scratch for each event. Guests get it on their phone, break the wax and reply right there.',
    boton: 'See the demo',
    abrir: 'Tap the envelope to open it',
    cerrar: 'Close it again',
    altCerrado: 'Closed green envelope with a wax stamp',
    altAbierto: 'The open envelope, with the photo and the wedding details',
  },

  invitado: {
    titulo: 'Everything a guest needs to know',
    bajada: 'No digging through old messages or asking for the address: it is all behind the same link.',
    pantallas: [
      { texto: 'The countdown, the party schedule and the dress code colours.', alt: 'Countdown, schedule and dress code in the invitation' },
      { texto: "The RSVP with each person's menu, the songs and the photos.", alt: 'RSVP, songs and photos' },
    ],
  },

  panel: {
    titulo: 'And on the other side, an up-to-date list',
    bajada: 'The host sees who is coming, who has yet to reply and what each person eats. They add the guests, send each link over WhatsApp and download everything to Excel.',
    alt: 'Panel with confirmed guests and those still to reply',
    nota: 'The screens come from the demo and use sample data.',
  },
}

export const getContenido = contenidoPorIdioma(es, { en })
