import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Github } from "lucide-react";
import ecommerceImage from "@/assets/project-ecommerce.jpg";
import chatbotImage from "@/assets/project-chatbot.jpg";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured online store with product catalog, shopping cart, secure checkout, and admin dashboard. Built with modern React architecture and integrated payment processing.",
    image: ecommerceImage,
    technologies: ["React", "TypeScript", "Tailwind CSS", "Stripe", "Node.js"],
    liveLink: "#",
    githubLink: "https://github.com/ahmedsheikh",
  },
  {
    title: "AI Chatbot System",
    description:
      "An intelligent chatbot with natural language processing capabilities, automated customer support, and analytics dashboard. Reduces response time by 80% and handles multiple conversations simultaneously.",
    image: chatbotImage,
    technologies: ["Python", "OpenAI", "React", "WebSockets", "PostgreSQL"],
    liveLink: "#",
    githubLink: "https://github.com/ahmedsheikh",
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work and successful client projects
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="bg-gradient-card border-border overflow-hidden hover:border-primary/50 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative overflow-hidden group">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
              </div>
              <CardHeader>
                <CardTitle className="text-2xl mb-2">{project.title}</CardTitle>
                <CardDescription className="text-foreground/70 text-base">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">
                    Technologies Used:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={() => window.open(project.githubLink, "_blank", "noopener,noreferrer")}
                    variant="outline"
                    className="flex-1 border-primary text-primary hover:bg-primary/10 transition-all duration-300 hover:scale-105"
                  >
                    <Github className="mr-2" size={18} />
                    GitHub
                  </Button>
                  <Button
                    onClick={() => window.open(project.liveLink, "_blank", "noopener,noreferrer")}
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(0,198,198,0.5)]"
                  >
                    <ExternalLink className="mr-2" size={18} />
                    View Project
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            onClick={() => window.open("https://github.com/ahmedsheikh", "_blank", "noopener,noreferrer")}
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary/10 transition-all duration-300 hover:scale-105"
          >
            <Github className="mr-2" size={20} />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
