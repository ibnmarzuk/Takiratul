import { motion } from 'motion/react';
import { Send, CheckCircle2 } from 'lucide-react';
import { useState, FormEvent } from 'react';

export default function AdmissionForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="admission" className="py-24 bg-academy-emerald-dark/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-academy-gold/5 rounded-full blur-3xl -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-academy-emerald/10 rounded-full blur-3xl -ml-48 -mb-48" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-academy-gold text-sm font-bold tracking-[0.3em] uppercase mb-4">Admission</h2>
          <h3 className="text-4xl font-serif font-bold text-white mb-6">Begin Your Journey</h3>
          <p className="text-academy-ivory/60 max-w-lg mx-auto">
            Applications are open from 31 May to 15 June 2026. Secure your place in our next cohort.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-academy-emerald-dark border border-academy-gold/20 rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-academy-gold/20 text-academy-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={48} />
              </div>
              <h4 className="text-2xl font-serif font-bold text-white mb-4">Application Submitted</h4>
              <p className="text-academy-ivory/70 mb-8">
                JazakAllahu Khayran! We have received your application. Our team will contact you soon via email or WhatsApp.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-academy-gold font-bold hover:underline"
              >
                Back to form
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-academy-ivory/80 ml-1">Full Name</label>
                  <input
                    required
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-academy-gold/50 focus:outline-none focus:ring-1 focus:ring-academy-gold/50 transition-all text-white placeholder:text-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-academy-ivory/80 ml-1">Email Address</label>
                  <input
                    required
                    type="email"
                    placeholder="example@email.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-academy-gold/50 focus:outline-none focus:ring-1 focus:ring-academy-gold/50 transition-all text-white placeholder:text-white/20"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-academy-ivory/80 ml-1">Phone / WhatsApp</label>
                  <input
                    required
                    type="tel"
                    placeholder="Include country code"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-academy-gold/50 focus:outline-none focus:ring-1 focus:ring-academy-gold/50 transition-all text-white placeholder:text-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-academy-ivory/80 ml-1">Country</label>
                  <input
                    required
                    type="text"
                    placeholder="Your current country"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-academy-gold/50 focus:outline-none focus:ring-1 focus:ring-academy-gold/50 transition-all text-white placeholder:text-white/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-academy-ivory/80 ml-1">Preferred Course</label>
                <select
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-academy-gold/50 focus:outline-none focus:ring-1 focus:ring-academy-gold/50 transition-all text-white appearance-none"
                >
                  <option value="" className="bg-academy-emerald-dark">Select a course</option>
                  <option value="quran" className="bg-academy-emerald-dark">Qur'an & Tajweed</option>
                  <option value="hadith" className="bg-academy-emerald-dark">Hadith Studies</option>
                  <option value="mutoon" className="bg-academy-emerald-dark">Mutoon</option>
                </select>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-academy-gold text-academy-emerald-dark font-bold py-4 rounded-xl flex items-center justify-center gap-3 shadow-lg shadow-academy-gold/20 hover:bg-academy-ivory transition-all"
              >
                Submit Application
                <Send size={18} />
              </motion.button>
              
              <p className="text-center text-xs text-academy-ivory/40">
                By submitting, you agree to receive academy updates via email and WhatsApp.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
