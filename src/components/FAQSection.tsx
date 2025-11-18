import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CheckCircle2 } from "lucide-react";

export const FAQSection = () => {
  const faqs = [
    {
      question: "Vai dar trabalho implementar?",
      answer: "Setup completo em até 14 dias com nossa equipe técnica. Você não mexe em nada - cuidamos de toda a implementação e configuração."
    },
    {
      question: "Funciona para o meu porte?",
      answer: "Atendemos desde locadoras de 5 equipamentos até grupos com 500+ itens em estoque. O sistema escala com você, adaptando-se ao seu tamanho e necessidades específicas."
    },
    {
      question: "E se não funcionar na minha região?",
      answer: "Temos clientes de Norte a Sul do Brasil, em capitais e interior, com taxa de sucesso de 94%. O Shark Pro funciona independente da sua localização."
    },
    {
      question: "É compatível com meu marketing atual (Google Ads, Instagram)?",
      answer: "100% integrável. O Shark Pro potencializa seus investimentos atuais em até 3x, conectando-se perfeitamente com suas campanhas de Google Ads, Instagram e outras plataformas."
    },
    {
      question: "Quanto tempo para ver resultados?",
      answer: "Primeiros resultados aparecem em 30 dias. Impacto completo em 90 dias (dados baseados em 200+ clientes ativos)."
    },
    {
      question: "E o suporte técnico?",
      answer: "Acompanhamento quinzenal com especialista dedicado + suporte técnico ilimitado via WhatsApp. Você nunca fica desamparado."
    }
  ];

  return (
    <section className="py-10 sm:py-16 md:py-20 px-3 sm:px-6 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-6 sm:mb-10 md:mb-12 animate-fade-in">
          <h2 className="text-xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4 px-2">
            Dúvidas <span className="text-primary">Frequentes</span>
          </h2>
          <p className="text-sm sm:text-lg md:text-xl text-muted-foreground px-3 sm:px-4">
            Entenda tudo antes de tomar sua decisão
          </p>
        </div>

        <div className="bg-gradient-to-br from-background/80 to-muted/50 backdrop-blur-sm rounded-xl sm:rounded-2xl border-2 border-primary/30 p-4 sm:p-6 md:p-8 shadow-xl animate-fade-in"
             style={{ boxShadow: '0 0 20px hsla(211, 78%, 51%, 0.2), 0 0 40px hsla(211, 78%, 51%, 0.1)' }}>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-sm sm:text-lg font-semibold hover:text-primary transition-colors py-3 sm:py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-xs sm:text-base">
                  <div className="flex gap-2 sm:gap-3 pt-1 sm:pt-2">
                    <CheckCircle2 className="w-3 h-3 sm:w-5 sm:h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{faq.answer}</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
