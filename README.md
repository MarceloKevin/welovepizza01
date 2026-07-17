# We Love Pizza — Landing Page

Landing page premium, animada e otimizada para conversão, desenvolvida para a pizzaria
**We Love Pizza** (Fortaleza/CE).

## Stack

- **Vite + React 19 + TypeScript**
- **Tailwind CSS v4** (tokens de tema em `src/index.css`, via `@theme`)
- **Framer Motion** — animações de entrada, parallax de partículas e transições de tabs
- **Lucide Icons**

## Identidade visual

- Fundo `#120909` (preto avermelhado), vermelho `#E53935`, laranja-forno `#FF6B00`, amarelo-queijo `#FFD54F`
- Tipografia: **Playfair Display** (títulos) + **Inter** (texto)
- Elemento de assinatura: bordas "chamuscadas" (`charred-edge` / `charred-edge-sm` em `index.css`),
  usadas nos cards de loja e do cardápio — uma referência direta à pá de pizza e ao forno a lenha,
  no lugar de cantos arredondados genéricos.

## Estrutura

```
src/
  components/
    Header.tsx     → header fixo, reduz e ganha blur ao rolar
    Hero.tsx       → hero cinematográfico com brasas e folhas de manjericão flutuantes
    Stores.tsx     → grid das 5 lojas com cards premium
    Menu.tsx       → cardápio com 8 categorias em abas (32 itens no total)
    Gallery.tsx    → galeria estilo masonry com lightbox
    CTA.tsx        → seção final de conversão
    Footer.tsx     → rodapé com links, lojas e redes sociais
  data/
    stores.ts, menu.ts, gallery.ts → conteúdo centralizado, fácil de editar
  index.css        → tokens de cor/tipografia e efeitos de assinatura
```

## Como editar o conteúdo

Todo o conteúdo (lojas, cardápio, preços, fotos) está centralizado em `src/data/`.
Basta editar esses arquivos — nenhum componente precisa ser tocado para trocar textos,
preços ou imagens.

> As imagens usadas são fotos de banco (Unsplash) para fins de demonstração. Antes de publicar,
> troque pelas fotos reais da casa em `src/data/*.ts` (campo `image`/`src`).

## Rodando localmente

```bash
npm install
npm run dev       # ambiente de desenvolvimento
npm run build     # build de produção (gera a pasta dist/)
npm run preview   # pré-visualiza o build de produção
```

## SEO

- Meta description, Open Graph e Twitter Card configurados em `index.html`
- Dados estruturados `schema.org/Restaurant` com as 5 unidades
- Hierarquia de headings (H1 no hero, H2 por seção)
- `alt` descritivo em todas as imagens, `loading="lazy"` fora do hero

## Acessibilidade e performance

- Contraste alto entre texto e fundo em todas as seções
- Foco de teclado visível (padrão do navegador preservado)
- `prefers-reduced-motion` respeitado — animações são desativadas automaticamente
- Imagens abaixo da dobra carregam com lazy loading
