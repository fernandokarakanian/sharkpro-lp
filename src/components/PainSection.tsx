export const PainSection = () => {
  return (
    <section className="py-10 sm:py-16 md:py-20 px-3 sm:px-6 bg-muted/30">
      <div className="container mx-auto max-w-4xl text-center">
        <div className="space-y-5 sm:space-y-8 animate-fade-in">
          <h2 className="text-xl sm:text-3xl md:text-4xl font-bold leading-tight px-2">
            Enquanto você tenta acompanhar os orçamentos no WhatsApp,{" "}
            <span className="text-primary">outras locadoras estão fechando contratos no piloto automático.</span>
          </h2>
          
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-6 mt-6 sm:mt-12 mb-5 sm:mb-8">
            <div className="p-4 sm:p-6 bg-background/50 backdrop-blur-sm rounded-xl border border-primary/20">
              <p className="text-2xl sm:text-4xl font-bold text-primary mb-2">87%</p>
              <p className="text-xs sm:text-base text-muted-foreground">
                das locadoras perdem pelo menos 3 orçamentos por semana por lentidão no atendimento
              </p>
            </div>
            <div className="p-4 sm:p-6 bg-background/50 backdrop-blur-sm rounded-xl border border-primary/20">
              <p className="text-2xl sm:text-4xl font-bold text-primary mb-2">40%</p>
              <p className="text-xs sm:text-base text-muted-foreground">
                média de estoque ocioso por falta de controle comercial
              </p>
            </div>
          </div>

          <div className="mt-8 sm:mt-16 p-5 sm:p-8 bg-background/50 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-primary/20 shadow-xl"
               style={{ boxShadow: '0 0 20px hsla(211, 78%, 51%, 0.3), 0 0 40px hsla(211, 78%, 51%, 0.15), 0 10px 30px -10px hsla(0, 0%, 0%, 0.3)' }}>
            <p className="text-lg sm:text-2xl font-semibold text-primary mb-2 sm:mb-3">
              A DIFERENÇA?
            </p>
            <p className="text-base sm:text-xl text-foreground px-2 sm:px-0 leading-relaxed">
              Elas entenderam que o problema não é falta de lead — <span className="text-primary font-semibold">é falta de estrutura comercial.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
