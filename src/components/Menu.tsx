import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { menu, type Tag } from '../data/menu'

const tagStyles: Record<Tag, string> = {
  'Mais Pedida': 'bg-ember text-cream',
  Nova: 'bg-cheese text-char',
  Premium: 'bg-gradient-to-r from-ember-2 to-cheese text-char',
  Apimentada: 'bg-ember-2 text-cream',
  Doce: 'bg-cheese text-char',
}

export default function Menu() {
  const [active, setActive] = useState(menu[0].id)
  const category = menu.find((c) => c.id === active)!

  return (
    <section id="cardapio" className="relative py-24 md:py-32 px-6 grain">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-ember-2 font-semibold text-sm tracking-[0.2em] uppercase">
            Cardápio
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl mt-3">
            Preparada na hora, do jeito que tem que ser.
          </h2>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-10 no-scrollbar justify-start md:justify-center">
          {menu.map((c) => (
            <button
              key={c.id}
              data-active={active === c.id}
              onClick={() => setActive(c.id)}
              className={`tab-underline shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                active === c.id
                  ? 'bg-white/10 text-cream'
                  : 'text-smoke hover:text-cream hover:bg-white/5'
              }`}
            >
              <span>{c.emoji}</span> {c.label}
            </button>
          ))}
        </div>

        {/* Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10"
          >
            {category.items.map((item) => (
              <div key={item.name} className="group">
                <div className="charred-edge-sm relative h-44 overflow-hidden mb-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {item.tag && (
                    <span
                      className={`absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full ${tagStyles[item.tag]}`}
                    >
                      {item.tag}
                    </span>
                  )}
                </div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-semibold text-lg leading-snug">
                    {item.name}
                  </h3>
                  <span className="text-cheese font-bold whitespace-nowrap shrink-0">
                    {item.price}
                  </span>
                </div>
                <p className="text-smoke text-sm mt-1.5">{item.description}</p>
                <p className="text-smoke/60 text-xs mt-1.5 italic">{item.ingredients}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
