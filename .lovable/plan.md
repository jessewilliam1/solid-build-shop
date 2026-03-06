

# Loja Virtual de Materiais de Construção — [NOME_DA_LOJA]

## Visão Geral
Site vitrine profissional para materiais de construção, com visual sólido e confiável, mobile-first, sem carrinho/checkout interno — cada produto redireciona para link externo de compra.

## Paleta de Cores
- **Fundo:** branco / off-white
- **Textos:** cinza escuro
- **Primária:** azul escuro profissional
- **Accent/CTA:** laranja discreto
- **Neutros:** cinza claro e médio

## Dados Centralizados
Arquivo de configuração único (`src/data/`) com:
- Dados da loja (nome, logo, contato, redes sociais)
- Produtos (id, nome, categoria, marca, preços, unidade, buyLink, badges, imagens)
- Categorias, banners, depoimentos, FAQ

## Páginas

### 1. Início (Alta Conversão)
- **Header sticky** com logo, menu, busca, hambúrguer mobile
- **Hero banner** com headline forte + CTAs (Ver Produtos / Ofertas)
- **Mini categorias** (Cimento, Tijolos, Areia, Ferramentas, Elétrica, Hidráulica, Tintas, Acabamentos)
- **Benefícios** (qualidade, entrega, preços, atendimento)
- **Mais vendidos** — grid 4-8 produtos
- **Banner intermediário** de campanha
- **Lançamentos** — carrossel
- **Por que escolher [NOME_DA_LOJA]** — bloco de confiança
- **Depoimentos** de clientes
- **Guia rápido de quantidade** + CTA
- **FAQ rápido** (accordion)
- **CTA final** — "Ver todos os produtos"
- **Footer completo**

### 2. Produtos (Catálogo)
- Banner de topo, filtros (categoria, marca, preço), ordenação, grid responsivo, paginação

### 3. Página de Produto Individual
- Galeria de imagens, preço/parcelas, botão "Comprar Agora" (link externo), "Falar no WhatsApp", descrição, specs em accordion, produtos relacionados, CTA fixo no mobile

### 4. Lançamentos
- Banner + grid de produtos novos

### 5. Ofertas
- Produtos com desconto, badge "Oferta", economia visível

### 6. Guia de Medidas / Quantidade
- Página educativa com cálculos (cimento, argamassa, tinta)

### 7. Sobre a Empresa
- História, valores, imagem placeholder

### 8. FAQ
- Accordion completo por categorias (pedidos, entrega, produtos, pagamento)

### 9. Contato
- Formulário (nome, email, mensagem), WhatsApp, telefone, endereço placeholder

## Componentes Reutilizáveis
Header, Footer, ProductCard, TestimonialCard, FAQAccordion, HeroBanner, CTASection, ProductBadge, CatalogFilters, ProductCarousel

## Footer
Links rápidos, políticas (placeholders), contato (WhatsApp, tel, email), redes sociais, newsletter, direitos autorais

## UX/UI
- Mobile-first, totalmente responsivo
- Elementos grandes e clicáveis no mobile
- Microinterações (hover, animações suaves)
- CTAs claros e visíveis
- URLs amigáveis, alt texts, estrutura H1-H3

## Funcionalidade de Compra
- Botão "Comprar Agora" → `product.buyLink` (link externo)
- Sem carrinho ou checkout interno

