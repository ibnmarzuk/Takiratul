import { motion } from 'motion/react';
import { Globe, Clock, Shield, Users, Laptop, Heart, GraduationCap, Coins } from 'lucide-react';

const reasons = [
  {
    icon: <Laptop />,
    title: '100% Online',
    description: 'Learn from the comfort of your home with our fully digital campus.'
  },
  {
    icon: <Coins />,
    title: 'Completely Free',
    description: 'Knowledge should be accessible. Our courses are 100% free for all.'
  },
  {
    icon: <Shield />,
    title: 'Authentic Knowledge',
    description: 'Strictly adhering to the authentic teachings of the Qur\'an and Sunnah.'
  },
  {
    icon: <GraduationCap />,
    title: 'Structured Learning',
    description: 'Progressive curriculum from foundational to advanced levels.'
  },
  {
    icon: <Clock />,
    title: 'Night Classes',
    description: 'Convenient schedules designed for busy individuals and workers.'
  },
  {
    icon: <Globe />,
    title: 'Worldwide Access',
    description: 'Open to Muslims from all continents and time zones.'
  },
  {
    icon: <Users />,
    title: 'Supportive Community',
    description: 'Join a vibrant community of sincere students and seekers.'
  },
  {
    icon: <Heart />,
    title: 'Practical Knowledge',
    description: 'Focus on implementation and spiritual transformation.'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-academy-emerald-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-academy-gold text-sm font-bold tracking-[0.3em] uppercase mb-4">Excellence in Education</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Why Choose Tadhkiratu Al Ākhirah?</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-academy-gold/30 hover:bg-white/10 transition-all text-center group"
            >
              <div className="w-12 h-12 rounded-full bg-academy-gold/10 text-academy-gold flex items-center justify-center mx-auto mb-6 group-hover:bg-academy-gold group-hover:text-academy-emerald-dark transition-all">
                {reason.icon}
              </div>
              <h4 className="text-white font-bold mb-3">{reason.title}</h4>
              <p className="text-academy-ivory/50 text-sm leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
