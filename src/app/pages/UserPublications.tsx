import { Link } from 'react-router'
import { Camera, CheckCircle, Clock, FileImage, PlusCircle } from 'lucide-react'
import { getCurrentUserEmail } from '../lib/auth'
import { hasPendingOrApprovedPublication, isPublicationEligible, listRequestsByUser, listUserPublications } from '../lib/dataStore'

function publicationStatusLabel(status: string) {
  switch (status) {
    case 'aprovado':
      return 'Aprovado'
    case 'pendente':
      return 'Pendente'
    case 'reprovado':
      return 'Reprovado'
    case 'destaque':
      return 'Em destaque'
    default:
      return status
  }
}

function publicationStatusClass(status: string) {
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

export function UserPublications() {
  const email = getCurrentUserEmail()
  const requests = listRequestsByUser(email)
  const publications = listUserPublications(email)
  const eligibleRequests = requests.filter(item => isPublicationEligible(item.status))

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <section className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Registros da ação</h1>
          <p className="text-gray-600">
            Quando a solicitação estiver aprovada, entregue ou concluída, você pode enviar foto e texto para moderação na página Ações.
          </p>
        </section>

        <section className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-emerald-600" />
            Solicitações elegíveis para registro
          </h2>
          {eligibleRequests.length === 0 ? (
            <p className="text-gray-600">Ainda não há solicitações elegíveis para envio de registro.</p>
          ) : (
            <div className="space-y-3">
              {eligibleRequests.map(request => {
                const alreadySent = hasPendingOrApprovedPublication(request.id, email)
                return (
                  <div key={request.id} className="border border-gray-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div>
                      <p className="font-semibold text-gray-900">#{request.id} · {request.institution}</p>
                      <p className="text-sm text-gray-600">{request.actionPurpose}</p>
                    </div>
                    {alreadySent ? (
                      <span className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-100 text-emerald-800 text-sm font-semibold">
                        <CheckCircle className="w-4 h-4" />
                        Registro já enviado
                      </span>
                    ) : (
                      <Link
                        to={`/usuario/registro/${request.id}`}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-emerald-300 text-emerald-700 hover:bg-emerald-50 font-semibold"
                      >
                        <Camera className="w-4 h-4" />
                        Enviar registro
                      </Link>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </section>

        <section className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FileImage className="w-5 h-5 text-emerald-600" />
            Meus envios
          </h2>
          {publications.length === 0 ? (
            <p className="text-gray-600">Você ainda não enviou nenhum registro.</p>
          ) : (
            <div className="space-y-4">
              {publications.map(item => (
                <div key={item.id} className="border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${publicationStatusClass(item.status)}`}>
                      {publicationStatusLabel(item.status)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                  <p className="text-xs text-gray-500 inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    Enviado em {item.date}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

