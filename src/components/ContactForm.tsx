import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Send } from "lucide-react";

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validação básica
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error("Por favor, preencha todos os campos obrigatórios");
      return;
    }
    
    // Aqui você pode adicionar a integração com seu sistema
    console.log("Form submitted:", formData);
    
    toast.success("Dados enviados com sucesso! Em breve entraremos em contato.");
    
    // Limpar formulário
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: ""
    });
  };

  return (
    <section id="contact-form" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-2xl">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Fale com um especialista
          </h2>
          <p className="text-xl text-muted-foreground">
            Preencha o formulário e agende sua conversa
          </p>
        </div>

        <form 
          onSubmit={handleSubmit}
          className="space-y-6 p-8 bg-background/80 backdrop-blur-sm rounded-2xl border border-primary/20 shadow-xl"
        >
          <div className="space-y-2">
            <Label htmlFor="name">Nome completo *</Label>
            <Input 
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Seu nome"
              className="bg-background/50 border-primary/20 focus:border-primary"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">E-mail *</Label>
            <Input 
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="seu@email.com"
              className="bg-background/50 border-primary/20 focus:border-primary"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Telefone *</Label>
            <Input 
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              placeholder="(00) 00000-0000"
              className="bg-background/50 border-primary/20 focus:border-primary"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="company">Nome da Locadora</Label>
            <Input 
              id="company"
              type="text"
              value={formData.company}
              onChange={(e) => setFormData({...formData, company: e.target.value})}
              placeholder="Sua empresa"
              className="bg-background/50 border-primary/20 focus:border-primary"
            />
          </div>

          <Button 
            type="submit"
            size="lg"
            className="w-full bg-cta hover:bg-cta/90 text-white text-lg py-6 transition-all duration-300"
            style={{ boxShadow: 'var(--shadow-cta-glow)' }}
          >
            Enviar dados
            <Send className="ml-2" />
          </Button>

          <p className="text-sm text-muted-foreground text-center">
            * Campos obrigatórios
          </p>
        </form>
      </div>
    </section>
  );
};
