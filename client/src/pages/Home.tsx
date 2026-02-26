import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "wouter";
import QuoteModal from "@/components/QuoteModal";
import Carousel from "@/components/Carousel";

export default function Home() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const whatsappUrl = "https://wa.me/201017878554?text=Hi%20KOVA,%20I%20would%20like%20to%20get%20a%20quote";

  const portfolioItems = [
    {
      id: "1",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1920&h=1080&fit=crop",
      title: "Premium Event Showcase",
      description: "Luxury giveaway presentation",
    },
    {
      id: "2",
      image: "https://images.unsplash.com/photo-1519671482677-504be0271101?w=1920&h=1080&fit=crop",
      title: "Event 360 Branding",
      description: "Complete event execution",
    },
    {
      id: "3",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=1080&fit=crop",
      title: "Giveaway Collections",
      description: "Curated premium selections",
    },
  ];

  const giveawayCategories = [
    { title: "Corporate & VIP Gift Sets", icon: "🎁" },
    { title: "Packaging & Custom Boxes", icon: "📦" },
    { title: "Banners & Backdrops", icon: "🎪" },
    { title: "Flags", icon: "🚩" },
    { title: "Exhibition Booth Branding", icon: "🏢" },
    { title: "Apparel & Uniforms", icon: "👕" },
    { title: "Office & Stationery", icon: "📝" },
    { title: "Eco & Tech Giveaways", icon: "♻️" },
  ];

  const services = [
    "Event Planning & Management",
    "Production & Fabrication",
    "Branding & Wayfinding",
    "Booths, Stands & Fit-out",
    "On-ground Operations & Setup",
    "Giveaways & Guest Kits",
  ];

  const steps = [
    { step: "Discover", description: "Understand your vision" },
    { step: "Design", description: "Create custom concepts" },
    { step: "Produce", description: "Execute with premium materials" },
    { step: "Deliver", description: "Seamless logistics" },
    { step: "Execute", description: "Professional delivery" },
  ];

  const trustPoints = [
    "Premium finish",
    "Fast turnaround",
    "Custom branding",
    "End-to-end execution",
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1920&h=1920&fit=crop"
            alt="Premium event showcase"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl animate-fade-in-up">
            <div className="flex items-center gap-2 mb-6 text-accent animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <Sparkles className="w-5 h-5" />
              <span className="text-sm font-semibold tracking-widest">PREMIUM EVENT SOLUTIONS</span>
            </div>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-foreground mb-6 animate-fade-in-up leading-tight" style={{ animationDelay: "0.2s" }}>
              Event 360 & Premium Brand Activations
            </h1>
            <p className="text-xl text-foreground/80 mb-8 max-w-2xl animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              Giveaways • Printing • Banners • Flags • Planning & Execution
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

      {/* Portfolio Carousel */}
      <section className="section-padding bg-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -mr-48"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="section-title mb-4">Our Work</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Showcase of premium events and brand activations
            </p>
          </div>
          <Carousel items={portfolioItems} autoPlay autoPlayInterval={6000} />
        </div>
      </section>

      {/* What We Do - Visual Section */}
      <section className="section-padding bg-background relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -ml-48"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="section-title mb-4">What We Do</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Complete event solutions from concept to execution
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="luxury-card animate-fade-in-up hover-lift"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-accent/50 flex items-center justify-center flex-shrink-0">
                    <ArrowRight className="w-6 h-6 text-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{service}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Giveaway Categories - Showcase */}
      <section className="section-padding bg-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -mr-48"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="section-title mb-4">Giveaway Categories</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Curated collections for every brand activation
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {giveawayCategories.map((cat, idx) => (
              <div
                key={idx}
                className="luxury-card p-6 text-center animate-fade-in-up hover-lift group"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="text-5xl mb-3 group-hover:scale-125 transition-transform duration-500">{cat.icon}</div>
                <h3 className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors">{cat.title}</h3>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <Link href="/giveaways">
              <Button className="btn-accent">
                Explore All Categories
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Event 360 Services - Visual Showcase */}
      <section className="section-padding bg-background relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -ml-48"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h2 className="section-title mb-6">Event 360 Services</h2>
              <p className="text-lg text-muted-foreground mb-8">
                From concept to execution, we handle every detail of your premium event activation.
              </p>
              <div className="space-y-4">
                {trustPoints.map((point, idx) => (
                  <div key={idx} className="flex items-center gap-3 animate-fade-in-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                    <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                    <span className="text-foreground font-medium">{point}</span>
                  </div>
                ))}
              </div>
              <Button
                className="btn-primary mt-8"
                onClick={() => setQuoteModalOpen(true)}
              >
                Get Started
              </Button>
            </div>
            <div className="animate-slide-in-right">
              <img
                src="https://images.unsplash.com/photo-1519671482677-504be0271101?w=1920&h=1920&fit=crop"
                alt="Event 360 Services"
                className="w-full rounded-2xl shadow-2xl hover-glow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-card relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -ml-48"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="section-title mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our streamlined process ensures excellence at every step
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-4">
            {steps.map((item, idx) => (
              <div
                key={idx}
                className="relative animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="luxury-card p-6 text-center h-full hover-lift">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-accent/50 flex items-center justify-center mx-auto mb-4 text-foreground font-bold text-lg">
                    {idx + 1}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{item.step}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 text-accent/30">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-background relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=1920&fit=crop"
            alt="Premium giveaways"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="section-title text-foreground mb-6 animate-fade-in-up">
            Ready to Elevate Your Event?
          </h2>
          <p className="text-xl text-foreground/80 mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Let's create something extraordinary for your brand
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
