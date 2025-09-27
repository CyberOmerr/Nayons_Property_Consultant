'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaChevronDown, 
  FaSearch,
  FaQuestionCircle,
  FaPhone,
  FaEnvelope,
  FaWhatsapp
} from 'react-icons/fa'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState('')
  const [openItems, setOpenItems] = useState({})

  const faqCategories = [
    {
      title: 'General Questions',
      icon: '❓',
      questions: [
        {
          question: 'What services does Property Consultants offer?',
          answer: 'We offer comprehensive real estate services including property search, market analysis, investment consultancy, legal support, property management, interior design, and specialized services for overseas clients. Our team provides end-to-end support from property search to final handover.'
        },
        {
          question: 'How long has Property Consultants been in business?',
          answer: 'Property Consultants has been serving clients in the Lahore real estate market for over 15 years. We have built a strong reputation for integrity, expertise, and exceptional results.'
        },
        {
          question: 'What areas in Lahore do you cover?',
          answer: 'We cover all major areas in Lahore including DHA (all phases), Gulberg, Bahria Town, Model Town, Defence, Johar Town, and other prime locations. Our extensive network allows us to serve clients across the entire city.'
        },
        {
          question: 'Do you provide services for overseas clients?',
          answer: 'Yes, we specialize in serving overseas Pakistanis and international investors. We offer remote property management, legal compliance guidance for NRIs, investment documentation, and currency exchange guidance.'
        }
      ]
    },
    {
      title: 'Property Search & Buying',
      icon: '🏠',
      questions: [
        {
          question: 'How long does the property search process take?',
          answer: 'Typically, we can find suitable properties within 1-2 weeks, depending on your specific requirements and market availability. For unique or high-end properties, it may take 2-4 weeks to find the perfect match.'
        },
        {
          question: 'What information do I need to provide for property search?',
          answer: 'We need your budget range, preferred location, property type (house, apartment, commercial), number of bedrooms/bathrooms, and any specific requirements. The more details you provide, the better we can match properties to your needs.'
        },
        {
          question: 'Do you help with property negotiations?',
          answer: 'Yes, our expert negotiators work on your behalf to secure the best possible deal. We have extensive experience in price optimization and contract terms review to ensure you get maximum value.'
        },
        {
          question: 'What is included in your property buying service?',
          answer: 'Our buying service includes property search, viewing arrangements, market analysis, negotiation, legal documentation support, title verification, and assistance with registration and transfer processes.'
        }
      ]
    },
    {
      title: 'Investment & Market Analysis',
      icon: '📈',
      questions: [
        {
          question: 'Do you provide investment consultancy services?',
          answer: 'Yes, we offer comprehensive investment consultancy including portfolio analysis, risk assessment, ROI optimization, and exit strategy planning. Our experts help you make informed investment decisions.'
        },
        {
          question: 'How do you determine property values?',
          answer: 'We use multiple factors including location, property condition, market trends, comparable sales, development potential, and current market conditions to provide accurate property valuations.'
        },
        {
          question: 'What are the best areas for investment in Lahore?',
          answer: 'Currently, DHA Phase 5, Bahria Town, and Gulberg are showing strong investment potential. However, the best area depends on your investment goals, budget, and timeline. We provide personalized recommendations based on your specific needs.'
        },
        {
          question: 'Do you provide market trend reports?',
          answer: 'Yes, we provide detailed market analysis reports including price trends, demand patterns, upcoming developments, and investment opportunities. These reports help you make informed decisions.'
        }
      ]
    },
    {
      title: 'Legal & Documentation',
      icon: '📋',
      questions: [
        {
          question: 'What legal documents are required for property purchase?',
          answer: 'Essential documents include title deed, property tax receipts, utility bills, NOC from relevant authorities, and completion certificate. We guide you through all required documentation and ensure everything is in order.'
        },
        {
          question: 'Do you help with property registration?',
          answer: 'Yes, we provide complete assistance with property registration including document preparation, submission, and follow-up with relevant authorities to ensure smooth registration process.'
        },
        {
          question: 'What is the property tax process in Punjab?',
          answer: 'Property tax in Punjab is calculated based on property value and location. We help you understand the tax calculation, payment process, and ensure compliance with all tax requirements.'
        },
        {
          question: 'Do you verify property titles?',
          answer: 'Yes, we conduct thorough title verification including checking ownership history, encumbrances, and legal status. This ensures you have clear and marketable title to the property.'
        }
      ]
    },
    {
      title: 'Fees & Payment',
      icon: '💰',
      questions: [
        {
          question: 'What are your service fees?',
          answer: 'Our fees vary depending on the service and property value. Initial consultations are free. We only charge fees upon successful property transactions or specific services rendered. Contact us for detailed fee structure.'
        },
        {
          question: 'When do I need to pay your fees?',
          answer: 'Fees are typically paid upon successful completion of services. For property transactions, fees are usually paid at the time of deal closure. We provide clear fee structure upfront with no hidden charges.'
        },
        {
          question: 'Do you accept payment in foreign currency?',
          answer: 'Yes, we can accommodate payments in various currencies for overseas clients. We provide guidance on currency exchange and ensure compliance with all regulatory requirements.'
        },
        {
          question: 'Are there any hidden charges?',
          answer: 'No, we believe in transparency. All fees are clearly communicated upfront with no hidden charges. We provide detailed breakdown of all costs before starting any service.'
        }
      ]
    }
  ]

  const toggleItem = (categoryIndex, questionIndex) => {
    const key = `${categoryIndex}-${questionIndex}`
    setOpenItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const filteredCategories = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(q => 
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0)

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
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Find answers to common questions about our services, processes, and the real estate 
              market in Lahore.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-8 bg-gray-50 border-b">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search FAQs..."
                className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-transparent text-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="section-padding">
        <div className="container-custom">
          {filteredCategories.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl text-gray-300 mb-4">❓</div>
              <h3 className="text-2xl font-bold text-gray-600 mb-2">No Questions Found</h3>
              <p className="text-gray-500">Try adjusting your search terms or contact us directly.</p>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto space-y-12">
              {filteredCategories.map((category, categoryIndex) => (
                <motion.div
                  key={categoryIndex}
                  className="card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center mb-8">
                    <span className="text-3xl mr-4">{category.icon}</span>
                    <h2 className="text-2xl font-bold text-dark-900 font-playfair">
                      {category.title}
                    </h2>
                  </div>
                  
                  <div className="space-y-4">
                    {category.questions.map((item, questionIndex) => (
                      <div
                        key={questionIndex}
                        className="border border-gray-200 rounded-lg overflow-hidden"
                      >
                        <button
                          onClick={() => toggleItem(categoryIndex, questionIndex)}
                          className="w-full px-6 py-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
                        >
                          <span className="font-medium text-dark-900 pr-4">
                            {item.question}
                          </span>
                          <motion.div
                            animate={{ rotate: openItems[`${categoryIndex}-${questionIndex}`] ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <FaChevronDown className="text-gray-500 flex-shrink-0" />
                          </motion.div>
                        </button>
                        
                        <AnimatePresence>
                          {openItems[`${categoryIndex}-${questionIndex}`] && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="px-6 py-4 bg-white border-t border-gray-200">
                                <p className="text-gray-600 leading-relaxed">
                                  {item.answer}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="max-w-3xl mx-auto">
              <div className="w-16 h-16 bg-primary-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaQuestionCircle className="text-dark-900 text-2xl" />
              </div>
              
              <h2 className="text-3xl font-bold text-dark-900 mb-6 font-playfair">
                Still Have Questions?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Can't find the answer you're looking for? Our expert team is here to help. 
                Contact us directly for personalized assistance.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6">
                <a
                  href="tel:+923001234567"
                  className="card text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-primary-400 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <FaPhone className="text-dark-900 text-xl" />
                  </div>
                  <h3 className="font-bold text-dark-900 mb-2">Call Us</h3>
                  <p className="text-gray-600 text-sm">+92 300 123 4567</p>
                </a>
                
                <a
                  href="mailto:info@propertyconsultants.pk"
                  className="card text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-primary-400 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <FaEnvelope className="text-dark-900 text-xl" />
                  </div>
                  <h3 className="font-bold text-dark-900 mb-2">Email Us</h3>
                  <p className="text-gray-600 text-sm">info@propertyconsultants.pk</p>
                </a>
                
                <a
                  href="https://wa.me/923001234567"
                  className="card text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <FaWhatsapp className="text-white text-xl" />
                  </div>
                  <h3 className="font-bold text-dark-900 mb-2">WhatsApp</h3>
                  <p className="text-gray-600 text-sm">Chat with us</p>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
