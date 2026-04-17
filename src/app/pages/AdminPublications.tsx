import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { Search, Eye, CheckCircle, XCircle, Star, MapPin, Calendar, Package } from 'lucide-react'
import { toast } from 'sonner'
import { listAdminPublications, updatePublicationStatus } from '../lib/dataStore'

export function AdminPublications() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [refreshTick, setRefreshTick] = useState(0)

  const publications = useMemo(() => listAdminPublications(), [refreshTick])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'aprovado':
        return 'bg-green-100 text-green-800'
      case 'pendente':
        return 'bg-yellow-100 text-yellow-800'
      case 'reprovado':
        return 'bg-red-100 text-red-800'
      case 'destaque':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'aprovado':
        return 'Aprovado'
      case 'pendente':
        return 'Aguardando aprovação'
      case 'reprovado':
        return 'Reprovado'
      case 'destaque':
        return 'Em destaque'
      default:
        return status
    }
  }

  const filteredPublications = publications.filter(pub => {
    const matchesSearch =
      pub.institution.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pub.title.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === 'all' || pub.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleStatus = (publicationId: number, status: 'aprovado' | 'reprovado' | 'destaque') => {
    const updated = updatePublicationStatus(publicationId, status)
    if (!updated) {
      toast.error('Não foi possível atualizar a publicação.')
      return
    }
    const label = status === 'aprovado' ? 'aprovada' : status === 'reprovado' ? 'reprovada' : 'destacada'
    toast.success(`Publicação #${publicationId} ${label}.`)
    setRefreshTick(prev => prev + 1)
  }

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestão de Publicações</h1>
          <p className="text-gray-600">Modere e aprove publicações de ações realizadas.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 mb-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
                placeholder="Buscar por instituição ou título..."
              />
            </div>

            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
            >
              <option value="all">Todos os status</option>
              <option value="pendente">Aguardando aprovação</option>
              <option value="aprovado">Aprovados</option>
              <option value="reprovado">Reprovados</option>
              <option value="destaque">Em destaque</option>
            </select>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {filteredPublications.map((pub, index) => (
            <motion.article
              key={pub.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden"
            >
              <div className="relative h-64">
                <img src={pub.image} alt={pub.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  {pub.seedlings} mudas
                </div>
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(pub.status)}`}>
                    {getStatusLabel(pub.status)}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="text-emerald-700 text-sm font-semibold mb-2">{pub.institution}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">{pub.title}</h3>
                <p className="text-gray-600 mb-4">{pub.description}</p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{pub.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{pub.date}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <span className="inline-block bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium">
                    {pub.category}
                  </span>
                </div>

                <div className="flex gap-2 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => handleStatus(pub.id, 'aprovado')}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-colors"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Aprovar
                  </button>
                  <button
                    onClick={() => handleStatus(pub.id, 'destaque')}
                    className="flex items-center justify-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition-colors"
                    title="Destacar"
                  >
                    <Star className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleStatus(pub.id, 'reprovado')}
                    className="flex items-center justify-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition-colors"
                    title="Reprovar"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {filteredPublications.length === 0 && (
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-12 text-center mt-6">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Eye className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Nenhuma publicação encontrada</h3>
            <p className="text-gray-600">Ajuste os filtros para ver mais resultados.</p>
          </div>
        )}
      </div>
    </div>
  )
}

