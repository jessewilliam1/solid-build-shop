import { useEffect } from "react";

export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title
      ? `${title} | Rei do Lar Materiais de Construção – Manaus`
      : "Rei do Lar Materiais de Construção | Material Elétrico e Hidráulico em Manaus";
  }, [title]);
}
