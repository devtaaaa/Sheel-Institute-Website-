"use client";

import { motion, Variants } from "framer-motion";
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";

export default function HeroSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background gradients and grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      <div className="absolute top-1/4 -left-1/4 w-[50vw] h-[50vw] bg-cyan/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -right-1/4 w-[40vw] h-[40vw] bg-gold/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs font-semibold uppercase tracking-wider text-cyan border-cyan/20 mb-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan"></span>
                </span>
                Admissions Open for 2026 Batch
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center gap-6 mb-2">
              <div className="w-24 h-24 bg-white rounded-2xl flex-shrink-0 flex items-center justify-center p-2 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                <img src="/logo.png" alt="Sheel Institute" className="w-full h-full object-contain" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
                Master IT & Accounting Skills at <span className="text-gradient-cyan">Haridwar&apos;s Premier</span> Institute.
              </h1>
            </motion.div>

            <motion.p variants={itemVariants} className="text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
              For over 30 years, Sheel Institute has been the landmark for professional and accounting education, transforming students into industry-ready professionals.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-4">
              <a href="/courses" className="px-8 py-4 rounded-full bg-cyan text-slate-900 font-bold hover:bg-cyan/90 transition-all flex items-center gap-2 glow-cyan relative overflow-hidden group">
                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
                <span className="relative z-10 flex items-center gap-2">Explore Courses <ArrowRight size={18} /></span>
              </a>
              <a href="/contact" className="px-8 py-4 rounded-full glass-card font-semibold text-slate-900 dark:text-white hover:bg-white/10 transition-all border border-cyan/30 hover:border-cyan">
                Apply Online
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-8 pt-8 border-t border-slate-200 dark:border-white/10 mt-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-cyan/10 flex items-center justify-center text-cyan">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <div className="font-bold text-xl text-slate-900 dark:text-white">10,000+</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">Alumni Placed</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <BookOpen size={24} />
                </div>
                <div>
                  <div className="font-bold text-xl text-slate-900 dark:text-white">100%</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">Practical Training</div>
                </div>
              </div>
            </motion.div>

          </motion.div>

          {/* Right side floating graphics / mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.4, type: "spring" }}
            className="relative hidden lg:block perspective-1000"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto transform-style-3d">
              <div className="absolute inset-0 glass-card rounded-[2.5rem] border-cyan/30 transform rotate-6 scale-95 opacity-50 shadow-[0_0_50px_rgba(6,182,212,0.2)]"></div>
              <div className="absolute inset-0 glass-card rounded-[2.5rem] flex items-center justify-center overflow-hidden glow-cyan relative group border border-slate-200 dark:border-white/10">
                <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900/40 z-10 transition-opacity duration-500 group-hover:opacity-0"></div>
                <img src="/images/hero_tech.png" alt="Modern Tech Lab" className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105" />
                
                {/* Floating Tech Badges */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }} 
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute top-10 -left-6 z-20 px-6 py-3 rounded-xl glass-card text-cyan text-sm font-bold shadow-xl border border-cyan/20 backdrop-blur-xl"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan animate-pulse"></span>
                    AI & Web Dev
                  </div>
                </motion.div>
                
                <motion.div 
                  animate={{ y: [0, 10, 0] }} 
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-20 -right-6 z-20 px-6 py-3 rounded-xl glass-card text-gold text-sm font-bold shadow-xl border border-gold/20 backdrop-blur-xl"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold animate-pulse"></span>
                    Cloud Accounting
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
