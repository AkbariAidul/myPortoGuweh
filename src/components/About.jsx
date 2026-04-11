import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap, Award, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const experiencesRef = useRef(null);
  const educationRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.from(titleRef.current.children, {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      // Experience items animation
      const expItems = experiencesRef.current.querySelectorAll('.experience-item');
      gsap.from(expItems, {
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: experiencesRef.current,
          start: 'top 80%',
        },
      });

      // Education animation
      gsap.from(educationRef.current, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: educationRef.current,
          start: 'top 80%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const experiences = [
    {
      icon: <Briefcase className="w-5 h-5" />,
      year: '2026',
      title: 'Founder & CEO',
      company: 'Shift Digital Indonesia',
      location: 'Barito Kuala, Kalimantan Selatan',
      period: 'Jan 2026 - Present',
      description: 'Memimpin pengembangan solusi digital terintegrasi untuk klien, menerapkan product thinking dan agile management untuk memecahkan masalah dunia nyata melalui platform digital.',
      details: 'Mengelola siklus pengembangan perangkat lunak secara end-to-end, memastikan pengiriman proyek software house yang scalable tepat waktu.',
      image: '/images/shift-digital.jpeg',
      hasImage: true,
      current: true,
    },
    {
      icon: <Award className="w-5 h-5" />,
      year: '2026',
      title: 'Google Student Ambassador 2026',
      company: 'Google',
      location: 'Remote',
      period: 'Apr 2026 - Present',
      description: 'Terpilih sebagai representatif resmi untuk memimpin adopsi teknologi Artificial Intelligence (AI) di kawasan Kalimantan Selatan.',
      details: 'Mengedukasi pemanfaatan AI secara praktis dalam web development (termasuk prompt engineering) untuk mempercepat pemecahan masalah.',
      image: '/images/google-ambassador.jpeg',
      hasImage: true,
      current: true,
    },
    {
      icon: <Briefcase className="w-5 h-5" />,
      year: '2025',
      title: 'Web Developer (Remote Internship)',
      company: 'C.V Ankara Cipta - Divisi Kreatif',
      location: 'Riau, Indonesia (Remote)',
      period: 'Aug 2025 - Sep 2025',
      description: 'Berkolaborasi secara intensif menggunakan kerangka kerja Scrum untuk mengembangkan website platform layanan konsultasi psikologi.',
      details: 'Bertanggung jawab atas Quality Assurance (QA) untuk memastikan fungsionalitas website berjalan lancar, responsif, dan user-friendly sebelum peluncuran. Melakukan riset pasar melalui analisis SWOT dan studi komparasi terhadap brand internasional.',
      image: null,
      hasImage: false,
      current: false,
    },
  ];

  const education = {
    icon: <GraduationCap className="w-6 h-6" />,
    title: 'D3 Teknik Informatika',
    school: 'Politeknik Hasnur',
    location: 'Barito Kuala, Kalimantan Selatan',
    period: 'Sep 2024 - Sep 2027 (Expected)',
    gpa: '3.91/4.00',
    courses: ['Pemrograman Web (A)', 'Pemrograman Web Lanjut (A)', 'Sistem Basis Data Lanjut (A)'],
    image: '/images/png POLHAS.png',
    hasImage: true,
  };

  const achievements = [
    {
      icon: '🏆',
      title: 'Juara 1 Lomba Desain Grafis Tingkat Nasional',
      event: 'SLASH ICOM - BEM UPN Veteran Jakarta',
      year: '2025',
      description: 'Meraih Juara 1 dalam ajang kompetisi nasional. Mewakili Politeknik Hasnur bersama rekan tim, membuktikan kemampuan kolaborasi yang solid dan kreativitas visual yang unggul.',
    },
    {
      icon: '🎯',
      title: 'Top 10 Finalis Lomba Inovasi Daerah Kabupaten Barito Kuala',
      event: 'SIMBALA - Sistem Informasi Mitigasi Banjir',
      year: '2025',
      description: 'Berhasil masuk dalam jajaran Top 10 Finalis kompetisi inovasi daerah. Bekerja sama dalam tim (5 orang) untuk mengembangkan inisiatif sosial berbasis teknologi yang membantu masyarakat melaporkan risiko banjir secara cepat dan akurat.',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-12 md:py-20 px-4 md:px-6 bg-white dark:bg-slate-900"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div ref={titleRef} className="mb-12 md:mb-16 text-center">
          <span className="text-xs md:text-sm font-semibold text-primary-500 uppercase tracking-wider mb-3 md:mb-4 block">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-4 md:mb-6">
            <span className="inline-block">My Journey</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto px-4">
            Experience, education, and achievements
          </p>
        </div>

        {/* Experiences Section */}
        <div ref={experiencesRef} className="mb-20 md:mb-32">
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-8 md:mb-12 text-center px-4">
            Pengalaman Kerja & Kepemimpinan
          </h3>
          
          <div className="space-y-8 md:space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="experience-item group bg-slate-50 dark:bg-slate-800/50 rounded-2xl md:rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:shadow-2xl hover:shadow-primary-500/20 transition-all duration-500"
              >
                {/* Large Image - Full Width */}
                <div className="relative h-56 md:h-80 bg-gradient-to-br from-primary-500 to-purple-600 overflow-hidden">
                  {exp.hasImage ? (
                    <img 
                      src={exp.image} 
                      alt={exp.company}
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-8xl font-black text-white/90 mb-4">
                          {exp.company.split(' ').map(word => word.charAt(0)).join('').slice(0, 3)}
                        </div>
                        <p className="text-white/70 text-lg font-semibold px-8">
                          {exp.company}
                        </p>
                      </div>
                    </div>
                  )}
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent" />
                  
                  {/* Badges on image */}
                  <div className="absolute top-6 left-6 flex gap-3">
                    <div className="px-5 py-2.5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm rounded-xl shadow-lg">
                      <span className="text-lg font-bold text-primary-500">{exp.year}</span>
                    </div>
                    {exp.current && (
                      <div className="px-5 py-2.5 bg-primary-500 rounded-xl shadow-lg">
                        <span className="text-sm font-bold text-white">Current Position</span>
                      </div>
                    )}
                  </div>

                  {/* Title overlay on image */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <h4 className="text-3xl md:text-4xl font-bold text-white mb-2">
                      {exp.title}
                    </h4>
                    <p className="text-xl font-semibold text-primary-300">
                      {exp.company}
                    </p>
                  </div>
                </div>

                {/* Content Below Image */}
                <div className="p-6 md:p-8 lg:p-10">
                  <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-4 md:mb-6 text-sm md:text-base">
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                      <MapPin className="w-4 h-4 md:w-5 md:h-5 text-primary-500 flex-shrink-0" />
                      <span className="font-medium">{exp.location}</span>
                    </div>
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                    <span className="text-slate-600 dark:text-slate-400 font-medium">
                      {exp.period}
                    </span>
                  </div>

                  {/* Description */}
                  <div className="space-y-3 md:space-y-4">
                    <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                      {exp.description}
                    </p>
                    <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                      {exp.details}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Section - Separate */}
        <div ref={educationRef} className="mb-20 md:mb-32">
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-8 md:mb-12 text-center px-4">
            Pendidikan
          </h3>
          
          <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl overflow-hidden shadow-2xl">
            {/* Large Image - Full Width */}
            <div className="relative h-80 bg-primary-700 overflow-hidden">
              {education.hasImage ? (
                <img 
                  src={education.image} 
                  alt={education.school}
                  className="w-full h-full object-cover opacity-90"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl font-black text-white/90 mb-4">
                      {education.school.split(' ').map(word => word.charAt(0)).join('')}
                    </div>
                    <p className="text-white/70 text-lg font-semibold px-8">
                      {education.school}
                    </p>
                  </div>
                </div>
              )}
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-600/90 via-primary-600/40 to-transparent" />
              
              {/* Title overlay on image */}
              <div className="absolute bottom-6 left-6 right-6">
                <h4 className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {education.title}
                </h4>
                <p className="text-xl font-semibold text-primary-100">
                  {education.school}
                </p>
              </div>
            </div>

            {/* Content Below Image */}
            <div className="p-8 md:p-10 text-white">
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <span className="font-medium">{education.location}</span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                <span className="font-medium">{education.period}</span>
              </div>
              
              {/* GPA - Larger */}
              <div className="inline-flex items-baseline gap-3 px-8 py-4 bg-white/20 backdrop-blur-sm rounded-2xl mb-8">
                <span className="text-sm font-semibold uppercase tracking-wide">GPA:</span>
                <span className="text-5xl font-bold">{education.gpa.split('/')[0]}</span>
                <span className="text-2xl">/ 4.00</span>
              </div>

              {/* Courses */}
              <div className="pt-6 border-t border-white/20">
                <p className="text-sm text-primary-100 mb-4 font-semibold uppercase tracking-wide">Mata Kuliah Relevan:</p>
                <div className="flex flex-wrap gap-3">
                  {education.courses.map((course, i) => (
                    <span
                      key={i}
                      className="px-5 py-3 bg-white/20 backdrop-blur-sm rounded-xl text-base font-medium"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements Section */}
        <div>
          <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">
            Prestasi & Penghargaan
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 rounded-3xl p-10 border border-slate-200 dark:border-slate-700 hover:shadow-2xl hover:shadow-primary-500/20 transition-all duration-500"
              >
                <div className="text-6xl mb-6 group-hover:scale-110 transition-transform">
                  {achievement.icon}
                </div>
                <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                  {achievement.title}
                </h4>
                <p className="text-slate-600 dark:text-slate-400 mb-4 font-semibold text-lg">
                  {achievement.event}
                </p>
                <p className="text-base text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                  {achievement.description}
                </p>
                <span className="inline-block px-4 py-2 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-base font-semibold rounded-full">
                  {achievement.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
