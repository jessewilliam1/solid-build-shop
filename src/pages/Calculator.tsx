import { useState } from "react";
import { BrickWall, PaintRoller, Grid3x3, Layers, Box, Info } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/Icons";
import { waLink } from "@/lib/whatsapp";
import { useTitle } from "@/lib/useTitle";

type Field = { key: string; label: string; unit: string; def: number; step?: number };
type Calc = {
  id: string;
  title: string;
  icon: typeof BrickWall;
  hint: string;
  fields: Field[];
  run: (v: Record<string, number>) => { label: string; value: string }[];
};

const fmt = (n: number, d = 0) => n.toLocaleString("pt-BR", { maximumFractionDigits: d, minimumFractionDigits: 0 });

const calcs: Calc[] = [
  {
    id: "alvenaria",
    title: "Alvenaria",
    icon: BrickWall,
    hint: "Para cada 1.000 tijolos: cerca de 14 sacos de cimento (50 kg) e 2,17 m³ de areia.",
    fields: [{ key: "tijolos", label: "Quantidade de tijolos", unit: "un", def: 1000, step: 100 }],
    run: ({ tijolos }) => [
      { label: "Cimento (50 kg)", value: `${fmt(Math.ceil((tijolos / 1000) * 14))} sacos` },
      { label: "Areia", value: `${fmt((tijolos / 1000) * 2.17, 2)} m³` },
    ],
  },
  {
    id: "reboco",
    title: "Reboco",
    icon: Layers,
    hint: "Reboco de 2 cm: cerca de 0,5 saco de cimento e 0,04 m³ de areia por m².",
    fields: [{ key: "area", label: "Área de parede", unit: "m²", def: 30 }],
    run: ({ area }) => [
      { label: "Cimento (50 kg)", value: `${fmt(Math.ceil(area * 0.5))} sacos` },
      { label: "Areia", value: `${fmt(area * 0.04, 2)} m³` },
    ],
  },
  {
    id: "tinta",
    title: "Tinta",
    icon: PaintRoller,
    hint: "1 galão (3,6 L) rende em média 40 m² por demão. Uma lata de 18 L equivale a 5 galões.",
    fields: [
      { key: "area", label: "Área a pintar", unit: "m²", def: 60 },
      { key: "demaos", label: "Demãos", unit: "x", def: 2 },
    ],
    run: ({ area, demaos }) => {
      const gal = Math.ceil((area * demaos) / 40);
      return [
        { label: "Galões (3,6 L)", value: `${fmt(gal)} galões` },
        { label: "Ou em latas (18 L)", value: `${fmt(Math.floor(gal / 5))} lata(s) + ${fmt(gal % 5)} galão(ões)` },
      ];
    },
  },
  {
    id: "piso",
    title: "Piso e revestimento",
    icon: Grid3x3,
    hint: "Some 10% à área para cobrir recortes e perdas.",
    fields: [
      { key: "larg", label: "Largura do cômodo", unit: "m", def: 3, step: 0.1 },
      { key: "comp", label: "Comprimento do cômodo", unit: "m", def: 4, step: 0.1 },
    ],
    run: ({ larg, comp }) => [
      { label: "Área do cômodo", value: `${fmt(larg * comp, 2)} m²` },
      { label: "Comprar (com 10%)", value: `${fmt(larg * comp * 1.1, 2)} m²` },
    ],
  },
  {
    id: "concreto",
    title: "Concreto",
    icon: Box,
    hint: "Por m³ de concreto: cerca de 8 sacos de cimento, 0,8 m³ de brita e 0,4 m³ de areia.",
    fields: [{ key: "vol", label: "Volume de concreto", unit: "m³", def: 1, step: 0.1 }],
    run: ({ vol }) => [
      { label: "Cimento (50 kg)", value: `${fmt(Math.ceil(vol * 8))} sacos` },
      { label: "Brita", value: `${fmt(vol * 0.8, 2)} m³` },
      { label: "Areia", value: `${fmt(vol * 0.4, 2)} m³` },
    ],
  },
];

