import { motion } from 'motion/react';
import { Target, Eye, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-academy-emerald-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-academy-gold text-sm font-bold tracking-[0.3em] uppercase mb-4">About the Academy</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
                Transforming Online Time into Spiritual Excellence
              </h3>
              <p className="text-academy-ivory/80 text-lg leading-relaxed">
                Tadhkiratu Al Ākhirah Academy is a reminder-based Islamic platform dedicated to helping Muslims strengthen their relationship with Allah through authentic teachings of the Qur'an and Sunnah.
              </p>
            </div>

            <p className="text-academy-ivory/70 leading-relaxed italic border-l-4 border-academy-gold/30 pl-6">
              In a digital world full of distractions, we provide a sanctuary for remembrance, seeking knowledge, and spiritual growth. Our goal is to make every moment spent online an opportunity for the Hereafter.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="mt-1 p-2 rounded-lg bg-academy-gold/10 text-academy-gold">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Authentic Knowledge</h4>
                  <p className="text-academy-ivory/60 text-sm">Rooted in the pristine teachings of the Qur'an and Sunnah.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 p-2 rounded-lg bg-academy-gold/10 text-academy-gold">
                  <Target size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Structured Learning</h4>
                  <p className="text-academy-ivory/60 text-sm">Progressive curriculum designed for consistent growth.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="academy-card emerald-gradient p-8 flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-academy-gold/20 flex items-center justify-center text-academy-gold mb-6 group-hover:scale-110 transition-transform">
                <Target size={32} />
              </div>
              <h4 className="text-2xl font-serif font-bold text-academy-gold mb-4">Our Mission</h4>
              <p className="text-academy-ivory/80 text-sm leading-relaxed">
                To strengthen Muslims' relationship with Allah through authentic Islamic education rooted in the Qur'an and Sunnah.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="academy-card p-8 flex flex-col items-center text-center group border-white/10"
            >
              <div className="w-16 h-16 rounded-full bg-academy-gold/10 flex items-center justify-center text-academy-gold mb-6 group-hover:scale-110 transition-transform">
                <Eye size={32} />
              </div>
              <h4 className="text-2xl font-serif font-bold text-white mb-4">Our Vision</h4>
              <p className="text-academy-ivory/70 text-sm leading-relaxed">
                To become one of the leading online Islamic learning communities nurturing sincere, knowledgeable, and spiritually conscious Muslims.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
