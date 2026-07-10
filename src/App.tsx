import { motion, useScroll, useSpring } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Courses from './components/Courses';
import WhyChooseUs from './components/WhyChooseUs';
import AdmissionForm from './components/AdmissionForm';
import Footer from './components/Footer';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen selection:bg-academy-gold selection:text-academy-emerald-dark">
      {/* Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-academy-gold z-[60] origin-left"
        style={{ scaleX }}
      />

      <Header />
      
      <main>
        <Hero />
        
        <About />
        
        <Courses />
        
        <WhyChooseUs />
        
        <section className="py-24 bg-academy-emerald-dark text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/islamic-art.png')] opacity-5" />
          <div className="max-w-4xl mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="w-20 h-1 bg-academy-gold mx-auto mb-8" />
              <blockquote className="text-3xl md:text-4xl font-serif italic text-academy-ivory leading-relaxed">
                "Seeking knowledge is an obligation upon every Muslim."
              </blockquote>
              <cite className="block text-academy-gold font-bold text-lg not-italic">— Prophet Muhammad ﷺ</cite>
              <div className="w-20 h-1 bg-academy-gold mx-auto mt-8" />
            </motion.div>
          </div>
        </section>

        <AdmissionForm />

        <section id="community" className="py-24 bg-academy-emerald-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-academy-gold text-sm font-bold tracking-[0.3em] uppercase mb-4">Our Community</h2>
            <h3 className="text-4xl font-serif font-bold text-white mb-12">Join a Global Ummah of Seekers</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: 'Learn', desc: 'Strengthen your foundation with authentic knowledge.' },
                { title: 'Understand', desc: 'Deepen your connection with the Qur\'an and Sunnah.' },
                { title: 'Practice', desc: 'Transform knowledge into spiritual action and growth.' }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-2xl border border-white/5 bg-white/5"
                >
                  <h4 className="text-xl font-serif text-academy-gold font-bold mb-4">{item.title}</h4>
                  <p className="text-academy-ivory/60 text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
