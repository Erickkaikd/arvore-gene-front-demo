import { motion } from 'motion/react'
import { Heart, Leaf, Users } from 'lucide-react'

export function About() {
  return (
    <section id="sobre" className="py-20 bg-gradient-to-b from-white to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-lg h-64">
                  <img
                    src="https://images.unsplash.com/photo-1677132017875-6b58bc884164?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kcyUyMGhvbGRpbmclMjBzZWVkbGluZyUyMHNvaWx8ZW58MXx8fHwxNzc2MTY1MjQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Mãos segurando muda"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg h-48">
                  <img
                    src="https://images.unsplash.com/photo-1720760543795-4bc3b39733ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHRyZWUlMjBzYXBsaW5nJTIwZ3Jvd3RofGVufDF8fHx8MTc3NjE2NTI0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Árvore jovem"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-lg h-48">
                  <img
                    src="https://images.unsplash.com/photo-1728071485384-3602db0923ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGZvcmVzdCUyMGxlYXZlcyUyMHN1bmxpZ2h0fGVufDF8fHx8MTc3NjE2NTI0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Floresta verde"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg h-64">
                  <img
                    src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80"
                    alt="Projeto em ação"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full mb-6 text-sm font-semibold">
              Sobre o Projeto
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Não é só plantar árvores, <span className="text-emerald-600">é cultivar consciência</span>
            </h2>

            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Desde 2016, o Projeto Árvore Generosa do Instituto OMP trabalha para conectar crianças à natureza através da educação ambiental.
              Nossa missão vai além da distribuição de mudas: queremos criar vínculos reais e duradouros entre as novas gerações e o meio ambiente.
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Acreditamos que cada criança deve ter sua própria árvore, acompanhando seu crescimento e entendendo a importância da preservação ambiental desde cedo.
              É uma transformação que começa com uma semente e se expande para toda a comunidade.
            </p>

            <div className="grid sm:grid-cols-3 gap-6">
              <motion.div whileHover={{ y: -5 }} className="text-center p-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Conexão</h3>
                <p className="text-sm text-gray-600">Crianças e natureza unidos</p>
              </motion.div>

              <motion.div whileHover={{ y: -5 }} className="text-center p-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Leaf className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Educação</h3>
                <p className="text-sm text-gray-600">Consciência ambiental</p>
              </motion.div>

              <motion.div whileHover={{ y: -5 }} className="text-center p-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Impacto</h3>
                <p className="text-sm text-gray-600">Transformação social</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

