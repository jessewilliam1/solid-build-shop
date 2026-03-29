export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image: string;
}

export const categories: Category[] = [
  { id: "eletrica", name: "Material Elétrico", slug: "eletrica", icon: "Zap", image: "/placeholder.svg" },
  { id: "hidraulica", name: "Material Hidráulico", slug: "hidraulica", icon: "Droplets", image: "/placeholder.svg" },
  { id: "ferramentas", name: "Ferramentas", slug: "ferramentas", icon: "Hammer", image: "/placeholder.svg" },
  { id: "acessorios", name: "Acessórios", slug: "acessorios", icon: "Wrench", image: "/placeholder.svg" },
  { id: "utilidades", name: "Utilidades", slug: "utilidades", icon: "Package", image: "/placeholder.svg" },
];
