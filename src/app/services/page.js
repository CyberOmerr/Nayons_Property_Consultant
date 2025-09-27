'use client'

import { motion } from 'framer-motion'
import { 
  FaSearch, 
  FaChartLine, 
  FaHandshake, 
  FaFileContract,
  FaPaintBrush,
  FaTools,
  FaGlobe,
  FaPlane,
  FaCheckCircle,
  FaPhone,
  FaEnvelope
} from 'react-icons/fa'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function Services() {
  const services = [
    {
      icon: FaSearch,
      title: 'Property Search',
      description: 'Find your perfect property with our extensive database and personalized search services.',
      features: [
        'Advanced search filters',
        'AI-powered recommendations',
        'Personalized property alerts',
        'Virtual property tours'
      ],
      featured: true
    },
    {
      icon: FaChartLine,
      title: 'Market Analysis',
      description: 'Get detailed market insights and property valuations from our expert analysts.',
      features: [
        'Comprehensive market reports',
        'Property valuation services',
        'Investment opportunity analysis',
        'Market trend predictions'
      ],
      featured: true
    },
    {
      icon: FaHandshake,
      title: 'Negotiation',
      description: 'Expert negotiation services to secure the best deals for your property transactions.',
      features: [
        'Professional negotiation',
        'Price optimization',
        'Contract terms review',
        'Deal closure support'
      ]
    },
    {
      icon: FaFileContract,
      title: 'Legal Support',
      description: 'Comprehensive legal assistance for all your property-related documentation needs.',
      features: [
        'Document verification',
        'Legal compliance check',
        'Title deed assistance',
        'Registration support'
      ]
    },
    {
      icon: FaPaintBrush,
      title: 'Interior Design',
      description: 'Transform your space with our professional interior design consultation services.',
      features: [
        '3D design visualization',
        'Material selection guidance',
        'Budget planning',
        'Project management'
      ]
    },
    {
      icon: FaTools,
      title: 'Property Management',
      description: 'Complete property management solutions for landlords and property investors.',
      features: [
        'Tenant screening',
        'Rent collection',
        'Maintenance coordination',
        'Financial reporting'
      ]
    },
    {
      icon: FaGlobe,
      title: 'Overseas Support',
      description: 'Specialized services for international clients investing in Pakistani real estate.',
      features: [
        'Remote property management',
        'Currency exchange guidance',
        'Legal compliance for NRIs',
        'Investment documentation'
      ]
    },
    {
      icon: FaPlane,
      title: 'Investment Consultancy',
      description: 'Strategic investment advice for maximizing returns on your property portfolio.',
      features: [
        'Portfolio analysis',
        'Risk assessment',
        'ROI optimization',
        'Exit strategy planning'
      ]
    }
  ]

  const process = [
    {
      step: '01',
      title: 'Initial Consultation',
      description: 'We discuss your requirements, budget, and investment goals to understand your needs.'
    },
    {
      step: '02',
      title: 'Property Search',
      description: 'Our team searches for properties that match your criteria using our extensive database.'
    },
    {
      step: '03',
      title: 'Property Viewing',
      description: 'We arrange property viewings and provide detailed analysis of each option.'
    },
    {
      step: '04',
      title: 'Negotiation & Deal',
      description: 'We handle negotiations and ensure you get the best possible deal on your property.'
    },
    {
      step: '05',
      title: 'Legal Process',
      description: 'We guide you through all legal procedures and documentation requirements.'
    },
    {
      step: '06',
      title: 'Handover',
      description: 'We ensure smooth property handover and provide ongoing support for your investment.'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-24 bg-luxury">
        <div className="container-custom">
          <motion.div
            className="text-center text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 font-playfair">
              Our Services
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Comprehensive property solutions tailored to your needs. From buying and selling 
              to investment consultancy and overseas support.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className={`card card-hover relative ${service.featured ? 'ring-2 ring-primary-400' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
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
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <FaCheckCircle className="text-primary-400 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-dark-900 mb-6 font-playfair">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic approach to ensure you find the perfect property and complete 
              your transaction smoothly.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="card text-center">
                  <div className="w-16 h-16 bg-primary-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-dark-900 font-bold text-xl">{step.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-dark-900 mb-4 font-playfair">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary-400 transform -translate-y-1/2" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-dark-900 mb-6 font-playfair">
                Why Choose Property Consultants?
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                With over 15 years of experience in the Lahore real estate market, we have 
                built a reputation for excellence, integrity, and results. Our team of expert 
                consultants is dedicated to providing personalized service and exceptional 
                results for our clients.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-primary-400 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <FaCheckCircle className="text-dark-900 text-sm" />
                  </div>
                  <div>
                    <h3 className="font-bold text-dark-900 mb-2">Expert Local Knowledge</h3>
                    <p className="text-gray-600">Deep understanding of Lahore's property market and neighborhoods.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-primary-400 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <FaCheckCircle className="text-dark-900 text-sm" />
                  </div>
                  <div>
                    <h3 className="font-bold text-dark-900 mb-2">Overseas Client Specialists</h3>
                    <p className="text-gray-600">Specialized support for international clients and NRIs.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-primary-400 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <FaCheckCircle className="text-dark-900 text-sm" />
                  </div>
                  <div>
                    <h3 className="font-bold text-dark-900 mb-2">End-to-End Support</h3>
                    <p className="text-gray-600">Complete assistance from property search to final handover.</p>
                  </div>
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
                alt="Our Services"
                className="rounded-2xl shadow-luxury"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-luxury">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6 font-playfair">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss your property needs and how we can help you achieve your goals. 
              Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/contact"
                className="btn btn-primary text-lg px-8 py-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaEnvelope className="inline mr-2" />
                Get Free Consultation
              </motion.a>
              <motion.a
                href="tel:+923001234567"
                className="btn btn-secondary text-lg px-8 py-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaPhone className="inline mr-2" />
                Call Now
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
