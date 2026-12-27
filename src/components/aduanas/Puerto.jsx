/* eslint-disable react/prop-types */
/**
 * Dibujo propio del caso Sistema de aduanas: una grúa de patio que baja un
 * contenedor sobre un camión. No representa a ningún cliente.
 * La portada de la card (public/projects/aduanas/portada.webp) sale de acá.
 */

const SUELO = 500
const ANCHO = 196
const ALTO = 84

/** Contenedores apilados: columna (x) y colores de abajo hacia arriba. */
const PILAS = [
  { x: -90, colores: ['hueso', 'verde', 'ocre'] },
  { x: 116, colores: ['verde', 'oxido'] },
  { x: 446, colores: ['oxido', 'verde', 'hueso'] },
  { x: 652, colores: ['verde', 'ocre'] },
  { x: 1290, colores: ['ocre', 'verde', 'oxido'] },
  { x: 1496, colores: ['verde', 'hueso'] },
]

function Contenedor({ x, y, color }) {
  return (
    <g transform={`translate(${x} ${y})`} className={`ad-c-${color}`}>
      <rect width={ANCHO} height={ALTO} className="ad-chapa" />
      {Array.from({ length: 15 }, (_, i) => (
        <rect key={i} x={14 + i * 11.6} y="9" width="5" height={ALTO - 18} className="ad-onda" />
      ))}
      <path d={`M0 4.5H${ANCHO}M0 ${ALTO - 4.5}H${ANCHO}M4 0V${ALTO}M${ANCHO - 4} 0V${ALTO}`} className="ad-marco" />
    </g>
  )
}

export default function Puerto({ alt }) {
  return (
    <svg className="ad-puerto" viewBox="0 0 1600 560" preserveAspectRatio="xMidYMax slice" role="img" aria-label={alt}>
      <defs>
        <clipPath id="ad-bajo-viga"><rect x="0" y="112" width="1600" height="448" /></clipPath>
      </defs>

      {/* Grúas lejanas */}
      <g className="ad-lejos">
        <path d="M150 500V150M230 500V150M130 150H470M150 150L190 70L230 150M190 70L450 150M150 330H230M150 330L230 150" />
        <path d="M1370 500V190M1440 500V190M1140 190H1460M1370 190L1405 120L1440 190M1405 120L1160 190M1370 350H1440M1440 350L1370 190" />
      </g>

      <rect y={SUELO} width="1600" height="60" className="ad-suelo" />

      {PILAS.map(({ x, colores }) => colores.map((color, i) => (
        <Contenedor key={`${x}-${i}`} x={x} y={SUELO - ALTO * (i + 1)} color={color} />
      )))}

      {/* Camión */}
      <g className="ad-camion">
        <rect x="900" y="452" width="236" height="12" />
        <path d="M1122 470V398H1168L1194 432V470Z" />
        <path d="M1140 408H1163L1181 432H1140Z" className="ad-vidrio" />
        {[930, 966, 1086, 1166].map((x) => (
          <g key={x}>
            <circle cx={x} cy="482" r="17" className="ad-rueda" />
            <circle cx={x} cy="482" r="6" />
          </g>
        ))}
      </g>

      {/* Carga: baja una vez al abrir la página */}
      <g clipPath="url(#ad-bajo-viga)">
        <g className="ad-carga">
          <path d="M926 -300V352M1086 -300V352" className="ad-cable" />
          <rect x="908" y="350" width={ANCHO} height="10" className="ad-spreader" />
          <Contenedor x={908} y={452 - ALTO - 8} color="ocre" />
        </g>
      </g>

      {/* Grúa de patio */}
      <g className="ad-grua">
        <rect x="380" y="84" width="866" height="28" />
        <rect x="396" y="112" width="20" height="368" />
        <rect x="1210" y="112" width="20" height="368" />
        <path d="M416 200L500 112M1210 200L1126 112" className="ad-tirante" />
        <rect x="950" y="66" width="112" height="60" rx="4" className="ad-carro" />
        <rect x="366" y="474" width="80" height="12" />
        <rect x="1180" y="474" width="80" height="12" />
        {[384, 428, 1198, 1242].map((x) => <circle key={x} cx={x} cy="488" r="12" />)}
      </g>
    </svg>
  )
}
