import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { storeConfig } from "@/data/store";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Mensagem enviada!", description: "Entraremos em contato em breve." });
    setForm({ name: "", email: "", message: "" });
  };

  const whatsappUrl = `https://wa.me/${storeConfig.contact.whatsapp}?text=${encodeURIComponent(storeConfig.whatsappMessage)}`;

  return (
    <Layout>
      <section className="bg-primary py-10">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold text-primary-foreground md:text-3xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>Contato</h1>
          <p className="mt-2 text-sm text-primary-foreground/70">Entre em contato conosco. Estamos prontos para ajudar!</p>
        </div>
      </section>
      <section className="py-10 bg-background">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="grid gap-10 lg:grid-cols-2">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-foreground">Nome</label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-foreground">E-mail</label>
                <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-foreground">Mensagem</label>
                <Textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
              </div>
              <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">Enviar Mensagem</Button>
            </form>

            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 shrink-0 text-accent mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Telefone</p>
                  <p className="text-sm text-muted-foreground">{storeConfig.contact.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 shrink-0 text-accent mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground">E-mail</p>
                  <p className="text-sm text-muted-foreground">{storeConfig.contact.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-accent mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Endereço</p>
                  <p className="text-sm text-muted-foreground">{storeConfig.contact.address}</p>
                </div>
              </div>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Button className="mt-4 bg-green-600 hover:bg-green-700 text-white w-full">
                  <MessageCircle className="mr-2 h-4 w-4" /> Falar no WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
