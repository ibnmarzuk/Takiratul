import { motion } from 'motion/react';
import { BookOpen, ScrollText, Library } from 'lucide-react';

const courses = [
  {
    id: 'quran',
    title: 'Qur\'an & Tajweed',
    description: 'Master the proper recitation and rules of Tajweed with experienced instructors.',
    outcomes: [
      'Correct Pronunciation (Makharij)',
      'Rules of Tajweed',
      'Memorization Techniques',
      'Understanding the Word of Allah'
    ],
    icon: <BookOpen className="w-8 h-8" />,
    color: 'bg-emerald-900/40'
  },
  {
    id: 'hadith',
    title: 'Hadith Studies',
    description: 'Explore the authentic sayings and traditions of the Prophet Muhammad ﷺ.',
    outcomes: [
      'Study of Authentic Hadith',
      'Understanding the Prophet\'s Sayings',
      'Chain of Narrators (Isnad)',
      'Practical Implementation'
    ],
    icon: <Library className="w-8 h-8" />,
    color: 'bg-academy-gold/10'
  },
  {
    id: 'mutoon',
    title: 'Mutoon',
    description: 'Study classical Islamic texts that provide a strong foundation for every Muslim.',
    outcomes: [
      'Classical Islamic Texts',
      'Aqeedah and Fiqh Basics',
      'Textual Analysis',
      'Scholarly Interpretations'
    ],
    icon: <ScrollText className="w-8 h-8" />,
    color: 'bg-academy-emerald/40'
  }
];

export default function Courses() {
  return (
    <section id="courses" className="py-24 bg-academy-emerald-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-academy-gold text-sm font-bold tracking-[0.3em] uppercase mb-4">Our Curriculum</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Explore Our Courses</h3>
          <p className="text-academy-ivory/60 max-w-2xl mx-auto">
            Structured courses designed to take you from foundational knowledge to spiritual mastery.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="academy-card text-left flex flex-col group h-full"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-academy-gold mb-8 transition-transform group-hover:scale-110 ${course.color} border border-academy-gold/20`}>
                {course.icon}
              </div>
              
              <h4 className="text-2xl font-serif font-bold text-white mb-4 group-hover:text-academy-gold transition-colors">{course.title}</h4>
              <p className="text-academy-ivory/70 text-sm mb-6 leading-relaxed flex-grow">
                {course.description}
              </p>
              
              <div className="space-y-3 mb-8">
                {course.outcomes.map((outcome, i) => (
                  <div key={i} className="flex items-center gap-3 text-xs text-academy-ivory/60">
                    <div className="w-1.5 h-1.5 rounded-full bg-academy-gold" />
                    {outcome}
                  </div>
                ))}
              </div>

              <a
                href="#admission"
                className="w-full py-3 px-6 rounded-xl border border-academy-gold/30 text-academy-gold font-bold text-sm hover:bg-academy-gold hover:text-academy-emerald-dark transition-all text-center"
              >
                Apply Now
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
