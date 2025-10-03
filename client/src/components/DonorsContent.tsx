import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CheckCircle2, ChevronDown, Bell, ShieldCheck } from "lucide-react";
import { useState } from "react";
import evanHuntImage from "@assets/Screenshot_1-10-2025_152732__1759485729182.jpeg";

export default function DonorsContent() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="space-y-12 py-8">
      <div className="text-center space-y-6 max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground" data-testid="text-donors-headline">
          Support the Causes You Care About.
        </h2>
        <p className="text-lg text-muted-foreground" data-testid="text-donors-description">
          Blueroot makes donating seamless and secure. Browse vetted campaigns for different causes.
        </p>
        <ul className="space-y-3 text-left max-w-xl mx-auto">
          <li className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-chart-2 flex-shrink-0 mt-0.5" />
            <span className="text-foreground">Find Candidates and causes you align with.</span>
          </li>
          <li className="flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-chart-2 flex-shrink-0 mt-0.5" />
            <span className="text-foreground">All candidates are vetted by Blueroot for your peace of mind.</span>
          </li>
          <li className="flex items-start gap-3">
            <Bell className="h-5 w-5 text-chart-2 flex-shrink-0 mt-0.5" />
            <span className="text-foreground">Get updates on how your donation is being used by the campaign manager.</span>
          </li>
        </ul>
        <Button size="lg" variant="default" data-testid="button-view-all-campaigns">
          Click here to see all campaigns
        </Button>
      </div>

      <div className="max-w-4xl mx-auto">
        <h3 className="text-2xl font-semibold text-foreground mb-6" data-testid="text-featured-candidate">
          Featured Candidate
        </h3>
        <Card className="hover-elevate transition-all" data-testid="card-evan-hunt">
          <CardHeader>
            <div className="flex flex-col md:flex-row gap-6">
              <Avatar className="h-32 w-32 rounded-lg">
                <AvatarImage src={evanHuntImage} alt="Evan Hunt" />
                <AvatarFallback>EH</AvatarFallback>
              </Avatar>
              <div className="space-y-3 flex-1">
                <div>
                  <CardTitle className="text-2xl mb-2">Evan Hunt</CardTitle>
                  <CardDescription className="text-base">
                    Air Force Veteran & Business Leader
                  </CardDescription>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" data-testid="badge-veteran">Air Force Veteran</Badge>
                  <Badge variant="secondary" data-testid="badge-district">Texas District 3</Badge>
                  <Badge variant="secondary" data-testid="badge-year">2026 Candidate</Badge>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="font-semibold text-foreground">Lieutenant Colonel (Retired)</p>
              <p className="text-muted-foreground">B-1 Bomber Weapons Systems Officer</p>
              <p className="text-muted-foreground">Operation ENDURING FREEDOM & Operation NEW DAWN</p>
            </div>
            
            {isExpanded && (
              <div className="pt-4 border-t space-y-3 animate-accordion-down" data-testid="container-expanded-bio">
                <p className="text-foreground">
                  Retired U.S. Air Force Lieutenant Colonel, B-1 Bomber Weapons Systems Officer, and 20-year combat veteran running as a Democrat for Texas 3rd District in 2026.
                </p>
                <p className="text-muted-foreground">
                  With extensive experience in leadership, strategic planning, and service to our nation, Evan brings a unique perspective to public service. His campaign focuses on healthcare access, veterans' rights, education reform, and building stronger communities across Texas District 3.
                </p>
              </div>
            )}
            
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                variant="ghost"
                size="default"
                onClick={() => setIsExpanded(!isExpanded)}
                data-testid="button-read-more"
                className="gap-2"
              >
                {isExpanded ? "Show Less" : "Read More"}
                <ChevronDown className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
              </Button>
              <Button variant="default" size="default" data-testid="button-donate-evan">
                Donate to Evan's Campaign
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
