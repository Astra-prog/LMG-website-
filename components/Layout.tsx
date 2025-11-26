import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Camera, MapPin, User, Instagram, Twitter, Facebook, MessageCircle } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Find a Hub', path: '/hubs' },
    { name: 'Track Order', path: '/track' },
    { name: 'Partner', path: '/partner' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex flex-col min-h-screen font-sans">
      {/* Top Bar */}
      <div className="bg-brand-600 text-white text-xs py-1.5 px-4 text-center font-medium tracking-wide">
        🎉 Welcome to Lakshmi Graphics! Get 20% OFF with code <span className="font-bold text-white">LAKSHMI20</span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white transform group-hover:rotate-12 transition-transform">
                <Camera size={20} strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold text-secondary tracking-tight">Lakshmi Graphics</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-brand-600 ${
                    isActive(link.path) ? 'text-brand-600 font-semibold' : 'text-slate-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-4">
              <Link to="/hubs" className="text-slate-600 hover:text-brand-600 transition-colors">
                <MapPin size={20} />
              </Link>
              <Link
                to="/order"
                className="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-brand-600/20 transition-all hover:shadow-brand-600/40 active:scale-95"
              >
                Enhance Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-slate-100 shadow-xl animate-in slide-in-from-top-5">
            <div className="p-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-lg font-medium py-2 border-b border-slate-50 ${
                    isActive(link.path) ? 'text-brand-600' : 'text-slate-600'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col gap-3 mt-2">
                 <Link
                    to="/partner"
                    className="text-center py-2 text-slate-600 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Become a Partner
                  </Link>
                  <Link
                    to="/order"
                    className="bg-brand-600 text-white text-center py-3 rounded-xl font-bold"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Enhance My Photos
                  </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-secondary text-slate-300 pt-16 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-4 text-white">
                <Camera size={24} className="text-brand-600" />
                <span className="text-xl font-bold">Lakshmi Graphics</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-400 mb-6">
                Lakshmi Graphics connects you with top-rated local photo enhancement hubs. Quality driven by humans, powered by AI.
              </p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-brand-500 transition-colors"><Instagram size={20} /></a>
                <a href="#" className="hover:text-brand-500 transition-colors"><Twitter size={20} /></a>
                <a href="#" className="hover:text-brand-500 transition-colors"><Facebook size={20} /></a>
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4">Services</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/services" className="hover:text-brand-400 transition-colors">Portrait Retouching</Link></li>
                <li><Link to="/services" className="hover:text-brand-400 transition-colors">Old Photo Restoration</Link></li>
                <li><Link to="/services" className="hover:text-brand-400 transition-colors">Product Photography</Link></li>
                <li><Link to="/services" className="hover:text-brand-400 transition-colors">Wedding Albums</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/about" className="hover:text-brand-400 transition-colors">About Us</Link></li>
                <li><Link to="/pricing" className="hover:text-brand-400 transition-colors">Pricing</Link></li>
                <li><Link to="/hubs" className="hover:text-brand-400 transition-colors">Find a Hub</Link></li>
                <li><Link to="/partner" className="hover:text-brand-400 transition-colors">Become a Partner</Link></li>
                <li><Link to="/support" className="hover:text-brand-400 transition-colors">Help & Support</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4">Contact</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-brand-600 shrink-0 mt-0.5" />
                  <span>123 Startup Hub, Koramangala, Bangalore, India</span>
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle size={18} className="text-brand-600 shrink-0" />
                  <a href="https://wa.me/" className="hover:text-white transition-colors">Chat on WhatsApp</a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
            <p>&copy; 2024 Lakshmi Graphics Pvt Ltd. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;