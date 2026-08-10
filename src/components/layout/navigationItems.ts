import {
  AlertTriangle,
  BarChart3,
  BrainCircuit,
  Compass,
  Cpu,
  FileText,
  Globe,
  Home,
  Settings,
  Zap,
} from 'lucide-react'

export interface NavItem {
  label: string
  path: string
  icon: React.ComponentType<{ className?: string }>
}

export const NAVIGATION_ITEMS: NavItem[] = [
  { label: 'Home', path: '/home', icon: Home },
  { label: 'Digital Twin', path: '/digital-twin', icon: Globe },
  { label: 'AI Command', path: '/ai-command', icon: Cpu },
  { label: 'AI Commander', path: '/ai-commander', icon: BrainCircuit },
  { label: 'Missions', path: '/missions', icon: Compass },
  { label: 'Infrastructure', path: '/infrastructure', icon: Zap },
  { label: 'Analytics', path: '/analytics', icon: BarChart3 },
  { label: 'Reports', path: '/reports', icon: FileText },
  { label: 'Alerts', path: '/alerts', icon: AlertTriangle },
  { label: 'Settings', path: '/settings', icon: Settings },
]
