export type RequestStatus =
  | 'recebida'
  | 'em-analise'
  | 'aprovado'
  | 'reprovado'
  | 'em-preparacao'
  | 'entregue'
  | 'concluido'
  | 'cancelada'

export type PublicationStatus = 'pendente' | 'aprovado' | 'reprovado' | 'destaque'

export type RequestHistoryItem = {
  date: string
  status: RequestStatus
  user: string
}

export type RequestRecord = {
  actionDescription: string
  actionPurpose: string
  city: string
  cpf: string
  date: string
  email: string
  estimatedDate: string
  fullName: string
  id: number
  institution: string
  institutionType: string
  neighborhood: string
  phone: string
  plantingLocation: string
  quantity: number
  seedlingCategory: string
  status: RequestStatus
  userEmail: string
  history: RequestHistoryItem[]
}

export type ActionPublication = {
  category: string
  date: string
  description: string
  id: number
  image: string
  institution: string
  location: string
  requestId: number
  seedlings: number
  status: PublicationStatus
  title: string
  userEmail: string
}

type FirstRequestPayload = {
  actionDescription: string
  actionPurpose: string
  city: string
  cpf: string
  email: string
  estimatedDate: string
  fullName: string
  institutionName: string
  institutionType: string
  neighborhood: string
  phone: string
  plantingLocation: string
  seedlingsQuantity: string
}

type PublicationPayload = {
  category: string
  description: string
  image: string
  requestId: number
  title: string
  userEmail: string
}

const REQUESTS_KEY = 'arvore_requests_v1'
const REQUEST_COUNTER_KEY = 'arvore_request_counter_v1'
const PUBLICATIONS_KEY = 'arvore_publications_v1'
const PUBLICATION_COUNTER_KEY = 'arvore_publication_counter_v1'

const PUBLICATION_SEED: ActionPublication[] = [
  {
    id: 1,
    requestId: 9001,
    userEmail: 'seed@impacto.com',
    institution: 'Escola Municipal São José',
    title: 'Plantio com 200 alunos do ensino fundamental',
    description: 'Uma manhã inesquecível onde cada criança plantou sua própria árvore.',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=80',
    seedlings: 200,
    location: 'São Paulo, SP',
    date: '15 de março de 2024',
    status: 'aprovado',
    category: 'Educação ambiental',
  },
  {
    id: 2,
    requestId: 9002,
    userEmail: 'seed@impacto.com',
    institution: 'ONG Futuro Verde',
    title: 'Recuperação de área degradada',
    description: 'Ação colaborativa envolvendo voluntários para restaurar uma área pública.',
    image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1400&q=80',
    seedlings: 150,
    location: 'Rio de Janeiro, RJ',
    date: '22 de fevereiro de 2024',
    status: 'destaque',
    category: 'Recuperação ambiental',
  },
]

function now() {
  return new Date().toISOString()
}

function ptDate(value = new Date()) {
  return value.toLocaleDateString('pt-BR')
}

function ptLongDate(value = new Date()) {
  return value.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase()
}

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeJSON(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
}

