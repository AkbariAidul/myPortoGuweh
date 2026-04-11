
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Observer } from 'gsap/Observer';
import { ArrowRight, Mail } from 'lucide-react';
import { splitTextIntoChars } from '../utils/splitText';

gsap.registerPlugin(ScrollTrigger, Observer);

const Hero = () => {
  const heroRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const subtitleRef = useRef(null);
  const descRef = useRef(null); 
  const ctaRef = useRef(null);
  const socialRef = useRef(null);
  const imageRef = useRef(null);
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    if (!line1Ref.current || !line2Ref.current || isAnimated) return;

    const ctx = gsap.context(() => {
      // Master timeline
      const tl = gsap.timeline({
        onComplete: () => setIsAnimated(true)
      });

      // Line 1: "Hi, I'm" animation
      tl.from(line1Ref.current, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      // Line 2: "Aidul Akbari" with character split
      const line2Chars = splitTextIntoChars(line2Ref.current);
      tl.from(line2Chars, {
        yPercent: 120,
        opacity: 0,
        rotationX: -90,
        transformOrigin: 'top center',
        stagger: {
          each: 0.02,
          from: 'start',
        },
        duration: 1,
        ease: 'power4.out',
      }, '-=0.5');

      // Subtitle with glitch effect
      tl.from(subtitleRef.current, {
        y: 50,
        opacity: 0,
        skewX: 10,
        duration: 0.8,
        ease: 'power3.out',
      }, '-=0.5');

      // Description
      tl.from(descRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      }, '-=0.6');

      // CTA buttons with bounce
      tl.from(ctaRef.current.children, {
        y: 30,
        opacity: 0,
        scale: 0.5,
        rotation: -10,
        stagger: 0.15,
        duration: 0.8,
        ease: 'elastic.out(1, 0.5)',
      }, '-=0.5');

      // Social icons with rotation
      tl.from(socialRef.current.children, {
        scale: 0,
        opacity: 0,
        rotation: 360,
        stagger: 0.1,
        duration: 0.6,
        ease: 'back.out(2)',
      }, '-=0.4');

      // Floating image animation
      gsap.to(imageRef.current, {
        y: -20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Parallax layers
      gsap.to('.parallax-slow', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to('.parallax-fast', {
        yPercent: 50,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Mouse parallax for decorative elements
      Observer.create({
        target: window,
        type: 'pointer',
        onMove: (self) => {
          const x = (self.x / window.innerWidth - 0.5) * 30;
          const y = (self.y / window.innerHeight - 0.5) * 30;
          
          gsap.to('.decorative-blob', {
            x: x,
            y: y,
            duration: 1.5,
            ease: 'power2.out',
          });

          gsap.to(imageRef.current, {
            x: -x * 0.5,
            y: -y * 0.5,
            rotationY: x * 0.5,
            rotationX: -y * 0.5,
            duration: 1,
            ease: 'power2.out',
          });
        },
      });

    }, heroRef);

    return () => ctx.revert();
  }, [isAnimated]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-6 pt-20"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-primary-50/30 to-white dark:from-slate-900 dark:via-primary-900/10 dark:to-slate-900" />
      
      {/* Animated mesh gradient */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary-400/20 via-transparent to-purple-400/20 animate-gradient" />
      </div>

      {/* Decorative blobs with parallax */}
      <div className="decorative-blob parallax-slow absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-primary-400/20 to-purple-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="decorative-blob parallax-fast absolute bottom-20 left-20 w-[500px] h-[500px] bg-gradient-to-br from-cyan-400/20 to-primary-400/20 rounded-full blur-3xl pointer-events-none" />
      
      {/* Floating shapes */}
      <div className="absolute top-40 left-10 w-20 h-20 border-2 border-primary-300/30 rounded-2xl rotate-12 parallax-slow" />
      <div className="absolute bottom-40 right-10 w-16 h-16 border-2 border-purple-300/30 rounded-full parallax-fast" />

      <div className="max-w-7xl mx-auto relative z-10 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left content */}
          <div className="order-2 lg:order-1">
            {/* Title with gradient - 2 lines */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight mb-4 md:mb-6">
              <span ref={line1Ref} className="block text-slate-600 dark:text-slate-400 mb-1 md:mb-2">
                Hi, I'm
              </span>
              <span ref={line2Ref} className="block bg-gradient-to-r from-slate-900 via-primary-600 to-slate-900 dark:from-white dark:via-primary-400 dark:to-white bg-clip-text text-transparent">
                Aidul Akbari
              </span>
            </h1>

            {/* Subtitle with animated underline */}
            <div ref={subtitleRef} className="mb-4 md:mb-6 relative inline-block">
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-slate-700 dark:text-slate-200 font-bold">
                Software Engineer & Founder
              </p>
              <div className="absolute -bottom-1 md:-bottom-2 left-0 w-full h-0.5 md:h-1 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full" />
            </div>

            {/* Description */}
            <p ref={descRef} className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mb-6 md:mb-10 leading-relaxed">
              Mahasiswa D3 Teknik Informatika IPK 3.91 | Tersertifikasi BNSP Junior Web Developer. 
              Founder{' '}
              <a 
                href="https://bit.ly/4tzW3U5" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary-500 font-semibold hover:text-primary-600 dark:hover:text-primary-400 underline decoration-primary-500/30 hover:decoration-primary-500 transition-all"
              >
                Shift Digital Indonesia
              </a>
              {' '}|{' '}
              <a 
                href="https://googlestudentambassador.id/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary-500 font-semibold hover:text-primary-600 dark:hover:text-primary-400 underline decoration-primary-500/30 hover:decoration-primary-500 transition-all"
              >
                Google Student Ambassador 2026
              </a>
              . Membangun aplikasi web modern yang scalable dan user-centered dengan Laravel & React.js.
            </p>

            {/* CTA Buttons */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4 mb-8 md:mb-12">
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="group px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-2xl font-semibold flex items-center justify-center gap-2 shadow-xl shadow-primary-500/30 hover:shadow-2xl hover:shadow-primary-500/50 transition-all hover:scale-105 text-sm md:text-base"
              >
                View My Work
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="/aidul-akbari-cv.pdf"
                download="Aidul_Akbari_CV.pdf"
                className="px-6 md:px-8 py-3 md:py-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-2 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-2xl font-semibold hover:border-primary-500 dark:hover:border-primary-500 hover:scale-105 transition-all shadow-lg text-center text-sm md:text-base"
              >
                Download CV
              </a>
            </div>

            {/* Social Links */}
            <div ref={socialRef} className="flex gap-3 md:gap-4 flex-wrap justify-center sm:justify-start">
              <a
                href="https://github.com/akbariaidul"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-12 h-12 md:w-14 md:h-14 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 hover:scale-110 hover:rotate-6 transition-all shadow-lg hover:shadow-xl"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a
                href="https://linkedin.com/in/aidul-akbari"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-14 h-14 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 hover:scale-110 hover:rotate-6 transition-all shadow-lg hover:shadow-xl"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="https://instagram.com/aidulakbari"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-14 h-14 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 hover:scale-110 hover:rotate-6 transition-all shadow-lg hover:shadow-xl"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://wa.me/6282354625412"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-14 h-14 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 hover:scale-110 hover:rotate-6 transition-all shadow-lg hover:shadow-xl"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </a>
              <a
                href="mailto:akbariaidul@gmail.com"
                className="group w-14 h-14 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 hover:scale-110 hover:rotate-6 transition-all shadow-lg hover:shadow-xl"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Right content - Profile Photo */}
          <div className="order-1 lg:order-2 relative">
            <div ref={imageRef} className="relative max-w-md mx-auto lg:max-w-none">
              {/* Glassmorphism card with photo */}
              <div className="relative bg-gradient-to-br from-white/40 to-white/10 dark:from-slate-800/40 dark:to-slate-800/10 backdrop-blur-xl rounded-3xl md:rounded-[3rem] p-4 md:p-8 border border-white/20 dark:border-slate-700/20 shadow-2xl overflow-visible">
                {/* Profile Photo */}
                <div className="aspect-square rounded-2xl md:rounded-[2.5rem] overflow-hidden shadow-xl relative">
                  <img 
                    src="/profile.jpg.jpeg" 
                    alt="Aidul Akbari - Software Engineer" 
                    className="w-full h-full object-cover"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                {/* Floating badges - adjusted positioning */}
                <div className="absolute -top-4 -right-4 md:-top-8 md:-right-8 bg-white dark:bg-slate-800 rounded-xl md:rounded-2xl px-4 py-2 md:px-6 md:py-3 shadow-2xl border-2 border-slate-200 dark:border-slate-700 animate-float z-10">
                  <div className="text-xs md:text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wide">GPA</div>
                  <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">3.91</div>
                </div>
                
                <div className="absolute -bottom-4 -left-4 md:-bottom-8 md:-left-8 bg-white dark:bg-slate-800 rounded-xl md:rounded-2xl px-4 py-2 md:px-6 md:py-3 shadow-2xl border-2 border-slate-200 dark:border-slate-700 animate-float-delayed z-10">
                  <div className="text-xs md:text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wide">Projects</div>
                  <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">20+</div>
                </div>
              </div>

              {/* Decorative elements - hidden on mobile */}
              <div className="hidden lg:block absolute -z-10 top-10 -right-10 w-72 h-72 bg-gradient-to-br from-primary-400/30 to-purple-400/30 rounded-full blur-3xl" />
              <div className="hidden lg:block absolute -z-10 -bottom-10 -left-10 w-72 h-72 bg-gradient-to-br from-cyan-400/30 to-primary-400/30 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider font-semibold">Scroll</span>
        <div className="w-6 h-10 border-2 border-slate-300 dark:border-slate-700 rounded-full flex justify-center p-1">
          <div className="w-1 h-3 bg-primary-500 rounded-full animate-scroll" />
        </div>
      </div>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(10%, 10%) scale(1.1); }
        }
        .animate-gradient {
          animation: gradient 15s ease-in-out infinite;
        }
        @keyframes scroll {
          0% { transform: translateY(0); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(12px); opacity: 0; }
        }
        .animate-scroll {
          animation: scroll 2s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float 3s ease-in-out infinite;
          animation-delay: 1.5s;
        }
      `}</style>
    </section>
  );
};

export default Hero;
