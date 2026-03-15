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
];
