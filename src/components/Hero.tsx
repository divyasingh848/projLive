import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, TrendingUp } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-neon/10 blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-neon/5 blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neon/20 bg-neon/5 mb-8 animate-pulse-neon">
          <Building2 className="w-4 h-4 text-neon" />
          <span className="text-sm font-medium text-neon">B2B Real Estate Experts</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
          <span className="block text-foreground">MARKETING</span>
          <span className="block gradient-text glow-neon animate-pulse-neon">SALES</span>
          <span className="block text-foreground">STRATEGISTS</span>
        </h1>

        {/* Subheading */}
        <div className="max-w-4xl mx-auto mb-8">
          <p className="text-xl md:text-2xl text-muted-foreground mb-4">
            <span className="text-neon font-semibold">B2B Real Estate Consultants</span> - We help growing builders optimize their
          </p>
          <p className="text-xl md:text-2xl text-muted-foreground">
            growth strategies by providing guidance in product development,
            marketing, sales, and customer relationship management.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button variant="neon" size="xl" className="group">
            Start Your Growth Journey
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button variant="hero" size="xl">
            View Our Services
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-6 h-6 text-neon" />
              <span className="text-3xl md:text-4xl font-bold text-neon">100+</span>
            </div>
            <p className="text-muted-foreground">Projects Completed</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-6 h-6 text-neon" />
              <span className="text-3xl md:text-4xl font-bold text-neon">50+</span>
            </div>
            <p className="text-muted-foreground">Builder Partners</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-6 h-6 text-neon" />
              <span className="text-3xl md:text-4xl font-bold text-neon">5+</span>
            </div>
            <p className="text-muted-foreground">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}