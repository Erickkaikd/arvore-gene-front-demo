import { motion } from 'motion/react'
import { Link } from 'react-router'
import { FileText, Clock, CheckCircle, Package, TrendingUp } from 'lucide-react'

export function AdminDashboard() {
  const stats = [
    { label: 'Total de solicitações', value: '248', icon: FileText },
    { label: 'Em análise', value: '23', icon: Clock },
    { label: 'Aprovadas', value: '187', icon: CheckCircle },
    { label: 'Mudas distribuídas', value: '28.450', icon: Package },
  ]

  const recentRequests = [
    { id: 248, institution: 'Escola Municipal Jardim Primavera', quantity: 150, status: 'Pendente' },
    { id: 247, institution: 'ONG Verde Vida', quantity: 200, status: 'Em análise' },
    { id: 246, institution: 'Empresa EcoTech Solutions', quantity: 100, status: 'Aprovado' },
  ]

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Administrativo</h1>
          <p className="text-gray-600">Visão geral das solicitações e do impacto do projeto.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="bg-white rounded-2xl p-6 shadow-md border border-gray-100"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-emerald-700" />
                  </div>
                  <span className="text-xs font-semibold text-green-600 inline-flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    +12%
                  </span>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            )
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Solicitações recentes</h2>
            <Link to="/admin/solicitacoes" className="text-emerald-700 hover:text-emerald-800 font-semibold text-sm">
              Ver todas
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {recentRequests.map((request, index) => (
              <motion.div
                key={request.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
                className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <div className="font-semibold text-gray-900 mb-1">#{request.id} · {request.institution}</div>
                  <div className="text-sm text-gray-600">{request.quantity} mudas · {request.status}</div>
                </div>
                <Link
                  to={`/admin/solicitacao/${request.id}`}
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm"
                >
                  Ver detalhes
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
