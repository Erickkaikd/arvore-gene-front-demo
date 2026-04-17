import { motion } from 'motion/react'
import { MapPin, Calendar, Sprout, Heart } from 'lucide-react'
import { listImpactWallPublications } from '../lib/dataStore'

export function ImpactWall() {
  const posts = listImpactWallPublications()

  return (
    <section id="acoes" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full mb-6 text-sm font-semibold">Mural de Impacto</div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Ações que <span className="text-emerald-600">transformam</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conheça as histórias de quem recebeu mudas e registrou resultados reais no sistema.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all overflow-hidden border border-gray-100 group"
            >
              <div className="relative h-72 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                  <Sprout className="w-4 h-4" />
                  {post.seedlings} mudas
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center gap-2 text-emerald-600 font-semibold mb-3">
                  <Heart className="w-4 h-4" />
                  <span className="text-sm">{post.institution}</span>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">{post.title}</h3>

                <p className="text-gray-600 mb-6 leading-relaxed">{post.description}</p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{post.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <span className="inline-block bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium">{post.category}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

