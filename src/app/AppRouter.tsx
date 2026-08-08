import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'

import { RouteFallback } from '@/components/RouteFallback'

const LandingPage = lazy(() => import('@/pages/LandingPage'))
const DashboardFoundationPage = lazy(() => import('@/pages/DashboardFoundationPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

export function AppRouter() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<DashboardFoundationPage />} />
        <Route path="/home" element={<Navigate replace to="/dashboard" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}
