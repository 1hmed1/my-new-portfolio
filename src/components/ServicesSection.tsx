import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, ShoppingCart, Bot, TrendingUp } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Web Development",
    description:
      "Custom websites built with modern technologies. Fast, responsive, and optimized for all devices. From landing pages to complex web applications.",
    features: ["React & TypeScript", "Responsive Design", "SEO Optimized", "Fast Performance"],
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Websites",
    description:
      "Professional online stores that convert visitors into customers. Integrated payment systems, inventory management, and beautiful product showcases.",
    features: ["Secure Payments", "Product Management", "Shopping Cart", "Order Tracking"],
  },
  {
    icon: Bot,
    title: "Chatbot & Automation",
    description:
      "AI-powered chatbots and automation systems that handle customer queries 24/7, streamline workflows, and boost productivity.",
    features: ["AI Integration", "24/7 Support", "Workflow Automation", "Custom Solutions"],
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description:
      "Strategic digital marketing solutions to grow your online presence. SEO, social media marketing, and targeted advertising campaigns.",
    features: ["SEO Strategy", "Social Media", "Content Marketing", "Analytics"],
  },
];

const ServicesSection = () => {
  const handleWhatsAppClick = (service: string) => {
    const message = encodeURIComponent(`Hi Ahmed! I'm interested in ${service}. Can we discuss?`);
    window.open(`https://wa.me/923446086595?text=${message}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Services I <span className="text-gradient">Offer</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive digital solutions to elevate your business and reach your goals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 hover:scale-[1.02] animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                  <service.icon className="text-primary" size={32} />
                </div>
                <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                <CardDescription className="text-foreground/70 text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-muted-foreground">
                      <span className="text-primary mr-2">✓</span> {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => handleWhatsAppClick(service.title)}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(0,198,198,0.5)]"
                >
                  Discuss on WhatsApp
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
