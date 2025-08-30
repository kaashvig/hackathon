
import { Button } from "@/components/ui/button";
import { Code2, Zap, Database } from "lucide-react";

const Header = () => {
  return (
    <header className="relative z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">BuilderAI</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#builder" className="text-muted-foreground hover:text-foreground transition-colors">
              Builder
            </a>
            <a href="#database" className="text-muted-foreground hover:text-foreground transition-colors">
              Database
            </a>
            <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </a>
          </nav>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" className="btn-ghost">
              Sign In
            </Button>
            <Button className="btn-hero">
              Start Building
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
