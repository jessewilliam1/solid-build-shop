export const storeConfig = {
  name: "[NOME_DA_LOJA]",
  slogan: "Materiais de construção com qualidade e confiança",
  description: "Tudo para sua obra em um só lugar. Qualidade, preço justo e atendimento especializado.",
  logo: "/placeholder.svg",
  contact: {
    whatsapp: "5511999999999",
    whatsappDisplay: "(11) 99999-9999",
    phone: "(11) 3333-3333",
    email: "contato@nomeloja.com.br",
    address: "Rua Exemplo, 123 - Bairro - Cidade/UF - CEP 00000-000",
  },
  social: {
    instagram: "https://instagram.com/nomeloja",
    facebook: "https://facebook.com/nomeloja",
  },
  whatsappMessage: "Olá! Gostaria de saber mais sobre os produtos.",
};

export const benefits = [
  {
    icon: "ShieldCheck",
    title: "Produtos de Qualidade",
    description: "Trabalhamos com as melhores marcas do mercado.",
  },
  {
    icon: "Truck",
    title: "Entrega Rápida",
    description: "Entregamos direto na sua obra com agilidade.",
  },
  {
    icon: "BadgeDollarSign",
    title: "Preços Competitivos",
    description: "Os melhores preços para você economizar.",
  },
  {
    icon: "Headset",
    title: "Atendimento Especializado",
    description: "Equipe pronta para orientar sua compra.",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Carlos Silva",
    city: "São Paulo, SP",
    text: "Entrega rápida e material de excelente qualidade. Recomendo para qualquer obra!",
    rating: 5,
  },
  {
    id: 2,
    name: "Maria Oliveira",
    city: "Campinas, SP",
    text: "Preços justos e atendimento nota 10. Encontrei tudo que precisava para minha reforma.",
    rating: 5,
  },
  {
    id: 3,
    name: "João Santos",
    city: "Guarulhos, SP",
    text: "Sou pedreiro e compro sempre aqui. Material de primeira e nunca tive problema.",
    rating: 5,
  },
  {
    id: 4,
    name: "Ana Costa",
    city: "Osasco, SP",
    text: "Reforma completa da minha casa, tudo comprado aqui. Ótima experiência!",
    rating: 4,
  },
];

export const faqItems = [
  {
    category: "Pedidos",
    questions: [
      { q: "Como faço meu pedido?", a: "Basta escolher o produto desejado e clicar em 'Comprar Agora'. Você será redirecionado para nossa página de checkout seguro." },
      { q: "Posso fazer pedido por WhatsApp?", a: "Sim! Entre em contato pelo nosso WhatsApp e nossa equipe terá prazer em ajudá-lo." },
      { q: "Qual o pedido mínimo?", a: "Não temos pedido mínimo. Você pode comprar a quantidade que precisar." },
    ],
  },
  {
    category: "Entrega",
    questions: [
      { q: "Qual o prazo de entrega?", a: "O prazo varia de acordo com sua região e disponibilidade do produto. Em geral, entregamos em 1 a 5 dias úteis." },
      { q: "Vocês entregam na obra?", a: "Sim! Fazemos entrega direto na obra. Consulte disponibilidade para sua região." },
      { q: "Qual o custo de entrega?", a: "O frete é calculado com base na distância e volume do pedido. Para grandes volumes, consulte condições especiais." },
    ],
  },
  {
    category: "Produtos",
    questions: [
      { q: "Os produtos têm garantia?", a: "Sim, todos os produtos seguem a garantia do fabricante." },
      { q: "Trabalham com quais marcas?", a: "Trabalhamos com as principais marcas do mercado como Votorantim, Quartzolit, Tigre, Tramontina, entre outras." },
    ],
  },
  {
    category: "Pagamento",
    questions: [
      { q: "Quais formas de pagamento?", a: "Aceitamos cartão de crédito (até 12x), boleto bancário, PIX e transferência." },
      { q: "Tem desconto no PIX?", a: "Sim! Pagamentos via PIX possuem desconto especial. Confira na página do produto." },
    ],
  },
];
