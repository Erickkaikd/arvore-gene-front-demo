import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { motion } from 'motion/react'
import { Sprout, Mail, Lock, ArrowRight, Home } from 'lucide-react'
import { toast } from 'sonner'
import { getAllDemoUserCredentials, getUserLoginPrefill, setCurrentUserEmail, setRole, validateUserLogin } from '../lib/auth'

export function Login() {
  const prefill = useMemo(() => getUserLoginPrefill(), [])
  const [email, setEmail] = useState(prefill.email)
  const [password, setPassword] = useState(prefill.password)
  const [rememberMe, setRememberMe] = useState(false)
  const navigate = useNavigate()
  const demoUsers = useMemo(() => getAllDemoUserCredentials(), [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateUserLogin(email, password)) {
      toast.error('Email ou senha inválidos. Faça a primeira solicitação para criar seu acesso.')
      return
    }

    setCurrentUserEmail(email)
    setRole('user')
    toast.success('Login realizado com sucesso!')
    navigate('/usuario')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 mb-4">
            <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center">
              <Sprout className="w-8 h-8 text-white" />
            </div>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Área do Solicitante</h1>
          <p className="text-gray-600">Entre para acompanhar suas solicitações</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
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

            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center gap-2 text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={e => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                />
                Lembrar-me
              </label>
              <button
                type="button"
                onClick={() => toast.info('Use o acesso genérico ou faça a primeira solicitação para criar seu acesso.')}
                className="text-emerald-600 hover:text-emerald-700 font-semibold"
              >
                Esqueceu a senha?
              </button>
            </div>

            <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold transition-all shadow-lg flex items-center justify-center gap-2">
              Entrar
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200 text-center space-y-3">
            <div className="text-sm text-gray-500 space-y-1">
              {demoUsers.map(user => (
                <p key={user.email}>
                  {user.name}: <strong>{user.email}</strong> / <strong>{user.password}</strong>
                </p>
              ))}
            </div>
            <Link to="/acesso" className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm">
              Ir para Acesso Genérico
            </Link>
            <div className="pt-3 border-t border-gray-100">
              <p className="text-gray-600 mb-1">Ainda não tem uma conta?</p>
              <Link to="/solicitar" className="text-emerald-700 hover:text-emerald-800 font-bold">
                Fazer primeira solicitação
              </Link>
            </div>
          </div>
        </div>

        <Link to="/" className="mt-6 inline-flex items-center gap-2 text-gray-600 hover:text-emerald-600 transition-colors mx-auto block text-center">
          <Home className="w-5 h-5" />
          <span>Voltar para a página inicial</span>
        </Link>
      </motion.div>
    </div>
  )
}
