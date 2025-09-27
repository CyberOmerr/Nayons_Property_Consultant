'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  FaSearch, 
  FaMapMarkerAlt, 
  FaBed, 
  FaBath, 
  FaRulerCombined,
  FaFilter,
  FaSort,
  FaEye,
  FaHeart,
  FaShare
} from 'react-icons/fa'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function Properties() {
  const [properties, setProperties] = useState([])
  const [filteredProperties, setFilteredProperties] = useState([])
  const [filters, setFilters] = useState({
    type: 'all',
    priceRange: 'all',
    location: 'all',
    bedrooms: 'all',
    bathrooms: 'all'
  })
  const [sortBy, setSortBy] = useState('newest')
  const [searchTerm, setSearchTerm] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  // Sample property data
  const sampleProperties = [
    {
      id: 1,
      title: 'Luxury Villa in DHA Phase 5',
      location: 'DHA Phase 5, Lahore',
      price: 25000000,
      type: 'villa',
      bedrooms: 5,
      bathrooms: 4,
      area: 4500,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      featured: true,
      status: 'for-sale'
    },
    {
      id: 2,
      title: 'Modern Apartment in Gulberg',
      location: 'Gulberg, Lahore',
      price: 8500000,
      type: 'apartment',
      bedrooms: 3,
      bathrooms: 2,
      area: 1800,
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      featured: false,
      status: 'for-sale'
    },
    {
      id: 3,
      title: 'Commercial Office Space',
      location: 'Johar Town, Lahore',
      price: 15000000,
      type: 'commercial',
      bedrooms: 0,
      bathrooms: 2,
      area: 5000,
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      featured: true,
      status: 'for-sale'
    },
    {
      id: 4,
      title: 'Penthouse in Bahria Town',
      location: 'Bahria Town, Lahore',
      price: 32000000,
      type: 'penthouse',
      bedrooms: 4,
      bathrooms: 3,
      area: 3800,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      featured: false,
      status: 'for-sale'
    },
    {
      id: 5,
      title: 'Townhouse in Model Town',
      location: 'Model Town, Lahore',
      price: 12000000,
      type: 'townhouse',
      bedrooms: 3,
      bathrooms: 2,
      area: 2200,
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      featured: false,
      status: 'for-rent'
    },
    {
      id: 6,
      title: 'Luxury Apartment in Defence',
      location: 'Defence, Lahore',
      price: 18000000,
      type: 'apartment',
      bedrooms: 4,
      bathrooms: 3,
      area: 2800,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      featured: true,
      status: 'for-sale'
    }
  ]

  useEffect(() => {
    setProperties(sampleProperties)
    setFilteredProperties(sampleProperties)
  }, [])

  useEffect(() => {
    let filtered = properties.filter(property => {
      const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           property.location.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesType = filters.type === 'all' || property.type === filters.type
      const matchesLocation = filters.location === 'all' || property.location.includes(filters.location)
      const matchesBedrooms = filters.bedrooms === 'all' || property.bedrooms >= parseInt(filters.bedrooms)
      const matchesBathrooms = filters.bathrooms === 'all' || property.bathrooms >= parseInt(filters.bathrooms)
      
      let matchesPrice = true
      if (filters.priceRange !== 'all') {
        const [min, max] = filters.priceRange.split('-').map(Number)
        if (max) {
          matchesPrice = property.price >= min && property.price <= max
        } else {
          matchesPrice = property.price >= min
        }
      }
      
      return matchesSearch && matchesType && matchesLocation && matchesBedrooms && matchesBathrooms && matchesPrice
    })

    // Sort properties
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'newest':
          return b.id - a.id
        case 'oldest':
          return a.id - b.id
        default:
          return 0
      }
    })

    setFilteredProperties(filtered)
  }, [properties, filters, sortBy, searchTerm])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  const propertyTypes = [
    { value: 'all', label: 'All Types' },
    { value: 'villa', label: 'Villa' },
    { value: 'apartment', label: 'Apartment' },
    { value: 'townhouse', label: 'Townhouse' },
    { value: 'penthouse', label: 'Penthouse' },
    { value: 'commercial', label: 'Commercial' }
  ]

  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: '0-5000000', label: 'Under 50 Lakh' },
    { value: '5000000-10000000', label: '50 Lakh - 1 Crore' },
    { value: '10000000-20000000', label: '1 - 2 Crore' },
    { value: '20000000-50000000', label: '2 - 5 Crore' },
    { value: '50000000', label: 'Above 5 Crore' }
  ]

  const locations = [
    { value: 'all', label: 'All Locations' },
    { value: 'DHA', label: 'DHA' },
    { value: 'Gulberg', label: 'Gulberg' },
    { value: 'Bahria Town', label: 'Bahria Town' },
    { value: 'Model Town', label: 'Model Town' },
    { value: 'Defence', label: 'Defence' },
    { value: 'Johar Town', label: 'Johar Town' }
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
              Properties
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Discover our exclusive collection of premium properties in Lahore. 
              Find your perfect home or investment opportunity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-gray-50 border-b">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search properties..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Filter Toggle */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="btn btn-outline flex items-center gap-2"
              >
                <FaFilter />
                Filters
              </button>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="form-select w-auto"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <motion.div
              className="mt-6 p-6 bg-white rounded-lg shadow-lg"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                  <select
                    value={filters.type}
                    onChange={(e) => setFilters({...filters, type: e.target.value})}
                    className="form-select"
                  >
                    {propertyTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                  <select
                    value={filters.priceRange}
                    onChange={(e) => setFilters({...filters, priceRange: e.target.value})}
                    className="form-select"
                  >
                    {priceRanges.map(range => (
                      <option key={range.value} value={range.value}>{range.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <select
                    value={filters.location}
                    onChange={(e) => setFilters({...filters, location: e.target.value})}
                    className="form-select"
                  >
                    {locations.map(location => (
                      <option key={location.value} value={location.value}>{location.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
                  <select
                    value={filters.bedrooms}
                    onChange={(e) => setFilters({...filters, bedrooms: e.target.value})}
                    className="form-select"
                  >
                    <option value="all">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                    <option value="5">5+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bathrooms</label>
                  <select
                    value={filters.bathrooms}
                    onChange={(e) => setFilters({...filters, bathrooms: e.target.value})}
                    className="form-select"
                  >
                    <option value="all">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Properties Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-dark-900">
              {filteredProperties.length} Properties Found
            </h2>
          </div>

          {filteredProperties.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl text-gray-300 mb-4">🏠</div>
              <h3 className="text-2xl font-bold text-gray-600 mb-2">No Properties Found</h3>
              <p className="text-gray-500">Try adjusting your search criteria or filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map((property, index) => (
                <motion.div
                  key={property.id}
                  className="card property-card overflow-hidden"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="relative">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-64 object-cover"
                    />
                    {property.featured && (
                      <div className="absolute top-4 left-4 bg-primary-400 text-dark-900 px-3 py-1 rounded-full text-sm font-bold">
                        Featured
                      </div>
                    )}
                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                      <button className="w-8 h-8 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                        <FaHeart className="text-gray-600 text-sm" />
                      </button>
                      <button className="w-8 h-8 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                        <FaShare className="text-gray-600 text-sm" />
                      </button>
                    </div>
                    <div className="absolute bottom-4 left-4 bg-white/90 px-3 py-1 rounded-full text-sm font-medium">
                      {property.status === 'for-sale' ? 'For Sale' : 'For Rent'}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-dark-900 mb-2 font-playfair">
                      {property.title}
                    </h3>
                    
                    <div className="flex items-center text-gray-600 mb-4">
                      <FaMapMarkerAlt className="text-sm mr-2" />
                      <span className="text-sm">{property.location}</span>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                      {property.bedrooms > 0 && (
                        <div className="flex items-center">
                          <FaBed className="mr-1" />
                          <span>{property.bedrooms}</span>
                        </div>
                      )}
                      {property.bathrooms > 0 && (
                        <div className="flex items-center">
                          <FaBath className="mr-1" />
                          <span>{property.bathrooms}</span>
                        </div>
                      )}
                      <div className="flex items-center">
                        <FaRulerCombined className="mr-1" />
                        <span>{property.area} sqft</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold text-primary-400">
                        {formatPrice(property.price)}
                      </div>
                      <button className="btn btn-primary">
                        <FaEye className="mr-2" />
                        View Details
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
