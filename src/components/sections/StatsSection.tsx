"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { label: "Years of Excellence", value: 30, suffix: "+" },
  { label: "Alumni Placed", value: 10000, suffix: "+" },
  { label: "Practical Training", value: 100, suffix: "%" },
  { label: "Advanced Courses", value: 12, suffix: "+" },
];

export default function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const countersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      countersRef.current.forEach((counter, index) => {
        if (!counter) return;
        const targetValue = stats[index].value;
        
        gsap.to(counter, {
          innerHTML: targetValue,
          duration: 2.5,
          ease: "power3.out",
          snap: { innerHTML: 1 },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
          onUpdate: function () {
            counter.innerHTML = Math.round(Number(this.targets()[0].innerHTML)).toLocaleString();
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 relative z-20">
      <div className="container mx-auto px-6">
        <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden border-cyan/20">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan/10 to-gold/10 opacity-50"></div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white mb-2 font-heading">
                  <span ref={(el) => { countersRef.current[idx] = el; }}>0</span>
                  <span className="text-cyan">{stat.suffix}</span>
                </div>
                <div className="text-slate-600 dark:text-slate-400 font-medium text-sm uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