function seedRequests(): RequestRecord[] {
  return [
    {
      id: 248,
      userEmail: 'solicitante@demo.com',
      fullName: 'Maria Silva Santos',
      cpf: '123.456.789-00',
      email: 'solicitante@demo.com',
      phone: '(11) 98765-4321',
      institution: 'Escola Municipal Jardim Primavera',
      institutionType: 'Escola',
      city: 'São Paulo',
      neighborhood: 'Jardim Primavera',
      actionPurpose: 'Plantio com alunos do ensino fundamental',
      actionDescription: 'Ação educativa com alunos para reforçar educação ambiental.',
      estimatedDate: '2026-05-20',
      quantity: 150,
      plantingLocation: 'Pátio da escola e área verde lateral',
      date: '14/04/2026',
      seedlingCategory: 'Nativas',
      status: 'em-analise',
      history: [
        { status: 'recebida', date: '2026-04-14 09:00', user: 'Sistema' },
        { status: 'em-analise', date: '2026-04-14 09:15', user: 'Admin' },
      ],
    },
    {
      id: 247,
      userEmail: 'solicitante@demo.com',
      fullName: 'Maria Silva Santos',
      cpf: '123.456.789-00',
      email: 'solicitante@demo.com',
      phone: '(11) 98765-4321',
      institution: 'Projeto Verde Comunidade',
      institutionType: 'Projeto social',
      city: 'São Paulo',
      neighborhood: 'Santo Amaro',
      actionPurpose: 'Reflorestamento de área pública',
      actionDescription: 'Mutirão de plantio com voluntários e alunos.',
      estimatedDate: '2026-05-05',
      quantity: 200,
      plantingLocation: 'Praça da comunidade',
      date: '10/04/2026',
      seedlingCategory: 'Mistas',
      status: 'aprovado',
      history: [
        { status: 'recebida', date: '2026-04-10 10:00', user: 'Sistema' },
        { status: 'em-analise', date: '2026-04-10 10:30', user: 'Admin' },
        { status: 'aprovado', date: '2026-04-11 16:40', user: 'Admin' },
      ],
    },
    {
      id: 246,
      userEmail: 'exemplo2@demo.com',
      fullName: 'Solicitante Exemplo 2',
      cpf: '321.654.987-00',
      email: 'exemplo2@demo.com',
      phone: '(11) 97777-1111',
      institution: 'Escola Bairro Verde',
      institutionType: 'Escola',
      city: 'São Paulo',
      neighborhood: 'Santo Amaro',
      actionPurpose: 'Plantio no entorno da escola',
      actionDescription: 'Ação com estudantes para arborizar ruas próximas.',
      estimatedDate: '2026-04-18',
      quantity: 80,
      plantingLocation: 'Entorno da escola',
      date: '08/04/2026',
      seedlingCategory: 'Nativas',
      status: 'entregue',
      history: [
        { status: 'recebida', date: '2026-04-08 11:00', user: 'Sistema' },
        { status: 'em-analise', date: '2026-04-08 14:00', user: 'Admin' },
        { status: 'aprovado', date: '2026-04-09 09:40', user: 'Admin' },
        { status: 'em-preparacao', date: '2026-04-10 13:15', user: 'Admin' },
        { status: 'entregue', date: '2026-04-12 10:05', user: 'Admin' },
      ],
    },
  ]
}

function ensureStorage() {
  if (typeof window === 'undefined') return

  if (!localStorage.getItem(REQUESTS_KEY)) {
    const seeded = seedRequests()
    writeJSON(REQUESTS_KEY, seeded)
    localStorage.setItem(REQUEST_COUNTER_KEY, String(Math.max(...seeded.map(item => item.id))))
  }

  if (!localStorage.getItem(PUBLICATIONS_KEY)) {
    writeJSON(PUBLICATIONS_KEY, PUBLICATION_SEED)
    localStorage.setItem(PUBLICATION_COUNTER_KEY, String(Math.max(...PUBLICATION_SEED.map(item => item.id))))
  }
}

function getNextId(counterKey: string) {
  const current = Number(localStorage.getItem(counterKey) ?? '0')
  const next = current + 1
  localStorage.setItem(counterKey, String(next))
  return next
}

function readRequests() {
  ensureStorage()
  return readJSON<RequestRecord[]>(REQUESTS_KEY, [])
}

function writeRequests(requests: RequestRecord[]) {
  writeJSON(REQUESTS_KEY, requests)
}

function readPublications() {
  ensureStorage()
  return readJSON<ActionPublication[]>(PUBLICATIONS_KEY, [])
}

function writePublications(publications: ActionPublication[]) {
  writeJSON(PUBLICATIONS_KEY, publications)
}

export function bootstrapDemoData() {
  ensureStorage()
}

export function statusLabel(status: RequestStatus) {
  const map: Record<RequestStatus, string> = {
    recebida: 'Recebida',
    'em-analise': 'Em análise',
    aprovado: 'Aprovado',
    reprovado: 'Reprovado',
    'em-preparacao': 'Em preparação',
    entregue: 'Entregue',
    concluido: 'Concluído',
    cancelada: 'Cancelada',
  }
  return map[status]
}

export function isPublicationEligible(status: RequestStatus) {
  return status === 'aprovado' || status === 'entregue' || status === 'concluido'
}

export function listAllRequests() {
  return readRequests().sort((a, b) => b.id - a.id)
}

export function listRequestsByUser(email: string) {
  const normalized = normalizeEmail(email)
  return listAllRequests().filter(item => normalizeEmail(item.userEmail) === normalized)
}

export function getRequestById(id: number) {
  return readRequests().find(item => item.id === id) ?? null
}

