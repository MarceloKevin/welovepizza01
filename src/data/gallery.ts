export interface GalleryPhoto {
  id: string
  src: string
  alt: string
  tall?: boolean
}

export const gallery: GalleryPhoto[] = [
  {
    id: 'g1',
    src: 'https://images.unsplash.com/photo-1574126154517-d1e0d89ef734?w=900&q=80&auto=format&fit=crop',
    alt: 'Forno a lenha aceso preparando pizza artesanal',
    tall: true,
  },
  {
    id: 'g2',
    src: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&q=80&auto=format&fit=crop',
    alt: 'Pizza Marguerita recém-saída do forno',
  },
  {
    id: 'g3',
    src: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=900&q=80&auto=format&fit=crop',
    alt: 'Queijo derretendo sobre massa artesanal',
  },
  {
    id: 'g4',
    src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&q=80&auto=format&fit=crop',
    alt: 'Ambiente aconchegante da pizzaria We Love Pizza',
    tall: true,
  },
  {
    id: 'g5',
    src: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?w=900&q=80&auto=format&fit=crop',
    alt: 'Manjericão fresco colhido para o preparo',
  },
  {
    id: 'g6',
    src: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=900&q=80&auto=format&fit=crop',
    alt: 'Clientes brindando à mesa com pizza artesanal',
  },
  {
    id: 'g7',
    src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&q=80&auto=format&fit=crop',
    alt: 'Pizza premium com ingredientes selecionados',
    tall: true,
  },
  {
    id: 'g8',
    src: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=900&q=80&auto=format&fit=crop',
    alt: 'Fatia de pizza sendo servida com fio de queijo',
  },
  {
    id: 'g9',
    src: 'https://images.unsplash.com/photo-1571066811602-716837d681de?w=900&q=80&auto=format&fit=crop',
    alt: 'Mesa farta com pizzas variadas da casa',
  },
]
