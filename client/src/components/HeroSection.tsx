import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Clock, TrendingUp } from "lucide-react";
import heroImage from "@assets/Screenshot_1-10-2025_152732__1759485729182.jpeg";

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
              <Card className="flex items-center gap-3 px-4 py-3 bg-chart-2/10 border-chart-2/20">
                <Clock className="h-5 w-5 text-chart-2" />
                <span className="font-semibold text-foreground">Create Campaign in &lt; 5 mins</span>
              </Card>
              <Card className="flex items-center gap-3 px-4 py-3 bg-primary/10 border-primary/20">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span className="font-semibold text-foreground">Raise over $100,000</span>
              </Card>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Button size="lg" variant="default" data-testid="button-start-campaign">
                Start Your Campaign
              </Button>
              <Button size="lg" variant="outline" data-testid="button-donate-now">
                Donate Now
              </Button>
            </div>
          </div>
          <div className="relative">
            <img 
              src={heroImage} 
              alt="Happy people celebrating fundraising success" 
              className="w-full h-auto rounded-lg shadow-xl"
              data-testid="img-hero-illustration"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
