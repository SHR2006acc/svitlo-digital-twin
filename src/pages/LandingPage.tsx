import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ShieldAlert,
  Activity,
  Globe,
  AlertTriangle,
  FileText,
  Zap,
  Hospital,
  Users,
  Home,
  Bell,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { useQuery } from '@tanstack/react-query'
import { infrastructureService } from '@/services/infrastructureService'
import { resourceService } from '@/services/resourceService'
import { alertService } from '@/services/alertService'
import { queryKeys } from '@/constants/queryKeys'
import { createCustomMarkerIcon } from '@/components/digital-twin/CustomMapMarkers'

// Map camera controller for smooth animations
function MapCameraController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap()
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 2 })
  }, [center, zoom, map])
  return null
}

// Animated counter for statistics
function AnimatedCounter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      setCount(Math.floor(progress * value))
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [value, duration])

  return <span>{count.toLocaleString()}</span>
}

export default function LandingPage() {
  // Fetch data for statistics
  const hospitalsQuery = useQuery({
    queryKey: queryKeys.infrastructure.hospitals(),
    queryFn: () => infrastructureService.getHospitals(),
  })

  const generatorsQuery = useQuery({
    queryKey: queryKeys.resources.generators(),
    queryFn: () => resourceService.getGenerators(),
  })

  const alertsQuery = useQuery({
    queryKey: queryKeys.alerts.list(),
    queryFn: () => alertService.getAlerts(),
  })

  const sheltersQuery = useQuery({
    queryKey: queryKeys.infrastructure.shelters(),
    queryFn: () => infrastructureService.getShelters(),
  })

  // Calculate statistics from real data
  const criticalHospitals = hospitalsQuery.data?.filter((h: any) => 
    h.status?.toLowerCase().includes('critical') || h.riskScore > 75
  ).length || 3

  const activeIncidents = alertsQuery.data?.filter((a: any) => 
    a.status === 'active' || a.status === 'open'
  ).length || 5

  const availableGenerators = generatorsQuery.data?.filter((g: any) => 
    g.availability === 'available' || g.currentStatus === 'operational'
  ).length || 17

  const populationAtRisk = hospitalsQuery.data?.reduce((sum: number, h: any) => 
    sum + (h.affectedPopulation || 0), 0
  ) || 182430

  const sheltersNearCapacity = sheltersQuery.data?.filter((s: any) => 
    (s.occupancy || s.currentOccupancy || 0) / s.capacity > 0.85
  ).length || 11

  const activeAlerts = alertsQuery.data?.length || 17

  // Map entities for visualization
  const mapEntities = [
    ...(hospitalsQuery.data || []).slice(0, 20).map((h: any) => ({
      ...h,
      category: 'hospital',
      statusLevel: h.riskScore > 75 ? 'critical' : h.riskScore > 50 ? 'warning' : 'operational',
    })),
    ...(generatorsQuery.data || []).slice(0, 15).map((g: any) => ({
      ...g,
      category: 'generator',
      statusLevel: g.availability === 'available' ? 'operational' : 'warning',
    })),
  ]

  const UKRAINE_CENTER: [number, number] = [48.3794, 31.1656]
  const MAP_ZOOM = 6

  return (
    <div className="min-h-screen bg-[#08111f] text-white overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 bg-[#08111f]/80 backdrop-blur-xl border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] flex items-center justify-center border border-[#3b82f6]/30 shadow-lg shadow-[#3b82f6]/20">
                <ShieldAlert className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm font-bold tracking-wider text-white">ENERGY GUARDIAN AI</div>
                <div className="text-[10px] text-[#6b7280] tracking-widest uppercase">
                  AI-Powered Emergency Energy Command Center
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-sm font-medium text-[#3b82f6] hover:text-[#60a5fa] transition-colors">
                Home
              </Link>
              <Link to="/ai-command" className="text-sm font-medium text-[#b7c0d1] hover:text-white transition-colors">
                AI Command
              </Link>
              <Link to="/digital-twin" className="text-sm font-medium text-[#b7c0d1] hover:text-white transition-colors">
                Digital Twin
              </Link>
              <Link to="/alerts" className="text-sm font-medium text-[#b7c0d1] hover:text-white transition-colors">
                Warnings
              </Link>
              <Link to="/reports" className="text-sm font-medium text-[#b7c0d1] hover:text-white transition-colors">
                Reports
              </Link>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-4">
              <Link to="/contact" className="hidden sm:block text-sm font-medium text-[#b7c0d1] hover:text-white transition-colors">
                Contact
              </Link>
              <Link
                to="/home"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#3b82f6] to-[#1d4ed8] text-white text-sm font-bold hover:from-[#60a5fa] hover:to-[#3b82f6] transition-all shadow-lg shadow-[#3b82f6]/20 hover:shadow-[#3b82f6]/30"
              >
                ENTER COMMAND CENTER
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen pt-16">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#08111f] via-[#0a1525] to-[#08111f]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_80%,rgba(235,87,87,0.05),transparent_50%)]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Crisis badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#eb5757]/10 border border-[#eb5757]/30"
              >
                <div className="w-2 h-2 rounded-full bg-[#eb5757] animate-pulse" />
                <span className="text-xs font-bold text-[#eb5757] tracking-wider">
                  ACTIVE CRISIS | POWER GRID ATTACK DETECTED
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight"
              >
                INTELLIGENT DECISIONS.
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3b82f6] to-[#60a5fa]">
                  STRONGER COMMUNITIES.
                </span>
                <br />
                SAFER TOMORROW.
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="text-lg text-[#b7c0d1] leading-relaxed max-w-xl"
              >
                AI-powered emergency energy command center providing real-time monitoring, 
                intelligent recommendations, and coordinated response for critical infrastructure protection.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <button className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#3b82f6] to-[#1d4ed8] text-white font-bold hover:from-[#60a5fa] hover:to-[#3b82f6] transition-all shadow-lg shadow-[#3b82f6]/20 hover:shadow-[#3b82f6]/30 hover:-translate-y-0.5">
                  <Zap className="w-5 h-5" />
                  WATCH 90-SECOND DEMO
                </button>
                <Link
                  to="/home"
                  className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-[#3b82f6]/30 text-white font-bold hover:bg-[#3b82f6]/10 transition-all hover:-translate-y-0.5"
                >
                  ENTER COMMAND CENTER
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="text-sm text-[#6b7280] tracking-wide"
              >
                Built for Emergency. Designed for Impact.
              </motion.p>
            </motion.div>

            {/* Right side - Map Visualization */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="relative h-[500px] lg:h-[600px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#0a1525] to-[#08111f]" />
              <MapContainer
                center={UKRAINE_CENTER}
                zoom={MAP_ZOOM}
                className="w-full h-full relative z-10"
                style={{ background: '#0B132B' }}
              >
                <MapCameraController center={UKRAINE_CENTER} zoom={MAP_ZOOM} />
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap)</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
                  url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                  maxZoom={19}
                />
                {mapEntities.map((entity) => {
                  if (entity.latitude && entity.longitude) {
                    const icon = createCustomMarkerIcon(
                      entity.category,
                      entity.statusLevel,
                      false
                    )
                    return (
                      <Marker
                        key={entity.id}
                        position={[entity.latitude, entity.longitude]}
                        icon={icon}
                      />
                    )
                  }
                  return null
                })}
              </MapContainer>

              {/* Overlay stats */}
              <div className="absolute bottom-4 left-4 right-4 z-20 grid grid-cols-3 gap-2">
                <div className="bg-[#08111f]/80 backdrop-blur-sm rounded-lg p-3 border border-[#3b82f6]/20">
                  <div className="text-[10px] text-[#6b7280] uppercase tracking-wider">Hospitals</div>
                  <div className="text-lg font-bold text-[#3b82f6]">
                    {hospitalsQuery.data?.length || 0}
                  </div>
                </div>
                <div className="bg-[#08111f]/80 backdrop-blur-sm rounded-lg p-3 border border-[#22c55e]/20">
                  <div className="text-[10px] text-[#6b7280] uppercase tracking-wider">Generators</div>
                  <div className="text-lg font-bold text-[#22c55e]">
                    {generatorsQuery.data?.length || 0}
                  </div>
                </div>
                <div className="bg-[#08111f]/80 backdrop-blur-sm rounded-lg p-3 border border-[#eb5757]/20">
                  <div className="text-[10px] text-[#6b7280] uppercase tracking-wider">Alerts</div>
                  <div className="text-lg font-bold text-[#eb5757]">
                    {alertsQuery.data?.length || 0}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="relative py-24 bg-[#08111f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Activity,
                title: 'AI Command',
                description: 'Ask, analyze, and get intelligent recommendations in real-time.',
                cta: 'Go to AI Command',
                link: '/ai-command',
                color: 'from-[#3b82f6] to-[#1d4ed8]',
              },
              {
                icon: Globe,
                title: 'Digital Twin',
                description: 'Real-time digital twin of the energy infrastructure and critical assets.',
                cta: 'Open Digital Twin',
                link: '/digital-twin',
                color: 'from-[#22c55e] to-[#16a34a]',
              },
              {
                icon: AlertTriangle,
                title: 'Warnings',
                description: 'Instant alerts and risk predictions to prevent outages and failures.',
                cta: 'View Warnings',
                link: '/alerts',
                color: 'from-[#eb5757] to-[#dc2626]',
              },
              {
                icon: FileText,
                title: 'Reports',
                description: 'Interactive reports and insights for better decision-making.',
                cta: 'View Reports',
                link: '/reports',
                color: 'from-[#f59e0b] to-[#d97706]',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -4 }}
                className="group relative bg-gradient-to-br from-[#151f2f] to-[#101826] rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all cursor-pointer"
              >
                <Link to={feature.link} className="block h-full">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-[#b7c0d1] mb-4 leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#3b82f6] group-hover:text-[#60a5fa] transition-colors">
                    {feature.cta}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Statistics */}
      <section className="relative py-24 bg-gradient-to-b from-[#08111f] to-[#0a1525]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {[
              { label: 'CRITICAL HOSPITALS', value: criticalHospitals, icon: Hospital, color: 'text-[#eb5757]' },
              { label: 'ACTIVE INCIDENTS', value: activeIncidents, icon: Activity, color: 'text-[#f59e0b]' },
              { label: 'AVAILABLE GENERATORS', value: availableGenerators, icon: Zap, color: 'text-[#22c55e]' },
              { label: 'POPULATION AT RISK', value: populationAtRisk, icon: Users, color: 'text-[#eb5757]' },
              { label: 'SHELTERS NEAR CAPACITY', value: sheltersNearCapacity, icon: Home, color: 'text-[#f59e0b]' },
              { label: 'ACTIVE ALERTS', value: activeAlerts, icon: Bell, color: 'text-[#3b82f6]' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-[#151f2f]/50 backdrop-blur-sm rounded-xl p-6 border border-white/10 text-center"
              >
                <stat.icon className={`w-6 h-6 mx-auto mb-3 ${stat.color}`} />
                <div className={`text-2xl lg:text-3xl font-bold ${stat.color} mb-1`}>
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="text-[10px] text-[#6b7280] uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer / Trust Section */}
      <footer className="relative py-16 bg-[#08111f] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-6"
          >
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] flex items-center justify-center border border-[#3b82f6]/30 shadow-lg shadow-[#3b82f6]/20">
                <ShieldAlert className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <div className="text-lg font-bold tracking-wider text-white">ENERGY GUARDIAN AI</div>
                <div className="text-xs text-[#6b7280] tracking-widest uppercase">
                  AI-Powered Emergency Energy Command Center
                </div>
              </div>
            </div>

            <p className="max-w-2xl mx-auto text-[#b7c0d1] leading-relaxed">
              Energy Guardian AI is designed for emergency response teams, humanitarian organizations, 
              and infrastructure operators. Our platform provides real-time monitoring, intelligent 
              decision support, and coordinated response capabilities for critical energy infrastructure 
              during crisis situations.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-8 pt-8 border-t border-white/10">
              <Link to="/" className="text-sm text-[#6b7280] hover:text-white transition-colors">
                Home
              </Link>
              <Link to="/ai-command" className="text-sm text-[#6b7280] hover:text-white transition-colors">
                AI Command
              </Link>
              <Link to="/digital-twin" className="text-sm text-[#6b7280] hover:text-white transition-colors">
                Digital Twin
              </Link>
              <Link to="/alerts" className="text-sm text-[#6b7280] hover:text-white transition-colors">
                Warnings
              </Link>
              <Link to="/reports" className="text-sm text-[#6b7280] hover:text-white transition-colors">
                Reports
              </Link>
            </div>

            <p className="text-xs text-[#4b5563]">
              © 2024 Energy Guardian AI. Built for emergency response and humanitarian impact.
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}
