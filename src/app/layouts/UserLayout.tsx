import { Outlet, Link, useLocation, useNavigate } from 'react-router'
import { Sprout, LayoutDashboard, FileText, LogOut, Menu, X, Camera } from 'lucide-react'
import { useMemo, useState } from 'react'
import { clearRole, getCurrentUserEmail, getCurrentUserName } from '../lib/auth'

export function UserLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const currentUserEmail = useMemo(() => getCurrentUserEmail(), [])
  const currentUserName = useMemo(() => getCurrentUserName(), [])

  const navigation = [
    { name: 'Dashboard', href: '/usuario', icon: LayoutDashboard },
    { name: 'Meus pedidos', href: '/usuario', icon: FileText },
    { name: 'Registrar ação', href: '/usuario/registro', icon: Camera },
  ]

  const logout = () => {
    clearRole()
    navigate('/acesso')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-30">
        <div className="flex items-center justify-between px-4 h-16">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="lg:hidden p-2 text-gray-600 hover:text-emerald-600">
              {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <div className="font-bold text-gray-900">Árvore Generosa</div>
                <div className="text-xs text-gray-600">Área do Solicitante</div>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-semibold text-gray-900">{currentUserName}</div>
              <div className="text-xs text-gray-600">{currentUserEmail}</div>
            </div>
            <button onClick={logout} className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-emerald-600 transition-colors">
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>
      </div>

      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-20 lg:hidden" onClick={() => setIsSidebarOpen(false)}>
          <div className="fixed left-0 top-16 bottom-0 w-64 bg-white shadow-xl" onClick={e => e.stopPropagation()}>
            <nav className="p-4 space-y-2">
              {navigation.map(item => {
                const Icon = item.icon
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${isActive ? 'bg-emerald-600 text-white' : 'text-gray-700 hover:bg-emerald-50 hover:text-emerald-600'}`}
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

      <div className="hidden lg:block fixed left-0 top-16 bottom-0 w-64 bg-white border-r border-gray-200 z-20">
        <nav className="p-4 space-y-2">
          {navigation.map(item => {
            const Icon = item.icon
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${isActive ? 'bg-emerald-600 text-white' : 'text-gray-700 hover:bg-emerald-50 hover:text-emerald-600'}`}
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

