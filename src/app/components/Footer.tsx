import { Link } from 'react-router'
import { Sprout, Mail, Phone, MapPin, Facebook, Instagram, Youtube, Linkedin } from 'lucide-react'

export function Footer() {
  const handleSectionNavigation = (sectionId: string) => {
    const target = document.getElementById(sectionId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-lg">Árvore Generosa</div>
                <div className="text-sm text-gray-400">Instituto OMP</div>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-4">
              Conectando crianças à natureza desde 2016. Uma árvore por criança, um futuro mais verde para todos.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors"><Youtube className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Navegação</h3>
            <ul className="space-y-3">
              <li>
                <button type="button" onClick={() => handleSectionNavigation('sobre')} className="hover:text-emerald-400 transition-colors">
                  Sobre o Projeto
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleSectionNavigation('impacto')} className="hover:text-emerald-400 transition-colors">
                  Nosso Impacto
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleSectionNavigation('como-funciona')} className="hover:text-emerald-400 transition-colors">
                  Como Funciona
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleSectionNavigation('acoes')} className="hover:text-emerald-400 transition-colors">
                  Ações Realizadas
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Ações</h3>
            <ul className="space-y-3">
              <li><Link to="/solicitar" className="hover:text-emerald-400 transition-colors">Solicitar Mudas</Link></li>
              <li><Link to="/acesso" className="hover:text-emerald-400 transition-colors">Área do Solicitante</Link></li>
              <li><Link to="/login" className="hover:text-emerald-400 transition-colors">Publicar Minha Ação</Link></li>
              <li>
                <button type="button" onClick={() => handleSectionNavigation('sobre')} className="hover:text-emerald-400 transition-colors">
                  Perguntas Frequentes
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-emerald-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="text-sm text-gray-400">Email</div>
                  <a href="mailto:contato@instituto-omp.org.br" className="hover:text-emerald-400 transition-colors">contato@instituto-omp.org.br</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-emerald-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="text-sm text-gray-400">Telefone</div>
                  <a href="tel:+5511999999999" className="hover:text-emerald-400 transition-colors">(11) 99999-9999</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="text-sm text-gray-400">Website</div>
                  <a href="https://www.instituto-omp.org.br/" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">instituto-omp.org.br</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© 2024 Projeto Árvore Generosa - Instituto OMP. Todos os direitos reservados.</p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-emerald-400 transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-emerald-400 transition-colors">Termos de Uso</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
