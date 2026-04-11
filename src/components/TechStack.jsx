import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Observer } from 'gsap/Observer';
import { Code2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, Observer);

const TechStack = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const gridRef = useRef(null);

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

      const items = gridRef.current.querySelectorAll('.tech-item');
      
      // Animate tech items with rotation
      gsap.from(items, {
        scale: 0,
        opacity: 0,
        rotation: 180,
        stagger: {
          amount: 0.8,
          from: 'random',
        },
        duration: 0.6,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 75%',
        },
      });

      // Observer for interactive hover with magnetic effect
      items.forEach((item) => {
        Observer.create({
          target: item,
          type: 'pointer',
          onHover: () => {
            gsap.to(item, {
              scale: 1.1,
              rotation: 5,
              duration: 0.3,
              ease: 'power2.out',
            });
          },
          onHoverEnd: () => {
            gsap.to(item, {
              scale: 1,
              rotation: 0,
              duration: 0.3,
              ease: 'power2.out',
            });
          },
          onMove: (self) => {
            const rect = item.getBoundingClientRect();
            const x = (self.x - rect.left - rect.width / 2) * 0.2;
            const y = (self.y - rect.top - rect.height / 2) * 0.2;
            
            gsap.to(item, {
              x: x,
              y: y,
              duration: 0.3,
              ease: 'power2.out',
            });
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const technologies = [
    { name: 'PHP', color: 'from-purple-500 to-indigo-500', category: 'Backend' },
    { name: 'Laravel', color: 'from-red-500 to-orange-500', category: 'Backend' },
    { name: 'Next.js', color: 'from-slate-700 to-slate-900', category: 'Frontend' },
    { name: 'React.js', color: 'from-cyan-500 to-blue-500', category: 'Frontend' },
    { name: 'Vue.js', color: 'from-green-500 to-emerald-500', category: 'Frontend' },
    { name: 'JavaScript', color: 'from-yellow-500 to-orange-500', category: 'Language' },
    { name: 'TypeScript', color: 'from-blue-600 to-blue-700', category: 'Language' },
    { name: 'HTML/CSS', color: 'from-orange-500 to-red-500', category: 'Frontend' },
    { name: 'Tailwind CSS', color: 'from-teal-500 to-cyan-500', category: 'CSS' },
    { name: 'MySQL', color: 'from-blue-500 to-blue-600', category: 'Database' },
    { name: 'Supabase', color: 'from-green-500 to-emerald-500', category: 'Backend' },
    { name: 'Git', color: 'from-orange-600 to-red-600', category: 'Tools' },
    { name: 'Scrum', color: 'from-indigo-500 to-purple-500', category: 'Methodology' },
    { name: 'Filament', color: 'from-amber-500 to-orange-500', category: 'Admin' },
    { name: 'GSAP', color: 'from-green-600 to-teal-600', category: 'Animation' },
  ];

  const softSkills = [
    { name: 'Leadership', icon: '👑' },
    { name: 'Teamwork', icon: '🤝' },
    { name: 'Public Speaking', icon: '🎤' },
    { name: 'Time Management', icon: '⏰' },
    { name: 'Critical Thinking', icon: '🧠' },
    { name: 'Problem Solving', icon: '🎯' },
  ];

  return (
    <section
      id="tech"
      ref={sectionRef}
      className="py-32 px-6 bg-white dark:bg-slate-900"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div ref={titleRef} className="mb-20 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full text-sm font-semibold mb-6">
            <Code2 className="w-4 h-4" />
            Tech Stack
          </span>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
            Technologies I Use
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Modern tools and frameworks for building scalable applications
          </p>
        </div>

        {/* Tech Grid */}
        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 mb-16">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="tech-item group relative"
            >
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 h-32 flex flex-col items-center justify-center border border-slate-200 dark:border-slate-700 hover:border-primary-500 dark:hover:border-primary-500 transition-all hover:shadow-lg hover:shadow-primary-500/20 cursor-default">
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${tech.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`} />
                
                {/* Tech name */}
                <span className="relative z-10 text-lg font-bold text-slate-900 dark:text-white mb-1">
                  {tech.name}
                </span>
                <span className="relative z-10 text-xs text-slate-500 dark:text-slate-400">
                  {tech.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">
            Soft Skills
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {softSkills.map((skill, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 hover:border-primary-500 dark:hover:border-primary-500 transition-all hover:shadow-lg hover:scale-105 cursor-default text-center"
              >
                <div className="text-3xl mb-2">{skill.icon}</div>
                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Years Experience', value: '3+' },
            { label: 'Projects Completed', value: '20+' },
            { label: 'Technologies', value: '15+' },
            { label: 'Certifications', value: '5+' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary-500 mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
