"use client";

import { motion } from "framer-motion";

export default function TechGraphs() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center md:text-left md:flex justify-between items-end gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-extrabold font-heading mb-4 text-slate-900 dark:text-white">
              The Future of <span className="text-gradient-cyan">Tech & Finance</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              Industry demand for full-stack developers and cloud-certified accountants is growing exponentially. Our curriculum is constantly updated to match these real-world market trajectories.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Graph 1: Web Dev Demand */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="glass-card p-8 rounded-3xl border-cyan/20 glow-cyan relative"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 font-heading">Web Development Job Growth</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-8">Projected demand (in millions) for certified IT professionals globally.</p>
            
            <div className="relative h-64 flex items-end justify-between gap-2 md:gap-4 mt-8 pb-8 border-b border-l border-slate-200 dark:border-white/10 px-4">
              {/* Y-axis labels */}
              <div className="absolute -left-8 bottom-8 top-0 flex flex-col justify-between text-xs text-slate-500 py-4">
                <span>30M</span>
                <span>20M</span>
                <span>10M</span>
              </div>
              
              {/* Bars */}
              {[
                { year: "2020", height: "30%", val: "8M" },
                { year: "2022", height: "45%", val: "12M" },
                { year: "2024", height: "60%", val: "16M" },
                { year: "2026", height: "85%", val: "22M" },
                { year: "2030", height: "100%", val: "28M", glow: true },
              ].map((bar, i) => (
                <div key={bar.year} className="relative flex flex-col items-center w-full group">
                  <motion.div 
                    initial={{ height: 0 }}
                    whileInView={{ height: bar.height }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, delay: i * 0.15, type: "spring" }}
                    className={`w-full rounded-t-sm ${bar.glow ? 'bg-cyan shadow-[0_0_20px_rgba(6,182,212,0.6)]' : 'bg-cyan/30 group-hover:bg-cyan/50 transition-colors'}`}
                  >
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold text-cyan bg-slate-50 dark:bg-slate-900 px-2 py-1 rounded">
                      {bar.val}
                    </div>
                  </motion.div>
                  <span className="absolute -bottom-6 text-xs font-medium text-slate-600 dark:text-slate-400">{bar.year}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Graph 2: Accounting Automation Adoption */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="glass-card p-8 rounded-3xl border-gold/20 glow-gold relative"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 font-heading">Cloud Accounting Adoption</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-8">Percentage of businesses transitioning to software like Tally Prime & ERP.</p>
            
            <div className="relative h-64 flex items-end justify-between gap-2 md:gap-4 mt-8 pb-8 border-b border-l border-slate-200 dark:border-white/10 px-4">
              {/* Y-axis labels */}
              <div className="absolute -left-8 bottom-8 top-0 flex flex-col justify-between text-xs text-slate-500 py-4">
                <span>100%</span>
                <span>50%</span>
                <span>0%</span>
              </div>
              
              {/* Bars */}
              {[
                { year: "2018", height: "20%", val: "20%" },
                { year: "2021", height: "45%", val: "45%" },
                { year: "2023", height: "70%", val: "70%" },
                { year: "2025", height: "88%", val: "88%" },
                { year: "2028", height: "98%", val: "98%", glow: true },
              ].map((bar, i) => (
                <div key={bar.year} className="relative flex flex-col items-center w-full group">
                  <motion.div 
                    initial={{ height: 0 }}
                    whileInView={{ height: bar.height }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, delay: i * 0.15, type: "spring" }}
                    className={`w-full rounded-t-sm ${bar.glow ? 'bg-gold shadow-[0_0_20px_rgba(245,158,11,0.6)]' : 'bg-gold/30 group-hover:bg-gold/50 transition-colors'}`}
                  >
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold text-gold bg-slate-50 dark:bg-slate-900 px-2 py-1 rounded">
                      {bar.val}
                    </div>
                  </motion.div>
                  <span className="absolute -bottom-6 text-xs font-medium text-slate-600 dark:text-slate-400">{bar.year}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
