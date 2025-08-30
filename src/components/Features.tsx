
import { Card } from "@/components/ui/card";
import { 
  Code2, 
  Database, 
  Zap, 
  MessageSquare, 
  Eye, 
  Rocket,
  Download,
  TestTube,
  Shield,
  Palette
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Palette,
      title: "Visual Drag-and-Drop Builder",
      description: "Intuitive interface to drag components like text, buttons, forms, and cards onto your canvas.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Code2,
      title: "AI Code Generation",
      description: "Convert your visual designs into clean, production-ready React + Tailwind frontend code.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Database,
      title: "Backend Generation",
      description: "Auto-generate Node.js + Express backend with Supabase/Postgres database integration.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: Shield,
      title: "Authentication & Roles",
      description: "Built-in email/password auth, OAuth integration, and role management (Owner, Editor, Viewer).",
      gradient: "from-red-500 to-orange-500"
    },
    {
      icon: MessageSquare,
      title: "AI Assistant Chatbot",
      description: "Built-in AI helper to edit code, explain components, generate backend logic, and answer questions.",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      icon: Eye,
      title: "Live Preview Mode",
      description: "Real-time preview of your app with working frontend ↔ backend connections.",
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      icon: Rocket,
      title: "One-Click Deployment",
      description: "Deploy frontend to Vercel and backend + database to Supabase/Render with a single click.",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: Download,
      title: "Complete Code Export",
      description: "Download your entire project as clean, production-ready code that you own forever.",
      gradient: "from-teal-500 to-green-500"
    },
    {
      icon: TestTube,
      title: "Auto-Generated Tests",
      description: "Automatically generate unit tests for your backend APIs using Jest + Supertest.",
      gradient: "from-pink-500 to-rose-500"
    },
    {
      icon: Zap,
      title: "Code-to-Component Conversion",
      description: "Upload code snippets and watch AI convert them into visual components in your canvas.",
      gradient: "from-violet-500 to-purple-500"
    }
  ];

  return (
    <section id="features" className="py-20 bg-surface/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Everything You Need to <span className="gradient-text">Build & Deploy</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From visual design to production deployment, our platform handles the entire full-stack development process.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="card-feature fade-in"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-4`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
