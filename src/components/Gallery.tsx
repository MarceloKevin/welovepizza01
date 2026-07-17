import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { gallery } from '../data/gallery'

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null)

  const close = () => setIndex(null)
  const prev = () => setIndex((i) => (i === null ? null : (i - 1 + gallery.length) % gallery.length))
  const next = () => setIndex((i) => (i === null ? null : (i + 1) % gallery.length))

  return (
    <section id="galeria" className="relative py-24 md:py-32 px-6 grain">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-ember-2 font-semibold text-sm tracking-[0.2em] uppercase">
            Galeria
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl mt-3">
            Um pouco do que acontece na cozinha.
          </h2>
        </motion.div>

        <div className="columns-2 md:columns-3 gap-4 [column-fill:_balance]">
          {gallery.map((photo, i) => (
            <motion.button
              key={photo.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
              onClick={() => setIndex(i)}
              className={`mb-4 w-full block rounded-2xl overflow-hidden relative group break-inside-avoid ${
                photo.tall ? 'aspect-[3/4]' : 'aspect-square'
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ backgroundColor: 'rgba(9,4,4,0.95)' }}
            onClick={close}
          >
            <button
              aria-label="Fechar"
              onClick={close}
              className="absolute top-5 right-5 text-cream/80 hover:text-cream p-2"
            >
              <X size={28} />
            </button>
            <button
              aria-label="Anterior"
              onClick={(e) => {
                e.stopPropagation()
                prev()
              }}
              className="absolute left-3 md:left-8 text-cream/70 hover:text-cream p-2"
            >
              <ChevronLeft size={32} />
            </button>
            <button
              aria-label="Próxima"
              onClick={(e) => {
                e.stopPropagation()
                next()
              }}
              className="absolute right-3 md:right-8 text-cream/70 hover:text-cream p-2"
            >
              <ChevronRight size={32} />
            </button>

            <motion.img
              key={gallery[index].id}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              src={gallery[index].src}
              alt={gallery[index].alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[92vw] rounded-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