const Calculator = () => {
  useTitle("Calculadora de material de obra");
  const [active, setActive] = useState(calcs[0].id);
  const [values, setValues] = useState<Record<string, Record<string, number>>>(() =>
    Object.fromEntries(calcs.map((c) => [c.id, Object.fromEntries(c.fields.map((f) => [f.key, f.def]))])),
  );
  const calc = calcs.find((c) => c.id === active)!;
  const v = values[calc.id];
  const result = calc.run(v);

  const message =
    `Olá! Vim pelo site da Rei do Lar. Fiz a conta de ${calc.title.toLowerCase()} na calculadora e preciso de:\n\n` +
    result.map((r) => `• ${r.label}: ${r.value}`).join("\n") +
    "\n\nPode me passar o orçamento?";

  return (
    <Layout>
      <PageHero
        crumb="Calculadora de obra"
        eyebrow="Ferramenta grátis"
        title="Quanto material eu preciso?"
        subtitle="Escolha o serviço, coloque a medida e veja a quantidade estimada. Depois é só mandar pra gente orçar."
      />

      <section className="container py-10 md:py-14">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
          {calcs.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`flex shrink-0 items-center gap-2 rounded border-2 px-4 py-2.5 font-display text-[16px] font-bold uppercase tracking-wide transition-colors ${
                c.id === active ? "border-navy bg-navy text-white" : "border-concrete-200 bg-white text-navy hover:border-navy"
              }`}
            >
              <c.icon className="h-5 w-5" /> {c.title}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-md border border-concrete-200 bg-white p-6">
            <h2 className="flex items-center gap-2 font-display text-2xl font-extrabold uppercase text-navy">
              <calc.icon className="h-6 w-6 text-brick" /> {calc.title}
            </h2>
            <div className="mt-5 space-y-4">
              {calc.fields.map((f) => (
                <label key={f.key} className="block">
                  <span className="text-sm font-semibold text-navy">{f.label}</span>
                  <div className="mt-1.5 flex h-12 overflow-hidden rounded border-2 border-concrete-200 focus-within:border-navy">
                    <input
                      type="number"
                      min={0}
                      step={f.step ?? 1}
                      value={Number.isFinite(v[f.key]) ? v[f.key] : ""}
                      onChange={(e) =>
                        setValues((all) => ({ ...all, [calc.id]: { ...all[calc.id], [f.key]: Math.max(0, parseFloat(e.target.value) || 0) } }))
                      }
                      className="min-w-0 flex-1 px-3 text-lg font-semibold text-navy focus:outline-none"
                    />
                    <span className="flex w-14 items-center justify-center bg-concrete-50 font-semibold text-concrete-600">{f.unit}</span>
                  </div>
                </label>
              ))}
            </div>
            <p className="mt-5 flex gap-2 rounded bg-royal-100 p-3 text-sm text-navy">
              <Info className="mt-0.5 h-4 w-4 shrink-0" /> {calc.hint}
            </p>
          </div>

          <div className="flex flex-col rounded-md bg-navy p-6 text-white grid-paper">
            <p className="eyebrow text-gold">Você vai precisar de aproximadamente</p>
            <dl className="mt-4 flex-1 divide-y divide-white/10">
              {result.map((r) => (
                <div key={r.label} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-white/75">{r.label}</dt>
                  <dd className="font-display text-3xl font-extrabold text-white">{r.value}</dd>
                </div>
              ))}
            </dl>
            <a href={waLink(message)} data-origem={`calculadora-${calc.id}`} target="_blank" rel="noopener noreferrer" className="btn-zap mt-6 h-14 text-base">
              <WhatsAppIcon className="h-5 w-5" /> Orçar esse material no WhatsApp
            </a>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-concrete-600">
          Os cálculos são estimativas para obras comuns. Para estrutura e projetos maiores, confirme com o responsável técnico da obra.
        </p>
      </section>
    </Layout>
  );
};

export default Calculator;
