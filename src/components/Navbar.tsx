import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/products', label: 'Wholesale' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm border-b border-premium-beige/20'
          : 'bg-white border-b border-premium-beige/20'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo - Left */}
          <NavLink
            to="/"
            end
            className="flex items-center space-x-2 select-none"
          >
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 border border-premium-gold rounded"></div>
              <div className="absolute inset-0.5 bg-premium-cream rounded flex items-center justify-center">
                <span className="text-[10px] font-medium text-premium-text tracking-wider">CC</span>
              </div>
            </div>
            <span className="text-xl font-serif font-medium text-premium-text tracking-wide">
              Cotton Cloths
            </span>
          </NavLink>

          {/* Desktop Navigation - Center */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-medium no-underline transition-colors duration-200 tracking-wide ${
                    isActive
                      ? 'text-premium-text'
                      : 'text-premium-text-secondary hover:text-premium-text'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-premium-gold rounded-full"></span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Right Section - CTA */}
          <div className="flex items-center space-x-2">
            {/* Request Pricing Button - Contact CTA */}
            <NavLink
              to="/contact"
              className="hidden sm:inline-flex btn-primary ml-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Request Pricing
            </NavLink>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-premium-text hover:bg-premium-beige/30 rounded transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-premium-beige/20 animate-in slide-in-from-top duration-200">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3 text-base font-medium transition-all rounded-lg ${
                      isActive
                        ? 'text-premium-text bg-premium-beige/30'
                        : 'text-premium-text-secondary hover:bg-premium-beige/20'
                    }`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/contact"
                className="btn-primary mt-4 mx-4 text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Request Pricing
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
