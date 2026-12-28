import { useEffect } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Logo from '../Logo'
import LanguageToggle from '../LanguageToggle'
import CierreMargon from '../CierreMargon'
import { useDynamicFavicon } from '../../hooks/useDynamicFavicon'
import { useI18n, useContenidoDe } from '../../i18n'
import { getContenido } from './contenido'

/** Caso de estudio de Nüve */
export default function NuveCase() {
  const { t } = useI18n()
  const { sitio, hero, vendidos, lados, ficha } = useContenidoDe(getContenido)

  useDynamicFavicon('/logo2.png')
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="nu">
      <header className="nu-topbar">
        <div className="nu-container nu-topbar-inner">
          <a href="/" className="flex items-center">
            <Logo src="/logo.png" alt="MarGon Software" className="h-9 w-auto" />
          </a>
          <div className="flex items-center gap-4">
            <LanguageToggle size="sm" />
            <a href="/#proyectos" className="nu-volver">
              <ArrowLeft size={15} /> {t('caso.volverProyectos')}
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="nu-hero">
          <img src={hero.img} alt={hero.alt} width="1774" height="887" />
          <div className="nu-container nu-hero-texto">
            <h1>{hero.titulo}</h1>
            <div>
              <p>{hero.bajada}</p>
              <a className="nu-btn" href={sitio} target="_blank" rel="noreferrer">
                {hero.boton} <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="nu-vendidos">
          <div className="nu-container">
            <div className="nu-encabezado">
              <h2>{vendidos.titulo}</h2>
              <p>{vendidos.bajada}</p>
            </div>
            <div className="nu-capturas">
              <img src={vendidos.img} alt={vendidos.alt} width="1600" height="1059" loading="lazy" />
              <img className="nu-celular" src={vendidos.celular} alt={vendidos.altCelular} width="600" height="1298" loading="lazy" />
            </div>
          </div>
        </section>

        <section className="nu-lados">
          <div className="nu-container nu-encabezado">
            <h2>{lados.titulo}</h2>
            <p>{lados.bajada}</p>
          </div>
          <div className="nu-mitades">
            {lados.imagenes.map(({ img, alt }) => (
              <img key={img} src={img} alt={alt} width="1200" height="600" loading="lazy" />
            ))}
          </div>
        </section>

        <section className="nu-ficha">
          <div className="nu-container">
            <div>
              <h2>{ficha.titulo}</h2>
              <p>{ficha.bajada}</p>
            </div>
            <img src={ficha.img} alt={ficha.alt} width="1700" height="1195" loading="lazy" />
          </div>
        </section>

        <CierreMargon />
      </main>
    </div>
  )
}
