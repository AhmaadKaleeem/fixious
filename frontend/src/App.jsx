import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { LandingPage, SignInPlaceholder } from './features/public-site/PublicSite.jsx'
import PortalPlaceholder from './features/portal/PortalPlaceholder.jsx'

const DesignExploration = lazy(() => import('./features/public-site/DesignExploration.jsx'))

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/design-exploration" element={<Suspense fallback={<p role="status">Loading…</p>}><DesignExploration /></Suspense>} />
        <Route path="/sign-in" element={<SignInPlaceholder />} />
        <Route path="/portal/*" element={<PortalPlaceholder />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
