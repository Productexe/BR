import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Phone, MessageSquare, Shield, Wallet } from "lucide-react";

export default function ManagersContent() {
  return (
    <div className="space-y-16 py-8" id="product">
      <div className="grid md:grid-cols-2 gap-8">
        <Card className="hover-elevate transition-all" data-testid="card-voice-tool">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-2xl">Blueroot Voice Tool</CardTitle>
            </div>
            <CardDescription className="text-base">
              Call thousands of prospects or supporters in minutes. Drop voicemails, manage calls, and track results — all from one dashboard. Perfect for donation appeals, reminders, and updates without spending hours on the phone.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="default" data-testid="button-explore-voice">
              Explore Voice Tool
            </Button>
          </CardContent>
        </Card>

        <Card className="hover-elevate transition-all" data-testid="card-text-tool">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-primary/10 rounded-lg">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-2xl">Bulk Text Tool</CardTitle>
            </div>
            <CardDescription className="text-base">
              Send personalized bulk texts to rally donors, volunteers, and supporters. Manage replies and keep every conversation in one dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="default" data-testid="button-get-started-text">
              Get Started
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground" data-testid="text-campaign-management-title">
            One Dashboard. Total Control.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <ul className="space-y-4">
              {[
                "Create campaigns for fundraising, voter outreach, volunteer recruitment, event promotion and more.",
                "View detailed insights on donors' demographics, giving patterns, and engagement levels.",
                "Track exactly where donations are coming from — social media, texts, calls, or your website.",
                "Engage donors with follow-ups, thank-yous, and updates.",
                "Instantly get your own campaign website for donations."
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3" data-testid={`text-feature-${index}`}>
                  <div className="mt-1 h-5 w-5 rounded-full bg-chart-2 flex items-center justify-center flex-shrink-0">
                    <div className="h-2 w-2 rounded-full bg-white" />
                  </div>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <Button size="lg" variant="default" data-testid="button-launch-campaign">
              Launch Your Campaign
            </Button>
          </div>

          <Card className="p-6 space-y-4" data-testid="card-campaign-preview">
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-foreground">Housing Initiative Fund</h3>
              <p className="text-sm text-muted-foreground">Campaign by Sarah Johnson</p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="text-3xl font-bold font-mono text-primary" data-testid="text-raised-amount">$50,000</span>
                <span className="text-sm text-muted-foreground">of $100,000</span>
              </div>
              <Progress value={50} className="h-3" data-testid="progress-campaign" />
              <p className="text-sm font-medium text-foreground" data-testid="text-progress-percentage">50% funded</p>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div>
                <p className="text-2xl font-bold font-mono text-foreground" data-testid="text-donors-count">324</p>
                <p className="text-xs text-muted-foreground">Donors</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-mono text-foreground" data-testid="text-avg-donation">$154</p>
                <p className="text-xs text-muted-foreground">Avg Donation</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-mono text-foreground" data-testid="text-days-left">15</p>
                <p className="text-xs text-muted-foreground">Days Left</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 py-8">
        <div className="flex items-start gap-4 p-6 bg-card rounded-lg border" data-testid="card-security">
          <Shield className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-foreground mb-1">Donations You Can Trust</h3>
            <p className="text-sm text-muted-foreground">Bank-level encryption & automatic compliance reporting</p>
          </div>
        </div>
        <div className="flex items-start gap-4 p-6 bg-card rounded-lg border" data-testid="card-withdrawals">
          <Wallet className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-foreground mb-1">Access Your Funds, Your Way</h3>
            <p className="text-sm text-muted-foreground">Multiple withdrawal methods — bank transfers, mobile money, or integrated payouts</p>
          </div>
        </div>
      </div>

      <div className="space-y-8 py-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground" data-testid="text-campaign-types-title">
            Create Campaigns for Every Cause
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From political races to community initiatives, Blueroot supports a wide range of campaign types.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            "Political Campaigns",
            "Community Initiatives",
            "Nonprofit Fundraising",
            "Education Programs",
            "Healthcare Causes",
            "Environmental Projects",
            "Social Justice",
            "Emergency Relief"
          ].map((type, index) => (
            <Card key={index} className="p-4 text-center hover-elevate transition-all" data-testid={`card-campaign-type-${index}`}>
              <p className="font-medium text-foreground">{type}</p>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center py-8">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-foreground">
            Tell Your Story, Your Way
          </h2>
          <p className="text-lg text-muted-foreground">
            Customize your campaign website to reflect your unique voice and vision. With our intuitive tools, you can create a compelling narrative that resonates with donors and drives action.
          </p>
          <ul className="space-y-3">
            {[
              "Personalized branding and design",
              "Rich media support for photos and videos",
              "Custom donation forms and goals",
              "Engaging storytelling templates"
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="mt-1 h-5 w-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <div className="h-2 w-2 rounded-full bg-white" />
                </div>
                <span className="text-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <Card className="p-8 bg-gradient-to-br from-primary/5 to-chart-2/5">
          <div className="text-center space-y-4">
            <div className="text-5xl font-bold font-mono text-primary" data-testid="text-millions-stat">
              2.5M+
            </div>
            <p className="text-xl font-semibold text-foreground">Active Donors</p>
            <p className="text-muted-foreground">
              Join millions of donors who trust Blueroot to support the causes they care about.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
