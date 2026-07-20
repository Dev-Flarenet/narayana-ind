"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Award, CheckCircle } from "lucide-react";

export default function About() {
  const certifications = [
    { name: "ISO 9001:2015", icon: "/images/cert-1.svg" },
    { name: "EN 15085-2:2020", icon: "/images/cert-2.svg" },
    { name: "ISO 3834-2", icon: "/images/cert-3.svg" },
  ];

  return (
    <section id="about" className="py-24 bg-surface-light relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-blue-light/5 skew-x-[-12deg] translate-x-1/4 -z-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Content (Sheet Metal Fold) */}
          <motion.div
            initial={{ opacity: 0, rotateX: 90 }}
            whileInView={{ opacity: 1, rotateX: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, type: "spring", bounce: 0.3 }}
            style={{ transformOrigin: "top", perspective: 1000 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-1 bg-brand-orange-start rounded-full"></div>
              <span className="text-brand-navy font-bold uppercase tracking-wider text-sm">About Us</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-6 leading-tight">
              A Legacy of Precision & Reliability in Manufacturing
            </h2>
            
            <div className="space-y-4 text-slate-600 text-lg mb-8 leading-relaxed">
              <p>
                Narayana Industries is a premier precision engineering and manufacturing company specializing in automotive and railway air spring metal components, heavy machining, structural fabrication, and line production for automobile parts.
              </p>
              <p>
                Backed by advanced infrastructure and a highly skilled workforce, we execute large-scale tender and project-based work, serving as a trusted partner for railway, automobile, and industrial manufacturing sectors.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {['Advanced CNC Machining', 'Heavy Fabrication', 'Robotic Welding', 'Strict Quality Control'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="text-brand-orange-start shrink-0" size={20} />
                  <span className="font-medium text-slate-800">{item}</span>
                </div>
              ))}
            </div>

            {/* Certifications Inline */}
            <div className="pt-8 border-t border-slate-200">
              <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-4">Our Certifications</p>
              <div className="flex flex-wrap gap-6">
                {certifications.map((cert) => (
                  <div key={cert.name} className="flex items-center gap-2">
                    <Award className="text-brand-navy" size={24} />
                    <span className="font-bold text-slate-700">{cert.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Image Hierarchical Layout (Laser Reveal) */}
          <motion.div 
            className="flex flex-col gap-4 w-full"
            initial={{ opacity: 0, clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
            whileInView={{ opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            {/* Main large image (Primary) */}
            <div className="relative rounded-2xl overflow-hidden group shadow-lg h-64 sm:h-[350px] w-full">
              <Image 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop" 
                alt="Factory Floor" 
                fill 
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand-navy/10 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
            
            {/* Secondary images and stats (Secondary) */}
            <div className="grid grid-cols-3 gap-4 h-32 sm:h-40">
              <div className="relative rounded-2xl overflow-hidden group shadow-md">
                <Image 
                  src="https://images.unsplash.com/photo-1565514020179-026b92b84bb6?q=80&w=800&auto=format&fit=crop" 
                  alt="Machining" 
                  fill 
                  sizes="(max-width: 768px) 33vw, 16vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden group shadow-md">
                <Image 
                  src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop" 
                  alt="Quality Control" 
                  fill 
                  sizes="(max-width: 768px) 33vw, 16vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden group shadow-md bg-brand-navy p-2 flex flex-col justify-center items-center text-center">
                <div className="text-2xl sm:text-3xl font-bold text-brand-orange-start mb-1">10+</div>
                <div className="text-[10px] sm:text-xs text-white font-medium leading-tight">Advanced Machining<br/>Centres</div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
