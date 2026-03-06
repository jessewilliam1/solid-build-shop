import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const guides = [
  {
    title: "Cimento para Alvenaria",
    description: "Para cada 1.000 tijolos, use aproximadamente 14 sacos de cimento (50kg) e 2,17m³ de areia.",
    formula: "Tijolos ÷ 1.000 × 14 sacos",
  },
  {
    title: "Argamassa para Reboco",
    description: "Para rebocar 1m² com 2cm de espessura, utilize cerca de 0,5 saco de cimento e 0,04m³ de areia.",
    formula: "Área (m²) × 0,5 sacos de cimento",
  },
  {
    title: "Tinta para Paredes",
    description: "1 galão (3,6L) rende em média 40m² por demão. Para 2 demãos, divida a área por 20.",
    formula: "Área (m²) ÷ 20 = galões (2 demãos)",
  },
  {
    title: "Piso Cerâmico / Porcelanato",
    description: "Calcule a área e adicione 10% de margem para recortes e perdas.",
    formula: "Área (m²) × 1,10 = m² necessários",
  },
  {
    title: "Concreto Estrutural",
    description: "Para cada 1m³ de concreto, use aprox. 8 sacos de cimento, 0,8m³ de brita e 0,4m³ de areia.",
    formula: "Volume (m³) × 8 sacos de cimento",
  },
];

const MeasureGuide = () => (
  <Layout>
    <section className="bg-primary py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold text-primary-foreground md:text-3xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Guia de Medidas e Quantidade
        </h1>
        <p className="mt-2 text-sm text-primary-foreground/70">Calcule a quantidade ideal de material para sua obra.</p>
      </div>
    </section>
    <section className="py-10 bg-background">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="space-y-6">
          {guides.map((g) => (
            <Card key={g.title}>
              <CardHeader>
                <CardTitle className="text-lg">{g.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{g.description}</p>
                <div className="mt-3 rounded-md bg-muted px-4 py-3">
                  <p className="text-sm font-mono font-semibold text-foreground">{g.formula}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground text-center">
          * Os cálculos são estimativas. Consulte sempre um profissional para valores exatos.
        </p>
      </div>
    </section>
  </Layout>
);

export default MeasureGuide;
