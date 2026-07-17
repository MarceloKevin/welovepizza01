import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, ArrowRight } from 'lucide-react'
import { stores } from '../data/stores'

export default function Stores() {
  return (
    <section id="lojas" className="relative py-24 md:py-32 px-6 grain">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-ember-2 font-semibold text-sm tracking-[0.2em] uppercase">
            Onde estamos
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl mt-3">
            Escolha a unidade mais próxima.
          </h2>
          <p className="text-smoke mt-4">
            Cinco endereços em Fortaleza, um só padrão de qualidade.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {stores.map((store, i) => (
            <motion.div
              key={store.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="group relative rounded-3xl overflow-hidden border border-white/10 hover:border-ember-2/40 transition-all hover:-translate-y-2 duration-500"
              style={{ backgroundColor: 'rgba(28,15,13,0.6)' }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={store.image}
                  alt={`Fachada ou ambiente da loja ${store.name}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, transparent 40%, rgba(18,9,9,0.9) 100%)',
                  }}
                />
                <div className="absolute bottom-3 left-4 flex items-center gap-1.5 text-cheese text-xs font-semibold uppercase tracking-wide">
                  <MapPin size={13} /> {store.neighborhood}
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-display font-semibold text-xl mb-3">{store.name}</h3>
                <ul className="space-y-2 text-sm text-smoke">
                  <li className="flex items-start gap-2">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-ember-2" />
                    {store.address}
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock size={15} className="shrink-0 text-ember-2" />
                    {store.hours}
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone size={15} className="shrink-0 text-ember-2" />
                    {store.phone}
                  </li>
                </ul>

                <button className="mt-6 w-full inline-flex items-center justify-center gap-2 border border-white/15 group-hover:border-ember-2 group-hover:bg-ember-2/10 text-cream font-medium py-3 rounded-full text-sm transition-all">
                  Ver Detalhes
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
