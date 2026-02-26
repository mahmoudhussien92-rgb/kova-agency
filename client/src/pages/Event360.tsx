import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle, Sparkles } from "lucide-react";
import QuoteModal from "@/components/QuoteModal";

export default function Event360() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const whatsappUrl = "https://wa.me/201017878554?text=Hi%20KOVA,%20I%20am%20interested%20in%20Event%20360%20services";

  const services = [
    { title: "Planning & Strategy", description: "Concept to execution" },
    { title: "Production & Setup", description: "Premium fabrication" },
    { title: "Branding & Design", description: "Custom brand experience" },
    { title: "On-Ground Execution", description: "Professional delivery" },
    { title: "Photography & Video", description: "360° coverage" },
    { title: "Guest Experience", description: "Premium activation" },
  ];

  const checklist = [
    "Full event planning & management",
    "Custom booth design & fabrication",
    "Premium branding & signage",
    "Professional setup & logistics",
    "On-ground team & coordination",
    "Photography & videography",
    "Guest engagement activities",
    "Post-event reporting",
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1519671482677-504be0271101?w=1920&h=1920&fit=crop"
            alt="Event 360 Services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/60 to-black/75"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl animate-fade-in-up">
            <div className="flex items-center gap-2 mb-6 text-accent animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <Sparkles className="w-5 h-5" />
              <span className="text-sm font-semibold tracking-widest">360° EVENT SERVICES</span>
            </div>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-foreground mb-6 animate-fade-in-up leading-tight" style={{ animationDelay: "0.2s" }}>
              Event 360
            </h1>
            <p className="text-xl text-foreground/80 mb-8 max-w-2xl animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              Complete event solutions from concept to execution
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <Button
                className="btn-primary text-lg"
                onClick={() => setQuoteModalOpen(true)}
              >
                Tell Us About Your Event
              </Button>
              <Button
                className="btn-secondary text-lg"
                onClick={() => window.open(whatsappUrl, '_blank')}
              >
                WhatsApp Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -mr-48"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="section-title mb-4">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              End-to-end event solutions tailored to your brand
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="luxury-card p-8 animate-fade-in-up hover-lift"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-accent/50 mb-4"></div>
                <h3 className="text-2xl font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Showcase */}
      <section className="section-padding bg-background relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -ml-48"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h2 className="section-title mb-6">Premium Execution</h2>
              <p className="text-lg text-muted-foreground mb-8">
                We handle every detail of your event with precision and creativity.
              </p>
              <div className="space-y-4">
                {checklist.slice(0, 4).map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 animate-fade-in-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                    <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <span className="text-foreground font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="animate-slide-in-right">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=1920&fit=crop"
                alt="Premium branding execution"
                className="w-full rounded-2xl shadow-2xl hover-glow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Complete Checklist */}
      <section className="section-padding bg-card relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -ml-48"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="section-title mb-4">What's Included</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need for a successful event
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {checklist.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-accent/50 flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-5 h-5 text-background" />
                </div>
                <span className="text-foreground font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-background relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1920&h=1920&fit=crop"
            alt="Event solutions"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="section-title mb-6 animate-fade-in-up">
            Ready to Create Your Event?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Let's bring your vision to life with premium event solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <Button
              className="btn-primary text-lg"
              onClick={() => setQuoteModalOpen(true)}
            >
              Tell Us About Your Event
            </Button>
            <Button
              className="btn-secondary text-lg"
              onClick={() => window.open(whatsappUrl, '_blank')}
            >
              Contact via WhatsApp
            </Button>
          </div>
        </div>
      </section>

      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
    </div>
  );
}
