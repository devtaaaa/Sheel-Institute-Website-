"use client";

import { motion } from "framer-motion";
import { BookOpen, Briefcase, GraduationCap, Laptop } from "lucide-react";

const steps = [
  {
    icon: BookOpen,
    title: "1. Enroll & Foundation",
    desc: "Start with comprehensive foundational concepts taught by experts with 20+ years of experience.",
    color: "from-blue-500/20 to-transparent",
    iconColor: "text-blue-400"
  },
  {
    icon: Laptop,
    title: "2. Practical Lab Work",
    desc: "100% hands-on training in our advanced computer labs. Real-world projects in Tally Prime, .NET, and PHP.",
    color: "from-cyan-500/20 to-transparent",
    iconColor: "text-cyan-400"
  },
  {
    icon: GraduationCap,
    title: "3. Certification",
    desc: "Achieve industry-recognized diplomas and certificates that validate your advanced skill sets.",
    color: "from-gold/20 to-transparent",
    iconColor: "text-gold"
  },
  {
    icon: Briefcase,
    title: "4. 100% Placement",
    desc: "Direct interviews and placements through our dedicated hiring portal and 500+ corporate partners.",
    color: "from-green-500/20 to-transparent",
    iconColor: "text-green-400"
  }
];

export default function HowWeWork() {
  return (
    <section className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-slate-900 dark:text-white mb-4">
            How We <span className="text-gradient-cyan">Work</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Our proven 4-step methodology guarantees you transition from a beginner to a highly sought-after industry professional.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Connecting Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2">
            <motion.div 
              className="absolute top-0 left-0 w-full bg-cyan"
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "circOut" }}
            />
          </div>

          <div className="space-y-12 relative z-10">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={step.title} className={`flex flex-col md:flex-row items-start md:items-center gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Content Box */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className={`flex-1 md:w-1/2 ${isEven ? 'md:pl-12' : 'md:pr-12 ml-20 md:ml-0'}`}
                  >
                    <div className={`glass-card p-8 rounded-3xl bg-gradient-to-br ${step.color} border-white/5`}>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 font-heading">{step.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.div>

                  {/* Center Node */}
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-16 h-16 flex items-center justify-center">
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.5, delay: index * 0.2, type: "spring" }}
                      className="w-12 h-12 rounded-full glass-card border border-slate-300 dark:border-white/20 flex items-center justify-center bg-slate-50 dark:bg-slate-900 shadow-xl z-20 relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-white/5 backdrop-blur-sm"></div>
                      <step.icon size={24} className={`relative z-10 ${step.iconColor}`} />
                    </motion.div>
                  </div>

                  {/* Empty Spacer for alignment */}
                  <div className="hidden md:block flex-1 md:w-1/2"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
