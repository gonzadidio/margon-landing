import { ArrowRight } from 'lucide-react'
import { useI18n } from '../i18n'

/**
 * Cierre de las páginas de caso, siempre con la identidad de Margon. Es el
 * mismo en todas: cada caso tiene su estilo propio, y el pie los une.
 */
export default function CierreMargon() {
  const { t } = useI18n()

  return (
    <section className="cs-cierre">
      <div className="cs-cierre-patron" aria-hidden="true" />
      <div className="cs-container cs-cierre-content">
        <h2>
          {t('caso.cierre.tituloAntes')} <span className="gradient-text">{t('caso.cierre.tituloResaltado')}</span>{' '}
          {t('caso.cierre.tituloDespues')}<br />{t('caso.cierre.tituloLinea2')}
        </h2>
        <p>{t('caso.cierre.bajada')}</p>
        <div className="cs-cierre-botones">
          <a href="/#contacto" className="cs-btn cs-btn-primario">
            {t('caso.cierre.boton')} <ArrowRight size={15} />
          </a>
          <a href="/#proyectos" className="cs-btn cs-btn-outline">{t('caso.cierre.verOtros')}</a>
        </div>
      </div>
    </section>
  )
}
