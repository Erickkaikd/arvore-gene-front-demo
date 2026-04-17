import { motion } from 'motion/react'

export function VideoSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Conheça nossa história</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Assista ao vídeo e entenda como transformamos vidas através da conexão entre crianças e natureza
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl aspect-video bg-gray-900"
        >
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/_ZqVR-SEVfk"
            title="Projeto Árvore Generosa"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />

          <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-gray-900/10 pointer-events-none" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-8"
        >
          <p className="text-gray-600 mb-2">Uma iniciativa do</p>
          <a
            href="https://www.instituto-omp.org.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl font-bold text-emerald-600 hover:text-emerald-700 transition-colors inline-flex items-center gap-2"
          >
            Instituto OMP
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

