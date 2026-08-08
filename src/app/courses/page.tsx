import CourseExplorer from "@/components/sections/CourseExplorer";

export default function CoursesPage() {
  return (
    <main className="min-h-screen pt-32 bg-slate-50 dark:bg-slate-900 pb-24">
      <div className="container mx-auto px-6 text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-slate-900 dark:text-white mb-6">
          Our <span className="text-gradient-cyan">Courses</span>
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
          Industry-relevant curriculum designed to make you job-ready from day one. Explore our professional IT and Accounting programs.
        </p>
      </div>
      <CourseExplorer />
    </main>
  );
}
