import React from 'react';
import { motion } from 'framer-motion';

const CallToAction: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute -top-24 -left-24 w-64 h-64 bg-white rounded-full opacity-10"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{ 
            repeat: Infinity,
            duration: 8,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-400 rounded-full opacity-10"
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.18, 0.1],
          }}
          transition={{ 
            repeat: Infinity,
            duration: 12,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute -bottom-32 -right-32 w-80 h-80 bg-indigo-300 rounded-full opacity-10"
          animate={{ 
            scale: [1, 1.15, 1],
            opacity: [0.1, 0.17, 0.1],
          }}
          transition={{ 
            repeat: Infinity,
            duration: 10,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-8 md:p-12 shadow-2xl border border-white border-opacity-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center">
              <motion.h2 
                className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Prêt à transformer votre apprentissage musical ?
              </motion.h2>
              
              <motion.p 
                className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Essayez MusicSync gratuitement pendant 14 jours et découvrez une nouvelle façon d'apprendre et de pratiquer la musique, plus intuitive et plus efficace.
              </motion.p>
              
              <motion.div 
                className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <motion.button
                  className="px-8 py-3 bg-white text-blue-600 font-medium rounded-full shadow-lg hover:shadow-xl flex items-center justify-center"
                  whileHover={{ scale: 1.05, boxShadow: '0px 0px 15px rgba(255, 255, 255, 0.5)' }}
                  whileTap={{ scale: 0.98 }}
                >
                  Commencer l'essai gratuit
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </motion.button>
                <motion.button
                  className="px-8 py-3 bg-transparent border border-white text-white font-medium rounded-full hover:bg-white hover:bg-opacity-10 flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Voir les tarifs
                </motion.button>
              </motion.div>
              
              <motion.p 
                className="mt-6 text-blue-200 text-sm"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                Aucune carte de crédit requise. Annulez à tout moment.
              </motion.p>
            </div>
          </motion.div>

          <motion.div 
            className="mt-12 flex justify-center items-center space-x-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <div className="flex flex-col items-center">
              <p className="text-white font-bold text-3xl">1000+</p>
              <p className="text-blue-200 text-sm">Partitions</p>
            </div>
            <div className="h-12 w-px bg-blue-300 opacity-30"></div>
            <div className="flex flex-col items-center">
              <p className="text-white font-bold text-3xl">15k+</p>
              <p className="text-blue-200 text-sm">Utilisateurs</p>
            </div>
            <div className="h-12 w-px bg-blue-300 opacity-30"></div>
            <div className="flex flex-col items-center">
              <p className="text-white font-bold text-3xl">4.9/5</p>
              <p className="text-blue-200 text-sm">Satisfaction</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
