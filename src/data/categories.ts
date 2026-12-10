export interface Category {
  id: string;
  name: string;
  short: string;
  icon: "Zap" | "Droplets" | "Hammer";
  blurb: string;
}

export const categories: Category[] = [
  { id: "eletrica", name: "Material Elétrico", short: "Elétrica", icon: "Zap", blurb: "Tomadas, interruptores e plafons da linha Tramontina Aria." },
  { id: "hidraulica", name: "Material Hidráulico", short: "Hidráulica", icon: "Droplets", blurb: "Sifões, ralos, caixas sifonadas e assentos Astra." },
  { id: "ferramentas", name: "Ferramentas", short: "Ferramentas", icon: "Hammer", blurb: "Ferramentas elétricas pra obra e manutenção." },
];
