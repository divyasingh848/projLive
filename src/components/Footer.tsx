import { Building2, Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card/30 backdrop-blur-sm border-t border-border/20 py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-neon flex items-center justify-center">
                <div className="w-4 h-4 bg-background rounded-full"></div>
              </div>
              <span className="text-lg font-bold tracking-tight">
                FLY <span className="text-neon">REALTY</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              B2B Real Estate Consultants helping growing builders optimize their growth strategies 
              through expert guidance and proven methodologies.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <a href="#" className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center hover:bg-neon/10 hover:text-neon transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center hover:bg-neon/10 hover:text-neon transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center hover:bg-neon/10 hover:text-neon transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-muted-foreground hover:text-neon transition-colors text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-muted-foreground hover:text-neon transition-colors text-sm">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="text-muted-foreground hover:text-neon transition-colors text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-neon transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-neon transition-colors text-sm">
                  Marketing Strategy
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-neon transition-colors text-sm">
                  Sales Optimization
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-neon transition-colors text-sm">
                  Product Development
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-neon transition-colors text-sm">
                  Strategic Consulting
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-neon flex-shrink-0" />
                <span className="text-muted-foreground text-sm">hello@flyrealty.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-neon flex-shrink-0" />
                <span className="text-muted-foreground text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-neon flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground text-sm">
                  123 Business Street<br />
                  Suite 100, City, State 12345
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © 2024 Fly Realty. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:text-neon transition-colors text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-neon transition-colors text-sm">
              Terms of Service
            </a>
            <a href="#" className="text-muted-foreground hover:text-neon transition-colors text-sm">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}