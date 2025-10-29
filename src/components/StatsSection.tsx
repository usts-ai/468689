import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const StatsSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  const stats = [
    {
      number: 95,
      suffix: '%',
      title: 'Taux de Résolution Automatique',
      description: 'Des demandes résolues sans intervention humaine'
    },
    {
      number: 24,
      suffix: '/7',
      title: 'Support Disponible',
      description: 'Service client actif en permanence'
    },
    {
      number: 3,
      suffix: 's',
      title: 'Temps de Réponse Moyen',
      description: 'Réactivité exceptionnelle pour vos clients'
    },
    {
      number: 150,
      suffix: '%',
      title: 'Amélioration Productivité',
      description: 'Augmentation de l\'efficacité de vos équipes'
    }
  ];

  const Counter: React.FC<{ target: number; suffix: string; isVisible: boolean }> = ({ target, suffix, isVisible }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!isVisible) return;
      
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, 16);

      return () => clearInterval(timer);
    }, [target, isVisible]);

    return (
      <span className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
        {count}{suffix}
      </span>
    );
  };

  return (
    <section id="stats" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-blue-900/20 to-slate-900" />
      
      {/* Background particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut" as const,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onViewportEnter={() => setIsVisible(true)}
        >
          <span className="inline-block bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text text-sm font-semibold tracking-wider uppercase mb-4">
            Résultats Prouvés
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Des{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
              Performances
            </span>{' '}
            Exceptionnelles
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Notre agent IA transforme votre support client avec des résultats mesurables et une amélioration continue.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="relative">
                <div className="bg-slate-800/50 backdrop-blur-lg border border-slate-700/50 rounded-2xl p-8 hover:bg-slate-800/70 transition-all duration-300 group-hover:border-cyan-500/50">
                  <div className="mb-4">
                    <Counter target={stat.number} suffix={stat.suffix} isVisible={isVisible} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                    {stat.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {stat.description}
                  </p>
                </div>
                
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="bg-slate-800/30 backdrop-blur-lg border border-slate-700/50 rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-left">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Prêt à transformer votre support client ?
                </h3>
                <p className="text-gray-400">
                  Rejoignez les entreprises qui ont révolutionné leur service client avec notre IA.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button 
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-cyan-500/30 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Démarrer Maintenant
                </motion.button>
                <motion.button 
                  className="border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 px-8 py-4 rounded-full font-semibold transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Planifier une Démo
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
