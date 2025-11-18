import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { X, Loader2 } from "lucide-react";
import { submitToBaserow } from "@/lib/baserow";
import { getUTMParams } from "@/lib/utm";

interface FormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const FormDialog = ({ open, onOpenChange }: FormDialogProps) => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    whatsapp: "",
    revenue: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validação de email
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Validação de telefone brasileiro (10-11 dígitos)
  const isValidBrazilianPhone = (phone: string): boolean => {
    // Remove tudo que não é número
    const cleanPhone = phone.replace(/\D/g, '');

    // Deve ter 10 ou 11 dígitos (DDD + número)
    if (cleanPhone.length < 10 || cleanPhone.length > 11) {
      return false;
    }

    // DDD válido (11 a 99)
    const ddd = parseInt(cleanPhone.substring(0, 2));
    if (ddd < 11 || ddd > 99) {
      return false;
    }

    return true;
  };

  // Formata telefone enquanto digita
  const formatPhone = (value: string): string => {
    const cleanValue = value.replace(/\D/g, '');

    if (cleanValue.length <= 2) {
      return cleanValue;
    } else if (cleanValue.length <= 6) {
      return `(${cleanValue.substring(0, 2)}) ${cleanValue.substring(2)}`;
    } else if (cleanValue.length <= 10) {
      return `(${cleanValue.substring(0, 2)}) ${cleanValue.substring(2, 6)}-${cleanValue.substring(6)}`;
    } else {
      return `(${cleanValue.substring(0, 2)}) ${cleanValue.substring(2, 7)}-${cleanValue.substring(7, 11)}`;
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setFormData({...formData, whatsapp: formatted});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.whatsapp) {
      toast.error("Por favor, preencha todos os campos obrigatórios");
      return;
    }

    // Validação de email
    if (!isValidEmail(formData.email)) {
      toast.error("Por favor, insira um e-mail válido");
      return;
    }

    // Validação de telefone
    if (!isValidBrazilianPhone(formData.whatsapp)) {
      toast.error("Por favor, insira um telefone válido com DDD (ex: 11 99999-9999)");
      return;
    }

    setIsSubmitting(true);

    try {
      // Obtém os parâmetros UTM
      const utmParams = getUTMParams();

      // Envia para o Baserow
      const result = await submitToBaserow(formData, utmParams);

      if (result.success) {
        toast.success("Dados enviados com sucesso! Em breve entraremos em contato.");

        setFormData({
          name: "",
          company: "",
          email: "",
          whatsapp: "",
          revenue: ""
        });

        onOpenChange(false);
      } else {
        console.error("Erro ao enviar:", result.error);
        toast.error("Erro ao enviar dados. Por favor, tente novamente.");
      }
    } catch (error) {
      console.error("Erro ao enviar formulário:", error);
      toast.error("Erro ao enviar dados. Por favor, tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#04132A] border-[3px] border-primary/60 max-w-md p-0 overflow-hidden"
                     style={{ boxShadow: '0 0 20px hsla(211, 78%, 51%, 0.4), 0 0 40px hsla(211, 78%, 51%, 0.2)' }}>
        <button
          onClick={() => onOpenChange(false)}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground z-50"
        >
          <X className="h-5 w-5 text-foreground" />
          <span className="sr-only">Fechar</span>
        </button>

        <div className="p-8">
          <DialogHeader className="mb-6">
            <DialogTitle className="text-2xl font-bold text-foreground text-center">
              Preencha os dados abaixo:
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground font-semibold">Nome</Label>
              <Input 
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Seu Nome..."
                className="bg-transparent border-2 border-primary/60 focus:border-primary text-foreground placeholder:text-muted-foreground rounded-lg"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="company" className="text-foreground font-semibold">Nome da empresa</Label>
              <Input 
                id="company"
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({...formData, company: e.target.value})}
                placeholder="Nome sua empresa..."
                className="bg-transparent border-2 border-primary/60 focus:border-primary text-foreground placeholder:text-muted-foreground rounded-lg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground font-semibold">E-mail</Label>
              <Input 
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="Seu melhor e-mail..."
                className="bg-transparent border-2 border-primary/60 focus:border-primary text-foreground placeholder:text-muted-foreground rounded-lg"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="whatsapp" className="text-foreground font-semibold">WhatsApp</Label>
              <Input
                id="whatsapp"
                type="tel"
                value={formData.whatsapp}
                onChange={handlePhoneChange}
                placeholder="(11) 99999-9999"
                maxLength={16}
                className="bg-transparent border-2 border-primary/60 focus:border-primary text-foreground placeholder:text-muted-foreground rounded-lg"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="revenue" className="text-foreground font-semibold">Qual o seu faturamento mensal?</Label>
              <Select value={formData.revenue} onValueChange={(value) => setFormData({...formData, revenue: value})}>
                <SelectTrigger className="bg-transparent border-2 border-primary/60 focus:border-primary text-foreground rounded-lg">
                  <SelectValue placeholder="Até R$15.000" />
                </SelectTrigger>
                <SelectContent className="bg-[#04132A] border-2 border-primary/60 z-50">
                  <SelectItem value="ate-15k" className="text-foreground hover:bg-primary/20">Até R$15.000</SelectItem>
                  <SelectItem value="15k-30k" className="text-foreground hover:bg-primary/20">R$15.001 - R$30.000</SelectItem>
                  <SelectItem value="30k-50k" className="text-foreground hover:bg-primary/20">R$30.001 - R$50.000</SelectItem>
                  <SelectItem value="50k-100k" className="text-foreground hover:bg-primary/20">R$50.001 - R$100.000</SelectItem>
                  <SelectItem value="acima-100k" className="text-foreground hover:bg-primary/20">Acima de R$100.000</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              className="w-full bg-cta hover:bg-cta/90 text-white text-lg py-6 mt-6 rounded-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Enviando...
                </>
              ) : (
                "Enviar dados"
              )}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};
