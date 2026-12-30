# Rei do Lar – site

## Rodar no computador
```
npm install
npm run dev
```

## Publicar (Vercel)
Suba esta pasta no GitHub e importe na Vercel. Ela reconhece o Vite sozinha (build: `npm run build`, saída: `dist`).

## Onde mexer
- **Produtos:** `src/data/products.ts`. Para adicionar um, copie um bloco `{ ... }`, troque `id`, `name`, `category` (`eletrica`, `hidraulica` ou `ferramentas`), `brand` e a lista `images`.
- **Fotos dos produtos:** pasta `public/produtos/`. No produto, use o caminho `/produtos/nome-da-foto.webp`.
- **WhatsApp, endereço, Instagram:** `src/data/store.ts`.
- **Medir os cliques no WhatsApp:** em `src/data/store.ts`, cole o ID do Pixel da Meta em `metaPixelId` (e o do GA4 em `ga4Id`, se usar). Cada clique em qualquer botão de WhatsApp vira o evento **Contact** no Pixel.
- **Perguntas frequentes e depoimentos:** `src/data/store.ts`.

