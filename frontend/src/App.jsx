import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import DesignExploration from './features/public-site/DesignExploration.jsx'
import { LandingPage, SignInPlaceholder } from './features/public-site/PublicSite.jsx'
import PortalPlaceholder from './features/portal/PortalPlaceholder.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/design-exploration" element={<DesignExploration />} />
        <Route path="/sign-in" element={<SignInPlaceholder />} />
        <Route path="/portal/*" element={<PortalPlaceholder />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
