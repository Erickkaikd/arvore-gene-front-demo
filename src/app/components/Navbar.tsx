import { useState } from 'react'
import { Link } from 'react-router'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X, LogIn } from 'lucide-react'
import { BrandLogo } from './BrandLogo'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const handleSectionNavigation = (sectionId: string, closeMenu = false) => {
    const target = document.getElementById(sectionId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    if (closeMenu) {
      setIsOpen(false)
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <BrandLogo variant="arvore-generosa-selo" height={52} className="group-hover:scale-105 transition-transform duration-300" />
            <div className="hidden sm:block">
              <div className="font-bold text-xl text-gray-900">Árvore Generosa</div>
              <div className="text-sm text-gray-600">Instituto OMP</div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <button type="button" onClick={() => handleSectionNavigation('sobre')} className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Sobre
            </button>
            <button type="button" onClick={() => handleSectionNavigation('impacto')} className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Impacto
            </button>
            <button type="button" onClick={() => handleSectionNavigation('como-funciona')} className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Como Funciona
            </button>
            <button type="button" onClick={() => handleSectionNavigation('acoes')} className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Ações
            </button>
            <Link to="/acesso" className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              <LogIn className="w-4 h-4" />
              Entrar
            </Link>
            <Link to="/solicitar" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-md">
              Solicitar mudas
            </Link>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-gray-700 hover:text-emerald-600 transition-colors">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-100 bg-white"
          >
            <div className="px-4 py-6 space-y-4">
              <button
                type="button"
                className="block w-full text-left text-gray-700 hover:text-emerald-600 transition-colors font-medium py-2"
                onClick={() => handleSectionNavigation('sobre', true)}
              >
                Sobre
              </button>
              <button
                type="button"
                className="block w-full text-left text-gray-700 hover:text-emerald-600 transition-colors font-medium py-2"
                onClick={() => handleSectionNavigation('impacto', true)}
              >
                Impacto
              </button>
              <button
                type="button"
                className="block w-full text-left text-gray-700 hover:text-emerald-600 transition-colors font-medium py-2"
                onClick={() => handleSectionNavigation('como-funciona', true)}
              >
                Como Funciona
              </button>
              <button
                type="button"
                className="block w-full text-left text-gray-700 hover:text-emerald-600 transition-colors font-medium py-2"
                onClick={() => handleSectionNavigation('acoes', true)}
              >
                Ações
              </button>
              <Link to="/acesso" className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition-colors font-medium py-2" onClick={() => setIsOpen(false)}>
                <LogIn className="w-4 h-4" />
                Entrar
              </Link>
              <Link to="/solicitar" className="block bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-semibold text-center transition-all" onClick={() => setIsOpen(false)}>
                Solicitar mudas
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
