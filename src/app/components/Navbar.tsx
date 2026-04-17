import { useState } from 'react'
import { Link } from 'react-router'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X, LogIn } from 'lucide-react'
import { BrandLogo } from './BrandLogo'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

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
            <a href="#sobre" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Sobre
            </a>
            <a href="#impacto" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Impacto
            </a>
            <a href="#como-funciona" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Como Funciona
            </a>
            <a href="#acoes" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Ações
            </a>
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
              <a href="#sobre" className="block text-gray-700 hover:text-emerald-600 transition-colors font-medium py-2" onClick={() => setIsOpen(false)}>
                Sobre
              </a>
              <a href="#impacto" className="block text-gray-700 hover:text-emerald-600 transition-colors font-medium py-2" onClick={() => setIsOpen(false)}>
                Impacto
              </a>
              <a href="#como-funciona" className="block text-gray-700 hover:text-emerald-600 transition-colors font-medium py-2" onClick={() => setIsOpen(false)}>
                Como Funciona
              </a>
              <a href="#acoes" className="block text-gray-700 hover:text-emerald-600 transition-colors font-medium py-2" onClick={() => setIsOpen(false)}>
                Ações
              </a>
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

