'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaSearch, 
  FaFilter, 
  FaMapMarkerAlt, 
  FaBed, 
  FaBath, 
  FaCar, 
  FaHeart, 
  FaShare, 
  FaEye 
} from 'react-icons/fa';
import Link from 'next/link';

const PropertyListings = () => {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);

  // Mock property data for Lahore
  const mockProperties = [
    {
      id: 1,
      title: "Luxury Villa in DHA Phase 5",
      price: 25000000,
      location: "DHA Phase 5, Lahore",
      type: "villa",
      bedrooms: 5,
      bathrooms: 4,
      parking: 2,
      area: 4500,
      areaUnit: "sqft",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Stunning luxury villa with modern amenities, swimming pool, and beautiful garden.",
      features: ["Swimming Pool", "Garden", "Security", "Modern Kitchen"],
      verified: true,
      featured: true
    },
    {
      id: 2,
      title: "Modern Apartment in Gulberg",
      price: 8500000,
      location: "Gulberg, Lahore",
      type: "apartment",
      bedrooms: 3,
      bathrooms: 2,
      parking: 1,
      area: 1800,
      areaUnit: "sqft",
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Contemporary apartment with city views and premium finishes.",
      features: ["City View", "Gym", "Parking", "24/7 Security"],
      verified: true,
      featured: false
    },
    {
      id: 3,
      title: "Commercial Office Space",
      price: 15000000,
      location: "Johar Town, Lahore",
      type: "commercial",
      bedrooms: 0,
      bathrooms: 2,
      parking: 5,
      area: 5000,
      areaUnit: "sqft",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Modern office space in prime commercial location.",
      features: ["Parking", "Security", "Modern Design", "Prime Location"],
      verified: true,
      featured: true
    },
    {
      id: 4,
      title: "Penthouse in Bahria Town",
      price: 32000000,
      location: "Bahria Town, Lahore",
      type: "penthouse",
      bedrooms: 4,
      bathrooms: 3,
      parking: 2,
      area: 3800,
      areaUnit: "sqft",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Ultimate luxury penthouse with panoramic city views and premium amenities.",
      features: ["Panoramic View", "Private Pool", "Gym", "Concierge"],
      verified: true,
      featured: false
    },
    {
      id: 5,
      title: "Townhouse in Model Town",
      price: 12000000,
      location: "Model Town, Lahore",
      type: "townhouse",
      bedrooms: 3,
      bathrooms: 2,
      parking: 1,
      area: 2200,
      areaUnit: "sqft",
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Beautiful family home with garden and modern amenities.",
      features: ["Garden", "Modern Kitchen", "Security", "Parking"],
      verified: true,
      featured: false
    },
    {
      id: 6,
      title: "Luxury Apartment in Defence",
      price: 18000000,
      location: "Defence, Lahore",
      type: "apartment",
      bedrooms: 4,
      bathrooms: 3,
      parking: 2,
      area: 2800,
      areaUnit: "sqft",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Spacious luxury apartment with premium finishes and amenities.",
      features: ["Premium Finishes", "Gym", "Security", "Parking"],
      verified: true,
      featured: true
    }
  ];

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setProperties(mockProperties);
      setFilteredProperties(mockProperties);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    filterProperties();
  }, [searchTerm, selectedType, selectedLocation, priceRange, properties]);

  const filterProperties = () => {
    let filtered = properties.filter(property => {
      const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           property.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = selectedType === 'all' || property.type === selectedType;
      const matchesLocation = selectedLocation === 'all' || property.location.includes(selectedLocation);
      const matchesPrice = property.price >= priceRange[0] * 1000000 && property.price <= priceRange[1] * 1000000;
      
      return matchesSearch && matchesType && matchesLocation && matchesPrice;
    });
    
    setFilteredProperties(filtered);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const propertyTypes = [
    { value: 'all', label: 'All Types' },
    { value: 'villa', label: 'Villa' },
    { value: 'apartment', label: 'Apartment' },
    { value: 'townhouse', label: 'Townhouse' },
    { value: 'penthouse', label: 'Penthouse' },
    { value: 'commercial', label: 'Commercial' }
  ];
  
  const locations = [
    { value: 'all', label: 'All Locations' },
    { value: 'DHA', label: 'DHA' },
    { value: 'Gulberg', label: 'Gulberg' },
    { value: 'Bahria Town', label: 'Bahria Town' },
    { value: 'Model Town', label: 'Model Town' },
    { value: 'Defence', label: 'Defence' },
    { value: 'Johar Town', label: 'Johar Town' }
  ];

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-dark-900 mb-6 font-playfair">
            Featured Properties
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our exclusive collection of premium properties in Lahore
          </p>
        </motion.div>

        {/* Search and Filter Bar */}
        <motion.div
          className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="relative flex-1 max-w-md">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search properties..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-transparent"
            />
          </div>
          
          <button
            className="btn btn-outline flex items-center gap-2"
            onClick={() => setShowFilters(!showFilters)}
          >
            <FaFilter />
            Filters
          </button>
        </motion.div>

        {/* Advanced Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              className="mb-8 p-6 bg-white rounded-lg shadow-lg"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="form-select"
                  >
                    {propertyTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="form-select"
                  >
                    {locations.map(location => (
                      <option key={location.value} value={location.value}>{location.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="range"
                      min="0"
                      max="50"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="flex-1"
                    />
                    <span className="text-sm text-gray-600">PKR {priceRange[0]}M - {priceRange[1]}M</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Count */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-gray-600">{filteredProperties.length} properties found</p>
        </motion.div>

        {/* Properties Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="spinner mx-auto mb-4" />
            <p className="text-gray-600">Loading properties...</p>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <AnimatePresence>
              {filteredProperties.map((property, index) => (
                <motion.div
                  key={property.id}
                  className={`card property-card overflow-hidden relative ${property.featured ? 'ring-2 ring-primary-400' : ''}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  {property.featured && (
                    <div className="absolute top-4 left-4 bg-primary-400 text-dark-900 px-3 py-1 rounded-full text-sm font-bold z-10">
                      Featured
                    </div>
                  )}
                  
                  <div className="relative">
                    <img src={property.image} alt={property.title} className="w-full h-64 object-cover" />
                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                      <button className="w-8 h-8 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                        <FaHeart className="text-gray-600 text-sm" />
                      </button>
                      <button className="w-8 h-8 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                        <FaShare className="text-gray-600 text-sm" />
                      </button>
                      <button className="w-8 h-8 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                        <FaEye className="text-gray-600 text-sm" />
                      </button>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-dark-900 font-playfair">
                        {property.title}
                      </h3>
                      <div className="text-2xl font-bold text-primary-400">
                        {formatPrice(property.price)}
                      </div>
                    </div>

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
                        <FaCar className="mr-1" />
                        <span>{property.parking}</span>
                      </div>
                      <div className="flex items-center">
                        <span>{property.area} {property.areaUnit}</span>
                      </div>
                    </div>

                    <p className="text-gray-600 leading-relaxed mb-4">
                      {property.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {property.features.slice(0, 3).map((feature, featureIndex) => (
                        <span key={featureIndex} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                          {feature}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <Link href={`/properties/${property.id}`}>
                        <button className="btn btn-primary">
                          <FaEye className="mr-2" />
                          View Details
                        </button>
                      </Link>
                      {property.verified && (
                        <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                          Verified
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {!loading && filteredProperties.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="text-6xl text-gray-300 mb-4">🏠</div>
            <h3 className="text-2xl font-bold text-gray-600 mb-2">No Properties Found</h3>
            <p className="text-gray-500 mb-4">Try adjusting your search criteria or filters.</p>
            <button 
              className="btn btn-primary"
              onClick={() => {
                setSearchTerm('');
                setSelectedType('all');
                setSelectedLocation('all');
                setPriceRange([0, 500]);
              }}
            >
              Clear Filters
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default PropertyListings; 