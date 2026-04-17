import { Link } from 'react-router'
import { motion } from 'motion/react'
import { FileText, Clock, CheckCircle, Package, Calendar, MapPin, AlertCircle, ArrowRight, Camera } from 'lucide-react'
import { getCurrentUserEmail, getCurrentUserName } from '../lib/auth'
import { hasPendingOrApprovedPublication, isPublicationEligible, listRequestsByUser, statusLabel } from '../lib/dataStore'

function getStatusColor(status: string) {
  switch (status) {
    case 'aprovado':
      return 'bg-green-100 text-green-800'
    case 'em-analise':
      return 'bg-yellow-100 text-yellow-800'
    case 'entregue':
      return 'bg-blue-100 text-blue-800'
    case 'concluido':
      return 'bg-emerald-100 text-emerald-800'
    case 'reprovado':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

function getStatusIcon(status: string) {
  switch (status) {
    case 'aprovado':
      return CheckCircle
    case 'em-analise':
      return Clock
    case 'entregue':
      return Package
    default:
      return AlertCircle
  }
}

export function UserDashboard() {
  const currentEmail = getCurrentUserEmail()
  const currentName = getCurrentUserName()
  const requests = listRequestsByUser(currentEmail)

  const total = requests.length
  const emAnalise = requests.filter(item => item.status === 'em-analise').length
  const aprovados = requests.filter(item => item.status === 'aprovado').length
  const mudasSolicitadas = requests.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bem-vindo, {currentName}!</h1>
          <p className="text-gray-600">Acompanhe aqui o status das suas solicitações de mudas.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card icon={FileText} value={String(total)} label="Total de pedidos" />
          <Card icon={Clock} value={String(emAnalise)} label="Em análise" />
          <Card icon={CheckCircle} value={String(aprovados)} label="Aprovados" />
          <Card icon={Package} value={String(mudasSolicitadas)} label="Mudas solicitadas" />
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900">Minhas solicitações</h2>
          </div>

          <div className="divide-y divide-gray-100">
            {requests.map((request, index) => {
              const StatusIcon = getStatusIcon(request.status)
              const canRegisterAction = isPublicationEligible(request.status) && !hasPendingOrApprovedPublication(request.id, currentEmail)

              return (
                <motion.div
                  key={request.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="text-lg font-semibold text-gray-900">{request.institution}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(request.status)} flex items-center gap-1`}>
                          <StatusIcon className="w-3 h-3" />
                          {statusLabel(request.status)}
                        </span>
                        {canRegisterAction && (
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                            Pode enviar registro
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 mb-3">{request.actionPurpose}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                          <Package className="w-4 h-4" />
                          <span>{request.quantity} mudas</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>Solicitado em {request.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{request.plantingLocation}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 flex-wrap">
                      <Link
                        to={`/usuario/pedido/${request.id}`}
                        className="flex items-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold transition-all"
                      >
                        Ver detalhes
                        <ArrowRight className="w-5 h-5" />
                      </Link>

                      {canRegisterAction && (
                        <Link
                          to={`/usuario/registro/${request.id}`}
                          className="flex items-center gap-2 px-5 py-3 border border-emerald-300 text-emerald-700 hover:bg-emerald-50 rounded-xl font-semibold transition-all"
                        >
                          <Camera className="w-5 h-5" />
                          Enviar registro
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

type CardProps = {
  icon: React.ComponentType<{ className?: string }>
  value: string
  label: string
}

function Card({ icon: Icon, value, label }: CardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
          <Icon className="w-6 h-6 text-emerald-600" />
        </div>
        <div>
          <div className="text-2xl font-bold text-gray-900">{value}</div>
          <div className="text-sm text-gray-600">{label}</div>
        </div>
      </div>
    </div>
  )
}

