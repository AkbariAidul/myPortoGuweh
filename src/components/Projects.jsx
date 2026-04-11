import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { Observer } from 'gsap/Observer';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, Flip, Observer);

const Projects = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      const projects = sectionRef.current.querySelectorAll('.project-card');
      
      projects.forEach((project, index) => {
        // Store initial state for Flip
        const state = Flip.getState(project);
        
        // Animate with 3D perspective
        gsap.from(project, {
          y: 100,
          opacity: 0,
          rotationY: -15,
          transformPerspective: 1000,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: project,
            start: 'top 85%',
          },
        });

        // Observer for interactive hover
        Observer.create({
          target: project,
          type: 'pointer',
          onHover: () => {
            gsap.to(project, {
              y: -15,
              scale: 1.02,
              rotationY: 2,
              duration: 0.4,
              ease: 'power2.out',
            });
          },
          onHoverEnd: () => {
            gsap.to(project, {
              y: 0,
              scale: 1,
              rotationY: 0,
              duration: 0.4,
              ease: 'power2.out',
            });
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const projects = [
    {
      number: '01',
      title: "Sistem Informasi & LMS Ma'had Islam Ulumul Qur'an",
      description: 'Sistem informasi pesantren modern terintegrasi untuk manajemen PPDB online, data santri, dan Learning Management System dengan Domain-Driven Design.',
      tech: ['Laravel 11', 'Vue.js', 'Tailwind', 'MySQL'],
      highlight: '70% Faster Performance',
      details: 'Optimasi database dengan 40+ indeks bersarang, Service Layer Pattern untuk maintainable code.',
      color: 'from-emerald-500 to-teal-500',
      image: '/images/projects/ulumul.png',
    },
    {
      number: '02',
      title: 'KostHub - Boarding House Booking Platform',
      description: 'Aplikasi booking kos modern dengan fitur pencarian, filter kategori kota, pemilihan kamar dinamis, dan integrasi payment gateway.',
      tech: ['Laravel 11', 'Filament Admin', 'Midtrans', 'Twilio'],
      highlight: 'Payment Integration',
      details: 'Midtrans payment gateway & Twilio WhatsApp notification untuk status pemesanan real-time.',
      color: 'from-purple-500 to-pink-500',
      image: '/images/projects/kosthub.png',
    },
    {
      number: '03',
      title: 'E-Voting KPUM Polihasnur 2026',
      description: 'Sistem pemilihan umum elektronik berkonsep Kiosk Mode dengan perlindungan akses ganda (NIM & Token Unik) untuk mencegah double voting.',
      tech: ['Next.js 14', 'Supabase', 'Tailwind', 'TypeScript'],
      highlight: 'Real-time Live Count',
      details: 'Dashboard pemantauan real-time dengan Recharts dan ekspor data analitik ke ExcelJS.',
      color: 'from-blue-500 to-cyan-500',
      image: '/images/projects/kpum.png',
    },
    {
      number: '04',
      title: 'SIMBALA - Sistem Mitigasi Banjir',
      description: 'Inisiatif sosial berbasis teknologi untuk membantu masyarakat melaporkan risiko banjir secara cepat dan akurat di Barito Kuala.',
      tech: ['Next.js 14', 'React 18', 'Tailwind', 'Maps API'],
      highlight: 'Top 10 Finalist',
      details: 'Finalis Lomba Inovasi Daerah Kabupaten Barito Kuala 2025, kolaborasi tim 5 orang.',
      color: 'from-orange-500 to-red-500',
      image: '/images/projects/simbala.png',
    },
  ];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-16 md:py-32 px-4 md:px-6 bg-slate-50 dark:bg-slate-800/50"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div ref={titleRef} className="mb-12 md:mb-20">
          <span className="text-xs md:text-sm font-semibold text-primary-500 uppercase tracking-wider mb-3 md:mb-4 block">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-4 md:mb-6">
            Featured Projects
          </h2>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl">
            Building impactful solutions with modern technologies
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card group relative"
            >
              {/* Glassmorphism card */}
              <div className="relative bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl md:rounded-3xl overflow-hidden border border-white/20 dark:border-slate-700/20 shadow-xl hover:shadow-2xl transition-all duration-500">
                {/* Project gradient header with image */}
                <div className={`relative h-48 md:h-56 bg-gradient-to-br ${project.color} overflow-hidden`}>
                  {/* Project Image */}
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-90 group-hover:scale-110 transition-all duration-700"
                  />
                  
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent" />
                  
                  {/* Animated mesh overlay */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-white/20 group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  
                  {/* Project number */}
                  <div className="absolute top-6 left-6 z-10">
                    <span className="text-7xl font-bold text-white/20 group-hover:text-white/30 transition-colors">
                      {project.number}
                    </span>
                  </div>
                  
                  {/* Highlight badge */}
                  <div className="absolute bottom-6 right-6 z-10">
                    <span className="px-5 py-2.5 bg-white/95 backdrop-blur-sm rounded-2xl text-sm font-bold text-slate-900 shadow-lg group-hover:scale-110 transition-transform">
                      {project.highlight}
                    </span>
                  </div>

                  {/* Floating icon - removed since we have real images now */}
                </div>

                {/* Project content */}
                <div className="p-6 md:p-8">
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-2 md:mb-3 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 mb-3 md:mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <p className="text-xs md:text-sm text-slate-500 dark:text-slate-500 mb-4 md:mb-6 leading-relaxed italic">
                    {project.details}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4 md:mb-6">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 md:px-4 md:py-1.5 bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 rounded-xl text-xs md:text-sm font-medium hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-900/30 dark:hover:text-primary-400 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* View Project Button */}
                  <button className="group/btn flex items-center gap-2 text-primary-500 font-semibold hover:gap-4 transition-all text-sm md:text-base">
                    <span>View Details</span>
                    <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 group-hover/btn:rotate-45 transition-transform" />
                  </button>
                </div>

                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary-500/0 to-purple-500/0 group-hover:from-primary-500/5 group-hover:to-purple-500/5 transition-all duration-500 pointer-events-none" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
