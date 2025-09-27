import React from 'react';
import { motion } from 'framer-motion';
import { FaHome, FaChevronDown, FaRobot, FaPhone, FaMapMarkerAlt, FaUsers, FaChartLine } from 'react-icons/fa';
import Link from 'next/link';

const Hero = () => {
  const scrollToNext = () => {
    const servicesSection = document.querySelector('#services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen hero-bg flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23FFD700%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>
      
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1
              className="text-5xl lg:text-7xl font-bold text-white mb-6 font-playfair"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Turning Properties into
              <span className="text-gradient block"> Opportunities</span>
            </motion.h1>
            
            <motion.p
              className="text-xl text-gray-300 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Premium real estate consultancy services in Lahore, Pakistan. 
              Expert property solutions for buyers, investors, and overseas clients 
              with AI-powered assistance and personalized support.
            </motion.p>
            
            <motion.div
              className="flex flex-wrap gap-4 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <div className="flex items-center space-x-2 text-primary-400">
                <FaMapMarkerAlt className="text-sm" />
                <span className="text-sm font-medium">Lahore, Pakistan</span>
              </div>
              <div className="flex items-center space-x-2 text-primary-400">
                <FaUsers className="text-sm" />
                <span className="text-sm font-medium">Overseas Clients</span>
              </div>
              <div className="flex items-center space-x-2 text-primary-400">
                <FaChartLine className="text-sm" />
                <span className="text-sm font-medium">Investment Focus</span>
              </div>
            </motion.div>
            
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Link href="/properties">
                <motion.button
                  className="btn btn-primary text-lg px-8 py-4"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Browse Properties
                </motion.button>
              </Link>
              
              <Link href="/contact">
                <motion.button
                  className="btn btn-secondary text-lg px-8 py-4"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get Consultation
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.div
              className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20"
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <motion.div
                className="w-16 h-16 bg-primary-400 rounded-xl flex items-center justify-center mb-6 mx-auto"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <FaHome className="text-dark-900 text-2xl" />
              </motion.div>
              
              <h3 className="text-2xl font-bold text-white text-center mb-4 font-playfair">
                Premium Property Solutions
              </h3>
              
              <p className="text-gray-300 text-center mb-6">
                AI-powered recommendations and expert consultation for your property needs
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-400 mb-1">500+</div>
                  <div className="text-sm text-gray-300">Properties Sold</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-400 mb-1">1000+</div>
                  <div className="text-sm text-gray-300">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-400 mb-1">15+</div>
                  <div className="text-sm text-gray-300">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-400 mb-1">24/7</div>
                  <div className="text-sm text-gray-300">AI Support</div>
                </div>
              </div>
            </motion.div>
            
            {/* Floating Elements */}
            <motion.div
              className="absolute -top-4 -right-4 w-8 h-8 bg-primary-400 rounded-full"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            />
            <motion.div
              className="absolute -bottom-4 -left-4 w-6 h-6 bg-primary-400 rounded-full"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            />
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        onClick={scrollToNext}
      >
        <div className="w-12 h-12 border-2 border-primary-400 rounded-full flex items-center justify-center">
          <FaChevronDown className="text-primary-400" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero; 