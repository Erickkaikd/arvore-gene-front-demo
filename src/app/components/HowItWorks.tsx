import { motion } from 'motion/react'
import { FileText, Search, CheckCircle, Truck, Camera, Share2, TrendingUp } from 'lucide-react'
import { Link } from 'react-router'

export function HowItWorks() {
  const steps = [
    { icon: FileText, title: 'Solicitação de mudas', description: 'Preencha o formulário com os dados da sua instituição e o propósito da ação' },
    { icon: Search, title: 'Análise da equipe', description: 'Nossa equipe avalia cuidadosamente cada solicitação' },
    { icon: CheckCircle, title: 'Aprovação', description: 'Você recebe a confirmação e instruções para retirada' },
    { icon: Truck, title: 'Entrega das mudas', description: 'Retiramos ou entregamos as mudas no local combinado' },
    { icon: Camera, title: 'Realização da ação', description: 'Execute o plantio com sua comunidade e registre tudo' },
    { icon: Share2, title: 'Publicação do resultado', description: 'Compartilhe fotos e história da sua ação no sistema' },
    { icon: TrendingUp, title: 'Impacto visível', description: 'Sua ação aparece no mural público, inspirando outras pessoas' },
  ]

  return (
    <section id="como-funciona" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full mb-6 text-sm font-semibold">Como Funciona</div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Sua jornada com a <span className="text-emerald-600">Árvore Generosa</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">Um processo simples e transparente do pedido até o impacto visível</p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-emerald-200 via-emerald-400 to-emerald-600 transform -translate-y-1/2 z-0" style={{ top: '80px' }} />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow h-full">
                    <div className="absolute -top-3 -left-3 w-10 h-10 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-lg">
                      {index + 1}
                    </div>

                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl flex items-center justify-center mb-4 mx-auto lg:mx-0">
                      <Icon className="w-8 h-8 text-emerald-600" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl p-8 lg:p-12 border border-emerald-200">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Pronto para fazer a diferença?</h3>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">O processo é simples e nossa equipe está pronta para apoiar você em cada etapa</p>
            <Link to="/solicitar">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-xl font-semibold text-lg shadow-lg shadow-emerald-600/30 transition-all"
              >
                Iniciar minha solicitação
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

