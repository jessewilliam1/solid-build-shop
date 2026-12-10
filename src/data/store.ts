export const storeConfig = {
  name: "Rei do Lar",
  fullName: "Rei do Lar Materiais de Construção",
  slogan: "Material de construção no Novo Aleixo, Manaus",
  description:
    "Material elétrico, hidráulico e ferramentas no Novo Aleixo, em Manaus. Consulte preços e faça seu orçamento direto pelo WhatsApp.",
  contact: {
    whatsapp: "5592982825085",
    whatsappDisplay: "(92) 98282-5085",
    phone: "(92) 98282-5085",
    email: "contato@reidolar.com.br",
    address: "Av. João Câmara, Nº 642 – Novo Aleixo, Manaus – AM, CEP 69098-165",
    addressShort: "Av. João Câmara, 642 – Novo Aleixo",
  },
  social: {
    instagram: "https://www.instagram.com/_reidolar_/",
    instagramHandle: "@_reidolar_",
  },
  whatsappMessage: "Olá! Vim pelo site da Rei do Lar e quero fazer um orçamento.",
  // Cole aqui o ID do Pixel da Meta (só os números) para contar cada clique no WhatsApp como evento "Contact".
  metaPixelId: "",
  // Cole aqui o ID do Google Analytics 4 (ex.: G-XXXXXXXXXX), se usar.
  ga4Id: "",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Av+João+Câmara+642+Novo+Aleixo+Manaus+AM",
  mapsEmbed:
    "https://www.google.com/maps?q=Av.+Jo%C3%A3o+C%C3%A2mara,+642+-+Novo+Aleixo,+Manaus+-+AM&output=embed",
};

export const benefits = [
  { icon: "ShieldCheck", title: "Marcas de confiança", description: "Tramontina, Astra e Stanley na prateleira." },
  { icon: "Truck", title: "Entrega em Manaus", description: "Levamos o material até a sua obra." },
  { icon: "CreditCard", title: "Cartão, PIX e dinheiro", description: "Todas as bandeiras. PIX com condição especial." },
  { icon: "MessageCircle", title: "Orçamento no WhatsApp", description: "Mande a lista e receba o valor atualizado." },
];

export const testimonials = [
  {
    id: 1,
    name: "Lúcio Flávio (PQD)",
    city: "Manaus, AM",
    text: "O melhor do Novo Aleixo. Atendimento Excelente. Preços acessíveis e ainda tem um cafezinho!",
    rating: 5,
  },
  {
    id: 2,
    name: "Gizelia Memória",
    city: "Manaus, AM",
    text: "Muito bom atendimento e o mais importante de tudo; preço baixo e produtos de ótima qualidade.",
    rating: 5,
  },
  {
    id: 3,
    name: "João Victor",
    city: "Manaus, AM",
    text: "Ótimos produtos, muita variedade de material, atendimento excelente.",
    rating: 5,
  },
  {
    id: 4,
    name: "Miqueias Vale",
    city: "Manaus, AM",
    text: "Ótimo lugar para fazer suas compras de material de construção.",
    rating: 5,
  },
];

export const faqItems = [
  {
    category: "Pedidos e orçamento",
    questions: [
      {
        q: "Como faço meu pedido?",
        a: 'Escolha o produto e toque em "Consultar preço". Você cai direto no nosso WhatsApp com o nome do produto já escrito. Se forem vários itens, adicione todos à lista de orçamento e envie tudo de uma vez.',
      },
      {
        q: "Por que o site não mostra os preços?",
        a: "Preço de material muda com frequência e varia com a quantidade. Pelo WhatsApp você recebe o valor atualizado e a condição certa para o seu volume.",
      },
      {
        q: "Posso mandar minha lista de materiais?",
        a: "Pode. Mande a lista digitada ou uma foto dela no WhatsApp (92) 98282-5085 que a gente orça tudo junto.",
      },
      {
        q: "Não achei o produto no site. Vocês têm?",
        a: "O site mostra só uma parte do que temos na loja. Pergunte pelo WhatsApp: a gente confirma se tem e passa o valor.",
      },
      { q: "Qual o pedido mínimo?", a: "Não temos pedido mínimo. Você compra a quantidade que precisar." },
    ],
  },
  {
    category: "Entrega",
    questions: [
      {
        q: "Qual o prazo de entrega?",
        a: "Depende da região de Manaus e da disponibilidade do produto. Em geral, entregamos em 1 a 5 dias úteis.",
      },
      { q: "Vocês entregam na obra?", a: "Sim. Entregamos direto na obra em Manaus e região." },
      {
        q: "Qual o custo de entrega?",
        a: "O frete é calculado pela distância e pelo volume do pedido. Consulte pelo WhatsApp.",
      },
    ],
  },
  {
    category: "Produtos",
    questions: [
      { q: "Os produtos têm garantia?", a: "Sim. Todos seguem a garantia do fabricante." },
      {
        q: "Trabalham com quais marcas?",
        a: "Tramontina, Astra e Stanley, entre outras marcas do mercado.",
      },
    ],
  },
  {
    category: "Pagamento",
    questions: [
      {
        q: "Quais formas de pagamento?",
        a: "Cartões de crédito (Visa, Mastercard, Elo, Hipercard, American Express), PIX, dinheiro e transferência.",
      },
      { q: "Tem desconto no PIX?", a: "Pagamentos via PIX têm condição especial. Consulte pelo WhatsApp." },
    ],
  },
];
