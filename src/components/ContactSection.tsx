import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, Linkedin, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: "+92 344 608 6595",
    link: "https://wa.me/923446086595",
  },
  {
    icon: Mail,
    label: "Email",
    value: "ahmedsheikh0021@gmail.com",
    link: "mailto:ahmedsheikh0021@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Ahmed Sheikh",
    link: "https://www.linkedin.com/in/ahmed-sheikh-0882392ba",
  },
];

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = encodeURIComponent(
      `Hi Ahmed! My name is ${formData.name}.\n\nEmail: ${formData.email}\n\nMessage: ${formData.message}`
    );
    window.open(`https://wa.me/923446086595?text=${whatsappMessage}`, "_blank", "noopener,noreferrer");
    
    toast({
      title: "Opening WhatsApp",
      description: "Your message is ready to send via WhatsApp!",
    });
    
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to start your project? Let's discuss how I can help your business grow
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="animate-slide-up">
            <Card className="bg-gradient-card border-border h-full">
              <CardHeader>
                <CardTitle className="text-2xl">Send a Message</CardTitle>
                <CardDescription className="text-foreground/70">
                  Fill out the form and I'll get back to you via WhatsApp
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Input
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div>
                    <Input
                      name="email"
                      type="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div>
                    <Textarea
                      name="message"
                      placeholder="Your Message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="bg-secondary border-border resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-primary transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(0,198,198,0.5)]"
                  >
                    <MessageCircle className="mr-2" size={18} />
                    Send via WhatsApp
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6 animate-slide-up" style={{ animationDelay: "150ms" }}>
            <Card className="bg-gradient-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl">Contact Information</CardTitle>
                <CardDescription className="text-foreground/70">
                  Reach out through any of these channels
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors duration-300"
                  >
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <info.icon className="text-primary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{info.label}</h4>
                      <p className="text-muted-foreground">{info.value}</p>
                    </div>
                  </a>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-primary/20 to-accent/20 border-primary/50">
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-3">Quick Connect</h3>
                <p className="text-foreground/80 mb-4">
                  Need immediate assistance? Chat with me directly on WhatsApp!
                </p>
                <Button
                  onClick={() => window.open("https://wa.me/923446086595", "_blank", "noopener,noreferrer")}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-primary transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(0,198,198,0.5)]"
                  size="lg"
                >
                  <MessageCircle className="mr-2" size={20} />
                  Open WhatsApp Chat
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
