'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import {
  LayoutDashboard, Target, DollarSign, Settings, LogOut, Zap, ChevronRight, Users
} from 'lucide-react'
import clsx from 'clsx'

const NAV_ITEMS = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    founderOnly: true,
    description: 'Analytics & ROI',
  },
  {
    label: 'Lead Tracker',
    href: '/leads',
    icon: Target,
    founderOnly: false,
    description: 'Manage leads',
  },
  {
    label: 'Revenue Matrix',
    href: '/matrix',
    icon: DollarSign,
    founderOnly: false,
    description: 'Inbound & Outbound',
  },
  {
    label: 'Team',
    href: '/settings',
    icon: Users,
    founderOnly: true,
    description: 'Manage team',
  },
  {
    label: 'Settings',
    href: '/settings',
    icon: Settings,
    founderOnly: true,
    description: 'Configure',
  },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { user, logout, isFounder } = useAuth()

  const visibleItems = NAV_ITEMS.filter((item, idx, arr) => {
    // Remove duplicate Settings/Team
    if (item.href === '/settings' && item.label === 'Team') return false
    return !item.founderOnly || isFounder
  })

  return (
    <aside
      className="w-64 flex flex-col border-r"
      style={{
        backgroundColor: '#0f1629',
        borderColor: 'rgba(45, 58, 94, 0.5)',
      }}
    >
      {/* Logo */}
      <div className="p-6 border-b" style={{ borderColor: 'rgba(45, 58, 94, 0.5)' }}>
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #5c7cfa, #4263eb)' }}
          >
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-white font-bold text-sm tracking-tight">Agency OS</div>
            <div className="text-gray-500 text-xs">Prototype v1.0</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        <div className="text-gray-600 text-xs font-semibold uppercase tracking-wider mb-3 px-3">
          Main
        </div>
        {visibleItems.map(({ label, href, icon: Icon, description }) => {
          const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href))
          return (
            <Link
              key={href + label}
              href={href}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg group transition-all duration-150',
                active
                  ? 'nav-active'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
              )}
            >
              <Icon className={clsx('w-4 h-4 flex-shrink-0', active ? 'text-indigo-400' : '')} />
              <div className="flex-1 min-w-0">
                <div className={clsx('text-sm font-medium', active ? 'text-indigo-300' : '')}>{label}</div>
                <div className="text-gray-600 text-xs truncate">{description}</div>
              </div>
              {active && <ChevronRight className="w-3 h-3 text-indigo-400 flex-shrink-0" />}
            </Link>
          )
        })}
      </nav>

      {/* User section */}
      <div className="p-4 border-t" style={{ borderColor: 'rgba(45, 58, 94, 0.5)' }}>
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #5c7cfa, #4263eb)' }}
          >
            {user?.name?.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white text-sm font-medium truncate">{user?.name}</div>
            <div className="flex items-center gap-1">
              <span
                className={clsx('badge text-xs', isFounder ? 'badge-blue' : 'badge-purple')}
              >
                {isFounder ? 'Founder' : 'Team Member'}
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all text-sm"
          id="sidebar-logout"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>
    </aside>
  )
}
