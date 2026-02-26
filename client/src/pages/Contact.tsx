import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, Instagram } from "lucide-react";
import QuoteModal from "@/components/QuoteModal";

export default function Contact() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const whatsappUrl = "https://wa.me/201017878554";
  const instagramUrl = "https://www.instagram.com/kovaegypt/";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", formData);
    // TODO: Connect to backend form submission
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-foreground text-background py-20 sm:py-32 lg:py-40">
        <div className="container mx-auto px-4">
          <h1 className="section-title text-background mb-6">Get In Touch</h1>
          <p className="text-xl text-background/90 max-w-2xl">
            Have questions? We'd love to hear from you. Reach out to our team.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="section-title mb-6">Send us a Message</h2>
              <Card className="p-8">
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleFormChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleFormChange}
                      required
                      rows={6}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                      placeholder="Tell us about your project..."
                    />
                  </div>
                  <Button type="submit" className="btn-primary w-full">
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="section-title mb-6">Contact Information</h2>
              <div className="space-y-6">
                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold mb-1">Email</h3>
                      <a
                        href="mailto:info@kovagency.com"
                        className="text-muted-foreground hover:text-accent transition-colors"
                      >
                        info@kovagency.com
                      </a>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold mb-1">Phone / WhatsApp</h3>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-accent transition-colors"
                      >
                        +201017878554
                      </a>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold mb-1">Location</h3>
                      <p className="text-muted-foreground">Cairo, Egypt</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <Instagram className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold mb-1">Follow Us</h3>
                      <a
                        href={instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-accent transition-colors"
                      >
                        @kovaegypt
                      </a>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Quick CTA */}
              <div className="mt-8">
                <h3 className="font-bold mb-4">Prefer to chat?</h3>
                <Button
                  className="btn-primary w-full"
                  onClick={() => window.open(whatsappUrl, '_blank')}
                >
                  Message on WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-card">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <Card className="p-6">
              <h3 className="font-bold mb-2">What is your typical turnaround time?</h3>
              <p className="text-muted-foreground text-sm">
                Most projects are completed within 2-4 weeks, depending on complexity and quantity. Rush orders can be accommodated with advance notice.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold mb-2">What is the minimum order quantity?</h3>
              <p className="text-muted-foreground text-sm">
                MOQ varies by product. For most items, we start at 100 units. Custom projects may have different requirements. Contact us for specifics.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold mb-2">Do you offer custom branding?</h3>
              <p className="text-muted-foreground text-sm">
                Absolutely! Custom branding is our specialty. We can incorporate your logo, colors, and messaging into any product or event element.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold mb-2">What delivery options do you provide?</h3>
              <p className="text-muted-foreground text-sm">
                We offer delivery within Cairo and can arrange shipping to other locations. Delivery costs depend on location and order size.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold mb-2">Do you handle event setup and execution?</h3>
              <p className="text-muted-foreground text-sm">
                Yes! Our Event 360 service includes full on-ground setup and execution. We manage everything from booth setup to guest coordination.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold mb-2">Can you provide samples?</h3>
              <p className="text-muted-foreground text-sm">
                We can provide samples for most products. Sample costs apply and are usually credited toward your final order.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold mb-2">What payment methods do you accept?</h3>
              <p className="text-muted-foreground text-sm">
                We accept bank transfers, credit cards, and other payment methods. A deposit is typically required to secure your booking.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold mb-2">Do you offer event coverage and documentation?</h3>
              <p className="text-muted-foreground text-sm">
                Yes! We can arrange professional photography and videography for your event. This can be added to any Event 360 package.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="section-title text-background mb-6">Ready to Get Started?</h2>
          <p className="text-lg text-background/90 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and create something amazing together.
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
