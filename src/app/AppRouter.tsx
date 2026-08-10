import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'

import { RouteFallback } from '@/components/RouteFallback'

// Landing page — no app shell
const LandingPage = lazy(() => import('@/pages/LandingPage'))

// Operational pages — each uses AppShell internally via FoundationPage
const HomePage = lazy(() => import('@/pages/HomePage'))
const DigitalTwinPage = lazy(() => import('@/pages/DigitalTwinPage'))
const AiCommandPage = lazy(() => import('@/pages/AiCommandPage'))
const AiCommanderPage = lazy(() => import('@/pages/AiCommanderPage'))
const MissionsPage = lazy(() => import('@/pages/MissionsPage'))
const InfrastructurePage = lazy(() => import('@/pages/InfrastructurePage'))
const AnalyticsPage = lazy(() => import('@/pages/AnalyticsPage'))
const ReportsPage = lazy(() => import('@/pages/ReportsPage'))
const AlertsPage = lazy(() => import('@/pages/AlertsPage'))
const SettingsPage = lazy(() => import('@/pages/SettingsPage'))

const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

export function AppRouter() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        {/* ── Landing page — standalone, no app shell ── */}
        <Route path="/" element={<LandingPage />} />

        {/* ── Operational command center routes ── */}
        <Route path="/home" element={<HomePage />} />
        <Route path="/digital-twin" element={<DigitalTwinPage />} />
        <Route path="/ai-command" element={<AiCommandPage />} />
        <Route path="/ai-commander" element={<AiCommanderPage />} />
        <Route path="/missions" element={<MissionsPage />} />
        <Route path="/infrastructure" element={<InfrastructurePage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/alerts" element={<AlertsPage />} />
        <Route path="/settings" element={<SettingsPage />} />

        {/* ── Legacy redirect ── */}
        <Route path="/dashboard" element={<Navigate replace to="/home" />} />

        {/* ── 404 ── */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}
