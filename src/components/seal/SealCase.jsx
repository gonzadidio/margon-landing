import { useEffect } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Logo from '../Logo'
import LanguageToggle from '../LanguageToggle'
import CierreMargon from '../CierreMargon'
import { useDynamicFavicon } from '../../hooks/useDynamicFavicon'
import { useI18n, useContenidoDe } from '../../i18n'
import { getContenido } from './contenido'

const colores = ['azul', 'hueso', 'oxido', 'marino']

/** Caso de estudio de Seal & Cía (el sistema es confidencial: ver contenido.js) */
export default function SealCase() {
  const { t } = useI18n()
  const { sitio, hero, bajada, sello, sistema } = useContenidoDe(getContenido)

  useDynamicFavicon('/logo2.png')
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="se">
      <header className="se-topbar">
        <div className="se-container se-topbar-inner">
          <a href="/" className="flex items-center">
            <Logo src="/logo.png" alt="MarGon Software" className="h-9 w-auto" />
          </a>
          <div className="flex items-center gap-4">
            <LanguageToggle size="sm" />
            <a href="/#proyectos" className="se-volver">
              <ArrowLeft size={15} /> {t('caso.volverProyectos')}
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="se-hero">
          <div className="se-container">
            <img className="se-logo" src={hero.logo} alt="Seal & Cía" width="900" height="211" />
            <h1>{hero.titulo}</h1>
            <div className="se-hero-lado">
              <p>{hero.bajada}</p>
              <a className="se-btn" href={sitio} target="_blank" rel="noreferrer">
                {hero.boton} <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="se-bajada">
          <div className="se-container">
            <div className="se-encabezado">
              <h2>{bajada.titulo}</h2>
              <p>{bajada.texto}</p>
            </div>
            <div className="se-pasos">
              {bajada.pasos.map(({ img, alt }) => (
                <img key={img} src={img} alt={alt} width="1600" height="1000" loading="lazy" />
              ))}
            </div>
          </div>
        </section>

        <section className="se-sello">
          <div className="se-container">
            <div className="se-sello-texto">
              <h2>{sello.titulo}</h2>
              <p>{sello.texto}</p>
              <img src={sello.celular} alt={sello.altCelular} width="600" height="1231" loading="lazy" />
            </div>
            <img className="se-sello-img" src={sello.img} alt={sello.alt} width="1620" height="1026" loading="lazy" />
          </div>
        </section>

        <section className="se-sistema se-container">
          <div className="se-encabezado">
            <h2>{sistema.titulo}</h2>
            <p>{sistema.texto}</p>
          </div>
          <ul className="se-pila">
            {sistema.areas.map(({ titulo, texto }, i) => (
              <li key={titulo} className={`se-contenedor se-c-${colores[i]}`}>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </li>
            ))}
          </ul>
        </section>

        <CierreMargon />
      </main>
    </div>
  )
}
