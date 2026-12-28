import { useState, useEffect, lazy, Suspense } from 'react'
import { useDynamicFavicon } from './hooks/useDynamicFavicon'
import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import CTA from './components/CTA'
import Footer from './components/Footer'
import BudgetBuilder from './components/BudgetBuilder'
import ProjectDetail from './components/ProjectDetail'
import OrbexCase from './components/orbex/OrbexCase'
import PuntoBellaVistaCase from './components/pbv/PuntoBellaVistaCase'
import ComexTrackerCase from './components/comex/ComexTrackerCase'
import AguilaSoftCase from './components/aguila/AguilaSoftCase'
import GestioCase from './components/gestio/GestioCase'
import BarCase from './components/bar/BarCase'
import MvCase from './components/mv/MvCase'
import GaslasCase from './components/gaslas/GaslasCase'
import KabodhiCase from './components/kabodhi/KabodhiCase'
import MayreaMomoCase from './components/mayrea/MayreaMomoCase'
import SealCase from './components/seal/SealCase'
import InvitacionCase from './components/invitacion/InvitacionCase'
import NuveCase from './components/nuve/NuveCase'
import AdminApp from './admin/AdminApp'
import PortalApp from './portal/PortalApp'
import { LanguageProvider } from './i18n'
import { getPresupuestoConfig, defaultConfig } from './config/presupuestos'

// Sección privada de la casa (Lote 137): se carga aparte para no sumar peso al sitio.
const CasaApp = lazy(() => import('./casa/CasaApp'))
// Panel de la tele del living: idem, aparte.
const TeleApp = lazy(() => import('./tele/TeleApp'))

const path = window.location.pathname
// Plan de la casa de Gonza y Martina: /casa (no se enlaza desde la web pública)
const isCasa = path.startsWith('/casa')
// Fotos y diseño de la tele: /tele (no se enlaza desde la web pública)
const isTele = path.startsWith('/tele')
// Zona interna oculta: /admin (no se enlaza desde la web pública)
const isAdmin = path.startsWith('/admin')
// Portal de clientes: /portal
const isPortal = path.startsWith('/portal')
// Caso de estudio por proyecto: /proyecto/:slug
const projectMatch = path.match(/^\/proyecto\/([^/]+)/)
// Presupuesto interactivo: /presupuesto (genérico) o /p/:slug (por cliente, no listado)
const isPresupuesto = path === '/presupuesto' || path === '/presupuesto/'
const presMatch = path.match(/^\/p\/([^/]+)/)

/**
 * El switch ES/EN solo envuelve al sitio público. El admin, el portal de
 * clientes y los presupuestos son herramientas internas en español.
 */
const publico = (vista) => <LanguageProvider>{vista}</LanguageProvider>

export default function App() {
  if (isAdmin) return <AdminApp />
  if (isPortal) return <PortalApp />
  if (isCasa) return <Suspense fallback={null}><CasaApp /></Suspense>
  if (isTele) return <Suspense fallback={null}><TeleApp /></Suspense>

  if (projectMatch) {
    const slug = decodeURIComponent(projectMatch[1])
    // Casos con página propia; el resto usa la genérica.
    if (slug === 'orbex') return publico(<OrbexCase />)
    if (slug === 'punto-bella-vista') return publico(<PuntoBellaVistaCase />)
    if (slug === 'comextracker') return publico(<ComexTrackerCase />)
    if (slug === 'aguilasoft') return publico(<AguilaSoftCase />)
    if (slug === 'gestio') return publico(<GestioCase />)
    // bar-app y bar-admin eran dos casos: los links viejos siguen andando
    if (['bar', 'bar-app', 'bar-admin'].includes(slug)) return publico(<BarCase />)
    if (slug === 'mv-automotores') return publico(<MvCase />)
    if (slug === 'gaslas') return publico(<GaslasCase />)
    if (slug === 'kabodhi') return publico(<KabodhiCase />)
    if (slug === 'mayrea-momo') return publico(<MayreaMomoCase />)
    if (slug === 'seal' || slug === 'sistema-aduanas') return publico(<SealCase />)
    if (slug === 'tu-invitacion') return publico(<InvitacionCase />)
    if (slug === 'nuve') return publico(<NuveCase />)
    return publico(<ProjectDetail slug={slug} />)
  }

  if (presMatch) return <BudgetBuilder config={getPresupuestoConfig(decodeURIComponent(presMatch[1]))} />
  if (isPresupuesto) return <BudgetBuilder config={defaultConfig} />

  return publico(<LandingApp />)
}

function LandingApp() {
  useDynamicFavicon('/logo2.png')

  const [page, setPage] = useState(window.location.hash)

  useEffect(() => {
    const onHash = () => setPage(window.location.hash)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // if (page === '#presupuesto') {
  //   return <BudgetBuilder />
  // }

  return (
    <div className="relative min-h-screen bg-[#0a0f0d] text-surface-200 font-sans">
      <Background />
      <div className="relative z-10">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <CTA />
      </main>
      <Footer />
      </div>
    </div>
  )
}
