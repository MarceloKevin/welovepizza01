import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import logo from '../assets/img/logo.png'

const embers = Array.from({ length: 14 }, (_, i) => i)
const leaves = Array.from({ length: 6 }, (_, i) => i)

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden grain"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1574126154517-d1e0d89ef734?w=1920&q=80&auto=format&fit=crop"
          alt="Pizza artesanal saindo do forno a lenha, com fogo e fumaça"
          className="w-full h-full object-cover scale-110"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(18,9,9,0.55) 0%, rgba(18,9,9,0.75) 55%, rgba(18,9,9,0.97) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(18,9,9,0.85) 100%)' }}
        />
      </div>

      {/* Floating embers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {embers.map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${(i * 7.3) % 100}%`,
              bottom: '-5%',
              width: 3 + (i % 3),
              height: 3 + (i % 3),
              background: i % 2 === 0 ? '#FF6B00' : '#FFD54F',
              boxShadow: '0 0 8px 2px rgba(255,107,0,0.7)',
            }}
            animate={{
              y: ['0%', '-120vh'],
              x: [0, i % 2 === 0 ? 30 : -30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 9 + (i % 5),
              repeat: Infinity,
              delay: i * 0.7,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Floating basil leaves */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-70">
        {leaves.map((i) => (
          <motion.svg
            key={i}
            width="22"
            height="22"
            viewBox="0 0 24 24"
            className="absolute"
            style={{ left: `${10 + i * 15}%`, top: '-8%' }}
            animate={{
              y: ['0vh', '115vh'],
              rotate: [0, 180, 360],
              x: [0, i % 2 === 0 ? 40 : -40, 0],
            }}
            transition={{ duration: 16 + i * 2, repeat: Infinity, delay: i * 2.2, ease: 'linear' }}
          >
            <path
              d="M12 2C7 2 3 7 3 13c0 5 4 9 9 9s9-4 9-9c0-6-4-11-9-11z"
              fill="#4d7c3a"
              opacity="0.8"
            />
            <path d="M12 4v16" stroke="#2f4f27" strokeWidth="0.8" opacity="0.6" />
          </motion.svg>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center flex flex-col items-center pt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-6"
        >
          <img
            src={logo}
            alt="We Love Pizza Delivery"
            className="w-48 sm:w-56 md:w-64 h-auto mx-auto drop-shadow-[0_8px_24px_rgba(0,0,0,0.55)]"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
          className="font-display font-bold text-4xl sm:text-5xl md:text-6xl leading-[1.08] text-glow"
        >
          O sabor que conquista <span className="text-ember">Fortaleza.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
          className="mt-5 text-smoke text-base sm:text-lg max-w-xl"
        >
          Massa artesanal fermentada por 48 horas, queijo de verdade e ingredientes
          selecionados, preparados na hora em forno a lenha.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: 'easeOut' }}
          className="mt-9 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#lojas"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-ember to-ember-2 text-cream font-semibold px-8 py-4 rounded-full text-base hover:brightness-110 hover:scale-[1.03] active:scale-95 transition-all ember-glow"
          >
            🍕 Nossas Lojas
          </a>
          <a
            href="#cardapio"
            className="inline-flex items-center justify-center gap-2 border border-white/25 text-cream font-medium px-8 py-4 rounded-full text-base hover:bg-white/10 hover:border-white/40 transition-all"
          >
            <BookOpen size={18} /> Ver Cardápio
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-7 left-1/2 -translate-x-1/2 w-6 h-10 rounded-full border border-white/25 flex justify-center pt-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <motion.span
          className="w-1 h-2 rounded-full bg-cheese"
          animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
      </motion.div>
    </section>
  )
}
