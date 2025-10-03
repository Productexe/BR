import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { BookOpen, Video, FileText, HelpCircle, Mail, Phone, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function AboutSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", formData);
  };

  return (
    <div className="py-16 space-y-16">
      <div className="text-center space-y-4 max-w-3xl mx-auto" id="about">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground" data-testid="text-about-title">
          About Us
        </h2>
        <p className="text-lg text-muted-foreground" data-testid="text-about-description">
          Blueroot was founded on the belief that grassroots fundraising should be accessible to everyone. We're committed to empowering organizations, campaigns, and causes with the technology they need to succeed.
        </p>
        <div className="grid md:grid-cols-2 gap-6 pt-8 text-left">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-foreground">Our Mission</h3>
            <p className="text-muted-foreground">
              To democratize fundraising technology and make it accessible for campaigns of all sizes, from local community initiatives to national movements.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-foreground">Our Values</h3>
            <p className="text-muted-foreground">
              Transparency, security, and empowerment guide everything we do. We believe in building tools that put the power back in the hands of organizers and donors.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-8" id="resources">
        <h2 className="text-3xl font-bold text-center text-foreground" data-testid="text-resources-title">
          Resources
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover-elevate transition-all cursor-pointer" data-testid="card-documentation">
            <CardHeader>
              <div className="p-3 bg-primary/10 rounded-lg w-fit mb-2">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Documentation</CardTitle>
              <CardDescription>
                Comprehensive guides to get you started with Blueroot
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover-elevate transition-all cursor-pointer" data-testid="card-guides">
            <CardHeader>
              <div className="p-3 bg-primary/10 rounded-lg w-fit mb-2">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Campaign Guides</CardTitle>
              <CardDescription>
                Best practices for running successful fundraising campaigns
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover-elevate transition-all cursor-pointer" data-testid="card-webinars">
            <CardHeader>
              <div className="p-3 bg-primary/10 rounded-lg w-fit mb-2">
                <Video className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Webinars</CardTitle>
              <CardDescription>
                Learn from experts through our educational webinar series
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover-elevate transition-all cursor-pointer" data-testid="card-faq" id="faq">
            <CardHeader>
              <div className="p-3 bg-primary/10 rounded-lg w-fit mb-2">
                <HelpCircle className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>FAQ</CardTitle>
              <CardDescription>
                Quick answers to common questions about our platform
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>

      <div className="py-16 space-y-12" id="contact">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground" data-testid="text-contact-title">
            Contact Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-contact-description">
            Have questions? Our team is here to help. Reach out and we'll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card data-testid="card-contact-form">
            <CardHeader>
              <CardTitle>Send us a message</CardTitle>
              <CardDescription>Fill out the form and we'll respond within 24 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    data-testid="input-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    data-testid="input-email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="How can we help you?"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    data-testid="input-message"
                  />
                </div>
                <Button type="submit" size="default" className="w-full" data-testid="button-submit-contact">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="hover-elevate transition-all" data-testid="card-contact-email">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Email Us</CardTitle>
                    <CardDescription>support@blueroot.io</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card className="hover-elevate transition-all" data-testid="card-contact-phone">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Call Us</CardTitle>
                    <CardDescription>1-800-BLUEROOT</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card className="hover-elevate transition-all cursor-pointer" data-testid="card-live-chat">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <MessageCircle className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Live Chat</CardTitle>
                    <CardDescription>Chat with our support team in real-time</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
