import oduoLogo from "@/assets/oduo-logo.png";

export const Footer = () => {
  return (
    <footer className="py-8 sm:py-12 px-3 sm:px-6 bg-background border-t border-primary/20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-3 sm:space-y-4">
          <div className="flex justify-center">
            <img src={oduoLogo} alt="ODuo Assessoria" className="h-12 sm:h-16 md:h-20 w-auto" />
          </div>
          
          <p className="text-sm sm:text-lg text-muted-foreground px-3 sm:px-4 leading-relaxed">
            Especialistas em marketing e performance comercial para locadoras de máquinas e equipamentos
          </p>
          
          <p className="text-xs sm:text-base text-muted-foreground border-t border-primary/10 pt-4 sm:pt-6 mt-4 sm:mt-6 px-3 sm:px-4">
            Transformando locadoras comuns em máquinas de vendas desde 2020
          </p>
          
          <p className="text-xs sm:text-sm text-muted-foreground/60 mt-3 sm:mt-4">
            © {new Date().getFullYear()} ODuo Assessoria. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};
