import { ChangeEvent, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { ArrowLeft, Camera, Image, Send } from 'lucide-react'
import { toast } from 'sonner'
import { getCurrentUserEmail } from '../lib/auth'
import { getRequestByIdForUser, isPublicationEligible, submitPublication } from '../lib/dataStore'

function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result ?? ''))
    reader.onerror = () => reject(new Error('Falha ao ler arquivo.'))
    reader.readAsDataURL(file)
  })
}

export function UserPublicationForm() {
  const navigate = useNavigate()
  const { id } = useParams()
  const email = getCurrentUserEmail()
  const requestId = Number(id)

  const request = useMemo(() => getRequestByIdForUser(requestId, email), [email, requestId])

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Ação comunitária')
  const [imageUrl, setImageUrl] = useState('')
  const [isLoadingFile, setIsLoadingFile] = useState(false)

  if (!request) {
    return (
      <div className="p-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-gray-200 p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Solicitação não encontrada</h1>
          <p className="text-gray-600 mb-4">Não foi possível abrir o registro para esta solicitação.</p>
          <Link to="/usuario" className="text-emerald-700 hover:text-emerald-800 font-semibold">
            Voltar para o dashboard
          </Link>
        </div>
      </div>
    )
  }

  if (!isPublicationEligible(request.status)) {
    return (
      <div className="p-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-gray-200 p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Registro ainda não liberado</h1>
          <p className="text-gray-600 mb-4">
            Esta solicitação precisa estar aprovada, entregue ou concluída para enviar registro da ação.
          </p>
          <Link to="/usuario" className="text-emerald-700 hover:text-emerald-800 font-semibold">
            Voltar para o dashboard
          </Link>
        </div>
      </div>
    )
  }

  const handleFileUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsLoadingFile(true)
    try {
      const dataUrl = await readFileAsDataURL(file)
      setImageUrl(dataUrl)
      toast.success('Imagem carregada com sucesso.')
    } catch {
      toast.error('Não foi possível carregar a imagem.')
    } finally {
      setIsLoadingFile(false)
    }
  }

  const handleSubmit = () => {
    if (!title.trim() || !description.trim()) {
      toast.error('Preencha título e descrição do registro.')
      return
    }

    if (!imageUrl.trim()) {
      toast.error('Envie uma foto da ação para continuar.')
      return
    }

    const created = submitPublication({
      requestId,
      userEmail: email,
      title: title.trim(),
      description: description.trim(),
      image: imageUrl.trim(),
      category: category.trim(),
    })

    if (!created) {
      toast.error('Não foi possível enviar o registro.')
      return
    }

    toast.success('Registro enviado para moderação do admin.')
    navigate('/usuario/registro')
  }

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <Link to="/usuario/registro" className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-800 font-semibold">
          <ArrowLeft className="w-5 h-5" />
          Voltar para meus registros
        </Link>

        <section className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Enviar registro da ação</h1>
          <p className="text-gray-600">
            Solicitação #{request.id} · {request.institution}
          </p>
        </section>

        <section className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Título *</label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
              placeholder="Ex: Plantio com alunos da Escola Bairro Verde"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Descrição *</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={5}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
              placeholder="Conte como foi a ação, quem participou e os resultados."
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Categoria *</label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
            >
              <option value="Ação comunitária">Ação comunitária</option>
              <option value="Educação ambiental">Educação ambiental</option>
              <option value="Recuperação ambiental">Recuperação ambiental</option>
              <option value="Responsabilidade social">Responsabilidade social</option>
            </select>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-700">Foto da ação *</label>
            <label className="inline-flex items-center gap-2 px-4 py-2 border border-emerald-300 text-emerald-700 rounded-xl cursor-pointer hover:bg-emerald-50 transition-colors font-semibold">
              <Camera className="w-4 h-4" />
              {isLoadingFile ? 'Carregando...' : 'Enviar arquivo'}
              <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
            </label>
            <p className="text-sm text-gray-500">Ou cole uma URL de imagem:</p>
            <input
              value={imageUrl}
              onChange={e => setImageUrl(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
              placeholder="https://..."
            />
            {imageUrl && (
              <div className="border border-gray-200 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-2 inline-flex items-center gap-1">
                  <Image className="w-3.5 h-3.5" />
                  Pré-visualização
                </p>
                <img src={imageUrl} alt="Pré-visualização" className="w-full max-h-80 object-cover rounded-lg" />
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold transition-colors"
          >
            <Send className="w-5 h-5" />
            Enviar para moderação
          </button>
        </section>
      </div>
    </div>
  )
}

