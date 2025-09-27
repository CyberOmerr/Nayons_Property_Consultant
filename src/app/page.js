'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Hero from '../components/Hero'
import Services from '../components/Services'
import PropertyListings from '../components/PropertyListings'
import About from '../components/About'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import LoadingScreen from '../components/LoadingScreen'
import Chatbot from '../components/Chatbot'
import VoiceAssistant from '../components/VoiceAssistant'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    // Scroll progress indicator
    const handleScroll = () => {
      const scrollTop = window.pageYOffset
      const docHeight = document.body.offsetHeight - window.innerHeight
      const scrollPercent = (scrollTop / docHeight) * 100
      setScrollProgress(scrollPercent)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-primary-400 to-primary-600 z-50 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />
      
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Hero />
          <About />
          <Services />
          <PropertyListings />
          <Testimonials />
          <Contact />
        </motion.div>
      </AnimatePresence>

      {/* AI Assistant Components */}
      <Chatbot />
      <VoiceAssistant />
    </div>
  )
}
