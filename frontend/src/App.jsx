import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { LandingPage } from './features/public-site/PublicSite.jsx'
import LoginPage from './features/auth/LoginPage.jsx'
import RegisterPage from './features/auth/RegisterPage.jsx'
import VerifyEmailPage from './features/auth/VerifyEmailPage.jsx'
import ForgotPasswordPage from './features/auth/ForgotPasswordPage.jsx'
import ResetPasswordPage from './features/auth/ResetPasswordPage.jsx'
import PortalPlaceholder from './features/portal/PortalPlaceholder.jsx'

const DesignExploration = lazy(() => import('./features/public-site/DesignExploration.jsx'))

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/design-exploration" element={<Suspense fallback={<p role="status">Loading…</p>}><DesignExploration /></Suspense>} />
        <Route path="/sign-in" element={<LoginPage />} />
        <Route path="/sign-up" element={<RegisterPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/portal/*" element={<PortalPlaceholder />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
