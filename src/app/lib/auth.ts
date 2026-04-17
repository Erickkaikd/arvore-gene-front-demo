export type AccessRole = 'user' | 'admin'

type AuthUser = {
  email: string
  name: string
  password: string
}

type PendingSignup = {
  email: string
  name: string
}

const STORAGE_KEY = 'arvore_access_role'
const CURRENT_USER_EMAIL_KEY = 'arvore_current_user_email'
const USER_STORAGE_KEY = 'arvore_user_credentials'
const PENDING_SIGNUP_KEY = 'arvore_pending_signup'

const DEMO_USERS: AuthUser[] = [
  {
    name: 'Solicitante Demo',
    email: 'solicitante@demo.com',
    password: '123456',
  },
  {
    name: 'Solicitante Exemplo 2',
    email: 'exemplo2@demo.com',
    password: '123456',
  },
]

const DEMO_ADMIN = {
  email: 'admin@demo.com',
  password: '123456',
}

function isBrowser() {
  return typeof window !== 'undefined'
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase()
}

function parseJSON<T>(raw: string | null): T | null {
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

function getRegisteredUser(): AuthUser | null {
  if (!isBrowser()) return null
  const user = parseJSON<AuthUser>(localStorage.getItem(USER_STORAGE_KEY))

  if (!user || !user.email || !user.password || !user.name) {
    return null
  }

  return {
    ...user,
    email: normalizeEmail(user.email),
  }
}

function findDemoUser(email: string) {
  const normalized = normalizeEmail(email)
  return DEMO_USERS.find(user => user.email === normalized) ?? null
}

export function setRole(role: AccessRole) {
  localStorage.setItem(STORAGE_KEY, role)
}

export function getRole(): AccessRole | null {
  if (!isBrowser()) return null
  const value = localStorage.getItem(STORAGE_KEY)
  return value === 'user' || value === 'admin' ? value : null
}

export function clearRole() {
  localStorage.removeItem(STORAGE_KEY)
}

export function setCurrentUserEmail(email: string) {
  if (!isBrowser()) return
  localStorage.setItem(CURRENT_USER_EMAIL_KEY, normalizeEmail(email))
}

export function getCurrentUserEmail() {
  if (!isBrowser()) return DEMO_USERS[0].email
  const email = localStorage.getItem(CURRENT_USER_EMAIL_KEY)
  if (!email) return DEMO_USERS[0].email
  return normalizeEmail(email)
}

export function getCurrentUserName() {
  const email = getCurrentUserEmail()
  const demoUser = findDemoUser(email)
  if (demoUser) return demoUser.name

  const registered = getRegisteredUser()
  if (registered && registered.email === email) return registered.name

  return 'Solicitante'
}

export function getDemoUserCredentials() {
  return {
    email: DEMO_USERS[0].email,
    password: DEMO_USERS[0].password,
  }
}

export function getAllDemoUserCredentials() {
  return DEMO_USERS.map(user => ({
    email: user.email,
    name: user.name,
    password: user.password,
  }))
}

export function getDemoAdminCredentials() {
  return {
    email: DEMO_ADMIN.email,
    password: DEMO_ADMIN.password,
  }
}

export function getUserLoginPrefill() {
  const currentEmail = getCurrentUserEmail()
  const demoUser = findDemoUser(currentEmail)
  if (demoUser) {
    return {
      email: demoUser.email,
      password: demoUser.password,
    }
  }

  const user = getRegisteredUser() ?? DEMO_USERS[0]
  return {
    email: user.email,
    password: user.password,
  }
}

export function validateUserLogin(email: string, password: string) {
  const normalized = normalizeEmail(email)
  const demoUser = findDemoUser(normalized)

  if (demoUser && demoUser.password === password) {
    return true
  }

  const user = getRegisteredUser()
  if (!user) return false

  return normalized === user.email && password === user.password
}

export function validateAdminLogin(email: string, password: string) {
  return normalizeEmail(email) === DEMO_ADMIN.email && password === DEMO_ADMIN.password
}

export function savePendingSignup(data: PendingSignup) {
  if (!isBrowser()) return
  localStorage.setItem(
    PENDING_SIGNUP_KEY,
    JSON.stringify({
      name: data.name.trim(),
      email: normalizeEmail(data.email),
    }),
  )
}

export function getPendingSignup() {
  if (!isBrowser()) return null
  const pending = parseJSON<PendingSignup>(localStorage.getItem(PENDING_SIGNUP_KEY))

  if (!pending || !pending.name || !pending.email) {
    return null
  }

  return {
    name: pending.name,
    email: normalizeEmail(pending.email),
  }
}

export function clearPendingSignup() {
  if (!isBrowser()) return
  localStorage.removeItem(PENDING_SIGNUP_KEY)
}

export function registerUser(user: AuthUser) {
  if (!isBrowser()) return
  localStorage.setItem(
    USER_STORAGE_KEY,
    JSON.stringify({
      name: user.name.trim(),
      email: normalizeEmail(user.email),
      password: user.password,
    }),
  )
  setCurrentUserEmail(user.email)
}

