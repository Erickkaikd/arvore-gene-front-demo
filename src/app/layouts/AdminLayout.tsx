import { Outlet, Link, useLocation, useNavigate } from 'react-router'
import { Shield, LayoutDashboard, FileText, Image, LogOut, Menu, X, Bell } from 'lucide-react'
import { useState } from 'react'
import { clearRole } from '../lib/auth'

export function AdminLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const navigation = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Solicitações', href: '/admin/solicitacoes', icon: FileText },
    { name: 'Publicações', href: '/admin/publicacoes', icon: Image },
  ]

  const logout = () => {
    clearRole()
    navigate('/acesso')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gray-900 text-white border-b border-gray-800 fixed top-0 left-0 right-0 z-30">
        <div className="flex items-center justify-between px-4 h-16">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="lg:hidden p-2 text-gray-300 hover:text-white">
              {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <Link to="/admin" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <div className="font-bold">Árvore Generosa</div>
                <div className="text-xs text-gray-400">Painel Administrativo</div>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-300 hover:text-white">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            <div className="hidden sm:block text-right">
              <div className="text-sm font-semibold">Acesso genérico</div>
              <div className="text-xs text-gray-400">admin@demo.com</div>
            </div>

            <button onClick={logout} className="flex items-center gap-2 px-4 py-2 text-gray-300 hover:text-white transition-colors">
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>
      </div>

      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-20 lg:hidden" onClick={() => setIsSidebarOpen(false)}>
          <div className="fixed left-0 top-16 bottom-0 w-64 bg-gray-900 shadow-xl" onClick={e => e.stopPropagation()}>
            <nav className="p-4 space-y-2">
              {navigation.map(item => {
                const Icon = item.icon
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${isActive ? 'bg-emerald-600 text-white' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.name}
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
      )}

      <div className="hidden lg:block fixed left-0 top-16 bottom-0 w-64 bg-gray-900 border-r border-gray-800 z-20">
        <nav className="p-4 space-y-2">
          {navigation.map(item => {
            const Icon = item.icon
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${isActive ? 'bg-emerald-600 text-white' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="lg:ml-64 pt-16">
        <Outlet />
      </div>
    </div>
  )
}
