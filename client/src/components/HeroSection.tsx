import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, TrendingUp } from "lucide-react";
import heroImage from "@assets/stock_images/happy_diverse_group__1c24cc85.jpg";
import fundraisingIcon from "@assets/stock_images/fundraising_donation_5cff7103.jpg";

export default function HeroSection() {
  return (
    <section className="w-full py-20 md:py-24 bg-gradient-to-b from-primary/5 to-background">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground" data-testid="text-hero-headline">
                Your technology stack for all things fundraising.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl" data-testid="text-hero-subheadline">
                Blueroot makes it easy for organizations to manage grassroots fundraising campaigns, with easy-to-use and safe tools.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Badge variant="secondary" className="px-4 py-3 text-base font-semibold bg-chart-2/15 hover:bg-chart-2/20 border-chart-2/30">
                <Clock className="h-5 w-5 mr-2 text-chart-2" />
                Campaign in &lt; 5 mins
              </Badge>
              <Badge variant="secondary" className="px-4 py-3 text-base font-semibold bg-primary/15 hover:bg-primary/20 border-primary/30">
                <TrendingUp className="h-5 w-5 mr-2 text-primary" />
                Raise $100k+
              </Badge>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Button size="lg" variant="default" data-testid="button-start-campaign">
                Start Your Campaign
              </Button>
              <Button size="lg" variant="outline" data-testid="button-explore-campaigns">
                Explore Campaigns
              </Button>
            </div>
          </div>
          <div className="relative space-y-4">
            <img 
              src={heroImage} 
              alt="Happy people celebrating fundraising success" 
              className="w-full h-auto rounded-lg shadow-xl"
              data-testid="img-hero-people"
            />
            <div className="absolute -bottom-6 -left-6 bg-background/95 backdrop-blur-sm border rounded-lg p-3 shadow-lg">
              <img 
                src={fundraisingIcon} 
                alt="Fundraising illustration" 
                className="w-24 h-24 rounded-md"
                data-testid="img-fundraising-icon"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
