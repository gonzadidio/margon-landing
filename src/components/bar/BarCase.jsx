import { useEffect } from 'react'
import {
  ArrowLeft, CalendarCheck, QrCode, ShoppingBag, Wallet, Sparkles, Award,
} from 'lucide-react'
import Logo from '../Logo'
import LanguageToggle from '../LanguageToggle'
import CierreMargon from '../CierreMargon'
import { useDynamicFavicon } from '../../hooks/useDynamicFavicon'
import { useI18n, useContenidoDe } from '../../i18n'
import { getContenido } from './contenido'

/** Atajo: el contenido de esta pagina en el idioma activo. */
const useContenido = () => useContenidoDe(getContenido)

const iconos = {
  reservar: CalendarCheck,
  qr: QrCode,
  pedir: ShoppingBag,
  billetera: Wallet,
  promos: Sparkles,
  vip: Award,
}

/** Caso de estudio del bar: app de clientes y panel del local */
export default function BarCase() {
  const { t } = useI18n()

  useDynamicFavicon('/logo2.png')
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="ba">
      <header className="ba-topbar">
        <div className="ba-container ba-topbar-inner">
          <a href="/" className="flex items-center">
            <Logo src="/logo.png" alt="MarGon Software" className="h-9 w-auto" />
          </a>
          <div className="flex items-center gap-4">
            <LanguageToggle size="sm" />
            <a href="/#proyectos" className="ba-volver">
              <ArrowLeft size={15} /> {t('caso.volverProyectos')}
            </a>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <LadoCliente />
        <Barra />
        <LadoLocal />
        <CierreMargon />
      </main>
    </div>
  )
}

function Hero() {
  const { hero } = useContenido()

  return (
    <section className="ba-hero">
      <div className="ba-container">
        <p className="ba-eyebrow">{hero.eyebrow}</p>
        <h1>{hero.titulo} <span>{hero.destacado}</span></h1>
        <p className="ba-bajada">{hero.bajada}</p>

        <div className="ba-hero-visual">
          <img className="ba-hero-panel" src={hero.panel} alt={hero.altPanel} width="1904" height="900" />
          <img className="ba-hero-app" src={hero.app} alt={hero.altApp} width="494" height="904" />
        </div>
      </div>
    </section>
  )
}

function LadoCliente() {
  const { app } = useContenido()

  return (
    <section className="ba-section">
      <div className="ba-container ba-cliente">
        <div>
          <h2>{app.titulo}</h2>
          <p className="ba-bajada">{app.bajada}</p>
        </div>

        <ul className="ba-acciones">
          {app.items.map(({ titulo, texto, icono }) => {
            const Icono = iconos[icono]
            return (
              <li key={icono}>
                <span className="ba-icono"><Icono size={24} strokeWidth={1.7} aria-hidden="true" /></span>
                <div>
                  <h3>{titulo}</h3>
                  <p>{texto}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/** La barra: cada función de la app con lo que le corresponde en el panel */
function Barra() {
  const { barra } = useContenido()

  return (
    <section className="ba-section ba-barra-seccion">
      <div className="ba-container">
        <h2>{barra.titulo}</h2>

        <table className="ba-barra">
          <thead>
            <tr>
              <th scope="col">{barra.ladoApp}</th>
              <th scope="col">{barra.ladoPanel}</th>
            </tr>
          </thead>
          <tbody>
            {barra.pares.map((par) => (
              <tr key={par.app}>
                <td>{par.app}</td>
                <td>{par.panel}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function LadoLocal() {
  const { panel } = useContenido()

  return (
    <section className="ba-section">
      <div className="ba-container">
        <div className="ba-local-copy">
          <h2>{panel.titulo}</h2>
          <p className="ba-bajada">{panel.bajada}</p>
        </div>
        <img className="ba-metricas" src={panel.img} alt={panel.alt} width="1620" height="566" loading="lazy" />
      </div>
    </section>
  )
}
