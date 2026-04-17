import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import { Search, Filter, Eye, CheckCircle, XCircle } from 'lucide-react'
import { toast } from 'sonner'
import { listAllRequests, statusLabel, updateRequestStatus } from '../lib/dataStore'

function getStatusColor(status: string) {
  switch (status) {
    case 'aprovado':
      return 'bg-green-100 text-green-800'
    case 'em-analise':
      return 'bg-yellow-100 text-yellow-800'
    case 'pendente':
    case 'recebida':
      return 'bg-orange-100 text-orange-800'
    case 'reprovado':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export function AdminRequests() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [refreshTick, setRefreshTick] = useState(0)

  const requests = useMemo(() => listAllRequests(), [refreshTick])

  const filteredRequests = requests.filter(request => {
    const matchesSearch =
      request.institution.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.id.toString().includes(searchTerm)

    const matchesStatus = statusFilter === 'all' || request.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const quickUpdate = (requestId: number, nextStatus: 'aprovado' | 'reprovado') => {
    const updated = updateRequestStatus(requestId, nextStatus, 'Admin')
    if (!updated) {
      toast.error('Não foi possível atualizar o status.')
      return
    }
    toast.success(`Solicitação #${requestId} atualizada para ${statusLabel(nextStatus)}.`)
    setRefreshTick(prev => prev + 1)
  }

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestão de Solicitações</h1>
          <p className="text-gray-600">Gerencie e acompanhe todas as solicitações de mudas.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 mb-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
                placeholder="Buscar por instituição, responsável ou ID..."
              />
            </div>

            <div className="relative">
              <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors appearance-none"
              >
                <option value="all">Todos os status</option>
                <option value="recebida">Recebida</option>
                <option value="em-analise">Em análise</option>
                <option value="aprovado">Aprovado</option>
                <option value="entregue">Entregue</option>
                <option value="concluido">Concluído</option>
                <option value="reprovado">Reprovado</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mb-4 text-gray-600">
          Mostrando <strong className="text-gray-900">{filteredRequests.length}</strong> resultado(s)
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Instituição</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Responsável</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Cidade</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Mudas</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredRequests.map((request, index) => (
                  <motion.tr
                    key={request.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">#{request.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{request.institution}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{request.fullName}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{request.city}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{request.quantity}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(request.status)}`}>
                        {statusLabel(request.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Link to={`/admin/solicitacao/${request.id}`} className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors" title="Ver detalhes">
                          <Eye className="w-5 h-5" />
                        </Link>
                        <button
                          onClick={() => quickUpdate(request.id, 'aprovado')}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Aprovar"
                        >
                          <CheckCircle className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => quickUpdate(request.id, 'reprovado')}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Reprovar"
                        >
                          <XCircle className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

