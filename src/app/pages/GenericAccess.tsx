import { Link, useNavigate } from 'react-router'
import { Shield, UserRound, ArrowRight, Sprout, ArrowLeft } from 'lucide-react'
import { getAllDemoUserCredentials, setCurrentUserEmail, setRole } from '../lib/auth'

export function GenericAccess() {
  const navigate = useNavigate()
  const demoUsers = getAllDemoUserCredentials()

  const accessAsUser = () => {
    setCurrentUserEmail(demoUsers[0].email)
    setRole('user')
    navigate('/usuario')
  }

  const accessAsExample2 = () => {
    setCurrentUserEmail('exemplo2@demo.com')
    setRole('user')
    navigate('/usuario')
  }

  const accessAsAdmin = () => {
    setRole('admin')
    navigate('/admin')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <Link to="/" className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-800 font-semibold">
            <ArrowLeft className="w-5 h-5" />
            Voltar para página pública
          </Link>
        </div>

        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-600 mb-4">
            <Sprout className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Acesso Genérico</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Escolha abaixo como deseja entrar para testar a área do solicitante e o painel administrativo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <section className="bg-white rounded-3xl shadow-md border border-gray-100 p-8">
            <div className="w-14 h-14 rounded-xl bg-emerald-100 flex items-center justify-center mb-4">
              <UserRound className="w-7 h-7 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Área do Solicitante</h2>
            <p className="text-gray-600 mb-6">
              Acompanhar pedidos, enviar registro com foto e texto, e visualizar o andamento das solicitações.
            </p>
            <button
              onClick={accessAsUser}
              className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold transition-colors"
            >
              Entrar como solicitante
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={accessAsExample2}
              className="mt-3 w-full inline-flex items-center justify-center gap-2 border border-emerald-200 text-emerald-700 hover:bg-emerald-50 py-3 rounded-xl font-semibold transition-colors"
            >
              Entrar como exemplo2
              <ArrowRight className="w-5 h-5" />
            </button>
            <div className="text-sm text-gray-500 mt-4 space-y-1">
              {demoUsers.map(user => (
                <p key={user.email}>
                  {user.name}: <strong>{user.email}</strong> / <strong>{user.password}</strong>
                </p>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-3xl shadow-md border border-gray-100 p-8">
            <div className="w-14 h-14 rounded-xl bg-gray-900 flex items-center justify-center mb-4">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Painel Administrativo</h2>
            <p className="text-gray-600 mb-6">
              Gerenciar solicitações, revisar detalhes e moderar publicações enviadas pelos solicitantes.
            </p>
            <button
              onClick={accessAsAdmin}
              className="w-full inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-xl font-semibold transition-colors"
            >
              Entrar como admin
              <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-sm text-gray-500 mt-4">
              Login genérico: <strong>admin@demo.com</strong> | Senha: <strong>123456</strong>
            </p>
          </section>
        </div>

        <div className="text-center mt-8 text-sm text-gray-600">
          Também disponível via login tradicional:{' '}
          <Link to="/login" className="text-emerald-700 hover:text-emerald-800 font-semibold">
            Solicitante
          </Link>{' '}
          •{' '}
          <Link to="/admin/login" className="text-emerald-700 hover:text-emerald-800 font-semibold">
            Admin
          </Link>
        </div>
      </div>
    </main>
  )
}
