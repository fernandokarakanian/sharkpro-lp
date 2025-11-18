import locaTudo from "@/assets/partners/loca-tudo.png";
import rgLocacoes from "@/assets/partners/rg-locacoes.png";
import dhlEquipamentos from "@/assets/partners/dhl-equipamentos.png";
import alugMaq from "@/assets/partners/alug-maq.png";
import aliancaBetoneiras from "@/assets/partners/alianca-betoneiras.png";
import mag from "@/assets/partners/mag.png";
import p3tLocacoes from "@/assets/partners/p3t-locacoes.png";

export const AuthoritySection = () => {
  const partners = [
    { name: "Loca Tudo", logo: locaTudo },
    { name: "RG Locações", logo: rgLocacoes },
    { name: "DHL Equipamentos", logo: dhlEquipamentos },
    { name: "Alug-Maq", logo: alugMaq },
    { name: "Aliança Betoneiras", logo: aliancaBetoneiras },
    { name: "Mag", logo: mag },
    { name: "P3T Locações", logo: p3tLocacoes },
  ];

  const duplicatedPartners = [...partners, ...partners];

  return (
    <section className="py-10 sm:py-16 md:py-20 bg-muted/30 overflow-hidden">
      <div className="container mx-auto max-w-4xl text-center px-3 sm:px-6">
        <div className="space-y-5 sm:space-y-8 animate-fade-in">
          <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight px-2">
            Mais de <span className="text-primary">200 locadoras</span> já fazem parte da nossa base.
          </h2>
          
          <p className="text-base sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto px-3 sm:px-4">
            De pequenas operações a grandes grupos regionais, todas com um objetivo em comum:{" "}
            <span className="text-primary font-semibold">crescer com +20% de previsibilidade de receita.</span>
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mt-12 md:mt-16 relative w-full">
        <div className="logo-carousel-container">
          <div className="logo-carousel-track">
            {duplicatedPartners.map((partner, index) => (
              <div 
                key={`${partner.name}-${index}`}
                className="logo-carousel-item"
              >
                <img 
                  src={partner.logo} 
                  alt={partner.name}
                  className="h-8 sm:h-12 md:h-16 w-auto object-contain transition-all duration-300 hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .logo-carousel-container {
          width: 100%;
          overflow: hidden;
          padding: 1rem 0;
        }

        .logo-carousel-track {
          display: flex;
          gap: 1.5rem;
          animation: scroll 30s linear infinite;
          width: fit-content;
        }

        .logo-carousel-item {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 100px;
        }

        @media (min-width: 640px) {
          .logo-carousel-container {
            padding: 2rem 0;
          }
          
          .logo-carousel-track {
            gap: 3rem;
          }
          
          .logo-carousel-item {
            min-width: 150px;
          }
        }

        @media (min-width: 768px) {
          .logo-carousel-track {
            gap: 4rem;
          }
          
          .logo-carousel-item {
            min-width: 180px;
          }
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .logo-carousel-container:hover .logo-carousel-track {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};
