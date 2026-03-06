export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image: string;
}

export const categories: Category[] = [
  { id: "cimento", name: "Cimento", slug: "cimento", icon: "Box", image: "/placeholder.svg" },
  { id: "tijolos", name: "Tijolos", slug: "tijolos", icon: "BrickWall", image: "/placeholder.svg" },
  { id: "areia", name: "Areia e Brita", slug: "areia-brita", icon: "Mountain", image: "/placeholder.svg" },
  { id: "ferramentas", name: "Ferramentas", slug: "ferramentas", icon: "Wrench", image: "/placeholder.svg" },
  { id: "eletrica", name: "Elétrica", slug: "eletrica", icon: "Zap", image: "/placeholder.svg" },
  { id: "hidraulica", name: "Hidráulica", slug: "hidraulica", icon: "Droplets", image: "/placeholder.svg" },
  { id: "tintas", name: "Tintas", slug: "tintas", icon: "Paintbrush", image: "/placeholder.svg" },
  { id: "acabamentos", name: "Acabamentos", slug: "acabamentos", icon: "Gem", image: "/placeholder.svg" },
];
