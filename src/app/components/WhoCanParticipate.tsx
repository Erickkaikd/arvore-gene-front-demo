import { motion } from 'motion/react'
import { GraduationCap, Heart, Building2, Users, User } from 'lucide-react'
import { Link } from 'react-router'

export function WhoCanParticipate() {
  const participants = [
    {
      icon: GraduationCap,
      title: 'Escolas',
      description: 'Instituições de ensino que querem integrar educação ambiental no dia a dia dos alunos',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Heart,
      title: 'ONGs',
      description: 'Organizações do terceiro setor com projetos socioambientais',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Building2,
      title: 'Empresas',
      description: 'Organizações privadas com programas de responsabilidade ambiental',
      color: 'from-teal-500 to-cyan-500',
    },
    {
      icon: Users,
      title: 'Projetos Sociais',
      description: 'Iniciativas comunitárias focadas em impacto social e ambiental',
      color: 'from-emerald-500 to-green-500',
    },
    {
      icon: User,
      title: 'Pessoas Físicas',
      description: 'Indivíduos que desejam fazer a diferença em suas comunidades',
      color: 'from-green-500 to-teal-500',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full mb-6 text-sm font-semibold">Quem Pode Participar</div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Todos são bem-vindos</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            O Projeto Árvore Generosa está aberto para diferentes tipos de instituições e pessoas comprometidas com o meio ambiente
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {participants.map((participant, index) => {
            const Icon = participant.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
              >
                <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all h-full border border-gray-100">
                  <div className={`w-20 h-20 bg-gradient-to-br ${participant.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{participant.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{participant.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 lg:p-12 shadow-xl border-2 border-emerald-200">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Você se encaixa em alguma categoria?</h3>
            <p className="text-lg text-gray-600 mb-6">
              Não importa o tamanho da sua ação, o que importa é o compromisso em fazer a diferença.
              Juntos, podemos transformar nossa relação com a natureza.
            </p>
            <Link to="/solicitar">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-10 py-4 rounded-xl font-semibold text-lg shadow-lg transition-all"
              >
                Quero participar
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

