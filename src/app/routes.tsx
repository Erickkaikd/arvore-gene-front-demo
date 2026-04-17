import { createHashRouter } from 'react-router'
import { MainLayout } from './layouts/MainLayout'
import { UserLayout } from './layouts/UserLayout'
import { AdminLayout } from './layouts/AdminLayout'
import { RequireRole } from './components/RouteGuards'

import { LandingPage } from './pages/LandingPage'
import { RequestForm } from './pages/RequestForm'
import { GenericAccess } from './pages/GenericAccess'
import { Login } from './pages/Login'
import { UserSignup } from './pages/UserSignup'
import { AdminLogin } from './pages/AdminLogin'
import { UserDashboard } from './pages/UserDashboard'
import { UserRequestDetail } from './pages/UserRequestDetail'
import { UserPublications } from './pages/UserPublications'
import { UserPublicationForm } from './pages/UserPublicationForm'
import { AdminDashboard } from './pages/AdminDashboard'
import { AdminRequests } from './pages/AdminRequests'
import { AdminRequestDetail } from './pages/AdminRequestDetail'
import { AdminPublications } from './pages/AdminPublications'

export const router = createHashRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'solicitar', element: <RequestForm /> },
      { path: 'cadastro', element: <UserSignup /> },
      { path: 'login', element: <Login /> },
      { path: 'admin/login', element: <AdminLogin /> },
      { path: 'acesso', element: <GenericAccess /> },
      { path: '*', element: <LandingPage /> },
    ],
  },
  {
    path: '/usuario',
    element: (
      <RequireRole role="user">
        <UserLayout />
      </RequireRole>
    ),
    children: [
      { index: true, element: <UserDashboard /> },
      { path: 'pedido/:id', element: <UserRequestDetail /> },
      { path: 'registro', element: <UserPublications /> },
      { path: 'registro/:id', element: <UserPublicationForm /> },
    ],
  },
  {
    path: '/admin',
    element: (
      <RequireRole role="admin">
        <AdminLayout />
      </RequireRole>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: 'solicitacoes', element: <AdminRequests /> },
      { path: 'solicitacao/:id', element: <AdminRequestDetail /> },
      { path: 'publicacoes', element: <AdminPublications /> },
    ],
  },
])
