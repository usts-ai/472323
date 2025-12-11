import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      icon: '🔐',
      title: 'Authentification sécurisée',
      description:
        'Inscription et connexion simplifiées via email ou réseaux sociaux avec une sécurité renforcée.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: '📊',
      title: 'Tableau de bord personnalisé',
      description:
        'Un espace personnel avec des informations pertinentes et des actions rapides pour une productivité optimale.',
      color: 'from-indigo-500 to-indigo-600',
    },
    {
      icon: '💬',
      title: 'Feedback utilisateur',
      description:
        'Soumettez vos retours et suggestions pour améliorer continuellement la plateforme selon vos besoins.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: '⚡',
      title: 'Performance optimale',
      description:
        'Chargement ultra-rapide des pages en moins de 2 secondes pour une expérience utilisateur fluide.',
      color: 'from-pink-500 to-pink-600',
    },
    {
      icon: '🔒',
      title: 'Sécurité renforcée',
      description:
        'Authentification OAuth et connexions HTTPS pour protéger vos données et votre vie privée.',
      color: 'from-cyan-500 to-cyan-600',
    },
    {
      icon: '📈',
      title: 'Scalabilité garantie',
      description:
        'Architecture pensée pour accueillir une montée en charge selon l\'adoption du produit.',
      color: 'from-teal-500 to-teal-600',
    },
  ];

  return (
    <section
      id="fonctionnalites"
      className="py-20 sm:py-32 bg-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/50 to-transparent" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            Fonctionnalités{' '}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              puissantes
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez tous les outils dont vous avez besoin pour transformer
            votre vision en succès
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100 group"
            >
              <motion.div
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="text-5xl mb-6 inline-block"
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
              <motion.div
                className={`mt-6 w-12 h-1 bg-gradient-to-r ${feature.color} rounded-full`}
                initial={{ width: 0 }}
                whileInView={{ width: 48 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
