import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { 
  ShoppingBag, Menu, X, Search, User, Heart, ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navigation = [
  { name: 'Home', page: 'Home' },
  { name: 'Shop', page: 'Shop' },
  { name: 'Furniture', page: 'Shop?category=furniture' },
  { name: 'Lighting', page: 'Shop?category=lighting' },
  { name: 'Decor', page: 'Shop?category=decor' }
];

export default function Layout({ children, currentPageName }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
    };
    
    updateCartCount();
    window.addEventListener('cartUpdated', updateCartCount);
    return () => window.removeEventListener('cartUpdated', updateCartCount);
  }, []);
  
  const isAdmin = currentPageName === 'AdminDashboard';
  
  if (isAdmin) {
    return <>{children}</>;
  }
  
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
        }`}
      >
        <nav className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to={createPageUrl('Home')} className="flex items-center gap-2">
              <span className="text-2xl font-light tracking-tight text-stone-900">
                HAVEN
              </span>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={createPageUrl(item.page)}
                  className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
            
            {/* Actions */}
            <div className="flex items-center gap-4">
              <button className="hidden md:flex p-2 hover:bg-stone-100 rounded-full transition-colors">
                <Search className="w-5 h-5 text-stone-700" />
              </button>
              <button className="hidden md:flex p-2 hover:bg-stone-100 rounded-full transition-colors">
                <Heart className="w-5 h-5 text-stone-700" />
              </button>
              <Link to={createPageUrl('Cart')} className="relative p-2 hover:bg-stone-100 rounded-full transition-colors">
                <ShoppingBag className="w-5 h-5 text-stone-700" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-stone-900 text-white text-xs rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
              <Link 
                to={createPageUrl('AdminDashboard')} 
                className="hidden md:flex p-2 hover:bg-stone-100 rounded-full transition-colors"
              >
                <User className="w-5 h-5 text-stone-700" />
              </Link>
              
              {/* Mobile Menu Button */}
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-stone-100 rounded-full transition-colors"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5 text-stone-700" />
                ) : (
                  <Menu className="w-5 h-5 text-stone-700" />
                )}
              </button>
            </div>
          </div>
        </nav>
        
        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-stone-100"
            >
              <div className="container mx-auto px-6 py-6 space-y-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={createPageUrl(item.page)}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-lg font-medium text-stone-900 hover:text-amber-700 transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  to={createPageUrl('AdminDashboard')}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-lg font-medium text-stone-900 hover:text-amber-700 transition-colors"
                >
                  Admin
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      
      {/* Main Content */}
      <main className="pt-20">
        {children}
      </main>
      
      {/* Footer */}
      <footer className="bg-stone-900 text-white">
        <div className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-1">
              <h3 className="text-2xl font-light tracking-tight mb-4">HAVEN</h3>
              <p className="text-stone-400 text-sm leading-relaxed">
                Curated home decor and lifestyle products for the modern home. Quality craftsmanship, timeless design.
              </p>
            </div>
            
            <div>
              <h4 className="font-medium mb-4">Shop</h4>
              <ul className="space-y-3 text-sm text-stone-400">
                {['Furniture', 'Lighting', 'Textiles', 'Decor', 'Kitchen', 'Outdoor'].map(item => (
                  <li key={item}>
                    <Link 
                      to={createPageUrl(`Shop?category=${item.toLowerCase()}`)}
                      className="hover:text-white transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium mb-4">Support</h4>
              <ul className="space-y-3 text-sm text-stone-400">
                {['Contact Us', 'FAQs', 'Shipping', 'Returns', 'Track Order'].map(item => (
                  <li key={item}>
                    <a href="#" className="hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-stone-400">
                {['About Us', 'Careers', 'Press', 'Sustainability'].map(item => (
                  <li key={item}>
                    <a href="#" className="hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-stone-500">
              © 2024 Haven. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-stone-500">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}