import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Heart, Shield, Camera, Phone, Sparkles, PawPrint } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Testimonials', href: '/testimonials' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (href: string) => location.pathname === href;

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 glass border-b border-border/50"
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <motion.div 
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="relative flex h-12 w-12 items-center justify-center text-primary"
            >
              <PawPrint className="h-8 w-8" />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-1 -right-1"
              >
                <Sparkles className="h-3 w-3 text-yellow-400" />
              </motion.div>
            </motion.div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gradient">PawCare</span>
              <span className="text-xs text-muted-foreground -mt-1">Premium Boarding</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={item.href}
                  className={`relative text-sm font-medium transition-all duration-300 hover:text-primary group ${
                    isActive(item.href) ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {item.name}
                  <motion.div
                    className="absolute -bottom-1 left-0 h-0.5 bg-gradient-primary"
                    initial={{ width: 0 }}
                    animate={{ width: isActive(item.href) ? '100%' : 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            <Button variant="ghost" size="sm" asChild className="hover:bg-primary/10">
              <Link to="/contact">
                <Phone className="mr-2 h-4 w-4" />
                Call Us
              </Link>
            </Button>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="hero" asChild className="shadow-button">
                <Link to="/booking">Book Now</Link>
              </Button>
            </motion.div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center space-x-2 md:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-border/50 md:hidden overflow-hidden"
            >
              <nav className="flex flex-col space-y-1 py-4">
                {navigation.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={item.href}
                      className={`block px-3 py-2 text-base font-medium transition-colors hover:text-primary rounded-lg hover:bg-primary/10 ${
                        isActive(item.href) ? 'text-primary bg-primary/10' : 'text-muted-foreground'
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-col space-y-2 px-3 pt-4"
                >
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                      <Phone className="mr-2 h-4 w-4" />
                      Call Us
                    </Link>
                  </Button>
                  <Button variant="hero" asChild>
                    <Link to="/booking" onClick={() => setIsMenuOpen(false)}>
                      Book Now
                    </Link>
                  </Button>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Trust badges for larger screens */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="hidden lg:block bg-gradient-glass border-t border-border/50"
      >
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-center space-x-12 text-sm">
            {[
              { icon: Shield, text: "Vaccinated Dogs Only", color: "text-success" },
              { icon: Camera, text: "Daily Photo Updates", color: "text-warning" },
              { icon: Heart, text: "Limited Slots for Personal Care", color: "text-primary" }
            ].map((badge, index) => (
              <motion.div 
                key={badge.text}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-center space-x-2 group cursor-pointer"
                whileHover={{ scale: 1.05 }}
              >
                <badge.icon className={`h-4 w-4 ${badge.color} group-hover:animate-pulse`} />
                <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                  {badge.text}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
};

export default Header;