import { useEffect } from 'react'
import { ArrowLeft, Lock } from 'lucide-react'
import Logo from '../Logo'
import LanguageToggle from '../LanguageToggle'
import CierreMargon from '../CierreMargon'
import Puerto from './Puerto'
import { useDynamicFavicon } from '../../hooks/useDynamicFavicon'
import { useI18n, useContenidoDe } from '../../i18n'
import { getContenido } from './contenido'

const colores = ['verde', 'hueso', 'ocre', 'oxido']

/** Caso de estudio Sistema de aduanas (confidencial: ver contenido.js) */
export default function AduanasCase() {
  const { t } = useI18n()
  const { hero, partes, reserva } = useContenidoDe(getContenido)

  useDynamicFavicon('/logo2.png')
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="ad">
      <header className="ad-topbar">
        <div className="ad-container ad-topbar-inner">
          <a href="/" className="flex items-center">
            <Logo src="/logo.png" alt="MarGon Software" className="h-9 w-auto" />
          </a>
          <div className="flex items-center gap-4">
            <LanguageToggle size="sm" />
            <a href="/#proyectos" className="ad-volver">
              <ArrowLeft size={15} /> {t('caso.volverProyectos')}
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="ad-hero">
          <div className="ad-container ad-hero-texto">
            <h1>{hero.titulo}</h1>
            <p>{hero.bajada}</p>
          </div>
          <Puerto alt={hero.alt} />
        </section>

        <section className="ad-partes ad-container">
          <div className="ad-encabezado">
            <h2>{partes.titulo}</h2>
            <p>{partes.bajada}</p>
          </div>
          <ul className="ad-pila">
            {partes.items.map(({ titulo, texto }, i) => (
              <li key={titulo} className={`ad-contenedor ad-c-${colores[i]}`}>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="ad-reserva ad-container">
          <Lock size={30} strokeWidth={1.7} aria-hidden="true" />
          <h2>{reserva.titulo}</h2>
          <p>{reserva.texto}</p>
        </section>

        <CierreMargon />
      </main>
    </div>
  )
}
