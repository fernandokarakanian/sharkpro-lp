import { Button } from "@/components/ui/button";
import sharkLogo from "@/assets/shark-logo.png";

export const Header = () => {
  const scrollToForm = () => {
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-primary/20">
      <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <img src={sharkLogo} alt="Shark Pro" className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12" />
            <div>
              <h1 className="text-base sm:text-lg md:text-xl font-bold text-foreground">SHARK PRO</h1>
              <p className="text-[10px] sm:text-xs text-muted-foreground">by ODuo Assessoria</p>
            </div>
          </div>
          
          <Button 
            onClick={scrollToForm}
            className="bg-primary hover:bg-primary/90 text-white text-xs sm:text-sm px-3 sm:px-4 py-2 sm:py-2.5 h-auto"
          >
            Fale conosco
          </Button>
        </div>
      </div>
    </header>
  );
};
