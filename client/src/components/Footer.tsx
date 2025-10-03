import { FaXTwitter, FaFacebook, FaLinkedin } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[hsl(214,60%,25%)] text-[hsl(210,40%,98%)] py-12 mt-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[hsl(214,88%,70%)]">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover-elevate px-2 py-1 rounded-md inline-block text-sm" data-testid="footer-link-home">Home</a></li>
              <li><a href="#about" className="hover-elevate px-2 py-1 rounded-md inline-block text-sm" data-testid="footer-link-about">About Us</a></li>
              <li><a href="#resources" className="hover-elevate px-2 py-1 rounded-md inline-block text-sm" data-testid="footer-link-resources">Resources</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[hsl(214,88%,70%)]">For Donors</h3>
            <ul className="space-y-2">
              <li><a href="#for-donors" className="hover-elevate px-2 py-1 rounded-md inline-block text-sm" data-testid="footer-link-donors">Browse Campaigns</a></li>
              <li><a href="#campaigns" className="hover-elevate px-2 py-1 rounded-md inline-block text-sm" data-testid="footer-link-view-campaigns">View All Campaigns</a></li>
              <li><a href="#" className="hover-elevate px-2 py-1 rounded-md inline-block text-sm" data-testid="footer-link-how-donate">How to Donate</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[hsl(214,88%,70%)]">Support</h3>
            <ul className="space-y-2">
              <li><a href="#pricing" className="hover-elevate px-2 py-1 rounded-md inline-block text-sm" data-testid="footer-link-pricing">Pricing</a></li>
              <li><a href="#faq" className="hover-elevate px-2 py-1 rounded-md inline-block text-sm" data-testid="footer-link-faq">FAQ</a></li>
              <li><a href="#contact" className="hover-elevate px-2 py-1 rounded-md inline-block text-sm" data-testid="footer-link-contact">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[hsl(214,88%,70%)]">Connect</h3>
            <div className="flex gap-4">
              <a href="#" className="hover-elevate p-2 rounded-md" data-testid="social-twitter">
                <FaXTwitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover-elevate p-2 rounded-md" data-testid="social-facebook">
                <FaFacebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover-elevate p-2 rounded-md" data-testid="social-linkedin">
                <FaLinkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-[hsl(214,40%,35%)] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[hsl(210,40%,80%)]">© 2025 Blueroot. All rights reserved.</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover-elevate px-2 py-1 rounded-md text-[hsl(210,40%,80%)]" data-testid="footer-link-privacy">Privacy Policy</a>
            <a href="#" className="hover-elevate px-2 py-1 rounded-md text-[hsl(210,40%,80%)]" data-testid="footer-link-terms">Terms</a>
            <a href="#" className="hover-elevate px-2 py-1 rounded-md text-[hsl(210,40%,80%)]" data-testid="footer-link-compliance">Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
