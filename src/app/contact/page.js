'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock,
  FaWhatsapp,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaPaperPlane
} from 'react-icons/fa'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      alert('Thank you for your message! We will get back to you soon.')
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      })
    }, 2000)
  }

  const contactInfo = [
    {
      icon: FaPhone,
      title: 'Phone',
      details: ['+92 300 123 4567', '+92 42 123 4567'],
      action: 'tel:+923001234567'
    },
    {
      icon: FaEnvelope,
      title: 'Email',
      details: ['info@propertyconsultants.pk', 'support@propertyconsultants.pk'],
      action: 'mailto:info@propertyconsultants.pk'
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Office Address',
      details: ['123 Business Avenue, Suite 100', 'Lahore, Punjab 54000', 'Pakistan'],
      action: 'https://maps.google.com'
    },
    {
      icon: FaClock,
      title: 'Business Hours',
      details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 4:00 PM', 'Sunday: Closed'],
      action: null
    }
  ]

  const services = [
    'Property Search',
    'Market Analysis',
    'Investment Consultancy',
    'Legal Support',
    'Property Management',
    'Overseas Support',
    'Other'
  ]

  const socialLinks = [
    { icon: FaFacebook, url: '#', label: 'Facebook' },
    { icon: FaTwitter, url: '#', label: 'Twitter' },
    { icon: FaInstagram, url: '#', label: 'Instagram' },
    { icon: FaLinkedin, url: '#', label: 'LinkedIn' },
    { icon: FaWhatsapp, url: 'https://wa.me/923001234567', label: 'WhatsApp' }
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
              Contact Us
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Ready to find your perfect property? Get in touch with our expert team 
              for personalized consultation and support.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                className="card text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="w-16 h-16 bg-primary-400 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <info.icon className="text-dark-900 text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-dark-900 mb-4 font-playfair">
                  {info.title}
                </h3>
                <div className="space-y-1">
                  {info.details.map((detail, detailIndex) => (
                    <p key={detailIndex} className="text-gray-600 text-sm">
                      {detail}
                    </p>
                  ))}
                </div>
                {info.action && (
                  <a
                    href={info.action}
                    className="inline-block mt-4 text-primary-400 hover:text-primary-500 font-medium transition-colors"
                  >
                    {info.title === 'Phone' ? 'Call Now' : 
                     info.title === 'Email' ? 'Send Email' : 
                     info.title === 'Office Address' ? 'Get Directions' : ''}
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-dark-900 mb-6 font-playfair">
                Send us a Message
              </h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="form-input"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="form-input"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="+92 300 123 4567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Service Interested In
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="form-select"
                    >
                      <option value="">Select a service</option>
                      {services.map(service => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="form-textarea"
                    placeholder="Tell us about your property needs..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary w-full text-lg py-4 flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <div className="spinner mr-2" />
                  ) : (
                    <FaPaperPlane className="mr-2" />
                  )}
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </motion.div>

            {/* Map and Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-dark-900 mb-6 font-playfair">
                Visit Our Office
              </h2>
              
              {/* Map Placeholder */}
              <div className="bg-gray-200 rounded-lg h-64 mb-8 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <FaMapMarkerAlt className="text-4xl mb-2 mx-auto" />
                  <p>Interactive Map</p>
                  <p className="text-sm">123 Business Avenue, Lahore</p>
                </div>
              </div>

              {/* Quick Contact Options */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-dark-900 mb-4">
                  Quick Contact Options
                </h3>
                
                <a
                  href="https://wa.me/923001234567"
                  className="flex items-center p-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  <FaWhatsapp className="text-2xl mr-4" />
                  <div>
                    <div className="font-bold">WhatsApp</div>
                    <div className="text-sm opacity-90">Chat with us instantly</div>
                  </div>
                </a>

                <a
                  href="tel:+923001234567"
                  className="flex items-center p-4 bg-primary-400 text-dark-900 rounded-lg hover:bg-primary-500 transition-colors"
                >
                  <FaPhone className="text-2xl mr-4" />
                  <div>
                    <div className="font-bold">Call Now</div>
                    <div className="text-sm opacity-90">+92 300 123 4567</div>
                  </div>
                </a>

                <a
                  href="mailto:info@propertyconsultants.pk"
                  className="flex items-center p-4 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
                >
                  <FaEnvelope className="text-2xl mr-4" />
                  <div>
                    <div className="font-bold">Email Us</div>
                    <div className="text-sm opacity-90">info@propertyconsultants.pk</div>
                  </div>
                </a>
              </div>

              {/* Social Media */}
              <div className="mt-8">
                <h3 className="text-xl font-bold text-dark-900 mb-4">
                  Follow Us
                </h3>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-primary-400 hover:text-dark-900 transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon className="text-xl" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-dark-900 mb-6 font-playfair">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quick answers to common questions about our services and process.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-bold text-dark-900 mb-2">
                  How long does the property search process take?
                </h3>
                <p className="text-gray-600">
                  Typically, we can find suitable properties within 1-2 weeks, depending on your specific requirements and market availability.
                </p>
              </div>
              
              <div className="card">
                <h3 className="text-lg font-bold text-dark-900 mb-2">
                  Do you provide services for overseas clients?
                </h3>
                <p className="text-gray-600">
                  Yes, we specialize in serving overseas Pakistanis and international investors with remote property management and consultation services.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-bold text-dark-900 mb-2">
                  What areas do you cover in Lahore?
                </h3>
                <p className="text-gray-600">
                  We cover all major areas including DHA, Gulberg, Bahria Town, Model Town, Defence, and Johar Town.
                </p>
              </div>
              
              <div className="card">
                <h3 className="text-lg font-bold text-dark-900 mb-2">
                  Is there a consultation fee?
                </h3>
                <p className="text-gray-600">
                  Initial consultations are free. We only charge fees upon successful property transactions or specific services rendered.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
