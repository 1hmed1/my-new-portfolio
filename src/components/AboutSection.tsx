import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, Briefcase, Target } from "lucide-react";

const stats = [
  { icon: Briefcase, label: "Years Experience", value: "5+" },
  { icon: Users, label: "Happy Clients", value: "100+" },
  { icon: Award, label: "Projects Completed", value: "150+" },
  { icon: Target, label: "Success Rate", value: "98%" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Building digital solutions with passion and precision
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="mb-12 animate-slide-up">
            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
              Hey there! I'm Ahmed Sheikh, a passionate Web Developer and AI Agent specialist based in Pakistan. 
              With over 5 years of experience in the digital space, I've helped hundreds of businesses transform 
              their online presence and achieve their goals.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
              My journey in tech started with a simple curiosity about how websites work, and it's evolved into 
              a full-fledged career helping businesses leverage the power of modern web technologies and AI. 
              I specialize in creating custom websites, e-commerce platforms, intelligent chatbots, and automation 
              systems that not only look great but also deliver real business results.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
              What sets me apart is my commitment to understanding your unique business needs and translating 
              them into digital solutions that work. I believe in building long-term relationships with my 
              clients, providing ongoing support, and ensuring their digital assets continue to perform at 
              their best.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Whether you're a startup looking to establish your online presence or an established business 
              wanting to upgrade your digital infrastructure, I'm here to help you succeed. Let's work together 
              to bring your vision to life!
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="bg-gradient-card border-border text-center animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="pt-6">
                  <div className="mb-3 flex justify-center">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <stat.icon className="text-primary" size={24} />
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-gradient mb-2">{stat.value}</h3>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
