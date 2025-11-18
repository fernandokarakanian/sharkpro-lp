import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import dashboardSystem from "@/assets/dashboard-system.jpg";
import rentalYard from "@/assets/rental-yard.jpg";
import oduoLogo from "@/assets/oduo-logo.png";

interface HeroProps {
  onOpenForm: () => void;
}

export const Hero = ({ onOpenForm }: HeroProps) => {

  return (
    <section className="min-h-screen flex items-center justify-center px-3 sm:px-6 py-12 sm:py-20 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20"></div>
      
      <div className="container mx-auto relative z-10 max-w-7xl w-full">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
          <div className="space-y-4 sm:space-y-8 animate-fade-in text-center lg:text-left">
            <div className="flex flex-col items-center lg:items-start gap-3 sm:gap-6">
              <img src={oduoLogo} alt="ODuo Assessoria" className="h-12 sm:h-20 md:h-24 w-auto" />
              
              <div className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-primary/10 rounded-full border border-primary/20">
                <span className="text-primary font-semibold text-xs sm:text-base">
                  SHARK PRO
                </span>
              </div>
            </div>
            
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight px-2">
              Pare de perder dinheiro para a concorrência
            </h1>
            
            <p className="text-base sm:text-xl md:text-2xl lg:text-3xl text-muted-foreground leading-relaxed px-2">
              <span className="text-primary font-semibold">Reduza em 75% o tempo de resposta</span> e{" "}
              <span className="text-primary font-semibold">aumente em 30% suas locações fechadas</span>{" "}
              nos próximos 90 dias com o Método Shark Pro
            </p>
            
            <div className="px-2">
              <Button 
                size="lg" 
                onClick={onOpenForm}
                className="bg-cta hover:bg-cta/90 text-white text-sm sm:text-lg px-4 sm:px-8 py-4 sm:py-6 transition-all duration-300 w-full sm:w-auto"
                style={{ boxShadow: 'var(--shadow-cta-glow)' }}
              >
                Solicite sua demonstração gratuita
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </div>
          </div>
          
          <div className="relative mt-6 lg:mt-0">
            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-secondary/40 rounded-lg sm:rounded-2xl rotate-3 group-hover:rotate-6 transition-transform duration-300"></div>
                <img 
                  src={dashboardSystem} 
                  alt="Sistema de gestão comercial Shark Pro com dashboards e análises" 
                  className="relative rounded-lg sm:rounded-2xl w-full h-40 sm:h-56 md:h-64 object-cover border-2 border-primary/30 shadow-xl"
                />
              </div>
              
              <div className="relative group mt-4 sm:mt-8">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/40 to-primary/40 rounded-lg sm:rounded-2xl -rotate-3 group-hover:-rotate-6 transition-transform duration-300"></div>
                <img 
                  src={rentalYard} 
                  alt="Locadora de equipamentos profissional e organizada" 
                  className="relative rounded-lg sm:rounded-2xl w-full h-40 sm:h-56 md:h-64 object-cover border-2 border-primary/30 shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
