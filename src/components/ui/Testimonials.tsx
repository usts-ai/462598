import React from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '../../data/musicData';

const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-blue-900 to-indigo-900 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Background decorations */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-800 rounded-full opacity-20 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-700 rounded-full opacity-20 translate-x-1/3 translate-y-1/3" />
        
        <motion.div 
          className="text-center mb-12 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ce que nos utilisateurs disent
          </h2>
          <p className="max-w-2xl mx-auto text-blue-200 text-lg">
            Découvrez comment MusicSync transforme l'apprentissage musical pour nos utilisateurs à travers le monde.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white border-opacity-20"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="ml-3">
                  <h4 className="text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-blue-200 text-sm">{testimonial.role}</p>
                </div>
              </div>
              <div className="mb-4">
                {Array(5).fill(0).map((_, i) => (
                  <svg key={i} className="w-5 h-5 inline-block text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-white mb-4">"{testimonial.text}"</p>
              <div className="mt-4 text-blue-300 text-sm italic">
                Utilisateur depuis 8 mois
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="mt-16 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <motion.button 
            className="px-8 py-3 bg-white text-indigo-800 font-medium rounded-full shadow-lg"
            whileHover={{ scale: 1.05, boxShadow: '0px 0px 15px rgba(255, 255, 255, 0.5)' }}
            whileTap={{ scale: 0.98 }}
          >
            Voir tous les témoignages
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
