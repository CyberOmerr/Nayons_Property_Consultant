'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FaStar, 
  FaQuoteLeft, 
  FaMapMarkerAlt,
  FaUser,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Ahmed Hassan',
      location: 'Dubai, UAE',
      role: 'Business Owner',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 5,
      text: 'Property Consultants made my investment in DHA Phase 5 seamless. Their expertise in the Lahore market and attention to detail exceeded my expectations. I highly recommend their services to any overseas investor.',
      property: 'Villa in DHA Phase 5',
      date: '2024-01-15'
    },
    {
      id: 2,
      name: 'Sarah Khan',
      location: 'London, UK',
      role: 'Investment Manager',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 5,
      text: 'As an NRI, I was hesitant about investing in Pakistani real estate. Property Consultants provided excellent guidance throughout the process, from property selection to legal documentation. Their transparency and professionalism are unmatched.',
      property: 'Apartment in Gulberg',
      date: '2024-01-10'
    },
    {
      id: 3,
      name: 'Muhammad Ali',
      location: 'Lahore, Pakistan',
      role: 'Local Investor',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 5,
      text: 'I have worked with Property Consultants for multiple property transactions. Their market knowledge and negotiation skills have helped me secure excellent deals. They truly understand the local market dynamics.',
      property: 'Commercial Space in Johar Town',
      date: '2024-01-08'
    },
    {
      id: 4,
      name: 'Fatima Sheikh',
      location: 'Toronto, Canada',
      role: 'Software Engineer',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 5,
      text: 'Property Consultants helped me find the perfect home for my family in Bahria Town. Their remote property management services are exceptional, and I feel confident knowing my investment is in good hands.',
      property: 'House in Bahria Town',
      date: '2024-01-05'
    },
    {
      id: 5,
      name: 'Omar Malik',
      location: 'New York, USA',
      role: 'Financial Analyst',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 5,
      text: 'The team at Property Consultants provided invaluable investment advice. Their market analysis helped me make informed decisions, and I have seen excellent returns on my property investments in Lahore.',
      property: 'Multiple Properties',
      date: '2024-01-03'
    },
    {
      id: 6,
      name: 'Ayesha Ahmed',
      location: 'Lahore, Pakistan',
      role: 'Local Buyer',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 5,
      text: 'Property Consultants made buying my first home a wonderful experience. Their guidance through the entire process, from property search to legal documentation, was exceptional. I couldn\'t have asked for better service.',
      property: 'Apartment in Model Town',
      date: '2024-01-01'
    }
  ]

  const stats = [
    { number: '1000+', label: 'Happy Clients' },
    { number: '500+', label: 'Properties Sold' },
    { number: '4.9/5', label: 'Average Rating' },
    { number: '15+', label: 'Years Experience' }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <FaStar
        key={index}
        className={`text-sm ${
          index < rating ? 'text-yellow-400' : 'text-gray-300'
        }`}
      />
    ))
  }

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
              Client Testimonials
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Hear from our satisfied clients who have successfully found their dream properties 
              and made profitable investments with our expert guidance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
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
          </motion.div>
        </div>
      </section>

      {/* Featured Testimonial Carousel */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-dark-900 mb-6 font-playfair">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real stories from real clients who have achieved their property goals with our help.
            </p>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            <motion.div
              className="card overflow-hidden"
              key={currentSlide}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <FaQuoteLeft className="text-primary-400 text-3xl mr-4" />
                    <div className="flex">
                      {renderStars(testimonials[currentSlide].rating)}
                    </div>
                  </div>
                  
                  <blockquote className="text-lg text-gray-700 leading-relaxed mb-6">
                    "{testimonials[currentSlide].text}"
                  </blockquote>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-dark-900 text-lg">
                        {testimonials[currentSlide].name}
                      </h4>
                      <p className="text-gray-600">
                        {testimonials[currentSlide].role}
                      </p>
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <FaMapMarkerAlt className="mr-1" />
                        {testimonials[currentSlide].location}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">
                        {testimonials[currentSlide].property}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(testimonials[currentSlide].date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <img
                    src={testimonials[currentSlide].image}
                    alt={testimonials[currentSlide].name}
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
              </div>
            </motion.div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <FaChevronLeft className="text-gray-600" />
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <FaChevronRight className="text-gray-600" />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-primary-400' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Testimonials Grid */}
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
              More Client Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Read more testimonials from our diverse client base across different locations and property types.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                className="card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-dark-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {renderStars(testimonial.rating)}
                </div>
                
                <blockquote className="text-gray-700 leading-relaxed mb-4">
                  "{testimonial.text}"
                </blockquote>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center">
                    <FaMapMarkerAlt className="mr-1" />
                    {testimonial.location}
                  </div>
                  <span>{testimonial.property}</span>
                </div>
              </motion.div>
            ))}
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
              Ready to Join Our Success Stories?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Let us help you find your perfect property or make a profitable investment. 
              Contact us today for a consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/contact"
                className="btn btn-primary text-lg px-8 py-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started Today
              </motion.a>
              <motion.a
                href="/properties"
                className="btn btn-secondary text-lg px-8 py-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Browse Properties
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
