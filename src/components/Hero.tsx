
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Code2, Database, Zap } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid-pattern bg-grid">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10" />
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 fade-in">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium">AI-Powered Full-Stack Builder</span>
          </div>
          
          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 slide-up">
            Build Apps with
            <span className="gradient-text block">AI & Visual Design</span>
          </h1>
          
          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto slide-up" style={{animationDelay: '0.2s'}}>
            Drag, drop, and generate production-ready React + Node.js apps. 
            No code knowledge required – just describe what you want to build.
          </p>
          
          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 fade-in" style={{animationDelay: '0.4s'}}>
            <Button className="btn-hero text-lg px-12 py-4">
              Start Building Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="outline" className="btn-ghost text-lg px-12 py-4">
              Watch Demo
            </Button>
          </div>
          
          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="card-feature fade-in" style={{animationDelay: '0.6s'}}>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center mb-4 mx-auto">
                <Code2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Visual Builder</h3>
              <p className="text-muted-foreground">Drag & drop components to create stunning interfaces</p>
            </div>
            
            <div className="card-feature fade-in" style={{animationDelay: '0.8s'}}>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mb-4 mx-auto">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">AI Code Generation</h3>
              <p className="text-muted-foreground">Convert designs into clean, production-ready code</p>
            </div>
            
            <div className="card-feature fade-in" style={{animationDelay: '1s'}}>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mb-4 mx-auto">
                <Database className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Full-Stack Backend</h3>
              <p className="text-muted-foreground">Auto-generate APIs, database, and authentication</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20 float" />
      <div className="absolute top-40 right-20 w-16 h-16 rounded-full bg-gradient-to-r from-cyan-400/20 to-blue-400/20 float" style={{animationDelay: '2s'}} />
      <div className="absolute bottom-40 left-20 w-12 h-12 rounded-full bg-gradient-to-r from-purple-400/20 to-pink-400/20 float" style={{animationDelay: '4s'}} />
    </section>
  );
};

export default Hero;
