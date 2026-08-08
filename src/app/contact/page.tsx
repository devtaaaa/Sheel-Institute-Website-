import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-32 bg-slate-50 dark:bg-slate-900 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-slate-900 dark:text-white mb-6">
            Get in <span className="text-gradient-cyan">Touch</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Ready to start your journey? Contact us directly to enroll or learn more about our programs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Details */}
          <div className="glass-card p-10 rounded-3xl border-cyan/20 glow-cyan">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 font-heading">Contact Information</h2>
            <ul className="space-y-8">
              <li className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan/10 flex items-center justify-center text-cyan flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Our Location</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    H-24, Shivalik Nagar, BHEL Ranipur,<br />
                    Haridwar – 249403, Uttarakhand, India
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan/10 flex items-center justify-center text-cyan flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Call Us</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    +91 98375 92424<br />
                    01334-230360
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan/10 flex items-center justify-center text-cyan flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Email Us</h3>
                  <p className="text-slate-600 dark:text-slate-400">sheelvs@gmail.com</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Contact Form */}
          <div className="glass-card p-10 rounded-3xl">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 font-heading">Send a Message</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Full Name</label>
                <input type="text" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-cyan/50 focus:ring-1 focus:ring-cyan/50 transition-all" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Email Address</label>
                <input type="email" className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-cyan/50 focus:ring-1 focus:ring-cyan/50 transition-all" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-cyan/50 focus:ring-1 focus:ring-cyan/50 transition-all" placeholder="How can we help you?"></textarea>
              </div>
              <button type="button" className="w-full py-4 rounded-xl bg-cyan text-slate-900 font-bold hover:bg-cyan/90 transition-all text-lg shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]">
                Submit Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
