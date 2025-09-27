'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FaCalendarAlt, 
  FaUser, 
  FaTag, 
  FaSearch,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const blogPosts = [
    {
      id: 1,
      title: 'Lahore Real Estate Market Trends 2024',
      excerpt: 'An in-depth analysis of the current property market trends in Lahore, including price movements, popular areas, and investment opportunities.',
      content: 'The Lahore real estate market has shown remarkable resilience in 2024, with several key trends emerging...',
      author: 'Ahmed Khan',
      date: '2024-01-15',
      category: 'market-analysis',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      readTime: '5 min read',
      featured: true
    },
    {
      id: 2,
      title: 'Investment Opportunities in DHA Phase 5',
      excerpt: 'Discover why DHA Phase 5 is becoming the hottest investment destination in Lahore with detailed analysis of growth potential.',
      content: 'DHA Phase 5 has emerged as one of the most promising investment destinations in Lahore...',
      author: 'Sarah Ahmed',
      date: '2024-01-12',
      category: 'investment',
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      readTime: '4 min read',
      featured: false
    },
    {
      id: 3,
      title: 'Guide for Overseas Pakistanis Investing in Real Estate',
      excerpt: 'Complete guide for NRIs and overseas Pakistanis looking to invest in Pakistani real estate market.',
      content: 'Investing in Pakistani real estate from abroad requires careful planning and understanding of local regulations...',
      author: 'Muhammad Ali',
      date: '2024-01-10',
      category: 'overseas-investment',
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      readTime: '7 min read',
      featured: true
    },
    {
      id: 4,
      title: 'Property Legal Documentation Checklist',
      excerpt: 'Essential legal documents you need when buying or selling property in Pakistan.',
      content: 'Proper documentation is crucial when dealing with real estate transactions in Pakistan...',
      author: 'Fatima Sheikh',
      date: '2024-01-08',
      category: 'legal',
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      readTime: '6 min read',
      featured: false
    },
    {
      id: 5,
      title: 'Bahria Town vs DHA: Which is Better for Investment?',
      excerpt: 'Comparative analysis of two major housing societies in Lahore for potential investors.',
      content: 'Both Bahria Town and DHA offer unique advantages for property investors...',
      author: 'Ahmed Khan',
      date: '2024-01-05',
      category: 'investment',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      readTime: '8 min read',
      featured: false
    },
    {
      id: 6,
      title: 'Property Tax and Registration Process in Punjab',
      excerpt: 'Step-by-step guide to property tax calculation and registration process in Punjab.',
      content: 'Understanding property taxes and registration requirements is essential for all property owners...',
      author: 'Fatima Sheikh',
      date: '2024-01-03',
      category: 'legal',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      readTime: '5 min read',
      featured: false
    }
  ]

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'market-analysis', label: 'Market Analysis' },
    { value: 'investment', label: 'Investment' },
    { value: 'overseas-investment', label: 'Overseas Investment' },
    { value: 'legal', label: 'Legal' }
  ]

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const featuredPosts = blogPosts.filter(post => post.featured)
  const recentPosts = blogPosts.slice(0, 3)

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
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
              Blog & News
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Stay updated with the latest real estate trends, market insights, and investment 
              opportunities in Lahore and beyond.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-gray-50 border-b">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="form-select w-auto"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>{category.label}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <div className="container-custom py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Featured Posts */}
            {featuredPosts.length > 0 && (
              <section className="mb-12">
                <h2 className="text-3xl font-bold text-dark-900 mb-8 font-playfair">
                  Featured Articles
                </h2>
                <div className="space-y-8">
                  {featuredPosts.map((post, index) => (
                    <motion.article
                      key={post.id}
                      className="card overflow-hidden"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -5 }}
                    >
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="relative">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-48 object-cover rounded-lg"
                          />
                          <div className="absolute top-4 left-4 bg-primary-400 text-dark-900 px-3 py-1 rounded-full text-sm font-bold">
                            Featured
                          </div>
                        </div>
                        <div className="flex flex-col justify-between">
                          <div>
                            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                              <div className="flex items-center">
                                <FaCalendarAlt className="mr-1" />
                                {formatDate(post.date)}
                              </div>
                              <div className="flex items-center">
                                <FaUser className="mr-1" />
                                {post.author}
                              </div>
                              <div className="flex items-center">
                                <FaTag className="mr-1" />
                                {categories.find(cat => cat.value === post.category)?.label}
                              </div>
                            </div>
                            <h3 className="text-2xl font-bold text-dark-900 mb-3 font-playfair">
                              {post.title}
                            </h3>
                            <p className="text-gray-600 mb-4 leading-relaxed">
                              {post.excerpt}
                            </p>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500">{post.readTime}</span>
                            <button className="btn btn-primary flex items-center">
                              Read More
                              <FaArrowRight className="ml-2" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </section>
            )}

            {/* All Posts */}
            <section>
              <h2 className="text-3xl font-bold text-dark-900 mb-8 font-playfair">
                Latest Articles
              </h2>
              
              {filteredPosts.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl text-gray-300 mb-4">📝</div>
                  <h3 className="text-2xl font-bold text-gray-600 mb-2">No Articles Found</h3>
                  <p className="text-gray-500">Try adjusting your search criteria or category filter.</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-8">
                  {filteredPosts.map((post, index) => (
                    <motion.article
                      key={post.id}
                      className="card overflow-hidden"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -5 }}
                    >
                      <div className="relative">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-48 object-cover"
                        />
                        {post.featured && (
                          <div className="absolute top-4 left-4 bg-primary-400 text-dark-900 px-3 py-1 rounded-full text-sm font-bold">
                            Featured
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center">
                            <FaCalendarAlt className="mr-1" />
                            {formatDate(post.date)}
                          </div>
                          <div className="flex items-center">
                            <FaUser className="mr-1" />
                            {post.author}
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-dark-900 mb-3 font-playfair">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">{post.readTime}</span>
                          <button className="btn btn-primary text-sm">
                            Read More
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-8">
              {/* Recent Posts */}
              <div className="card">
                <h3 className="text-xl font-bold text-dark-900 mb-6 font-playfair">
                  Recent Posts
                </h3>
                <div className="space-y-4">
                  {recentPosts.map((post, index) => (
                    <div key={post.id} className="flex space-x-4">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1">
                        <h4 className="font-bold text-dark-900 text-sm mb-1 line-clamp-2">
                          {post.title}
                        </h4>
                        <div className="flex items-center text-xs text-gray-600">
                          <FaCalendarAlt className="mr-1" />
                          {formatDate(post.date)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div className="card">
                <h3 className="text-xl font-bold text-dark-900 mb-6 font-playfair">
                  Categories
                </h3>
                <div className="space-y-2">
                  {categories.slice(1).map((category) => (
                    <button
                      key={category.value}
                      onClick={() => setSelectedCategory(category.value)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        selectedCategory === category.value
                          ? 'bg-primary-400 text-dark-900'
                          : 'hover:bg-gray-100 text-gray-600'
                      }`}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Newsletter Signup */}
              <div className="card bg-luxury text-white">
                <h3 className="text-xl font-bold mb-4 font-playfair">
                  Stay Updated
                </h3>
                <p className="text-gray-300 mb-6">
                  Subscribe to our newsletter for the latest real estate insights and market updates.
                </p>
                <div className="space-y-4">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-4 py-3 rounded-lg text-dark-900 placeholder-gray-500"
                  />
                  <button className="btn btn-primary w-full">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
