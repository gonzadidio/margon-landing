import { useEffect } from 'react'
import { ArrowLeft, ArrowUpRight, Truck, Warehouse, Store } from 'lucide-react'
import Logo from '../Logo'
import LanguageToggle from '../LanguageToggle'
import CierreMargon from '../CierreMargon'
import { useDynamicFavicon } from '../../hooks/useDynamicFavicon'
import { useI18n, useContenidoDe } from '../../i18n'
import { getContenido } from './contenido'

/** Atajo: el contenido de esta pagina en el idioma activo. */
const useContenido = () => useContenidoDe(getContenido)

const iconosLlega = [Truck, Warehouse, Store]

/** Caso de estudio de Distribuidora Gaslas */
export default function GaslasCase() {
  const { t } = useI18n()

  useDynamicFavicon('/logo2.png')
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="gl">
      <header className="gl-topbar">
        <div className="gl-container gl-topbar-inner">
          <a href="/" className="flex items-center">
            <Logo src="/logo.png" alt="MarGon Software" className="h-9 w-auto" />
          </a>
          <div className="flex items-center gap-4">
            <LanguageToggle size="sm" />
            <a href="/#proyectos" className="gl-volver">
              <ArrowLeft size={15} /> {t('caso.volverProyectos')}
            </a>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <Lista />
        <Combos />
        <Llega />
        <CierreMargon />
      </main>
    </div>
  )
}

function Hero() {
  const { hero, sitio } = useContenido()

  return (
    <section className="gl-hero gl-container">
      <div className="gl-cartel">
        <img className="gl-logo" src="/projects/gaslas/logo.svg" alt="Distribuidora Gaslas" width="64" height="64" />
        <div>
          <span className="gl-pildora">{hero.pildora}</span>
          <h1>{hero.titulo[0]}<br />{hero.titulo[1]}</h1>
        </div>
        <div className="gl-cartel-lado">
          <p>{hero.bajada}</p>
          <a className="gl-btn" href={sitio} target="_blank" rel="noreferrer">
            {hero.boton} <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      <div className="gl-hero-visual">
        <img className="gl-captura" src={hero.img} alt={hero.alt} width="1600" height="930" />
        <img className="gl-celular" src={hero.celular} alt={hero.altCelular} width="600" height="1022" />
      </div>
    </section>
  )
}

/** De la lista escrita al pedido armado */
function Lista() {
  const { lista } = useContenido()

  return (
    <section className="gl-section gl-container">
      <div className="gl-encabezado">
        <h2>{lista.titulo}</h2>
        <p>{lista.bajada}</p>
      </div>

      <div className="gl-lista">
        <img className="gl-captura" src={lista.img} alt={lista.alt} width="819" height="632" loading="lazy" />
        <img className="gl-captura" src={lista.resultado} alt={lista.altResultado} width="1109" height="728" loading="lazy" />
      </div>
    </section>
  )
}

function Combos() {
  const { combos } = useContenido()

  return (
    <section className="gl-section gl-container gl-combos">
      <div>
        <h2>{combos.titulo}</h2>
        <p>{combos.bajada}</p>
      </div>
      <img className="gl-captura" src={combos.img} alt={combos.alt} width="1400" height="680" loading="lazy" />
    </section>
  )
}

function Llega() {
  const { llega } = useContenido()

  return (
    <section className="gl-llega">
      <ul className="gl-container">
        {llega.map(({ titulo, texto }, i) => {
          const Icono = iconosLlega[i]
          return (
            <li key={titulo}>
              <Icono size={34} strokeWidth={1.7} aria-hidden="true" />
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
