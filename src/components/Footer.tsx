
import { Code2, Github, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold gradient-text">BuilderAI</span>
            </div>
            <p className="text-muted-foreground">
              Build production-ready full-stack applications with the power of AI and visual design.
            </p>
            <div className="flex space-x-4">
              <Github className="w-5 h-5 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="hover:text-foreground cursor-pointer transition-colors">Features</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Builder</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Database</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Deployment</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="hover:text-foreground cursor-pointer transition-colors">Documentation</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Tutorials</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Examples</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Community</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="hover:text-foreground cursor-pointer transition-colors">About</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Blog</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Careers</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Contact</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 BuilderAI. All rights reserved. Built for non-technical founders.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
