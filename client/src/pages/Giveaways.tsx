import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import QuoteModal from "@/components/QuoteModal";

export default function Giveaways() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const whatsappUrl = "https://wa.me/201017878554?text=Hi%20KOVA,%20I%20would%20like%20to%20get%20a%20quote";
  const [formData, setFormData] = useState({
    eventDate: "",
    city: "",
    quantity: "",
    category: "",
  });

  const categories = [
    {
      title: "Corporate & VIP Gift Sets",
      description: "Premium curated gift packages for executives and VIP clients",
      useCase: "Perfect for corporate events, client appreciation, and executive gifts",
      icon: "🎁",
    },
    {
      title: "Packaging & Custom Boxes",
      description: "Bespoke packaging solutions with your brand identity",
      useCase: "Ideal for product launches, premium unboxing experiences",
      icon: "📦",
    },
    {
      title: "Banners & Backdrops",
      description: "Roll-ups, step & repeat banners, and custom backdrops",
      useCase: "Essential for conferences, exhibitions, and brand activations",
      icon: "🎪",
    },
    {
      title: "Flags",
      description: "Feather flags, teardrop flags, and desk flags",
      useCase: "Great for outdoor events, trade shows, and brand visibility",
      icon: "🚩",
    },
    {
      title: "Exhibition Booth Branding",
      description: "Complete booth design, counters, and signage solutions",
      useCase: "Perfect for trade shows, expos, and exhibitions",
      icon: "🏢",
    },
    {
      title: "Apparel & Uniforms",
      description: "Branded t-shirts, caps, and custom uniforms",
      useCase: "Ideal for team branding, events, and promotional giveaways",
      icon: "👕",
    },
    {
      title: "Office & Stationery",
      description: "Notebooks, pens, and premium office supplies",
      useCase: "Perfect for corporate gifts, client retention, and brand recall",
      icon: "📝",
    },
    {
      title: "Eco & Tech Giveaways",
      description: "Sustainable products and innovative tech gadgets",
      useCase: "Ideal for forward-thinking brands and eco-conscious events",
      icon: "♻️",
    },
  ];

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // TODO: Connect to backend form submission
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-foreground text-background py-20 sm:py-32 lg:py-40">
        <div className="container mx-auto px-4">
          <h1 className="section-title text-background mb-6">Premium Corporate Giveaways</h1>
          <p className="text-xl text-background/90 max-w-2xl">
            That represent your brand and leave a lasting impression on your audience.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-4">Explore Our Categories</h2>
          <p className="section-subtitle text-center mb-12 max-w-2xl mx-auto">
            Curated solutions for every brand activation need
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Card key={category.title} className="p-6 hover-lift cursor-pointer">
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="font-bold mb-2">{category.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{category.description}</p>
                <p className="text-xs text-accent font-semibold mb-4">{category.useCase}</p>
                <button className="text-accent hover:text-foreground transition-colors text-sm font-semibold">
                  Request Quote →
                </button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mini Form Section */}
      <section className="section-padding bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="section-title text-center mb-4">Tell Us About Your Event</h2>
            <p className="text-center text-muted-foreground mb-8">
              Help us understand your needs so we can provide the perfect solution
            </p>
            <Card className="p-8">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Event Date</label>
                    <input
                      type="date"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">City</label>
                    <input
                      type="text"
                      name="city"
                      placeholder="Cairo, Alexandria..."
                      value={formData.city}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Quantity</label>
                    <input
                      type="number"
                      name="quantity"
                      placeholder="Number of items"
                      value={formData.quantity}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Category</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value="">Select a category</option>
                      {categories.map((cat) => (
                        <option key={cat.title} value={cat.title}>
                          {cat.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Button type="submit" className="btn-primary flex-1">
                    Submit
                  </Button>
                  <Button
                    type="button"
                    className="btn-secondary flex-1"
                    onClick={() => window.open(whatsappUrl, '_blank')}
                  >
                    Chat on WhatsApp
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="section-title text-background mb-6">Ready to Order?</h2>
          <p className="text-lg text-background/90 mb-8 max-w-2xl mx-auto">
            Get in touch with our team to discuss your giveaway needs and receive a custom quote.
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
