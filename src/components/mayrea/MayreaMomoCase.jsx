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

/** Las dos tiendas, siempre en este orden */
const tiendas = ['mayrea', 'momo']

/** Caso de estudio de Mayrea y Momo Accesorios */
export default function MayreaMomoCase() {
  const { t } = useI18n()

  useDynamicFavicon('/logo2.png')
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="mm">
      <header className="mm-topbar">
        <div className="mm-container mm-topbar-inner">
          <a href="/" className="flex items-center">
            <Logo src="/logo.png" alt="MarGon Software" className="h-9 w-auto" />
          </a>
          <div className="flex items-center gap-4">
            <LanguageToggle size="sm" />
            <a href="/#proyectos" className="mm-volver">
              <ArrowLeft size={15} /> {t('caso.volverProyectos')}
            </a>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <Tiendas />
        <Carrito />
        <CierreMargon />
      </main>
    </div>
  )
}

/** Partido al medio, como la entrada de Mayrea: un lado por tienda */
function Hero() {
  const contenido = useContenido()
  const { hero } = contenido

  return (
    <section className="mm-hero">
      <div className="mm-container mm-hero-copy">
        <h1>{hero.titulo}</h1>
        <p>{hero.bajada}</p>
      </div>

      <div className="mm-mitades">
        {tiendas.map((clave) => {
          const tienda = contenido[clave]
          return (
            <a key={clave} className={`mm-mitad mm-${clave}`} href={tienda.sitio} target="_blank" rel="noreferrer">
              <img className="mm-mitad-fondo" src={tienda.fondo} alt="" />
              <span className="mm-mitad-copy">
                <img src={tienda.logo} alt={tienda.nombre} />
                <strong>{tienda.lema}</strong>
                <span className="mm-btn">{tienda.boton} <ArrowUpRight size={17} /></span>
              </span>
            </a>
          )
        })}
      </div>
    </section>
  )
}

function Tiendas() {
  const contenido = useContenido()

  return tiendas.map((clave) => {
    const tienda = contenido[clave]
    return (
      <section key={clave} className={`mm-tienda mm-${clave}`}>
        <div className="mm-container">
          <div className="mm-encabezado">
            <h2>{tienda.titulo}</h2>
            <p>{tienda.bajada}</p>
          </div>
          <img
            className="mm-captura"
            src={tienda.img}
            alt={tienda.alt}
            width="1600"
            height={clave === 'mayrea' ? 1037 : 1000}
            loading="lazy"
          />
        </div>
      </section>
    )
  })
}

function Carrito() {
  const { carrito } = useContenido()

  return (
    <section className="mm-carrito">
      <div className="mm-container">
        <div className="mm-encabezado">
          <h2>{carrito.titulo}</h2>
          <p>{carrito.bajada}</p>
        </div>

        <div className="mm-carritos">
          <img src={carrito.momo} alt={carrito.altMomo} width="690" height="1350" loading="lazy" />
          <img src={carrito.mayrea} alt={carrito.altMayrea} width="1400" height="801" loading="lazy" />
        </div>
      </div>
    </section>
  )
}
