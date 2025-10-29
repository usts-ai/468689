import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TestimonialsSection: React.FC = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Sophie Martin',
      role: 'Directrice Support Client',
      company: 'TechFlow Solutions',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      content: 'Notre productivité a augmenté de 200% depuis l\'implémentation de FreshBot. Les clients reçoivent des réponses instantanées et notre équipe peut se concentrer sur les cas complexes.',
      rating: 5
    },
    {
      name: 'Marc Dubois',
      role: 'CEO',
      company: 'InnovaTech France',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      content: 'L\'intégration avec Freshdesk était parfaite. En quelques heures, notre agent IA était opérationnel et traitait déjà 85% de nos demandes automatiquement.',
      rating: 5
    },
    {
      name: 'Amélie Rousseau',
      role: 'Responsable Expérience Client',
      company: 'Digital Services Pro',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      content: 'Nos clients adorent la rapidité des réponses. Le taux de satisfaction a grimpé à 96% et nous avons réduit nos coûts de support de 40%.',
      rating: 5
    },
    {
      name: 'Thomas Leroy',
      role: 'CTO',
      company: 'StartupIA',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      content: 'La capacité d\'apprentissage de l\'IA est impressionnante. Elle s\'adapte parfaitement à notre vocabulaire métier et à nos processus spécifiques.',
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-slate-900/30 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div 
          className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut" as const,
          }}
        />
        <motion.div 
          className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut" as const,
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text text-sm font-semibold tracking-wider uppercase mb-4">
            Témoignages Clients
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Ils Nous Font{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
              Confiance
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Découvrez comment nos clients ont transformé leur support client et amélioré leur satisfaction utilisateur.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                className="bg-slate-800/50 backdrop-blur-lg border border-slate-700/50 rounded-3xl p-8 md:p-12"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex flex-col items-center text-center">
                  <motion.div 
                    className="w-20 h-20 rounded-full overflow-hidden mb-6 border-4 border-cyan-400/30"
                    whileHover={{ scale: 1.1 }}
                  >
                    <img 
                      src={testimonials[activeTestimonial].avatar} 
                      alt={testimonials[activeTestimonial].name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>

                  <div className="flex mb-6">
                    {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                      <motion.span 
                        key={i}
                        className="text-yellow-400 text-2xl"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        ★
                      </motion.span>
                    ))}
                  </div>

                  <blockquote className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed italic">
                    "{testimonials[activeTestimonial].content}"
                  </blockquote>

                  <div>
                    <h4 className="text-xl font-bold text-white mb-1">
                      {testimonials[activeTestimonial].name}
                    </h4>
                    <p className="text-cyan-400 font-medium">
                      {testimonials[activeTestimonial].role}
                    </p>
                    <p className="text-gray-400">
                      {testimonials[activeTestimonial].company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-slate-800/80 hover:bg-cyan-500/20 border border-slate-700 hover:border-cyan-500 rounded-full flex items-center justify-center text-cyan-400 transition-all duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-slate-800/80 hover:bg-cyan-500/20 border border-slate-700 hover:border-cyan-500 rounded-full flex items-center justify-center text-cyan-400 transition-all duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeTestimonial 
                    ? 'bg-cyan-400 w-8' 
                    : 'bg-slate-600 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {[
            { number: '500+', label: 'Entreprises Satisfaites' },
            { number: '2M+', label: 'Requêtes Traitées' },
            { number: '98%', label: 'Taux de Satisfaction' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center bg-slate-800/30 backdrop-blur-lg border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-800/50 transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
