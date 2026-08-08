"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Clock, Star } from "lucide-react";

const categories = ["All", "Diplomas", "Accounting", "Programming", "Short-Term"];

const courses = [
  {
    title: "Post Graduate Diploma in Computer Application (PGDCA)",
    category: "Diplomas",
    duration: "1 Year",
    badge: "Popular",
    description: "Comprehensive program covering advanced IT concepts and practical applications.",
    image: "/images/smart_class.png"
  },
  {
    title: "Diploma in Computer Application (DCA)",
    category: "Diplomas",
    duration: "1 Year",
    badge: "",
    description: "Foundational diploma for a strong start in the world of computers and IT.",
    image: "/images/smart_class.png"
  },
  {
    title: "Tally Prime & Tally ERP 9 Professional",
    category: "Accounting",
    duration: "Professional",
    badge: "High Demand",
    description: "Master modern accounting software used by top industries globally.",
    image: "/images/accounting_tech.png"
  },
  {
    title: "Industrial Accounting & Taxation",
    category: "Accounting",
    duration: "Advanced",
    badge: "",
    description: "Deep dive into taxation laws, GST, and industrial accounting practices.",
    image: "/images/accounting_tech.png"
  },
  {
    title: "Full Stack Web Development (ASP.NET & PHP)",
    category: "Programming",
    duration: "6 Months",
    badge: "New",
    description: "Build robust web applications from scratch using modern frameworks.",
    image: "/images/hero_tech.png"
  },
  {
    title: "Core Programming (C, C++, Java)",
    category: "Programming",
    duration: "4 Months",
    badge: "",
    description: "Learn the fundamentals of software engineering and object-oriented programming.",
    image: "/images/hero_tech.png"
  },
  {
    title: "MS Office Mastery",
    category: "Short-Term",
    duration: "4 Months",
    badge: "",
    description: "Become an expert in Word, Excel, and PowerPoint for professional productivity.",
    image: "/images/smart_class.png"
  },
  {
    title: "English Speaking & Communication Skills",
    category: "Short-Term",
    duration: "3 Months",
    badge: "",
    description: "Enhance your professional communication and interview readiness.",
    image: "/images/smart_class.png"
  },
];

export default function CourseExplorer({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCourses = courses
    .filter((course) => activeCategory === "All" || course.category === activeCategory)
    .slice(0, featuredOnly ? 4 : undefined);

  return (
    <section id="courses" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            {!featuredOnly && (
              <>
                <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
                  Explore Our <span className="text-gradient-cyan">Programs</span>
                </h2>
                <p className="text-slate-600 dark:text-slate-400 max-w-xl">
                  Industry-relevant curriculum designed to make you job-ready from day one.
                </p>
              </>
            )}
          </div>
          
          {/* Category Tabs */}
          <div className="flex overflow-x-auto pb-4 md:pb-0 gap-2 hide-scrollbar w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-6 py-2.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
                  activeCategory === cat ? "text-slate-900" : "text-slate-400 hover:text-white glass-card"
                }`}
              >
                {activeCategory === cat && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-cyan rounded-full glow-cyan"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Course Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course) => (
              <motion.div
                key={course.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass-card p-6 rounded-3xl flex flex-col h-full group hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="relative h-48 -mx-6 -mt-6 mb-6 rounded-t-3xl overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
                  <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900/40 z-10"></div>
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                  
                  <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-start">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-900/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-200 dark:border-white/10">
                      <Clock size={14} /> {course.duration}
                    </div>
                    {course.badge && (
                      <div className="flex items-center gap-1 text-xs font-bold text-gold bg-slate-50 dark:bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-gold/30 shadow-lg">
                        <Star size={12} fill="currentColor" /> {course.badge}
                      </div>
                    )}
                  </div>
                </div>
                
                
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 font-heading group-hover:text-cyan transition-colors">{course.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-grow">{course.description}</p>
                
                <div className="mt-auto pt-4 border-t border-slate-200 dark:border-white/10">
                  <a href="/contact" className="inline-flex items-center gap-2 text-sm font-bold text-cyan hover:text-slate-900 dark:text-white transition-colors">
                    Enroll Now <ArrowRight size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
