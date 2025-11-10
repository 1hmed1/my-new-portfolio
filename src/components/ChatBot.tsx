import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MessageCircle, X, Send } from "lucide-react";
import { Input } from "@/components/ui/input";

interface Message {
  id: string;
  text: string;
  sender: "bot" | "user";
  timestamp: Date;
  options?: string[];
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Initial greeting when chat opens
      setTimeout(() => {
        addBotMessage(
          "Hi! 👋 How can I help you today?",
          [
            "Tell me about your services",
            "Show your portfolio",
            "Contact you",
            "Learn more about Ahmed"
          ]
        );
      }, 500);
    }
  }, [isOpen]);

  const addBotMessage = (text: string, options?: string[]) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: "bot",
      timestamp: new Date(),
      options,
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const addUserMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const handleOptionClick = (option: string) => {
    addUserMessage(option);

    setTimeout(() => {
      switch (option) {
        case "Tell me about your services":
          addBotMessage(
            "I offer these services:\n\n• Web Development - Modern, responsive websites\n• E-Commerce - Professional online stores\n• Chatbot & Automation - AI-powered solutions\n• Digital Marketing - SEO and social media\n\nWould you like to discuss any of these?",
            ["Contact you", "Show your portfolio", "Learn more about Ahmed"]
          );
          break;

        case "Show your portfolio":
          addBotMessage(
            "I've worked on various exciting projects including:\n\n• E-Commerce platforms with secure payments\n• AI chatbot systems with natural language processing\n• Custom web applications with modern tech stacks\n\nWant to see specific projects?",
            ["Contact you", "Tell me about your services"]
          );
          setTimeout(() => {
            document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" });
          }, 1000);
          break;

        case "Contact you":
          addBotMessage(
            "Great! Here's how you can reach me:\n\n📱 WhatsApp: +92 344 608 6595\n📧 Email: ahmedsheikh0021@gmail.com\n💼 LinkedIn: Ahmed Sheikh\n\nClick below to chat on WhatsApp!",
          );
          setTimeout(() => {
            addBotMessage("", ["Open WhatsApp Chat", "Back to main menu"]);
          }, 500);
          break;

        case "Learn more about Ahmed":
          addBotMessage(
            "I'm Ahmed Sheikh, a passionate Web Developer and AI Agent specialist with 5+ years of experience. I help businesses succeed online through modern web solutions, e-commerce platforms, and intelligent automation systems.\n\nI've completed 150+ projects for 100+ happy clients with a 98% success rate! 🚀",
            ["Tell me about your services", "Contact you"]
          );
          break;

        case "Open WhatsApp Chat":
          window.open("https://wa.me/923446086595?text=Hi Ahmed! I visited your portfolio and would like to discuss a project.", "_blank", "noopener,noreferrer");
          addBotMessage(
            "Opening WhatsApp... Looking forward to chatting with you! 😊",
            ["Back to main menu"]
          );
          break;

        case "Back to main menu":
          addBotMessage(
            "How else can I help you?",
            [
              "Tell me about your services",
              "Show your portfolio",
              "Contact you",
              "Learn more about Ahmed"
            ]
          );
          break;

        default:
          addBotMessage(
            "I'm here to help! Please choose from the options below:",
            [
              "Tell me about your services",
              "Show your portfolio",
              "Contact you",
              "Learn more about Ahmed"
            ]
          );
      }
    }, 800);
  };

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      addUserMessage(inputValue);
      setInputValue("");
      
      setTimeout(() => {
        addBotMessage(
          "Thanks for your message! For the best response, please choose from the options below or contact me directly via WhatsApp.",
          ["Contact you", "Tell me about your services", "Show your portfolio"]
        );
      }, 800);
    }
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 hover:scale-110 glow-primary ${
          isOpen ? "scale-0" : "scale-100"
        }`}
        aria-label="Open chat"
      >
        <MessageCircle size={28} />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 z-50 w-[380px] h-[600px] max-w-[calc(100vw-3rem)] max-h-[calc(100vh-3rem)] flex flex-col bg-card border-primary/50 shadow-2xl animate-scale-in">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-gradient-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <MessageCircle className="text-primary" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Ahmed's Assistant</h3>
                <p className="text-xs text-muted-foreground">Online • Replies instantly</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-secondary/20">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2 animate-fade-in ${
                    message.sender === "user"
                      ? "bg-primary text-primary-foreground rounded-br-none"
                      : "bg-card text-foreground rounded-bl-none border border-border"
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                  {message.options && (
                    <div className="flex flex-col gap-2 mt-3">
                      {message.options.map((option, idx) => (
                        <Button
                          key={idx}
                          onClick={() => handleOptionClick(option)}
                          variant="outline"
                          size="sm"
                          className="justify-start text-left border-primary/50 hover:bg-primary/10 hover:border-primary text-xs h-auto py-2"
                        >
                          {option}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border bg-card">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Type a message..."
                className="flex-1 bg-secondary border-border"
              />
              <Button
                onClick={handleSendMessage}
                size="icon"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Send size={18} />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
};

export default ChatBot;
