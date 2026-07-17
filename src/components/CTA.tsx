import { motion } from 'framer-motion'

export default function CTA() {
  return (
    <section className="relative py-32 md:py-40 px-6 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=1920&q=80&auto=format&fit=crop"
          alt="Mesa farta com pizzas artesanais recém-preparadas"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(18,9,9,0.85), rgba(18,9,9,0.93))' }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-2xl mx-auto text-center"
      >
        <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-glow">
          A melhor pizza da cidade está esperando por você.
        </h2>
        <p className="text-smoke mt-5 text-base sm:text-lg">
          Escolha a unidade mais perto de você e sinta o cheiro do forno a lenha em minutos.
        </p>
        <a
          href="#lojas"
          className="mt-9 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-ember to-ember-2 text-cream font-semibold px-9 py-4 rounded-full text-base hover:brightness-110 hover:scale-[1.04] active:scale-95 transition-all ember-glow"
        >
          🍕 Escolher Minha Loja
        </a>
      </motion.div>
    </section>
  )
}
