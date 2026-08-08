import HeroSection from "@/components/sections/HeroSection";
import TechGraphs from "@/components/sections/TechGraphs";
import StatsSection from "@/components/sections/StatsSection";
import CourseExplorer from "@/components/sections/CourseExplorer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-900 selection:bg-cyan/30 selection:text-slate-900 dark:text-white overflow-x-hidden pt-24">
      <HeroSection />
      <StatsSection />
      <TechGraphs />
      
      {/* Featured Courses Preview */}
      <section className="py-24 relative z-10 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-6 mb-12">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-extrabold font-heading mb-4 text-slate-900 dark:text-white">
                Featured <span className="text-gradient-cyan">Courses</span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-lg">
                Start your journey with our industry-recognized programs.
              </p>
            </div>
            <Link href="/courses" className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-card text-cyan font-bold hover:bg-cyan/10 transition-all border border-cyan/30">
              Explore All Courses <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        <CourseExplorer featuredOnly={true} />
      </section>
    </main>
  );
}
