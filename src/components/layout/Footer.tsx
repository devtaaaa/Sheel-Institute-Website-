import Link from "next/link";
import { MapPin, Phone, Mail, Globe, MessageSquare, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-white/10 pt-20 pb-10 relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-cyan to-transparent opacity-50"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center p-2 shadow-lg">
                <img src="/logo.png" alt="Sheel Institute Logo" className="object-contain w-full h-full" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl leading-none text-slate-900 dark:text-white tracking-wider">SHEEL</span>
                <span className="text-[10px] tracking-widest text-cyan uppercase font-semibold">Institute</span>
              </div>
            </Link>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
              A Landmark for Professional & Accounting Education. Transforming careers through practical skills since 1989.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-cyan hover:border-cyan/50 transition-all">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-cyan hover:border-cyan/50 transition-all">
                <MessageSquare size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-cyan hover:border-cyan/50 transition-all">
                <Share2 size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-bold mb-6 font-heading text-lg">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-slate-600 dark:text-slate-400 hover:text-cyan transition-colors text-sm">About Us</Link></li>
              <li><Link href="/courses" className="text-slate-600 dark:text-slate-400 hover:text-cyan transition-colors text-sm">Our Courses</Link></li>
              <li><Link href="/placement" className="text-gold hover:text-cyan transition-colors text-sm font-semibold">Hiring & Placements</Link></li>
              <li><Link href="/contact" className="text-slate-600 dark:text-slate-400 hover:text-cyan transition-colors text-sm">Contact & Enroll</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-bold mb-6 font-heading text-lg">Top Courses</h4>
            <ul className="space-y-4">
              <li><Link href="/courses" className="text-slate-600 dark:text-slate-400 hover:text-cyan transition-colors text-sm">Tally Prime Professional</Link></li>
              <li><Link href="/courses" className="text-slate-600 dark:text-slate-400 hover:text-cyan transition-colors text-sm">PGDCA / DCA Diplomas</Link></li>
              <li><Link href="/courses" className="text-slate-600 dark:text-slate-400 hover:text-cyan transition-colors text-sm">Web Development (PHP/.NET)</Link></li>
              <li><Link href="/courses" className="text-slate-600 dark:text-slate-400 hover:text-cyan transition-colors text-sm">Industrial Accounting</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-bold mb-6 font-heading text-lg">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-cyan mt-1 flex-shrink-0" />
                <span className="text-slate-600 dark:text-slate-400 text-sm">H-24, Shivalik Nagar, BHEL Ranipur, Haridwar – 249403, Uttarakhand, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-cyan flex-shrink-0" />
                <span className="text-slate-600 dark:text-slate-400 text-sm">+91 98375 92424<br/>01334-230360</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-cyan flex-shrink-0" />
                <span className="text-slate-600 dark:text-slate-400 text-sm">sheelvs@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-200 dark:border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} Sheel Institute. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-slate-500">
            <Link href="#" className="hover:text-slate-900 dark:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-slate-900 dark:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
