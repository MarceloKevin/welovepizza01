export interface InstagramPost {
  id: string
  image: string
  alt: string
  href: string
}

export const INSTAGRAM_URL = 'https://www.instagram.com/welovepizzadelivery/'

/**
 * Últimas postagens exibidas na seção Instagram.
 * Troque `image` e `href` pelas URLs reais de cada post do perfil.
 * (O Instagram exige API autenticada para feed ao vivo.)
 */
export const instagramPosts: InstagramPost[] = [
  {
    id: 'ig1',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80&auto=format&fit=crop',
    alt: 'Pizza Marguerita recém-saída do forno a lenha',
    href: INSTAGRAM_URL,
  },
  {
    id: 'ig2',
    image: 'https://images.unsplash.com/photo-1574126154517-d1e0d89ef734?w=800&q=80&auto=format&fit=crop',
    alt: 'Forno a lenha preparando pizza artesanal',
    href: INSTAGRAM_URL,
  },
  {
    id: 'ig3',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80&auto=format&fit=crop',
    alt: 'Pizza premium com ingredientes selecionados',
    href: INSTAGRAM_URL,
  },
  {
    id: 'ig4',
    image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=800&q=80&auto=format&fit=crop',
    alt: 'Queijo derretendo sobre massa artesanal',
    href: INSTAGRAM_URL,
  },
  {
    id: 'ig5',
    image: 'https://images.unsplash.com/photo-1571066811602-716837d681de?w=800&q=80&auto=format&fit=crop',
    alt: 'Mesa farta com pizzas variadas da casa',
    href: INSTAGRAM_URL,
  },
  {
    id: 'ig6',
    image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?w=800&q=80&auto=format&fit=crop',
    alt: 'Manjericão fresco para o preparo',
    href: INSTAGRAM_URL,
  },
]
