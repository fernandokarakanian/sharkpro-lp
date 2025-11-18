import { TrendingUp, Users, DollarSign, Star } from "lucide-react";

export const ProofSection = () => {
  const metrics = [
    {
      icon: Users,
      number: "200+",
      label: "Locadoras gerando resultados"
    },
    {
      icon: DollarSign,
      number: "R$ 47M+",
      label: "Em contratos fechados"
    },
    {
      icon: TrendingUp,
      number: "30%",
      label: "Aumento médio em receita nos primeiros 6 meses"
    },
    {
      icon: Star,
      number: "4.8/5",
      label: "Satisfação média dos clientes"
    }
  ];

  return (
    <section className="py-10 sm:py-16 md:py-20 px-3 sm:px-6 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-6 sm:mb-10 md:mb-12 animate-fade-in">
          <h2 className="text-xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4 px-2">
            Resultados que <span className="text-primary">Falam por Si</span>
          </h2>
          <p className="text-sm sm:text-lg md:text-xl text-muted-foreground px-3 sm:px-4">
            Números reais de locadoras que transformaram seus resultados com o Shark Pro
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-6">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="relative p-5 sm:p-7 md:p-8 bg-gradient-to-br from-background/80 to-muted/30 backdrop-blur-sm rounded-xl sm:rounded-2xl border-2 border-primary/30 shadow-xl text-center animate-fade-in hover:scale-105 transition-transform duration-300"
              style={{ 
                animationDelay: `${index * 0.1}s`,
                boxShadow: '0 0 20px hsla(211, 78%, 51%, 0.2), 0 0 40px hsla(211, 78%, 51%, 0.1)' 
              }}
            >
              <metric.icon className="w-8 h-8 sm:w-11 sm:h-11 md:w-12 md:h-12 mx-auto mb-2 sm:mb-4 text-primary" />
              <p className="text-xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2">
                {metric.number}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground leading-snug">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
