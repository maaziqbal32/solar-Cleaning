import { Sun, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-primary py-16">
      <div className="container mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gold-gradient flex items-center justify-center">
                <Sun className="w-5 h-5 text-primary" />
              </div>
              <span className="text-xl font-display font-bold text-primary-foreground">SolarShine</span>
            </div>
            <p className="text-primary-foreground/60 text-sm leading-relaxed">
              Professional solar panel & building cleaning services. Trusted by 2,000+ clients nationwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-primary-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["#home", "#services", "#about", "#testimonials", "#faq", "#contact"].map((href) => (
                <li key={href}>
                  <button
                    onClick={() => scrollTo(href)}
                    className="text-sm text-primary-foreground/60 hover:text-solar-gold transition-colors"
                  >
                    {href.replace("#", "").charAt(0).toUpperCase() + href.replace("#", "").slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-primary-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li>Solar Panel Cleaning</li>
              <li>Window Cleaning</li>
              <li>Building Facade Cleaning</li>
              <li>Maintenance Packages</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display font-bold text-primary-foreground mb-4">Follow Us</h4>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-solar-gold/20 transition-colors"
                >
                  <Icon className="w-4 h-4 text-primary-foreground/70" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 text-center">
          <p className="text-sm text-primary-foreground/40">
            © {new Date().getFullYear()} SolarShine. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
