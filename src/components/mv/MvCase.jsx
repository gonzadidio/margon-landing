import { useEffect } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Logo from '../Logo'
import LanguageToggle from '../LanguageToggle'
import CierreMargon from '../CierreMargon'
import { useDynamicFavicon } from '../../hooks/useDynamicFavicon'
import { useI18n, useContenidoDe } from '../../i18n'
import { getContenido } from './contenido'

/** Atajo: el contenido de esta pagina en el idioma activo. */
const useContenido = () => useContenidoDe(getContenido)

/** Caso de estudio de MV Automotores */
export default function MvCase() {
  const { t } = useI18n()

  useDynamicFavicon('/logo2.png')
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="mv">
      <header className="mv-topbar">
        <div className="mv-container mv-topbar-inner">
          <a href="/" className="flex items-center">
            <Logo src="/logo.png" alt="MarGon Software" className="h-9 w-auto" />
          </a>
          <div className="flex items-center gap-4">
            <LanguageToggle size="sm" />
            <a href="/#proyectos" className="mv-volver">
              <ArrowLeft size={15} /> {t('caso.volverProyectos')}
            </a>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <Pasos />
        <Formas />
        <CierreMargon />
      </main>
    </div>
  )
}

function Hero() {
  const { hero, sitio } = useContenido()

  return (
    <section className="mv-hero">
      <span className="mv-franjas" aria-hidden="true"><i /><i /><i /></span>

      <div className="mv-container">
        <div className="mv-hero-copy">
          <img className="mv-logo" src="/projects/mv/logo.svg" alt="MV Automotores" width="140" height="38" />
          <h1>{hero.titulo[0]}<br />{hero.titulo[1]}</h1>
          <span className="mv-tricolor" aria-hidden="true" />
          <p className="mv-bajada">{hero.bajada}</p>
          <a className="mv-btn" href={sitio} target="_blank" rel="noreferrer">
            {hero.boton} <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="mv-hero-visual">
          <img className="mv-captura" src={hero.img} alt={hero.alt} width="1600" height="1000" />
          <img className="mv-celular" src={hero.celular} alt={hero.altCelular} width="600" height="1022" />
        </div>
      </div>
    </section>
  )
}

/** El recorrido del comprador: catálogo, ficha y visita, en ese orden */
function Pasos() {
  const { pasos } = useContenido()

  return (
    <section className="mv-pasos">
      <div className="mv-container">
        {pasos.map((paso) => (
          <article key={paso.img} className={`mv-paso mv-${paso.tono}`}>
            <div className="mv-paso-copy">
              <h2>{paso.titulo}</h2>
              <p>{paso.texto}</p>
            </div>
            <img className="mv-captura" src={paso.img} alt={paso.alt} width="1600" height={paso.alto} loading="lazy" />
          </article>
        ))}
      </div>
    </section>
  )
}

function Formas() {
  const { formas } = useContenido()

  return (
    <section className="mv-formas">
      <div className="mv-container">
        <h2>{formas.titulo}</h2>
        <p className="mv-bajada">{formas.bajada}</p>

        <ul>
          {formas.items.map(({ titulo, texto, tono }) => (
            <li key={tono} className={`mv-${tono}`}>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