export function getRequestByIdForUser(id: number, email: string) {
  const normalized = normalizeEmail(email)
  return readRequests().find(item => item.id === id && normalizeEmail(item.userEmail) === normalized) ?? null
}

export function createRequestFromFirstSubmission(payload: FirstRequestPayload) {
  ensureStorage()
  const requests = readRequests()
  const nextId = getNextId(REQUEST_COUNTER_KEY)

  const created: RequestRecord = {
    id: nextId,
    userEmail: normalizeEmail(payload.email),
    fullName: payload.fullName,
    cpf: payload.cpf,
    email: payload.email,
    phone: payload.phone,
    institution: payload.institutionName,
    institutionType: payload.institutionType,
    city: payload.city,
    neighborhood: payload.neighborhood,
    actionPurpose: payload.actionPurpose,
    actionDescription: payload.actionDescription,
    estimatedDate: payload.estimatedDate,
    quantity: Number(payload.seedlingsQuantity || '0'),
    plantingLocation: payload.plantingLocation,
    date: ptDate(),
    seedlingCategory: 'Mistas',
    status: 'recebida',
    history: [{ status: 'recebida', date: now(), user: 'Sistema' }],
  }

  requests.push(created)
  writeRequests(requests)
  return created
}

export function updateRequestStatus(requestId: number, toStatus: RequestStatus, changedBy = 'Admin') {
  const requests = readRequests()
  const index = requests.findIndex(item => item.id === requestId)
  if (index < 0) return null

  const current = requests[index]
  if (current.status === toStatus) return current

  const updated: RequestRecord = {
    ...current,
    status: toStatus,
    history: [...current.history, { status: toStatus, date: now(), user: changedBy }],
  }

  requests[index] = updated
  writeRequests(requests)
  return updated
}

export function getRequestTimeline(request: RequestRecord) {
  const happyFlow: RequestStatus[] = ['recebida', 'em-analise', 'aprovado', 'em-preparacao', 'entregue', 'concluido']
  const rejectFlow: RequestStatus[] = ['recebida', 'em-analise', 'reprovado']
  const flow = request.status === 'reprovado' ? rejectFlow : happyFlow

  const reached = new Map<RequestStatus, string>()
  request.history.forEach(item => {
    reached.set(item.status, item.date)
  })

  return flow.map(status => ({
    status,
    statusLabel: statusLabel(status),
    date: reached.get(status) ?? '',
    completed: reached.has(status),
  }))
}

export function listAdminPublications() {
  return readPublications().sort((a, b) => b.id - a.id)
}

export function listImpactWallPublications() {
  return readPublications()
    .filter(item => item.status === 'aprovado' || item.status === 'destaque')
    .sort((a, b) => b.id - a.id)
}

export function listUserPublications(email: string) {
  const normalized = normalizeEmail(email)
  return readPublications().filter(item => normalizeEmail(item.userEmail) === normalized)
}

export function hasPendingOrApprovedPublication(requestId: number, email: string) {
  const normalized = normalizeEmail(email)
  return readPublications().some(
    item =>
      item.requestId === requestId &&
      normalizeEmail(item.userEmail) === normalized &&
      (item.status === 'pendente' || item.status === 'aprovado' || item.status === 'destaque'),
  )
}

export function submitPublication(payload: PublicationPayload) {
  ensureStorage()
  const request = getRequestByIdForUser(payload.requestId, payload.userEmail)
  if (!request) return null
  if (!isPublicationEligible(request.status)) return null

  const publications = readPublications()
  const nextId = getNextId(PUBLICATION_COUNTER_KEY)

  const created: ActionPublication = {
    id: nextId,
    requestId: request.id,
    userEmail: normalizeEmail(payload.userEmail),
    institution: request.institution,
    title: payload.title,
    description: payload.description,
    image: payload.image,
    seedlings: request.quantity,
    location: `${request.city}, SP`,
    date: ptLongDate(),
    status: 'pendente',
    category: payload.category,
  }

  publications.push(created)
  writePublications(publications)
  return created
}

export function updatePublicationStatus(publicationId: number, status: PublicationStatus) {
  const publications = readPublications()
  const index = publications.findIndex(item => item.id === publicationId)
  if (index < 0) return null
  publications[index] = { ...publications[index], status }
  writePublications(publications)
  return publications[index]
}

