import { Cog, Bot, TrendingUp } from "lucide-react";

export const MechanismsSection = () => {
  const mechanisms = [
    {
      number: "1",
      title: "Operação Tubarão",
      description: "Estrutura comercial completa, com funil, scripts e dashboards. Reduz 60% do tempo de gestão comercial.",
      icon: Cog
    },
    {
      number: "2",
      title: "Robô QualiLoc",
      description: "Capta e qualifica leads 24h, sem depender da equipe. Economiza 120h/mês da sua equipe.",
      icon: Bot
    },
    {
      number: "3",
      title: "Otimização Inteligente",
      description: "Acompanhamento contínuo e evolução com machine learning. Aumenta taxa de conversão em média 47%.",
      icon: TrendingUp
    }
  ];

  return (
    <section className="py-10 sm:py-16 md:py-20 px-3 sm:px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-6 sm:mb-10 md:mb-12 animate-fade-in">
          <h2 className="text-xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-6 leading-tight px-2">
            Você vai entender como <span className="text-primary">3 mecanismos</span> trabalham juntos
          </h2>
          <p className="text-sm sm:text-lg md:text-xl text-muted-foreground px-3 sm:px-4">
            Para construir um comercial eficiente e automatizado
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-10 md:mb-12">
          {mechanisms.map((mechanism, index) => {
            const Icon = mechanism.icon;
            return (
              <div 
                key={index}
                className="p-5 sm:p-7 md:p-8 bg-gradient-to-br from-background/80 to-muted/30 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary flex items-center justify-center"
                       style={{ boxShadow: '0 0 12px hsla(211, 78%, 51%, 0.6)' }}>
                    <span className="text-sm sm:text-lg font-bold text-white">{mechanism.number}</span>
                  </div>
                  <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-lg sm:text-2xl font-bold mb-2 sm:mb-3 text-foreground">{mechanism.title}</h3>
                <p className="text-xs sm:text-base text-muted-foreground leading-relaxed">{mechanism.description}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center p-5 sm:p-7 md:p-8 bg-gradient-to-br from-background/80 to-muted/30 rounded-xl sm:rounded-2xl border-2 sm:border-[3px] border-primary/50"
             style={{ boxShadow: '0 0 8px hsla(211, 78%, 51%, 0.2), 0 0 15px hsla(211, 78%, 51%, 0.1)' }}>
          <p className="text-base sm:text-xl font-semibold text-primary mb-2 sm:mb-3">
            MAS O MAIS INTERESSANTE…
          </p>
          <p className="text-sm sm:text-lg text-foreground px-2 sm:px-0">
            É como esses 3 mecanismos se conectam para <span className="text-primary font-semibold">gerar resultados reais</span> sem sobrecarregar sua equipe.
          </p>
        </div>
      </div>
    </section>
  );
};
