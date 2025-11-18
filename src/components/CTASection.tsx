import { Button } from "@/components/ui/button";
import { ArrowRight, Video, MessageCircle } from "lucide-react";

interface CTASectionProps {
  onOpenForm: () => void;
}

export const CTASection = ({ onOpenForm }: CTASectionProps) => {

  return (
    <section className="py-10 sm:py-16 md:py-20 px-3 sm:px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10 backdrop-blur-sm rounded-2xl sm:rounded-3xl border-2 sm:border-[3px] border-primary/50 p-5 sm:p-8 md:p-12 lg:p-16 animate-fade-in"
             style={{ boxShadow: '0 0 20px hsla(211, 78%, 51%, 0.3), 0 0 40px hsla(211, 78%, 51%, 0.15)' }}>
          <div className="absolute top-0 right-0 w-32 h-32 sm:w-64 sm:h-64 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 sm:w-64 sm:h-64 bg-secondary/5 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 text-center space-y-5 sm:space-y-8">
            <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight px-2">
              Se você está pronto para transformar sua locadora em uma{" "}
              <span className="text-primary">máquina de vendas previsível e escalável</span>, não perca mais tempo.
            </h2>
            
            <div className="bg-gradient-to-br from-secondary/30 via-primary/20 to-background/50 backdrop-blur-sm rounded-xl sm:rounded-2xl p-5 sm:p-7 md:p-8 border-2 border-primary/30 max-w-3xl mx-auto shadow-xl">
              <p className="text-sm sm:text-lg font-semibold text-primary mb-2 sm:mb-4">
                Comece agora sua transformação
              </p>
              <p className="text-sm sm:text-lg text-muted-foreground mb-5 sm:mb-8 leading-relaxed px-2">
                Solicite uma análise estratégica <span className="text-primary font-semibold">GRATUITA</span> de 30 minutos onde nosso especialista vai mapear exatamente como aplicar o Shark Pro na SUA locadora e projetar seus resultados para os próximos 90 dias.
              </p>
              
              <Button 
                size="lg"
                onClick={onOpenForm}
                className="bg-cta hover:bg-cta/90 text-white text-sm sm:text-lg md:text-xl px-5 sm:px-8 md:px-10 py-4 sm:py-6 md:py-7 transition-all duration-300 mb-5 sm:mb-8 w-full sm:w-auto"
              >
                QUERO MINHA ANÁLISE GRATUITA
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
              </Button>

              <div className="grid sm:grid-cols-2 gap-2 sm:gap-4 pt-4 sm:pt-6 border-t border-primary/20">
                <Button
                  variant="outline"
                  onClick={onOpenForm}
                  className="border-primary/40 hover:bg-primary/10 hover:border-primary/60 transition-all duration-300 text-xs sm:text-base w-full py-3 sm:py-5"
                >
                  <Video className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                  Ver demonstração
                </Button>
                <Button
                  variant="outline"
                  onClick={onOpenForm}
                  className="border-primary/40 hover:bg-primary/10 hover:border-primary/60 transition-all duration-300 text-xs sm:text-base w-full py-3 sm:py-5"
                >
                  <MessageCircle className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                  Falar com especialista
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .bg-cta {
          box-shadow: 0 0 15px rgba(68, 183, 86, 0.4), 0 0 30px rgba(68, 183, 86, 0.2) !important;
        }
        .bg-cta:hover {
          box-shadow: 0 0 20px rgba(68, 183, 86, 0.5), 0 0 40px rgba(68, 183, 86, 0.3) !important;
        }
      `}</style>
    </section>
  );
};
