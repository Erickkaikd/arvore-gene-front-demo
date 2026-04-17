import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { motion } from 'motion/react'
import { Mail, Lock, Shield, ArrowRight, Home } from 'lucide-react'
import { toast } from 'sonner'
import { getDemoAdminCredentials, setRole, validateAdminLogin } from '../lib/auth'

export function AdminLogin() {
  const demoAdmin = getDemoAdminCredentials()
  const [email, setEmail] = useState(demoAdmin.email)
  const [password, setPassword] = useState(demoAdmin.password)
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateAdminLogin(email, password)) {
      toast.error('Credenciais de administrador inválidas.')
      return
    }

    setRole('admin')
    toast.success('Login administrativo realizado com sucesso!')
    navigate('/admin')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-emerald-900 to-gray-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center">
              <Shield className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Painel Administrativo</h1>
          <p className="text-emerald-200">Acesso restrito para administradores</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email de Administrador</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Senha</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold transition-all shadow-lg flex items-center justify-center gap-2">
              Acessar Painel
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200 text-center space-y-2">
            <p className="text-sm text-gray-500">Acesso genérico: {demoAdmin.email} / {demoAdmin.password}</p>
            <Link to="/acesso" className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm">
              Ir para Acesso Genérico
            </Link>
          </div>
        </div>

        <Link to="/" className="mt-6 inline-flex items-center gap-2 text-emerald-200 hover:text-white transition-colors mx-auto block text-center">
          <Home className="w-5 h-5" />
          <span>Voltar para a página inicial</span>
        </Link>
      </motion.div>
    </div>

  )
}
