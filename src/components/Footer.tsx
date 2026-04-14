import { Phone, MapPin, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  const categories = [
    { label: 'Kids Wear', path: '/products?category=Kids' },
    { label: 'Dresses', path: '/products?category=Dresses' },
    { label: 'Sets', path: '/products?category=Sets' },
    { label: 'Onesies', path: '/products?category=Onesies' }
  ];

  return (
    <footer className="bg-premium-cream border-t border-premium-beige/20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Main Footer Content - 4 Columns */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 border border-premium-gold/30 rounded flex items-center justify-center">
                <span className="text-xs font-medium text-premium-text tracking-wider">CC</span>
              </div>
              <span className="text-lg font-serif font-medium text-premium-text tracking-wide">
                Cotton Cloths
              </span>
            </div>
            <p className="text-sm text-premium-text-secondary font-light leading-relaxed">
              Premium organic cotton kidswear wholesale supplier. Serving retail shops, resellers, and bulk buyers across India.
            </p>
            <div className="pt-2">
              <p className="text-xs text-premium-text-light font-light">
                📦 Wholesale Only | MOQ applies
              </p>
            </div>
          </div>

          {/* Column 2: Categories */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-premium-text mb-4">
              Categories
            </h4>
            <ul className="space-y-2.5">
              {categories.map((category, index) => (
                <li key={index}>
                  <a
                    href={category.path}
                    className="text-sm text-premium-text-secondary hover:text-premium-gold transition-colors font-light"
                  >
                    {category.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-premium-text mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.path}
                    className="text-sm text-premium-text-secondary hover:text-premium-gold transition-colors font-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-premium-text mb-4">
              Wholesale Contact
            </h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-premium-gold mt-0.5 flex-shrink-0" />
                <p className="text-sm text-premium-text-secondary font-light leading-relaxed">
                  Fortune Art Gallery<br />
                  Erandavana, Pune<br />
                  Maharashtra 411004
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-premium-gold" />
                <a
                  href="tel:+919876543210"
                  className="text-sm text-premium-text-secondary hover:text-premium-gold transition-colors font-light"
                >
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-premium-gold" />
                <a
                  href="mailto:wholesale@cottoncloths.com"
                  className="text-sm text-premium-text-secondary hover:text-premium-gold transition-colors font-light"
                >
                  wholesale@cottoncloths.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar - Clean & Simple */}
        <div className="border-t border-premium-beige/30 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-premium-text-light">
            <p className="font-light">
              © {currentYear} Cotton Cloths. All rights reserved. | Wholesale Kids Clothing Supplier
            </p>
            <div className="flex items-center space-x-2 font-light">
              <span>Made with</span>
              <Heart size={14} className="text-premium-gold fill-current" />
              <span>in Pune, India</span>
            </div>
            <div className="flex space-x-6">
              <a href="/privacy" className="hover:text-premium-gold transition-colors">
                Privacy
              </a>
              <a href="/terms" className="hover:text-premium-gold transition-colors">
                Terms
              </a>
              <a href="/wholesale" className="hover:text-premium-gold transition-colors">
                Wholesale
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
