import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { navigate } from '../utils/router';
import { Logo } from './Logo';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Services', path: '/services' },
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  const handleNavClick = (path: string) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <div className="bg-navy-950 text-white text-xs py-2 px-4 text-center font-medium">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4 uppercase tracking-wider">
          <span>72hr Turnaround</span>
          <span className="hidden sm:inline">•</span>
          <span>Local Pickup</span>
          <span className="hidden sm:inline">•</span>
          <span>Bulk Discounts</span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/98 backdrop-blur-lg shadow-xl'
            : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 md:h-24">
            <button
              onClick={() => navigate('/')}
              className="flex items-center group"
            >
              <Logo variant="horizontal" className="h-10 md:h-12 w-auto" color="dark" />
            </button>

            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className="text-navy-900 hover:text-electric-500 font-semibold transition-colors underline-animate text-sm uppercase tracking-wide"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="hidden lg:flex items-center space-x-6">
              <a
                href="tel:555-123-4567"
                className="flex items-center space-x-2 text-navy-900 hover:text-electric-500 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="font-semibold text-sm">(555) 123-4567</span>
              </a>
              <button
                onClick={() => navigate('/quote')}
                className="btn-premium bg-electric-500 text-white btn-glow text-sm"
              >
                Get Quote
              </button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-navy-900 hover:text-electric-500 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className="block w-full text-left px-4 py-3 text-navy-900 hover:bg-gray-50 hover:text-electric-500 rounded-sm transition-colors font-semibold"
                >
                  {item.label}
                </button>
              ))}
              <a
                href="tel:555-123-4567"
                className="flex items-center space-x-2 px-4 py-3 text-navy-900 hover:bg-gray-50 rounded-sm transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span className="font-semibold">(555) 123-4567</span>
              </a>
              <button
                onClick={() => handleNavClick('/quote')}
                className="w-full bg-electric-500 text-white px-6 py-3 rounded-sm font-semibold"
              >
                Get Quote
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
