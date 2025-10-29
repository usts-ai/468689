import React from 'react';
import { motion } from 'framer-motion';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: '🤖',
      title: 'IA Conversationnelle Avancée',
      description: 'Notre agent IA comprend et traite les demandes en français avec une précision exceptionnelle grâce au machine learning.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=300&fit=crop&crop=center'
    },
    {
      icon: '⚡',
      title: 'Réponses Instantanées 24/7',
      description: 'Support client disponible en permanence avec des temps de réponse ultra-rapides pour une satisfaction client optimale.',
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=500&h=300&fit=crop&crop=center'
    },
    {
      icon: '🔧',
      title: 'Intégration Freshdesk Native',
      description: 'Installation simple et rapide avec votre système Freshdesk existant, sans perturbation de vos processus actuels.',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&h=300&fit=crop&crop=center'
    },
    {
      icon: '📊',
      title: 'Analytics et Reporting',
      description: 'Tableau de bord complet avec métriques de performance et insights pour optimiser votre support client.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop&crop=center'
    },
    {
      icon: '🌐',
      title: 'Support Multilingue',
      description: 'Traitement optimal des demandes en français avec extension possible vers d\'autres langues.',
      image: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=500&h=300&fit=crop&crop=center'
    },
    {
      icon: '🔄',
      title: 'Apprentissage Continu',
      description: 'L\'IA s\'améliore automatiquement en analysant les interactions pour des réponses toujours plus pertinentes.',
      image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=500&h=300&fit=crop&crop=center'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="features" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text text-sm font-semibold tracking-wider uppercase mb-4">
            Fonctionnalités Avancées
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Une Solution{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
              Complète
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Découvrez comment notre agent IA révolutionne votre support client avec des fonctionnalités conçues pour maximiser l'efficacité et la satisfaction.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="group relative overflow-hidden bg-slate-800/50 backdrop-blur-lg border border-slate-700/50 rounded-2xl hover:bg-slate-800/70 transition-all duration-300"
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
              }}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={feature.image} 
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-800 via-slate-800/50 to-transparent" />
                <div className="absolute top-4 left-4 w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center text-2xl">
                  {feature.icon}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.button 
            className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-cyan-500/30 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explorer Toutes les Fonctionnalités
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
