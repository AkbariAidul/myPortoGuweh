import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(footerRef.current.children, {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="py-12 px-6 bg-slate-900 dark:bg-slate-950 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-primary-500 bg-clip-text text-transparent mb-2">
              Aidul Akbari
            </div>
            <p className="text-sm text-slate-400">
              © {currentYear} All rights reserved.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex gap-8">
            <a
              href="https://github.com/akbariaidul"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-400 hover:text-primary-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/aidul-akbari"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-400 hover:text-primary-400 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:akbariaidul@gmail.com"
              className="text-sm text-slate-400 hover:text-primary-400 transition-colors"
            >
              Email
            </a>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="mt-8 pt-8 border-t border-slate-800 text-center">
          <p className="text-sm text-slate-500">
            Built with React, GSAP, and Tailwind CSS ✨
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
