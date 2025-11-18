import { Quote } from "lucide-react";

export const TestimonialSection = () => {
  const testimonials = [
    {
      text: "Desde que implementamos, reduzimos nosso tempo de resposta em 75% e tivemos um aumento de 30% em contratos fechados nos primeiros 90 dias. A gente não imaginava que dava pra vender locação desse jeito.",
      author: "Carlos Eduardo",
      role: "Diretor Comercial",
      company: "RG Locações (SP)"
    },
    {
      text: "Antes do Shark Pro, tínhamos 38% de estoque parado. Hoje está em 11%. Nosso time comercial quadruplicou a produtividade.",
      author: "Marina Silva",
      role: "Proprietária",
      company: "Alug-Maq (RJ)"
    }
  ];

  return (
    <section className="py-10 sm:py-16 md:py-20 px-3 sm:px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-6 sm:mb-10 md:mb-12 animate-fade-in">
          <h2 className="text-xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 px-2">
            O que dizem nossos <span className="text-primary">clientes</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4 sm:gap-7 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="relative p-6 sm:p-10 md:p-12 bg-gradient-to-br from-background/80 to-muted/50 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-primary/30 shadow-2xl animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <Quote className="absolute top-4 left-4 sm:top-8 sm:left-8 w-8 h-8 sm:w-12 sm:h-12 text-primary/20" />
              
              <div className="relative z-10 space-y-4 sm:space-y-6">
                <p className="text-base sm:text-xl md:text-2xl font-medium text-foreground italic leading-relaxed">
                  {testimonial.text.includes('reduzimos nosso tempo de resposta em 75%') ? (
                    <>
                      Desde que implementamos, <span className="text-primary font-bold">reduzimos nosso tempo de resposta em 75%</span> e tivemos um <span className="text-primary font-bold">aumento de 30% em contratos fechados</span> nos primeiros 90 dias. A gente não imaginava que dava pra vender locação desse jeito.
                    </>
                  ) : (
                    testimonial.text
                  )}
                </p>
                
                <div className="pt-4 sm:pt-6 border-t border-primary/20">
                  <p className="text-sm sm:text-lg font-semibold text-primary">
                    {testimonial.author}
                  </p>
                  <p className="text-xs sm:text-base text-muted-foreground">
                    {testimonial.role} - {testimonial.company}
                  </p>
                </div>
              </div>
              
              <Quote className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 w-8 h-8 sm:w-12 sm:h-12 text-primary/20 rotate-180" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
