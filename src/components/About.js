import React from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaAward, FaHandshake, FaGlobe, FaMapMarkerAlt } from 'react-icons/fa';

const About = () => {
  const stats = [
    { number: '500+', label: 'Properties Sold' },
    { number: '1000+', label: 'Happy Clients' },
    { number: '15+', label: 'Years Experience' },
    { number: '50+', label: 'Expert Consultants' }
  ]

  const values = [
    {
      icon: FaHandshake,
      title: 'Trust & Integrity',
      description: 'We build lasting relationships through transparency and honest communication.'
    },
    {
      icon: FaAward,
      title: 'Excellence',
      description: 'Committed to delivering exceptional service and exceeding client expectations.'
    },
    {
      icon: FaUsers,
      title: 'Client Focus',
      description: 'Your success is our priority. We tailor solutions to meet your unique needs.'
    },
    {
      icon: FaGlobe,
      title: 'Global Reach',
      description: 'Serving clients worldwide with specialized support for overseas investors.'
    }
  ]

  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-dark-900 mb-6 font-playfair">
              About Property Consultants
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Property Consultants, we believe that every property represents an opportunity. 
              Our mission is to provide exceptional real estate services that help our clients 
              make informed decisions and achieve their property goals.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              With over 15 years of experience in the Lahore real estate market, we have built 
              a reputation for integrity, expertise, and results. We serve a diverse clientele 
              including local buyers, international investors, and overseas Pakistanis looking 
              to invest in their homeland.
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary-400 rounded-lg flex items-center justify-center">
                <FaMapMarkerAlt className="text-dark-900 text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-dark-900">Based in Lahore, Pakistan</h3>
                <p className="text-gray-600">Serving clients worldwide</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Our Office"
              className="rounded-2xl shadow-luxury"
            />
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl lg:text-5xl font-bold text-primary-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-900 mb-6 font-playfair">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do and shape our commitment to excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-primary-400 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="text-dark-900 text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-dark-900 mb-4 font-playfair">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;