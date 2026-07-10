import { motion } from 'motion/react';
import { ArrowRight, Calendar } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/src/assets/images/hero_mosque_dawn_1783712918025.jpg" 
          alt="Islamic Architecture Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-academy-emerald-dark via-academy-emerald-dark/80 to-transparent" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-academy-gold/20 border border-academy-gold/30 text-academy-gold text-xs font-bold tracking-widest mb-8 uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-academy-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-academy-gold"></span>
              </span>
              Admission Now Open
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-6">
              Learn the Deen.<br />
              <span className="text-academy-gold">Strengthen Your Faith.</span><br />
              Prepare for the Hereafter.
            </h1>
            
            <p className="text-lg md:text-xl text-academy-ivory/90 leading-relaxed mb-10 max-w-2xl font-light">
              Tadhkiratu Al Ākhirah Academy is a reminder-based Islamic platform dedicated to helping Muslims strengthen their relationship with Allah through authentic teachings of the Qur'an and Sunnah.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <a
                href="#admission"
                className="inline-flex items-center justify-center gap-2 bg-academy-gold text-academy-emerald-dark px-8 py-4 rounded-full font-bold text-lg hover:bg-academy-ivory transition-all shadow-xl shadow-academy-gold/20"
              >
                Apply for Admission
                <ArrowRight size={20} />
              </a>
              <a
                href="#courses"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all"
              >
                Explore Courses
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="academy-card flex items-center gap-4 py-4"
              >
                <div className="p-3 rounded-xl bg-academy-gold/10 text-academy-gold">
                  <Calendar size={24} />
                </div>
                <div>
                  <p className="text-xs text-academy-ivory/60 uppercase tracking-wider font-bold">Admission Opens</p>
                  <p className="text-xl font-serif text-academy-gold">31 May 2026</p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="academy-card flex items-center gap-4 py-4"
              >
                <div className="p-3 rounded-xl bg-academy-gold/10 text-academy-gold">
                  <Calendar size={24} />
                </div>
                <div>
                  <p className="text-xs text-academy-ivory/60 uppercase tracking-wider font-bold">Admission Closes</p>
                  <p className="text-xl font-serif text-academy-gold">15 June 2026</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative patterns */}
      <div className="absolute right-0 bottom-0 w-1/3 h-1/3 opacity-20 pointer-events-none">
        <div className="w-full h-full border-t border-l border-academy-gold/40 rounded-tl-[100px]" />
      </div>
    </div>
  );
}
