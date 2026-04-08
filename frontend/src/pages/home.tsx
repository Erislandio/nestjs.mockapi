import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Boxes, Database, Globe, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg shadow-lg shadow-primary/20">
              <Boxes className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              MockFlow
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a
              href="#features"
              className="hover:text-primary transition-colors"
            >
              Features
            </a>
            <a href="#docs" className="hover:text-primary transition-colors">
              Docs
            </a>
            <a href="#pricing" className="hover:text-primary transition-colors">
              Pricing
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">
                Log in
              </Button>
            </Link>
            <Link to="/register">
              <Button
                size="sm"
                className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-5"
              >
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-blue-400/10 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold mb-6 border border-slate-200">
              <Zap className="w-3 h-3 text-primary" />
              Build APIs 10x Faster
            </span>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1]">
              The Ultimate Mock API <br />
              <span className="bg-gradient-to-r from-primary via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                Engine for Developers
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg lg:text-xl text-slate-500 mb-10 leading-relaxed">
              Create robust, dynamic endpoints in seconds. Stop waiting for
              backends and start building your frontend with realistic,
              paginated data.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register">
                <Button
                  size="lg"
                  className="h-14 px-8 text-lg rounded-full shadow-2xl shadow-primary/30 hover:scale-105 transition-transform"
                >
                  Start Building Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-lg rounded-full border-2"
              >
                View on GitHub
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-20 relative"
          >
            <div className="relative mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl">
              <div className="rounded-xl border border-slate-100 bg-slate-50 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=2070"
                  alt="Product Screenshot"
                  className="w-full h-auto opacity-90"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="py-24 bg-slate-50 border-y border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">
              Everything you need to ship faster
            </h2>
            <p className="text-slate-500">
              Built for speed, flexibility, and real-world scenarios.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-6 h-6 text-primary" />,
                title: "Instant Endpoints",
                desc: "Register endpoints with custom paths and methods in one click.",
              },
              {
                icon: <Database className="w-6 h-6 text-blue-500" />,
                title: "Dynamic Faker.js",
                desc: "Generate realistic user names, emails, addresses, and images automatically.",
              },
              {
                icon: <Globe className="w-6 h-6 text-emerald-500" />,
                title: "Mock Pagination",
                desc: "Built-in support for page and limit parameters to simulate real data sets.",
              },
              {
                icon: <Shield className="w-6 h-6 text-amber-500" />,
                title: "Secure Scoping",
                desc: "Organize your APIs into projects with secure user ownership and access.",
              },
              {
                icon: <Boxes className="w-6 h-6 text-purple-500" />,
                title: "Flexible Schemas",
                desc: "Define complex objects and arrays with nested fields and custom types.",
              },
              {
                icon: <ArrowRight className="w-6 h-6 text-rose-500" />,
                title: "Rapid Prototyping",
                desc: "Change your data structure on the fly without updating any database code.",
              },
            ].map((feature, i) => (
              <Card
                key={i}
                className="p-8 border-none shadow-sm hover:shadow-md transition-shadow bg-white rounded-3xl"
              >
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {feature.desc}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="bg-primary p-1 rounded-md">
              <Boxes className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold tracking-tight">MockFlow</span>
          </div>
          <p className="text-sm text-slate-400">
            &copy; 2026 MockFlow Inc. Build with passion for developers.
          </p>
        </div>
      </footer>
    </div>
  );
}

function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-white border border-slate-200 rounded-xl overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}
