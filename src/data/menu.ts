export type Tag = 'Mais Pedida' | 'Nova' | 'Premium' | 'Apimentada' | 'Doce'

export interface MenuItem {
  name: string
  description: string
  ingredients: string
  price: string
  tag?: Tag
  image: string
}

export interface MenuCategory {
  id: string
  label: string
  emoji: string
  items: MenuItem[]
}

const img = (id: string) => `https://images.unsplash.com/${id}?w=800&q=80&auto=format&fit=crop`

export const menu: MenuCategory[] = [
  {
    id: 'promocoes',
    label: 'Promoções',
    emoji: '🍕',
    items: [
      {
        name: 'Terça da Marguerita',
        description: 'A clássica que abriu as portas da casa, no preço de terça.',
        ingredients: 'Molho de tomate italiano, muçarela de búfala, manjericão fresco',
        price: 'R$ 39,90',
        tag: 'Mais Pedida',
        image: img('photo-1548365328-9f547fb09530'),
      },
      {
        name: 'Dupla Calabresa',
        description: 'Duas médias por um preço só, direto do forno a lenha.',
        ingredients: 'Calabresa artesanal, cebola roxa, azeitonas pretas, orégano',
        price: 'R$ 54,90',
        image: img('photo-1594007654729-407eedc4be65'),
      },
      {
        name: 'Combo Família',
        description: 'Pizza grande, refrigerante 2L e borda recheada de cortesia.',
        ingredients: 'Muçarela, presunto, milho, catupiry, borda de catupiry',
        price: 'R$ 69,90',
        tag: 'Mais Pedida',
        image: img('photo-1571066811602-716837d681de'),
      },
      {
        name: 'Meia-Noite',
        description: 'Válida após 22h, para quem chega faminto de madrugada.',
        ingredients: 'Molho de tomate, muçarela, calabresa, pimenta biquinho',
        price: 'R$ 44,90',
        image: img('photo-1517433670267-08bbd4be890f'),
      },
    ],
  },
  {
    id: 'campeoes-do-mundo',
    label: 'Campeões do Mundo',
    emoji: '🌍',
    items: [
      {
        name: 'Napoletana DOC',
        description: 'Receita fiel à tradição de Nápoles, massa de 48h de fermentação.',
        ingredients: 'San Marzano, búfala DOP, manjericão, azeite extravirgem',
        price: 'R$ 68,90',
        tag: 'Premium',
        image: img('photo-1513104890138-7c749659a591'),
      },
      {
        name: 'Diavola Romana',
        description: 'A picante mais premiada em concursos de pizza no Brasil.',
        ingredients: 'Salame picante, muçarela, pimenta calabresa, mel trufado',
        price: 'R$ 64,90',
        tag: 'Apimentada',
        image: img('photo-1600891964599-f61ba0e24092'),
      },
      {
        name: 'Quattro Formaggi Ouro',
        description: 'Vencedora do campeonato cearense de pizzas artesanais 2024.',
        ingredients: 'Gorgonzola, parmesão, provolone, muçarela de búfala',
        price: 'R$ 72,90',
        tag: 'Premium',
        image: img('photo-1565299624946-b28f40a0ae38'),
      },
      {
        name: 'Tartufo Bianco',
        description: 'Base branca com toque de trufa negra, sem molho de tomate.',
        ingredients: 'Creme de queijo, cogumelos paris, azeite de trufa, rúcula',
        price: 'R$ 79,90',
        tag: 'Premium',
        image: img('photo-1533777857889-4be7c70b33f7'),
      },
    ],
  },
  {
    id: 'tradicionais',
    label: 'Tradicionais',
    emoji: '🔥',
    items: [
      {
        name: 'Marguerita Clássica',
        description: 'A simplicidade que define uma boa pizzaria.',
        ingredients: 'Molho de tomate, muçarela, manjericão, azeite',
        price: 'R$ 42,90',
        tag: 'Mais Pedida',
        image: img('photo-1548365328-9f547fb09530'),
      },
      {
        name: 'Calabresa Acebolada',
        description: 'Fatias generosas de calabresa defumada na brasa.',
        ingredients: 'Calabresa, cebola caramelizada, muçarela, orégano',
        price: 'R$ 44,90',
        image: img('photo-1594007654729-407eedc4be65'),
      },
      {
        name: 'Portuguesa da Casa',
        description: 'Receita de família, na medida certa de cada ingrediente.',
        ingredients: 'Presunto, ovos, cebola, ervilha, azeitona, muçarela',
        price: 'R$ 46,90',
        image: img('photo-1571066811602-716837d681de'),
      },
      {
        name: 'Frango com Catupiry',
        description: 'A preferida nacional, com catupiry original.',
        ingredients: 'Frango desfiado, catupiry, milho, muçarela',
        price: 'R$ 46,90',
        tag: 'Mais Pedida',
        image: img('photo-1517433670267-08bbd4be890f'),
      },
      {
        name: 'Mista Especial',
        description: 'Presunto e muçarela sem enrolação, para quem não abre mão do clássico.',
        ingredients: 'Presunto, muçarela, orégano',
        price: 'R$ 41,90',
        image: img('photo-1548365328-9f547fb09530'),
      },
    ],
  },
  {
    id: 'especiais',
    label: 'Especiais',
    emoji: '⭐',
    items: [
      {
        name: 'Camarão na Brasa',
        description: 'Camarões grelhados na hora, finalizados com raspas de limão siciliano.',
        ingredients: 'Camarão, catupiry, cebolinha, raspas de limão',
        price: 'R$ 74,90',
        tag: 'Premium',
        image: img('photo-1600891964599-f61ba0e24092'),
      },
      {
        name: 'Costela Desfiada',
        description: 'Costela de 8 horas no defumador, desfiada na hora do preparo.',
        ingredients: 'Costela defumada, cebola roxa, molho barbecue artesanal',
        price: 'R$ 67,90',
        tag: 'Nova',
        image: img('photo-1565299624946-b28f40a0ae38'),
      },
      {
        name: 'Rúcula com Parma',
        description: 'Presunto parma fatiado na hora, servido fresco sobre a pizza quente.',
        ingredients: 'Presunto parma, rúcula, parmesão em lascas, tomate seco',
        price: 'R$ 69,90',
        image: img('photo-1533777857889-4be7c70b33f7'),
      },
      {
        name: 'Figo com Gorgonzola',
        description: 'Combinação agridoce que virou queridinha da casa.',
        ingredients: 'Figo caramelizado, gorgonzola, mel, nozes',
        price: 'R$ 66,90',
        tag: 'Nova',
        image: img('photo-1513104890138-7c749659a591'),
      },
    ],
  },
  {
    id: 'premium',
    label: 'Premium',
    emoji: '🧀',
    items: [
      {
        name: 'Búfala Dupla',
        description: 'Duas camadas de muçarela de búfala importada, para os fãs de queijo.',
        ingredients: 'Muçarela de búfala, molho san marzano, manjericão',
        price: 'R$ 78,90',
        tag: 'Premium',
        image: img('photo-1565299624946-b28f40a0ae38'),
      },
      {
        name: 'Filé Mignon ao Vinho',
        description: 'Tiras de filé mignon selado, finalizado com redução de vinho tinto.',
        ingredients: 'Filé mignon, redução de vinho, cebola perolada, catupiry',
        price: 'R$ 84,90',
        tag: 'Premium',
        image: img('photo-1600891964599-f61ba0e24092'),
      },
      {
        name: 'Trufa Negra & Cogumelos',
        description: 'A mais pedida entre quem busca uma experiência gourmet.',
        ingredients: 'Creme de trufa negra, cogumelos selvagens, parmesão 24 meses',
        price: 'R$ 89,90',
        tag: 'Premium',
        image: img('photo-1533777857889-4be7c70b33f7'),
      },
    ],
  },
  {
    id: 'doces',
    label: 'Doces',
    emoji: '🍫',
    items: [
      {
        name: 'Chocolate com Morango',
        description: 'Massa fina crocante, coberta de chocolate meio amargo derretido.',
        ingredients: 'Chocolate belga, morangos frescos, leite condensado',
        price: 'R$ 46,90',
        tag: 'Doce',
        image: img('photo-1541745537411-b8046dc6d66c'),
      },
      {
        name: 'Banana com Canela',
        description: 'Banana caramelizada na hora com um toque de canela do Ceilão.',
        ingredients: 'Banana, canela, açúcar de confeiteiro, leite condensado',
        price: 'R$ 42,90',
        tag: 'Doce',
        image: img('photo-1594007654729-407eedc4be65'),
      },
      {
        name: 'Nutella com Avelãs',
        description: 'A sobremesa favorita da criançada — e dos adultos também.',
        ingredients: 'Creme de avelã, avelãs tostadas, açúcar de confeiteiro',
        price: 'R$ 48,90',
        tag: 'Mais Pedida',
        image: img('photo-1571066811602-716837d681de'),
      },
      {
        name: 'Doce de Leite com Coco',
        description: 'Sabor bem brasileiro, finalizado com coco fresco ralado na hora.',
        ingredients: 'Doce de leite, coco fresco, leite condensado',
        price: 'R$ 44,90',
        tag: 'Doce',
        image: img('photo-1517433670267-08bbd4be890f'),
      },
    ],
  },
  {
    id: 'bebidas',
    label: 'Bebidas',
    emoji: '🥤',
    items: [
      {
        name: 'Refrigerante Lata',
        description: 'Coca-Cola, Guaraná ou Coca Zero, gelados na medida certa.',
        ingredients: 'Lata 350ml',
        price: 'R$ 7,90',
        image: img('photo-1552539618-7eec9b4d1796'),
      },
      {
        name: 'Suco Natural',
        description: 'Feito na hora com frutas selecionadas da estação.',
        ingredients: 'Maracujá, morango ou abacaxi com hortelã',
        price: 'R$ 12,90',
        image: img('photo-1541745537411-b8046dc6d66c'),
      },
      {
        name: 'Água com Gás',
        description: 'Bem gelada, do jeito que combina com uma boa fatia.',
        ingredients: '500ml',
        price: 'R$ 6,90',
        image: img('photo-1552539618-7eec9b4d1796'),
      },
      {
        name: 'Chopp Artesanal',
        description: 'Rótulo local, direto do barril, servido na taça gelada.',
        ingredients: '400ml',
        price: 'R$ 16,90',
        tag: 'Nova',
        image: img('photo-1571066811602-716837d681de'),
      },
    ],
  },
  {
    id: 'adicionais',
    label: 'Adicionais',
    emoji: '➕',
    items: [
      {
        name: 'Borda Recheada Catupiry',
        description: 'Acrescente à sua pizza favorita.',
        ingredients: 'Catupiry original',
        price: '+ R$ 12,90',
        image: img('photo-1594007654729-407eedc4be65'),
      },
      {
        name: 'Borda Recheada Cheddar',
        description: 'Para quem não abre mão de mais queijo.',
        ingredients: 'Cheddar cremoso',
        price: '+ R$ 12,90',
        image: img('photo-1565299624946-b28f40a0ae38'),
      },
      {
        name: 'Porção de Parmesão',
        description: 'Lascas de parmesão 24 meses à parte.',
        ingredients: 'Parmesão em lascas',
        price: '+ R$ 9,90',
        image: img('photo-1533777857889-4be7c70b33f7'),
      },
      {
        name: 'Molho Extra',
        description: 'Barbecue artesanal, alho ou pimenta da casa.',
        ingredients: '50ml',
        price: '+ R$ 4,90',
        image: img('photo-1600891964599-f61ba0e24092'),
      },
    ],
  },
]
