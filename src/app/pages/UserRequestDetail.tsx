import { useMemo } from 'react'
import { useParams, Link } from 'react-router'
import { motion } from 'motion/react'
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  Package,
  Calendar,
  User,
  Building,
  FileText,
  Mail,
  Phone,
} from 'lucide-react'
import { getCurrentUserEmail } from '../lib/auth'
import { getRequestByIdForUser, getRequestTimeline, statusLabel } from '../lib/dataStore'

function statusPillClass(status: string) {
  switch (status) {
    case 'aprovado':
      return 'bg-green-100 text-green-800'
    case 'entregue':
      return 'bg-blue-100 text-blue-800'
    case 'concluido':
      return 'bg-emerald-100 text-emerald-800'
    case 'reprovado':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-yellow-100 text-yellow-800'
  }
}

export function UserRequestDetail() {
  const { id } = useParams()
  const requestId = Number(id)
  const email = getCurrentUserEmail()
  const request = useMemo(() => getRequestByIdForUser(requestId, email), [requestId, email])

  if (!request) {
    return (
      <div className="p-8">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl border border-gray-200 p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Pedido não encontrado</h1>
          <Link to="/usuario" className="text-emerald-700 hover:text-emerald-800 font-semibold">
            Voltar para dashboard
          </Link>
        </div>
      </div>
    )
  }

  const timeline = getRequestTimeline(request)

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-5xl mx-auto">
        <Link to="/usuario" className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 mb-6 font-medium">
          <ArrowLeft className="w-5 h-5" />
          Voltar para dashboard
        </Link>

        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{request.institution}</h1>
              <p className="text-gray-600">{request.actionPurpose}</p>
            </div>
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold self-start ${statusPillClass(request.status)}`}>
              <CheckCircle className="w-5 h-5" />
              {statusLabel(request.status)}
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <Info icon={Package} label="Quantidade" value={`${request.quantity} mudas`} />
            <Info icon={Calendar} label="Solicitado em" value={request.date} />
            <Info icon={Calendar} label="Previsto para" value={new Date(request.estimatedDate).toLocaleDateString('pt-BR')} />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Status do pedido</h2>
            <div className="space-y-4">
              {timeline.map((item, index) => (
                <motion.div
                  key={`${item.status}-${index}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="flex items-start gap-3"
                >
                  <div className={`mt-0.5 w-7 h-7 rounded-full flex items-center justify-center ${item.completed ? 'bg-emerald-600' : 'bg-gray-300'}`}>
                    {item.completed ? <CheckCircle className="w-4 h-4 text-white" /> : <Clock className="w-4 h-4 text-white" />}
                  </div>
                  <div>
                    <div className={`font-semibold ${item.completed ? 'text-gray-900' : 'text-gray-500'}`}>{item.statusLabel}</div>
                    {item.date && <div className="text-sm text-gray-500">{new Date(item.date).toLocaleString('pt-BR')}</div>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8 space-y-5">
            <h2 className="text-xl font-bold text-gray-900">Dados do responsável</h2>
            <Detail icon={User} label="Nome" value={request.fullName} />
            <Detail icon={Mail} label="Email" value={request.email} />
            <Detail icon={Phone} label="Telefone" value={request.phone} />
            <Detail icon={Building} label="Instituição" value={request.institution} />
          </div>
        </div>

        <div className="mt-6 bg-white rounded-2xl shadow-md border border-gray-100 p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3 inline-flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-600" />
            Descrição da ação
          </h2>
          <p className="text-gray-700 leading-relaxed">{request.actionDescription}</p>
        </div>
      </div>
    </div>
  )
}

type InfoProps = {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}

function Info({ icon: Icon, label, value }: InfoProps) {
  return (
    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
      <Icon className="w-5 h-5 text-emerald-600" />
      <div>
        <div className="text-sm text-gray-600">{label}</div>
        <div className="font-semibold text-gray-900">{value}</div>
      </div>
    </div>
  )
}

type DetailProps = {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}

function Detail({ icon: Icon, label, value }: DetailProps) {
  return (
    <div>
      <label className="text-sm font-semibold text-gray-700 flex items-center gap-2 mb-1">
        <Icon className="w-4 h-4" />
        {label}
      </label>
      <p className="text-gray-700">{value}</p>
    </div>
  )
}

