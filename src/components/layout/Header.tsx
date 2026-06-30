'use client'

import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { useSettings } from '@/context/SettingsContext'
import { Bell, DollarSign } from 'lucide-react'

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': { title: 'Analytics Dashboard', subtitle: 'ROI, Revenue, and Niche insights' },
  '/leads': { title: 'Lead Source Tracker', subtitle: 'Track every deal to its acquisition channel' },
  '/leads/new': { title: 'Add Lead', subtitle: 'Record a new lead or deal' },
  '/matrix': { title: 'Revenue Matrix', subtitle: 'Expense & Revenue tracking' },
  '/matrix/inbound': { title: 'Inbound Matrix', subtitle: 'Meta Ads & Google Ads tracking' },
  '/matrix/outbound': { title: 'Outbound Matrix', subtitle: 'Cold Call, Email & DM tracking' },
  '/settings': { title: 'Settings', subtitle: 'Configure your agency workspace' },
}

export default function Header() {
  const pathname = usePathname()
  const { user } = useAuth()
  const { settings, updateCurrencyDisplay } = useSettings()

  const pageInfo = PAGE_TITLES[pathname] || { title: 'Agency OS', subtitle: '' }
  const currencyOptions: Array<'USD' | 'PKR' | 'Both'> = ['USD', 'PKR', 'Both']

  return (
    <header
      className="flex items-center justify-between px-6 py-4 border-b"
      style={{
        backgroundColor: 'rgba(15, 22, 41, 0.8)',
        backdropFilter: 'blur(12px)',
        borderColor: 'rgba(45, 58, 94, 0.5)',
      }}
    >
      {/* Page title */}
      <div>
        <h1 className="text-white font-bold text-lg leading-tight">{pageInfo.title}</h1>
        {pageInfo.subtitle && (
          <p className="text-gray-500 text-xs mt-0.5">{pageInfo.subtitle}</p>
        )}
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-3">
        {/* Currency toggle */}
        <div
          className="flex items-center gap-1 p-1 rounded-lg"
          style={{ background: 'rgba(21, 30, 56, 0.8)', border: '1px solid rgba(45, 58, 94, 0.6)' }}
        >
          <DollarSign className="w-3.5 h-3.5 text-gray-500 ml-1" />
          {currencyOptions.map(opt => (
            <button
              key={opt}
              onClick={() => updateCurrencyDisplay(opt)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                settings.currencyDisplay === opt
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
              id={`currency-toggle-${opt.toLowerCase()}`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Exchange rate badge */}
        <div
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs"
          style={{ background: 'rgba(21, 30, 56, 0.8)', border: '1px solid rgba(45, 58, 94, 0.6)' }}
        >
          <span className="text-gray-500">1 USD =</span>
          <span className="text-indigo-400 font-semibold">{settings.exchangeRate} PKR</span>
        </div>

        {/* Notification bell */}
        <button
          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
          id="header-notifications"
        >
          <Bell className="w-4 h-4" />
        </button>

        {/* User avatar */}
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs"
          style={{ background: 'linear-gradient(135deg, #5c7cfa, #4263eb)' }}
        >
          {user?.name?.charAt(0)}
        </div>
      </div>
    </header>
  )
}
