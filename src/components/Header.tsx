import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import logo from '../assets/img/logo-c.png'

const links = [
  { label: 'Início', href: '#hero' },
  { label: 'Lojas', href: '#lojas' },
  { label: 'Cardápio', href: '#cardapio' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Instagram', href: '#instagram' },
  { label: 'Contato', href: '#footer' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2' : 'py-4'
      }`}
    >
      <div
        className={`mx-auto max-w-6xl transition-all duration-500 rounded-full flex items-center justify-between px-5 ${
          scrolled
            ? 'bg-char-2/70 backdrop-blur-xl border border-white/10 shadow-lg shadow-black/30 mx-4 md:mx-auto py-2'
            : 'py-3 mx-4 md:mx-auto'
        }`}
        style={scrolled ? { backgroundColor: 'rgba(28,15,13,0.7)' } : undefined}
      >
        <a href="#hero" className="flex items-center shrink-0">
          <img
            src={logo}
            alt="We Love Pizza"
            className={`w-auto transition-all duration-500 ${
              scrolled ? 'h-9' : 'h-11'
            }`}
          />
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-smoke">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-cream transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#lojas"
          className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-ember to-ember-2 text-cream font-semibold text-sm px-5 py-2.5 rounded-full hover:brightness-110 hover:scale-[1.03] active:scale-95 transition-all ember-glow"
        >
          Nossas Lojas
        </a>

        <button
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          className="md:hidden text-cream p-2"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden mx-4 mt-2 rounded-2xl border border-white/10 p-4 flex flex-col gap-1"
          style={{ backgroundColor: 'rgba(18,9,9,0.97)' }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-2.5 px-2 text-smoke hover:text-cream border-b border-white/5 last:border-0"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#lojas"
            onClick={() => setOpen(false)}
            className="mt-3 text-center bg-gradient-to-r from-ember to-ember-2 text-cream font-semibold py-2.5 rounded-full"
          >
            Nossas Lojas
          </a>
        </motion.div>
      )}
    </header>
  )
}
