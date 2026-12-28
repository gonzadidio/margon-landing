import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Logo from '../Logo'
import LanguageToggle from '../LanguageToggle'
import CierreMargon from '../CierreMargon'
import { useDynamicFavicon } from '../../hooks/useDynamicFavicon'
import { useI18n, useContenidoDe } from '../../i18n'
import { getContenido } from './contenido'

/** Atajo: el contenido de esta pagina en el idioma activo. */
const useContenido = () => useContenidoDe(getContenido)

/** Caso de estudio de Tu Invitación */
export default function InvitacionCase() {
  const { t } = useI18n()

  useDynamicFavicon('/logo2.png')
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="ti">
      <header className="ti-topbar">
        <div className="ti-container ti-topbar-inner">
          <a href="/" className="flex items-center">
            <Logo src="/logo.png" alt="MarGon Software" className="h-9 w-auto" />
          </a>
          <div className="flex items-center gap-4">
            <LanguageToggle size="sm" />
            <a href="/#proyectos" className="ti-volver">
              <ArrowLeft size={15} /> {t('caso.volverProyectos')}
            </a>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <Invitado />
        <Panel />
        <CierreMargon />
      </main>
    </div>
  )
}

function Hero() {
  const { hero, sitio } = useContenido()

  return (
    <section className="ti-hero ti-container">
      <div>
        <h1>{hero.titulo} <em>{hero.resaltado}</em></h1>
        <p>{hero.bajada}</p>
        <a className="ti-btn" href={sitio} target="_blank" rel="noreferrer">
          {hero.boton} <ArrowUpRight size={17} />
        </a>
      </div>
      <Sobre />
    </section>
  )
}

/** El sobre de la demo: se abre y se cierra al tocarlo */
function Sobre() {
  const { hero } = useContenido()
  const [abierto, setAbierto] = useState(false)

  return (
    <button
      type="button"
      className={`ti-sobre ${abierto ? 'ti-sobre--abierto' : ''}`}
      aria-expanded={abierto}
      onClick={() => setAbierto((v) => !v)}
    >
      <span className="ti-celular">
        <img src={hero.cerrado} alt={abierto ? '' : hero.altCerrado} width="780" height="1400" />
        <img className="ti-sobre-abierto" src={hero.abierto} alt={abierto ? hero.altAbierto : ''} width="780" height="1400" />
      </span>
      <span className="ti-pista">{abierto ? hero.cerrar : hero.abrir}</span>
    </button>
  )
}

function Invitado() {
  const { invitado } = useContenido()

  return (
    <section className="ti-invitado ti-container">
      <div className="ti-invitado-texto">
        <h2>{invitado.titulo}</h2>
        <p>{invitado.bajada}</p>
      </div>
      {invitado.pantallas.map(({ texto, img, alt }) => (
        <figure key={img}>
          <span className="ti-celular">
            <img src={img} alt={alt} width="780" height="1310" loading="lazy" />
          </span>
          <figcaption>{texto}</figcaption>
        </figure>
      ))}
    </section>
  )
}

/** Sobre el papel crema de la invitación */
function Panel() {
  const { panel } = useContenido()

  return (
    <section className="ti-panel">
      <div className="ti-container">
        <div className="ti-panel-texto">
          <h2>{panel.titulo}</h2>
          <p>{panel.bajada}</p>
        </div>
        <img src={panel.img} alt={panel.alt} width="1400" height="940" loading="lazy" />
        <p className="ti-nota">{panel.nota}</p>
      </div>
    </section>
  )
}
