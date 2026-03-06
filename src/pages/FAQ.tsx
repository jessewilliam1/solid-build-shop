import Layout from "@/components/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqItems } from "@/data/store";

const FAQ = () => (
  <Layout>
    <section className="bg-primary py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold text-primary-foreground md:text-3xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Perguntas Frequentes
        </h1>
        <p className="mt-2 text-sm text-primary-foreground/70">Tire suas dúvidas sobre pedidos, entrega, produtos e pagamento.</p>
      </div>
    </section>
    <section className="py-10 bg-background">
      <div className="container mx-auto max-w-2xl px-4">
        {faqItems.map((cat) => (
          <div key={cat.category} className="mb-8">
            <h2 className="mb-4 text-lg font-bold text-foreground" style={{ fontFamily: 'Montserrat, sans-serif' }}>{cat.category}</h2>
            <Accordion type="single" collapsible>
              {cat.questions.map((item, i) => (
                <AccordionItem key={i} value={`${cat.category}-${i}`}>
                  <AccordionTrigger className="text-sm text-foreground">{item.q}</AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>
    </section>
  </Layout>
);

export default FAQ;
