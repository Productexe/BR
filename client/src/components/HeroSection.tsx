import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Fundraising_platform_hero_illustration_f5939d17.png";

export default function HeroSection() {
  return (
    <section className="w-full py-20 md:py-24 bg-gradient-to-b from-card to-background">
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
              alt="Fundraising platform illustration showing campaign creation and success metrics" 
              className="w-full h-auto rounded-lg"
              data-testid="img-hero-illustration"
            />
            <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground px-6 py-3 rounded-md shadow-lg font-semibold" data-testid="badge-hero-stat">
              &lt; 5mins to Create Campaign, raise over $100,000
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
