'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { Eye, EyeOff, Zap, TrendingUp, Target, BarChart3 } from 'lucide-react'

export default function LoginPage() {
  const { login } = useAuth()
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const result = await login(email, password)
    setLoading(false)
    if (result.error) {
      setError(result.error)
    } else {
      const stored = localStorage.getItem('agencyos_user')
      const user = stored ? JSON.parse(stored) : null
      router.replace(user?.role === 'founder' ? '/dashboard' : '/leads')
    }
  }

  const quickLogin = async (role: 'founder' | 'team') => {
    const email = role === 'founder' ? 'founder@agencyos.com' : 'team@agencyos.com'
    setEmail(email)
    setPassword('demo123')
    const result = await login(email, 'demo123')
    if (!result.error) {
      router.replace(role === 'founder' ? '/dashboard' : '/leads')
    }
  }

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#0a0e1a' }}>
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12"
        style={{ background: 'linear-gradient(135deg, #0f1629 0%, #151e38 50%, #0f1629 100%)' }}>
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #5c7cfa, #4263eb)' }}>
            <Zap className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">Agency OS</span>
        </div>

        {/* Feature highlights */}
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-white leading-tight mb-4">
              Finally know where your{' '}
              <span className="gradient-text">best clients come from.</span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              Track ROI, niche profitability, and lead sources in one unified dashboard built for agency founders.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { icon: Target, label: 'Lead Source Tracker', desc: 'Tag every deal to its acquisition channel' },
              { icon: TrendingUp, label: 'Revenue vs Spend', desc: 'Real ROI after team costs and ad spend' },
              { icon: BarChart3, label: 'Niche Ranking', desc: 'Know which niche generates the most profit' },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-start gap-4 p-4 rounded-xl glass">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(92, 124, 250, 0.15)' }}>
                  <Icon className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{label}</div>
                  <div className="text-gray-400 text-xs mt-0.5">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-gray-600 text-sm">
          Agency OS Prototype v1.0 · Built for agency founders
        </div>
      </div>

      {/* Right panel — login form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #5c7cfa, #4263eb)' }}>
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">Agency OS</span>
          </div>

          <div className="glass rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-2">Welcome back</h2>
            <p className="text-gray-400 text-sm mb-8">Sign in to your Agency OS dashboard</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
                <input
                  type="email"
                  className="input-field"
                  placeholder="you@agencyos.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  id="login-email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'}
                    className="input-field pr-10"
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    id="login-password"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 transition-colors"
                    onClick={() => setShowPw(!showPw)}
                  >
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: 'linear-gradient(135deg, #5c7cfa, #4263eb)' }}
                id="login-submit"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Signing in...
                  </span>
                ) : 'Sign In'}
              </button>
            </form>

            {/* Demo quick logins */}
            <div className="mt-6 pt-6 border-t border-gray-700/50">
              <p className="text-gray-500 text-xs text-center mb-3">Quick demo access</p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => quickLogin('founder')}
                  className="p-3 rounded-xl text-center transition-all hover:border-indigo-500/50"
                  style={{ background: 'rgba(92, 124, 250, 0.1)', border: '1px solid rgba(92, 124, 250, 0.2)' }}
                  id="demo-founder-login"
                >
                  <div className="text-indigo-400 font-semibold text-sm">Founder</div>
                  <div className="text-gray-500 text-xs mt-0.5">Full access</div>
                </button>
                <button
                  onClick={() => quickLogin('team')}
                  className="p-3 rounded-xl text-center transition-all hover:border-purple-500/50"
                  style={{ background: 'rgba(139, 92, 246, 0.1)', border: '1px solid rgba(139, 92, 246, 0.2)' }}
                  id="demo-team-login"
                >
                  <div className="text-purple-400 font-semibold text-sm">Team Member</div>
                  <div className="text-gray-500 text-xs mt-0.5">Input only</div>
                </button>
              </div>
              <p className="text-gray-600 text-xs text-center mt-3">Password: demo123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
