import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border"
          style={{ borderTop: "2px solid #DAE7E1" }}

    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">FN</span>
              </div>
              <span className="font-bold text-xl text-foreground">FixNaija</span>
            </div>
            <p className="text-[#8E8487] text-sm">
              Connecting you with verified local service providers across Nigeria.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">For Customers</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="text-[#8E8487] hover:text-primary transition-colors">
                  Find Services
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-[#8E8487] hover:text-primary transition-colors">
                  Browse Categories
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="text-[#8E8487] hover:text-primary transition-colors">
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">For Providers</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/providers" className="text-[#8E8487] hover:text-primary transition-colors">
                  List Your Service
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-[#8E8487] hover:text-primary transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/verification" className="text-[#8E8487] hover:text-primary transition-colors">
                  Get Verified
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-[#8E8487] hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#8E8487] hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-[#8E8487] hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-[#8E8487]"
                  style={{ borderTop: "2px solid #DAE7E1" }}
>
          <p>&copy; 2025 FixNaija. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
