"use client";

import { motion } from "framer-motion";
import { Monitor, Users, BookOpen, Target, Award } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Legacy of <span className="text-gradient-gold">Excellence</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A Landmark for Professional & Accounting Education in Haridwar. We blend modern technology with proven teaching methodologies.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          
          {/* Director's Quote - spans 2 columns on desktop */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-8 rounded-3xl md:col-span-2 relative overflow-hidden group flex flex-col justify-center"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 text-slate-900 dark:text-white transform group-hover:scale-110 transition-transform">
              <Award size={120} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 relative z-10 font-heading">Director&apos;s Vision</h3>
            <blockquote className="text-lg text-slate-700 dark:text-slate-300 italic relative z-10 leading-relaxed">
              &quot;Accounting and Information Technology have become key drivers of global economic growth. At Sheel Institute, our true strength lies in practical skills development, expert mentorship, and preparing students for real-world industry demands.&quot;
            </blockquote>
            <div className="mt-6 text-cyan font-semibold relative z-10">— Mr. Vibhas Sinha, Director</div>
          </motion.div>

          {/* Advanced Labs */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-8 rounded-3xl flex flex-col justify-between group hover:border-cyan/50 transition-colors duration-300 glow-cyan"
          >
            <div className="w-14 h-14 rounded-2xl bg-cyan/20 flex items-center justify-center text-cyan mb-4">
              <Monitor size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Advanced Labs</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">Equipped with latest machines and high-speed network for uninterrupted learning.</p>
            </div>
          </motion.div>

          {/* Mentorship */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-8 rounded-3xl flex flex-col justify-between group hover:border-gold/50 transition-colors duration-300 glow-gold"
          >
            <div className="w-14 h-14 rounded-2xl bg-gold/20 flex items-center justify-center text-gold mb-4">
              <Users size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Expert Mentorship</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">Learn from faculty with over 20+ years of domain expertise in IT & Accounting.</p>
            </div>
          </motion.div>

          {/* Smart Rooms */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-8 rounded-3xl flex flex-col justify-between group hover:border-white/30 transition-colors duration-300 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('/images/smart_class.png')] bg-cover bg-center opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
            <div className="relative z-10 w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-slate-900 dark:text-white mb-4">
              <Target size={32} />
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Smart Classrooms</h3>
              <p className="text-slate-200 text-sm drop-shadow-md">Interactive learning environment designed to enhance focus and comprehension.</p>
            </div>
          </motion.div>

          {/* Library */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-8 rounded-3xl flex flex-col justify-between group hover:border-white/30 transition-colors duration-300"
          >
            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-slate-900 dark:text-white mb-4">
              <BookOpen size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Comprehensive Library</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">Extensively curated textbooks and practical study materials available 24/7.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
