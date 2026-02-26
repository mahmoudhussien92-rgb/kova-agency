import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import QuoteModal from "@/components/QuoteModal";

export default function About() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const whatsappUrl = "https://wa.me/201017878554?text=Hi%20KOVA,%20I%20would%20like%20to%20get%20a%20quote";

  const values = [
    {
      title: "Excellence",
      description: "We deliver premium quality in every project, from concept to execution",
    },
    {
      title: "Innovation",
      description: "Creative solutions that push boundaries and elevate your brand",
    },
    {
      title: "Reliability",
      description: "Deadline-driven execution you can count on, every single time",
    },
    {
      title: "Partnership",
      description: "We work closely with you to understand and exceed your expectations",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-foreground text-background py-20 sm:py-32 lg:py-40">
        <div className="container mx-auto px-4">
          <h1 className="section-title text-background mb-6">About KOVA</h1>
          <p className="text-xl text-background/90 max-w-2xl">
            Premium event and giveaway solutions for brands that inspire and engage.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="section-title mb-6">Our Story</h2>
            <p className="text-lg text-muted-foreground mb-6">
              KOVA was founded with a simple mission: to create premium event and promotional experiences that leave lasting impressions. We believe that every brand has a unique story to tell, and we're here to help you tell it in the most compelling way possible.
            </p>
            <p className="text-lg text-muted-foreground mb-6">
              With years of experience in event planning, production, and brand activation, our team brings expertise, creativity, and attention to detail to every project. From intimate corporate gatherings to large-scale brand activations, we handle every aspect with professionalism and care.
            </p>
            <p className="text-lg text-muted-foreground">
              Based in Cairo, Egypt, we serve clients across the region with a commitment to excellence and a passion for creating unforgettable experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Our Promise */}
      <section className="section-padding bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="section-title mb-6">Our Promise</h2>
            <div className="text-4xl font-bold text-accent mb-6">
              Connect. Engage. Inspire.
            </div>
            <p className="text-lg text-muted-foreground">
              We promise to deliver solutions that connect your brand with your audience, engage them meaningfully, and inspire them to take action. Every project is an opportunity to create something extraordinary.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {values.map((value) => (
              <Card key={value.title} className="p-6">
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-card">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">Why Choose KOVA</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-5xl font-bold text-accent mb-4">100%</div>
              <h3 className="font-bold mb-2">Custom Solutions</h3>
              <p className="text-sm text-muted-foreground">
                Every project is tailored to your unique brand and objectives
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-accent mb-4">10+</div>
              <h3 className="font-bold mb-2">Years Experience</h3>
              <p className="text-sm text-muted-foreground">
                Proven track record in event planning and brand activation
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-accent mb-4">500+</div>
              <h3 className="font-bold mb-2">Projects Delivered</h3>
              <p className="text-sm text-muted-foreground">
                Trusted by leading brands across multiple industries
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="section-title text-background mb-6">Let's Create Something Extraordinary</h2>
          <p className="text-lg text-background/90 mb-8 max-w-2xl mx-auto">
            Ready to bring your brand vision to life? Get in touch with our team today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="btn-primary bg-background text-foreground hover:bg-accent"
              onClick={() => setQuoteModalOpen(true)}
            >
              Get a Quote
            </Button>
            <Button
              className="btn-secondary border-background text-background hover:bg-background w-full sm:w-auto"
              onClick={() => window.open(whatsappUrl, '_blank')}
            >
              WhatsApp Us
            </Button>
          </div>
        </div>
      </section>

      {/* Quote Modal */}
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
    </div>
  );
}
