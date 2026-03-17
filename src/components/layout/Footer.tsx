import Link from "next/link";
import { Home } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-accent p-1.5 rounded-md">
                <Home className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-heading font-bold text-white">PropertyInfo India</span>
            </div>
            <p className="text-sm leading-relaxed text-primary-foreground/70">
              Empowering home buyers and builders with accurate, up-to-date property information, calculation tools, and legal guides.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Tools</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link href="/tools/construction-cost-calculator" className="hover:text-accent transition-colors">Construction Cost Calculator</Link></li>
              <li><Link href="/tools/stamp-duty-calculator" className="hover:text-accent transition-colors">Stamp Duty Calculator</Link></li>
              <li><Link href="/tools/home-loan-emi-calculator" className="hover:text-accent transition-colors">Home Loan EMI</Link></li>
              <li><Link href="/tools/land-area-converter" className="hover:text-accent transition-colors">Area Converter</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link href="/resource-hub" className="hover:text-accent transition-colors">Resource Hub</Link></li>
              <li><Link href="/property-guides" className="hover:text-accent transition-colors">Legal Guides</Link></li>
              <li><Link href="/legal-templates" className="hover:text-accent transition-colors">Legal Templates</Link></li>
              <li><Link href="/cities" className="hover:text-accent transition-colors">City Data</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-accent transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-sm text-primary-foreground/50">
          <p>&copy; {new Date().getFullYear()} PropertyInfo India. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
