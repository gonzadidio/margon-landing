import { useEffect } from 'react'
import { ArrowLeft, ArrowUpRight, Leaf } from 'lucide-react'
import Logo from '../Logo'
import LanguageToggle from '../LanguageToggle'
import CierreMargon from '../CierreMargon'
import { useDynamicFavicon } from '../../hooks/useDynamicFavicon'
import { useI18n, useContenidoDe } from '../../i18n'
import { getContenido } from './contenido'

/** Atajo: el contenido de esta pagina en el idioma activo. */
const useContenido = () => useContenidoDe(getContenido)

// La serifa de la tienda. Se pide solo en esta página.
const FUENTE = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;1,500&display=swap'

/** Caso de estudio de Kabodhi: marco Margon, interior de la tienda */
export default function KabodhiCase() {
  const { t } = useI18n()

  useDynamicFavicon('/logo2.png')
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="kb">
      <link rel="stylesheet" href={FUENTE} />

      <header className="kb-topbar">
        <div className="kb-container kb-topbar-inner">
          <a href="/" className="flex items-center">
            <Logo src="/logo.png" alt="MarGon Software" className="h-9 w-auto" />
          </a>
          <div className="flex items-center gap-4">
            <LanguageToggle size="sm" />
            <a href="/#proyectos" className="kb-volver">
              <ArrowLeft size={15} /> <span>{t('caso.volverProyectos')}</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <Productos />
        <Catalogo />
        <Ficha />
        <CierreMargon />
      </main>
    </div>
  )
}

function Hero() {
  const { hero } = useContenido()

  return (
    <section className="kb-hero">
      <div className="kb-container kb-hero-grid">
        <div>
          <img className="kb-logo" src={hero.logo} alt="Kabodhi" width="372" height="340" />
          <h1>{hero.titulo} <em>{hero.destacado}</em></h1>
          <p className="kb-bajada">{hero.bajada}</p>
          <a href={hero.url} target="_blank" rel="noreferrer" className="kb-btn">
            {hero.boton} <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="kb-hero-visual">
          <span className="kb-mancha" aria-hidden="true" />
          <img className="kb-captura" src={hero.captura} alt={hero.alt} width="1600" height="1000" />
          <img className="kb-celular" src={hero.celular} alt={hero.altCelular} width="640" height="1385" />
        </div>
      </div>
    </section>
  )
}

function Productos() {
  const { productos } = useContenido()

  return (
    <section className="kb-section kb-productos">
      <div className="kb-container">
        <div className="kb-encabezado">
          <h2>{productos.titulo}</h2>
          <p className="kb-bajada">{productos.bajada}</p>
        </div>

        <ul className="kb-items">
          {productos.items.map(({ nombre, momento, img }) => (
            <li key={img}>
              <img src={img} alt="" width="720" height="480" loading="lazy" />
              <h3>{nombre}</h3>
              <p>{momento}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Catalogo() {
  const { catalogo } = useContenido()

  return (
    <section className="kb-section kb-catalogo">
      <div className="kb-container kb-dos">
        <div>
          <h2>{catalogo.titulo}</h2>
          <p className="kb-bajada">{catalogo.bajada}</p>
          <ul className="kb-puntos">
            {catalogo.puntos.map((punto) => (
              <li key={punto}><Leaf size={17} strokeWidth={1.6} aria-hidden="true" /> {punto}</li>
            ))}
          </ul>
        </div>
        <img className="kb-captura" src={catalogo.img} alt={catalogo.alt} width="1600" height="1000" loading="lazy" />
      </div>
    </section>
  )
}

/** Acá la página vuelve al verde oscuro de Margon y enlaza con el cierre */
function Ficha() {
  const { ficha } = useContenido()

  return (
    <section className="kb-section kb-ficha">
      <div className="kb-container">
        <h2>{ficha.titulo}</h2>
        <img className="kb-captura" src={ficha.img} alt={ficha.alt} width="1600" height="1000" loading="lazy" />
        <ul className="kb-detalles">
          {ficha.puntos.map(({ titulo, texto }) => (
            <li key={titulo}>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
