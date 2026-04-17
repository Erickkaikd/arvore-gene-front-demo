import { type ReactNode } from 'react'
import { Navigate } from 'react-router'
import { getRole, type AccessRole } from '../lib/auth'

type RequireRoleProps = {
  role: AccessRole
  children: ReactNode
}

export function RequireRole({ role, children }: RequireRoleProps) {
  const currentRole = getRole()

  if (currentRole !== role) {
    return <Navigate to="/acesso" replace />
  }

  return <>{children}</>
}
