import { useEffect } from 'react'
import { RouterProvider } from 'react-router'
import { router } from './routes'
import { Toaster } from 'sonner'
import { bootstrapDemoData } from './lib/dataStore'

export default function App() {
  useEffect(() => {
    bootstrapDemoData()
  }, [])

  return (
    <>
      <Toaster position="top-right" richColors />
      <RouterProvider router={router} />
    </>
  )
}

