import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Video, FileText, HelpCircle } from "lucide-react";

export default function AboutSection() {
  return (
    <div className="py-16 space-y-16" id="about">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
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

          <Card className="hover-elevate transition-all cursor-pointer" data-testid="card-faq">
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
    </div>
  );
}
