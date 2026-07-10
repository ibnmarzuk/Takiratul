import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Courses', href: '#courses' },
    { name: 'Admission', href: '#admission' },
    { name: 'Community', href: '#community' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center gap-3">
            <span className="text-academy-gold font-serif text-lg font-bold leading-tight hidden sm:block">
              Tadhkiratu Al Ākhirah<br />
              <span className="text-xs uppercase tracking-widest text-academy-ivory/80">Academy</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-academy-ivory/80 hover:text-academy-gold transition-colors text-sm font-medium tracking-wide"
              >
                {item.name}
              </a>
            ))}
            <a
              href="#admission"
              className="bg-academy-gold text-academy-emerald-dark px-6 py-2 rounded-full font-bold text-sm hover:bg-academy-ivory transition-all shadow-lg shadow-academy-gold/20"
            >
              Apply Now
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-academy-ivory p-2 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-academy-emerald-dark border-b border-academy-gold/20"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-academy-ivory hover:text-academy-gold text-base font-medium"
              >
                {item.name}
              </a>
            ))}
            <a
              href="#admission"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-academy-gold text-academy-emerald-dark px-6 py-3 rounded-xl font-bold mt-4"
            >
              Apply Now
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
