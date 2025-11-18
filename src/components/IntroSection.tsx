import { Zap, Bot, BarChart3, Headphones, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface IntroSectionProps {
  onOpenForm: () => void;
}

export const IntroSection = ({ onOpenForm }: IntroSectionProps) => {
  const features = [
    {
      text: "Reduza 75% do tempo de resposta a orçamentos e feche contratos 24h/dia, sem depender de planilhas",
      icon: Zap
    },
    {
      text: "Elimine 80% do trabalho manual de qualificação - o robô entrega o cliente pronto para fechar",
      icon: Bot
    },
    {
      text: "Aumente sua previsibilidade de receita em até 85% com dashboards e projeções em tempo real",
      icon: BarChart3
    },
    {
      text: "Acompanhamento quinzenal + suporte técnico ilimitado via WhatsApp",
      icon: Headphones
    }
  ];

  const cases = [
    {
      company: "F&L Locações",
      result: "Reduziu estoque ocioso de 42% para 12% em 4 meses"
    },
    {
      company: "RTE Andaimes",
      result: "Aumentou taxa de fechamento de 23% para 54% em 90 dias"
    },
    {
      company: "DHL Locações",
      result: "Cresceu 38% em contratos mensais após 6 meses de Shark Pro"
    }
  ];

  return (
    <section className="py-10 sm:py-16 md:py-20 px-3 sm:px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-6 sm:mb-10 md:mb-12 animate-fade-in">
          <h2 className="text-xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-6 leading-tight px-2">
            Apresentamos o <span className="text-primary">Shark Pro</span>
          </h2>
          <p className="text-sm sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-3 sm:px-4">
            O método criado pela ODuo para transformar o comercial de locadoras em uma operação 
            inteligente, previsível e lucrativa.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 sm:gap-5 md:gap-6 mb-8 sm:mb-12">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="flex items-start gap-2 sm:gap-4 p-4 sm:p-6 bg-background/50 backdrop-blur-sm rounded-xl border-2 sm:border-[3px] border-primary/50 transition-all duration-300 hover:border-primary/70"
              style={{ 
                boxShadow: '0 0 8px hsla(211, 78%, 51%, 0.2), 0 0 15px hsla(211, 78%, 51%, 0.1)',
                animationDelay: `${index * 100}ms` 
              }}
            >
              <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg bg-primary flex items-center justify-center flex-shrink-0"
                   style={{ boxShadow: '0 0 15px hsla(211, 78%, 51%, 0.6)' }}>
                {(() => {
                  const Icon = feature.icon;
                  return <Icon className="w-4 h-4 sm:w-6 sm:h-6 text-white" />;
                })()}
              </div>
              <p className="text-xs sm:text-base text-foreground leading-relaxed">{feature.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-14 md:mt-16 mb-8 sm:mb-12">
          <h3 className="text-lg sm:text-2xl md:text-3xl font-bold text-center mb-5 sm:mb-8 px-2">
            Resultados <span className="text-primary">Comprovados</span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 md:gap-6">
            {cases.map((caseItem, index) => (
              <div
                key={index}
                className="p-4 sm:p-6 bg-gradient-to-br from-background/80 to-muted/30 backdrop-blur-sm rounded-xl border-2 border-primary/30 shadow-lg text-center hover:scale-105 transition-transform duration-300"
                style={{ 
                  boxShadow: '0 0 15px hsla(211, 78%, 51%, 0.2), 0 0 30px hsla(211, 78%, 51%, 0.1)',
                  animationDelay: `${index * 100}ms` 
                }}
              >
                <p className="font-bold text-sm sm:text-lg text-primary mb-2">{caseItem.company}</p>
                <p className="text-xs sm:text-base text-muted-foreground leading-relaxed">{caseItem.result}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center space-y-2 sm:space-y-4 p-5 sm:p-7 md:p-8 bg-gradient-to-br from-primary/20 via-primary/10 to-secondary/10 rounded-xl sm:rounded-2xl border-2 border-primary/30 shadow-2xl">
          <p className="text-sm sm:text-lg font-semibold text-foreground">
            SEM PROMESSAS <span className="text-primary">MÁGICAS</span>
          </p>
          <p className="text-base sm:text-xl text-foreground px-3 sm:px-4">
            Com estrutura e tecnologia feita sob medida pro seu negócio de locação.
          </p>
        </div>

        <div className="text-center mt-8 sm:mt-12 px-2">
          <Button 
            size="lg"
            onClick={onOpenForm}
            className="bg-cta hover:bg-cta/90 text-white text-sm sm:text-lg px-6 sm:px-10 py-4 sm:py-6 transition-all duration-300 w-full sm:w-auto"
            style={{ boxShadow: 'var(--shadow-cta-glow)' }}
          >
            Quero conhecer o Shark Pro
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};
