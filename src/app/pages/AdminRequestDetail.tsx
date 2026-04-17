import { useMemo, useState } from 'react'
import { useParams, Link } from 'react-router'
import { motion } from 'motion/react'
import {
  ArrowLeft,
  User,
  Building,
  Mail,
  Phone,
  Calendar,
  FileText,
  Package,
  CheckCircle,
  XCircle,
  MessageSquare,
  Clock,
} from 'lucide-react'
import { toast } from 'sonner'
import { getRequestById, getRequestTimeline, statusLabel, updateRequestStatus, type RequestStatus } from '../lib/dataStore'

export function AdminRequestDetail() {
  const { id } = useParams()
  const requestId = Number(id)
  const [refreshTick, setRefreshTick] = useState(0)
  const [status, setStatus] = useState<RequestStatus>('em-analise')
  const [observations, setObservations] = useState('')

  const request = useMemo(() => getRequestById(requestId), [requestId, refreshTick])

  const timeline = useMemo(() => {
    if (!request) return []
    return getRequestTimeline(request)
  }, [request])

  if (!request) {
    return (
      <div className="p-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-gray-200 p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Solicitação não encontrada</h1>
          <Link to="/admin/solicitacoes" className="text-emerald-700 hover:text-emerald-800 font-semibold">
            Voltar para solicitações
          </Link>
        </div>
      </div>
    )
  }

  const applyStatus = (nextStatus: RequestStatus) => {
    const updated = updateRequestStatus(request.id, nextStatus, 'Admin')
    if (!updated) {
      toast.error('Não foi possível atualizar o status.')
      return
    }
    setStatus(nextStatus)
    setRefreshTick(prev => prev + 1)
    toast.success(`Solicitação atualizada para ${statusLabel(nextStatus)}.`)
  }

  const handleAddObservation = () => {
    if (!observations.trim()) return
    toast.success('Observação adicionada.')
    setObservations('')
  }

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <Link to="/admin/solicitacoes" className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 mb-6 font-medium">
          <ArrowLeft className="w-5 h-5" />
          Voltar para solicitações
        </Link>

        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">Solicitação #{request.id}</h1>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
                  {statusLabel(request.status)}
                </span>
              </div>
              <p className="text-gray-600">{request.institution}</p>
            </div>

            <div className="flex gap-3">
              <button onClick={() => applyStatus('aprovado')} className="flex items-center gap-2 px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-colors">
                <CheckCircle className="w-5 h-5" />
                Aprovar
              </button>
              <button onClick={() => applyStatus('reprovado')} className="flex items-center gap-2 px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition-colors">
                <XCircle className="w-5 h-5" />
                Reprovar
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <MiniInfo icon={Package} label="Quantidade" value={`${request.quantity} mudas`} />
            <MiniInfo icon={Calendar} label="Solicitado em" value={request.date} />
            <MiniInfo icon={Calendar} label="Previsto para" value={new Date(request.estimatedDate).toLocaleDateString('pt-BR')} />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Panel title="Dados do responsável" icon={User}>
              <DetailsGrid items={[
                ['Nome completo', request.fullName],
                ['CPF/CNPJ', request.cpf],
                ['Email', request.email],
                ['Telefone', request.phone],
              ]} />
            </Panel>

            <Panel title="Dados da instituição" icon={Building}>
              <DetailsGrid items={[
                ['Tipo', request.institutionType],
                ['Instituição', request.institution],
                ['Cidade', request.city],
                ['Bairro', request.neighborhood],
              ]} />
            </Panel>

            <Panel title="Sobre a ação" icon={FileText}>
              <div className="space-y-4 text-gray-700">
                <div><strong>Propósito:</strong> {request.actionPurpose}</div>
                <div><strong>Descrição:</strong> {request.actionDescription}</div>
                <div><strong>Local de plantio:</strong> {request.plantingLocation}</div>
              </div>
            </Panel>
          </div>

          <div className="space-y-6">
            <Panel title="Histórico" icon={Clock}>
              <div className="space-y-4">
                {timeline.map((item, index) => (
                  <motion.div key={`${item.status}-${index}`} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.06 }} className="flex gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${item.completed ? 'bg-emerald-600' : 'bg-gray-300'}`}>
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{item.statusLabel}</div>
                      {item.date && <div className="text-xs text-gray-500">{new Date(item.date).toLocaleString('pt-BR')}</div>}
                    </div>
                  </motion.div>
                ))}
              </div>
            </Panel>

            <Panel title="Observações internas" icon={MessageSquare}>
              <textarea
                value={observations}
                onChange={e => setObservations(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors resize-none mb-3"
                placeholder="Adicione observações sobre esta solicitação..."
              />
              <button onClick={handleAddObservation} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-xl font-semibold transition-colors">
                Adicionar observação
              </button>
            </Panel>

            <Panel title="Alterar status" icon={Clock}>
              <select
                value={status}
                onChange={e => setStatus(e.target.value as RequestStatus)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors mb-3"
              >
                <option value="recebida">Recebida</option>
                <option value="em-analise">Em análise</option>
                <option value="aprovado">Aprovado</option>
                <option value="em-preparacao">Em preparação</option>
                <option value="entregue">Entregue</option>
                <option value="concluido">Concluído</option>
                <option value="reprovado">Reprovado</option>
                <option value="cancelada">Cancelada</option>
              </select>
              <button onClick={() => applyStatus(status)} className="w-full bg-gray-900 hover:bg-gray-800 text-white py-2 rounded-xl font-semibold transition-colors">
                Salvar alteração
              </button>
            </Panel>
          </div>
        </div>
      </div>
    </div>
  )
}

type PanelProps = {
  title: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}

function Panel({ title, icon: Icon, children }: PanelProps) {
  return (
    <section className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
        <Icon className="w-5 h-5 text-emerald-600" />
        {title}
      </h2>
      {children}
    </section>
  )
}

type DetailsGridProps = {
  items: [string, string][]
}

function DetailsGrid({ items }: DetailsGridProps) {
  return (
    <div className="grid md:grid-cols-2 gap-4 text-sm">
      {items.map(([label, value]) => (
        <div key={label}>
          <div className="text-gray-500 mb-1">{label}</div>
          <div className="text-gray-900 font-medium">{value}</div>
        </div>
      ))}
    </div>
  )
}

type MiniInfoProps = {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}

function MiniInfo({ icon: Icon, label, value }: MiniInfoProps) {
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
