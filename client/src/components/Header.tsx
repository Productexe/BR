import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <h1 className="text-2xl font-bold text-primary">Blueroot</h1>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-home">Home</a>
            <a href="#for-donors" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-donors">For Donors</a>
            <a href="#campaigns" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-campaigns">View Campaigns</a>
            <a href="#pricing" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-pricing">Pricing</a>
            <a href="#faq" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-faq">FAQ</a>
            <a href="#contact" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-contact">Contact</a>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="default" data-testid="button-login" className="hidden md:inline-flex">
            Log In
          </Button>
          <Button variant="default" size="default" data-testid="button-signup">
            Sign Up
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-menu">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
