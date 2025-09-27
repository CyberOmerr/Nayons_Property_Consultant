import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaSearch, 
  FaChartLine, 
  FaHandshake, 
  FaFileContract,
  FaPaintBrush,
  FaTools,
  FaGlobe,
  FaPlane,
  FaUserTie,
  FaShieldAlt
} from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: FaSearch,
      title: 'Property Search',
      description: 'Find your perfect property with our extensive database and personalized search services.',
      featured: true
    },
    {
      id: 2,
      icon: FaChartLine,
      title: 'Market Analysis',
      description: 'Get detailed market insights and property valuations from our expert analysts.',
      featured: true
    },
    {
      id: 3,
      icon: FaHandshake,
      title: 'Negotiation',
      description: 'Expert negotiation services to secure the best deals for your property transactions.',
    },
    {
      id: 4,
      icon: FaFileContract,
      title: 'Legal Support',
      description: 'Comprehensive legal assistance for all your property-related documentation needs.',
    },
    {
      id: 5,
      icon: FaPaintBrush,
      title: 'Interior Design',
      description: 'Transform your space with our professional interior design consultation services.',
    },
    {
      id: 6,
      icon: FaTools,
      title: 'Property Management',
      description: 'Complete property management solutions for landlords and property investors.',
    },
    {
      id: 7,
      icon: FaGlobe,
      title: 'Overseas Support',
      description: 'Specialized services for international clients investing in Pakistani real estate.',
    },
    {
      id: 8,
      icon: FaPlane,
      title: 'Investment Consultancy',
      description: 'Strategic investment advice for maximizing returns on your property portfolio.',
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-dark-900 mb-6 font-playfair">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive property solutions tailored to your needs. From buying and selling 
            to investment consultancy and overseas support.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className={`card card-hover relative ${service.featured ? 'ring-2 ring-primary-400' : ''}`}
              variants={itemVariants}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
            >
              {service.featured && (
                <div className="absolute -top-3 -right-3 bg-primary-400 text-dark-900 px-3 py-1 rounded-full text-sm font-bold">
                  Featured
                </div>
              )}
              
              <motion.div
                className="w-16 h-16 bg-primary-400 rounded-xl flex items-center justify-center mb-6"
                whileHover={{ 
                  rotate: 360,
                  scale: 1.1,
                  transition: { duration: 0.6 }
                }}
              >
                <service.icon className="text-dark-900 text-2xl" />
              </motion.div>
              
              <h3 className="text-xl font-bold text-dark-900 mb-4 font-playfair">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Services Highlight */}
        <motion.div
          className="mt-20 bg-luxury rounded-2xl p-8 lg:p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl lg:text-4xl font-bold text-white mb-8 font-playfair">
            Why Choose Property Consultants?
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-400 mb-2">500+</div>
              <div className="text-gray-300">Properties Sold</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-400 mb-2">1000+</div>
              <div className="text-gray-300">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-400 mb-2">15+</div>
              <div className="text-gray-300">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-400 mb-2">24/7</div>
              <div className="text-gray-300">AI Support</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services; 