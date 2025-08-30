
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Code, Database, Settings, MessageSquare } from "lucide-react";

const BuilderPreview = () => {
  return (
    <section id="builder" className="py-20 bg-surface/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Build Like a <span className="gradient-text">Pro Developer</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our visual builder combines the simplicity of drag-and-drop with the power of professional development tools.
          </p>
        </div>
        
        <div className="glass rounded-2xl p-1 max-w-7xl mx-auto">
          <div className="bg-background rounded-xl overflow-hidden">
            {/* Builder interface mockup */}
            <div className="h-12 bg-toolbar border-b border-border flex items-center justify-between px-4">
              <div className="flex items-center space-x-4">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <span className="text-sm font-medium">My App Builder</span>
              </div>
              <div className="flex items-center space-x-2">
                <Button size="sm" variant="ghost" className="h-8 px-3">
                  <Play className="w-4 h-4 mr-1" />
                  Preview
                </Button>
                <Button size="sm" className="h-8 px-3 bg-primary hover:bg-primary-hover">
                  <Code className="w-4 h-4 mr-1" />
                  Deploy
                </Button>
              </div>
            </div>
            
            <div className="flex h-96 md:h-[600px]">
              {/* Component Palette */}
              <div className="w-64 component-palette p-4 hidden md:block">
                <h3 className="font-semibold mb-4">Components</h3>
                <div className="space-y-2">
                  {['Button', 'Text', 'Image', 'Form', 'Card', 'Navigation'].map((component) => (
                    <div key={component} className="p-3 rounded-lg border border-border hover:bg-surface-hover cursor-pointer transition-colors">
                      <span className="text-sm">{component}</span>
                    </div>
                  ))}
                </div>
                
                <h3 className="font-semibold mt-8 mb-4">AI Assistant</h3>
                <div className="glass p-3 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare className="w-4 h-4 text-accent" />
                    <span className="text-sm font-medium">AI Helper</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Ask me to generate components, create APIs, or explain code.
                  </p>
                </div>
              </div>
              
              {/* Canvas Area */}
              <div className="flex-1 p-4 bg-canvas">
                <div className="canvas-area p-8 flex flex-col items-center justify-center">
                  <div className="w-full max-w-md space-y-4">
                    {/* Mockup components */}
                    <div className="glass p-6 rounded-xl">
                      <h3 className="text-xl font-semibold mb-4">Welcome to Your App</h3>
                      <p className="text-muted-foreground mb-4">
                        This is a preview of your generated app. Drag components from the left panel to build your interface.
                      </p>
                      <Button className="btn-hero w-full">Get Started</Button>
                    </div>
                    
                    <div className="glass p-4 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">User Dashboard</span>
                        <div className="w-2 h-2 rounded-full bg-green-400"></div>
                      </div>
                      <div className="h-20 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Properties Panel */}
              <div className="w-64 properties-panel p-4 hidden lg:block">
                <h3 className="font-semibold mb-4">Properties</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Background</label>
                    <div className="w-full h-8 rounded bg-gradient-to-r from-blue-500 to-purple-600 border border-border"></div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Spacing</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input className="input-modern h-8 text-xs" placeholder="Margin" />
                      <input className="input-modern h-8 text-xs" placeholder="Padding" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Database</label>
                    <div className="flex items-center gap-2 p-2 rounded-lg border border-border">
                      <Database className="w-4 h-4 text-primary" />
                      <span className="text-xs">Auto-connected</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuilderPreview;
