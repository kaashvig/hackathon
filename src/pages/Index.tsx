
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import BuilderPreview from "@/components/BuilderPreview";
import DatabaseVisualizer from "@/components/DatabaseVisualizer";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Features />
      <BuilderPreview />
      <DatabaseVisualizer />
      <Footer />
    </div>
  );
};

export default Index;
