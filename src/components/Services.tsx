import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Target, 
  TrendingUp, 
  Users, 
  Building2, 
  BarChart3, 
  Lightbulb,
  ArrowRight
} from "lucide-react";

const services = [
  {
    icon: Target,
    title: "Marketing Strategy",
    description: "Comprehensive marketing strategies tailored for real estate builders to maximize reach and engagement.",
    features: ["Digital Marketing", "Brand Positioning", "Lead Generation", "Content Strategy"]
  },
  {
    icon: TrendingUp,
    title: "Sales Optimization",
    description: "Advanced sales techniques and processes to convert leads into customers effectively.",
    features: ["Sales Funnel Design", "CRM Implementation", "Sales Training", "Performance Analytics"]
  },
  {
    icon: Building2,
    title: "Product Development",
    description: "Strategic guidance for developing real estate products that meet market demands.",
    features: ["Market Research", "Product Planning", "Competitive Analysis", "Feasibility Studies"]
  },
  {
    icon: Users,
    title: "Customer Relations",
    description: "Build lasting relationships with customers through effective CRM and communication strategies.",
    features: ["CRM Systems", "Customer Support", "Feedback Management", "Retention Programs"]
  },
  {
    icon: BarChart3,
    title: "Growth Analytics",
    description: "Data-driven insights to track performance and optimize growth strategies continuously.",
    features: ["Performance Tracking", "ROI Analysis", "Market Insights", "Growth Forecasting"]
  },
  {
    icon: Lightbulb,
    title: "Strategic Consulting",
    description: "Expert consultation to help builders make informed decisions for sustainable growth.",
    features: ["Business Planning", "Strategic Roadmaps", "Risk Assessment", "Innovation Guidance"]
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-40 right-20 w-64 h-64 rounded-full bg-neon/20 blur-3xl"></div>
        <div className="absolute bottom-40 left-20 w-80 h-80 rounded-full bg-neon/10 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neon/20 bg-neon/5 mb-6">
            <Target className="w-4 h-4 text-neon" />
            <span className="text-sm font-medium text-neon">Our Services</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Comprehensive</span> Growth
            <br />
            <span className="text-foreground">Solutions</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From strategic planning to execution, we provide end-to-end solutions 
            to help real estate builders achieve sustainable growth and market leadership.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="bg-card/50 backdrop-blur-sm border-border/20 hover:border-neon/30 transition-all duration-300 group hover:shadow-[0_0_30px_hsl(var(--neon-green)/0.1)]"
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-neon/10 flex items-center justify-center mb-4 group-hover:bg-neon/20 transition-colors">
                  <service.icon className="w-6 h-6 text-neon" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-neon transition-colors">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-neon"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="ghost" className="w-full group-hover:text-neon group-hover:border-neon/30">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto p-8 rounded-2xl bg-card/30 backdrop-blur-sm border border-neon/20">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to <span className="text-neon">Scale Your Business</span>?
            </h3>
            <p className="text-muted-foreground mb-6">
              Let's discuss how our proven strategies can help you achieve your growth objectives 
              and dominate your market.
            </p>
            <Button variant="neon" size="lg" className="group">
              Schedule a Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}