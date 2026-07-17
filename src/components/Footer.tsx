import { Flame, MessageCircle } from 'lucide-react'
import { stores } from '../data/stores'

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 9h3V6h-3c-1.66 0-3 1.34-3 3v2H9v3h2v7h3v-7h3l1-3h-4v-2c0-.55.45-1 1-1z" />
    </svg>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="footer" className="relative pt-20 pb-8 px-6 border-t border-white/10 grain">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Flame className="text-ember-2" size={22} />
            <span className="font-display font-bold text-lg">
              We Love <span className="text-ember">Pizza</span>
            </span>
          </div>
          <p className="text-smoke text-sm max-w-xs">
            Massa artesanal, ingredientes selecionados e forno a lenha. O sabor que conquista
            Fortaleza desde sempre.
          </p>
          <div className="flex gap-3 mt-5">
            <a
              href="https://www.instagram.com/welovepizzadelivery/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-ember-2 hover:text-ember-2 transition-colors"
            >
              <InstagramIcon />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-ember-2 hover:text-ember-2 transition-colors"
            >
              <FacebookIcon />
            </a>
            <a
              href="#"
              aria-label="WhatsApp"
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-ember-2 hover:text-ember-2 transition-colors"
            >
              <MessageCircle size={16} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-cream mb-4 text-sm uppercase tracking-wide">Links</h3>
          <ul className="space-y-2.5 text-sm text-smoke">
            <li><a href="#hero" className="hover:text-cream transition-colors">Início</a></li>
            <li><a href="#cardapio" className="hover:text-cream transition-colors">Cardápio</a></li>
            <li><a href="#galeria" className="hover:text-cream transition-colors">Galeria</a></li>
            <li><a href="#instagram" className="hover:text-cream transition-colors">Instagram</a></li>
            <li><a href="#lojas" className="hover:text-cream transition-colors">Nossas Lojas</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-cream mb-4 text-sm uppercase tracking-wide">Lojas</h3>
          <ul className="space-y-2.5 text-sm text-smoke">
            {stores.map((s) => (
              <li key={s.id}>
                <a href="#lojas" className="hover:text-cream transition-colors">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-cream mb-4 text-sm uppercase tracking-wide">Contato</h3>
          <ul className="space-y-2.5 text-sm text-smoke">
            <li>[email protected]</li>
            <li>(85) 3222-1010</li>
            <li>Fortaleza, CE — Brasil</li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-14 pt-6 border-t border-white/10 text-xs text-smoke/60 flex flex-col sm:flex-row justify-between gap-2">
        <span>© {year} We Love Pizza. Todos os direitos reservados.</span>
        <span>Feito com 🍕 e fogo de lenha em Fortaleza.</span>
      </div>
    </footer>
  )
}
