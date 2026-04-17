import { motion } from 'motion/react'
import { BrandLogo, type BrandLogoVariant } from './BrandLogo'

const logoItems: Array<{ variant: BrandLogoVariant; height: number }> = [
  { variant: 'omp-bloco', height: 72 },
  { variant: 'arvore-generosa-selo', height: 74 },
  { variant: 'plante-o-futuro', height: 78 },
]

export function LogosSection() {
  return (
    <section className="py-10 bg-white border-t border-emerald-100/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {logoItems.map((item, index) => (
            <motion.div
              key={item.variant}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="flex items-center justify-center"
            >
              <BrandLogo variant={item.variant} height={item.height} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
