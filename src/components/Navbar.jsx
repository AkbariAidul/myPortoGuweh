import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'tech', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-300 ${
        isScrolled 
          ? 'bg-white dark:bg-slate-900 shadow-xl border-b border-slate-200 dark:border-slate-700' 
          : 'bg-white/98 dark:bg-slate-900/98 backdrop-blur-xl shadow-lg border-b border-slate-100 dark:border-slate-700/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo - Typography Style */}
          <button
            onClick={() => scrollToSection('home')}
            className="group flex items-center gap-3 hover:scale-105 transition-transform z-10"
          >
            {/* AA Typography Logo */}
            <div className="relative">
              <span className="text-3xl font-black tracking-tighter bg-gradient-to-r from-primary-500 via-primary-600 to-purple-600 bg-clip-text text-transparent">
                AA
              </span>
              {/* Decorative dot */}
              <span className="absolute -top-1 -right-2 w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
            </div>
            
            {/* Divider */}
            <div className="w-px h-6 bg-gradient-to-b from-transparent via-slate-300 dark:via-slate-600 to-transparent" />
            
            {/* Name */}
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">
              Aidul Akbari
            </span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-primary-500 dark:hover:text-primary-400 transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-500 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
            
            {/* CV Download Button */}
            <a
              href="/aidul-akbari-cv.pdf"
              download="Aidul_Akbari_CV.pdf"
              className="px-6 py-2.5 bg-primary-500 hover:bg-primary-600 text-white rounded-xl font-semibold text-sm transition-all hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Download CV
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-slate-900 dark:text-white p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-slate-200 dark:border-slate-700 pt-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left py-3 px-4 text-base font-semibold text-slate-700 dark:text-slate-200 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all"
              >
                {item.label}
              </button>
            ))}
            <a
              href="/aidul-akbari-cv.pdf"
              download="Aidul_Akbari_CV.pdf"
              className="block w-full text-center py-3 px-4 mt-2 bg-primary-500 hover:bg-primary-600 text-white rounded-xl font-semibold text-base transition-all"
            >
              Download CV
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
