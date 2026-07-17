export interface Store {
  id: string
  name: string
  neighborhood: string
  address: string
  hours: string
  phone: string
  image: string
}

export const stores: Store[] = [
  {
    id: 'pontes-vieira',
    name: 'We Love Pontes Vieira',
    neighborhood: 'Pontes Vieira',
    address: 'Av. Pontes Vieira, 1520 — Fortaleza, CE',
    hours: 'Ter a Dom · 18h às 23h30',
    phone: '(85) 3222-1010',
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200&q=80&auto=format&fit=crop',
  },
  {
    id: 'messejana',
    name: 'We Love Messejana',
    neighborhood: 'Messejana',
    address: 'Av. Frei Cirilo, 880 — Fortaleza, CE',
    hours: 'Ter a Dom · 18h às 23h30',
    phone: '(85) 3222-2020',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80&auto=format&fit=crop',
  },
  {
    id: 'kennedy',
    name: 'We Love Kennedy',
    neighborhood: 'Kennedy',
    address: 'Av. Presidente Kennedy, 640 — Fortaleza, CE',
    hours: 'Ter a Dom · 18h às 23h30',
    phone: '(85) 3222-3030',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80&auto=format&fit=crop',
  },
  {
    id: 'cj-ceara',
    name: 'We Love Cj Ceará',
    neighborhood: 'Conjunto Ceará',
    address: 'Rua Justiniano de Serpa, 210 — Fortaleza, CE',
    hours: 'Ter a Dom · 18h às 23h30',
    phone: '(85) 3222-4040',
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=1200&q=80&auto=format&fit=crop',
  },
  {
    id: 'itaperi',
    name: 'We Love Itaperi',
    neighborhood: 'Itaperi',
    address: 'Av. Alberto Craveiro, 3040 — Fortaleza, CE',
    hours: 'Ter a Dom · 18h às 23h30',
    phone: '(85) 3222-5050',
    image: 'https://images.unsplash.com/photo-1548369937-47519962c11a?w=1200&q=80&auto=format&fit=crop',
  },
]
