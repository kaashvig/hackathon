
import { Card } from "@/components/ui/card";
import { Database, Table, Key, Link } from "lucide-react";

const DatabaseVisualizer = () => {
  return (
    <section id="database" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Visual <span className="gradient-text">Database Design</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Design your database schema visually while we generate the SQL automatically. No SQL knowledge required.
          </p>
        </div>
        
        <div className="glass rounded-2xl p-8 max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500">
              <Database className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Database Schema</h3>
              <p className="text-muted-foreground">Visual representation of your app's data structure</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Users table */}
            <div className="card-feature">
              <div className="flex items-center gap-2 mb-4">
                <Table className="w-5 h-5 text-blue-400" />
                <h4 className="font-semibold">users</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Key className="w-3 h-3 text-yellow-400" />
                    id
                  </span>
                  <span className="text-muted-foreground">UUID</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>email</span>
                  <span className="text-muted-foreground">String</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>name</span>
                  <span className="text-muted-foreground">String</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>role</span>
                  <span className="text-muted-foreground">Enum</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>created_at</span>
                  <span className="text-muted-foreground">DateTime</span>
                </div>
              </div>
            </div>
            
            {/* Projects table */}
            <div className="card-feature">
              <div className="flex items-center gap-2 mb-4">
                <Table className="w-5 h-5 text-purple-400" />
                <h4 className="font-semibold">projects</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Key className="w-3 h-3 text-yellow-400" />
                    id
                  </span>
                  <span className="text-muted-foreground">UUID</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Link className="w-3 h-3 text-blue-400" />
                    user_id
                  </span>
                  <span className="text-muted-foreground">UUID</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>name</span>
                  <span className="text-muted-foreground">String</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>schema</span>
                  <span className="text-muted-foreground">JSON</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>status</span>
                  <span className="text-muted-foreground">Enum</span>
                </div>
              </div>
            </div>
            
            {/* Components table */}
            <div className="card-feature">
              <div className="flex items-center gap-2 mb-4">
                <Table className="w-5 h-5 text-cyan-400" />
                <h4 className="font-semibold">components</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Key className="w-3 h-3 text-yellow-400" />
                    id
                  </span>
                  <span className="text-muted-foreground">UUID</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Link className="w-3 h-3 text-purple-400" />
                    project_id
                  </span>
                  <span className="text-muted-foreground">UUID</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>type</span>
                  <span className="text-muted-foreground">String</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>props</span>
                  <span className="text-muted-foreground">JSON</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>position</span>
                  <span className="text-muted-foreground">JSON</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 p-4 rounded-lg bg-code-bg border border-border">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <span className="text-sm font-medium">Auto-generated SQL</span>
            </div>
            <code className="text-sm text-muted-foreground font-mono">
              {`CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  role user_role DEFAULT 'viewer',
  created_at TIMESTAMP DEFAULT NOW()
);`}
            </code>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DatabaseVisualizer;
