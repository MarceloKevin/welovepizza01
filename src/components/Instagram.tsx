import { motion } from 'framer-motion'
import { INSTAGRAM_URL, instagramPosts } from '../data/instagram'

function InstagramIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Instagram() {
  return (
    <section id="instagram" className="relative py-24 md:py-32 px-6 grain">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl">
            Instagram
          </h2>
          <p className="text-smoke mt-4 text-base sm:text-lg">
            Siga-nos no Instagram{' '}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ember-2 hover:text-cheese transition-colors font-medium"
            >
              @welovepizzadelivery
            </a>
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {instagramPosts.map((post, i) => (
            <motion.a
              key={post.id}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-white/10 hover:border-ember-2/40 transition-colors"
              aria-label={post.alt}
            >
              <img
                src={post.image}
                alt={post.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-char/0 group-hover:bg-char/55 transition-colors duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-cream">
                  <InstagramIcon size={28} />
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 text-center"
        >
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/15 hover:border-ember-2 text-cream hover:text-ember-2 font-semibold px-7 py-3.5 rounded-full text-sm transition-colors"
          >
            <InstagramIcon size={18} />
            Ver perfil no Instagram
          </a>
        </motion.div>
      </div>
    </section>
  )
}
