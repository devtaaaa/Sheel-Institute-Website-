import AboutSection from "@/components/sections/AboutSection";
import HowWeWork from "@/components/sections/HowWeWork";
import { Quote } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-32 bg-slate-50 dark:bg-slate-900 pb-24">
      <div className="container mx-auto px-6 text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-slate-900 dark:text-white mb-6">
          About <span className="text-gradient-cyan">Sheel Institute</span>
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
          A Landmark for Professional & Accounting Education. Transforming careers through practical skills since 1989.
        </p>
      </div>
      <AboutSection />
      <HowWeWork />
    </main>
  );
}
