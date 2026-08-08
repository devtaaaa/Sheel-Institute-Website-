"use client";

import { motion } from "framer-motion";
import { Briefcase, Building, CheckCircle2, TrendingUp, Users } from "lucide-react";

export default function PlacementPage() {
  return (
    <main className="min-h-screen pt-32 bg-slate-50 dark:bg-slate-900 pb-24 overflow-x-hidden">
      {/* Hero Section */}
      <div className="container mx-auto px-6 text-center mb-24 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[60vw] bg-cyan/10 rounded-full blur-[120px] pointer-events-none" />
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-extrabold font-heading text-slate-900 dark:text-white mb-6 relative z-10"
        >
          Hiring & <span className="text-gradient-cyan">Placements</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg relative z-10"
        >
          Bridging the gap between world-class talent and industry-leading companies. Join our network of 500+ corporate partners or kickstart your career.
        </motion.p>
      </div>

      {/* Dual Portal */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          
          {/* For Employers */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 rounded-3xl border-gold/20 glow-gold flex flex-col"
          >
            <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center text-gold mb-6">
              <Building size={32} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 font-heading">For Employers</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              Looking for job-ready professionals? Our students are rigorously trained in the latest Web Technologies, Tally Prime, and Industrial Accounting. Partner with us to fulfill your hiring needs.
            </p>
            
            <form className="space-y-4 mt-auto">
              <input type="text" placeholder="Company Name" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-gold/50 transition-all" />
              <input type="email" placeholder="HR Email Address" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-gold/50 transition-all" />
              <select className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-600 dark:text-slate-400 focus:outline-none focus:border-gold/50 transition-all appearance-none">
                <option value="">Select Talent Required</option>
                <option value="accountant">Tally / Industrial Accountant</option>
                <option value="developer">Web Developer</option>
                <option value="data_entry">Data Entry Operator</option>
              </select>
              <button type="button" className="w-full py-4 rounded-xl bg-gold/20 text-gold font-bold hover:bg-gold hover:text-slate-900 transition-all border border-gold/30">
                Request Talent Profile
              </button>
            </form>
          </motion.div>

          {/* For Students */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 rounded-3xl border-cyan/20 glow-cyan flex flex-col"
          >
            <div className="w-16 h-16 rounded-2xl bg-cyan/10 flex items-center justify-center text-cyan mb-6">
              <Briefcase size={32} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 font-heading">For Students</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              Ready to launch your career? Submit your portfolio and resume to our centralized placement cell. We provide 100% placement assistance to all certified Sheel Institute alumni.
            </p>
            
            <form className="space-y-4 mt-auto">
              <input type="text" placeholder="Full Name" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-cyan/50 transition-all" />
              <input type="text" placeholder="Enrollment Number (Optional)" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-cyan/50 transition-all" />
              <div className="relative">
                <input type="file" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-600 dark:text-slate-400 focus:outline-none focus:border-cyan/50 transition-all file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-cyan/10 file:text-cyan hover:file:bg-cyan/20" />
              </div>
              <button type="button" className="w-full py-4 rounded-xl bg-cyan text-slate-900 font-bold hover:bg-cyan/90 transition-all">
                Submit Resume
              </button>
            </form>
          </motion.div>

        </div>
      </div>
      
      {/* Quick Stats */}
      <div className="container mx-auto px-6 mt-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {[
            { label: "Placement Rate", value: "100%", icon: TrendingUp },
            { label: "Corporate Partners", value: "500+", icon: Building },
            { label: "Alumni Placed", value: "10k+", icon: Users },
            { label: "Verified Skills", value: "100%", icon: CheckCircle2 },
          ].map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 rounded-2xl text-center flex flex-col items-center justify-center border-white/5"
            >
              <stat.icon size={28} className="text-cyan mb-3 opacity-80" />
              <div className="text-3xl font-extrabold text-slate-900 dark:text-white font-heading mb-1">{stat.value}</div>
              <div className="text-xs text-slate-600 dark:text-slate-400 uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
