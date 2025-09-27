'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaBed, 
  FaBath, 
  FaCar, 
  FaMapMarkerAlt, 
  FaHeart, 
  FaShare, 
  FaDownload, 
  FaPlay,
  FaChevronLeft,
  FaChevronRight,
  FaPhone,
  FaEnvelope,
  FaWhatsapp,
  FaRuler,
  FaCalendarAlt,
  FaUser
} from 'react-icons/fa';
import Link from 'next/link';

const PropertyDetailsPage = ({ params }) => {
  const { id } = params;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [inquiryData, setInquiryData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // Mock property data - in real app, this would come from API
  const property = {
    id: id,
    title: "Luxury Villa in DHA Phase 5",
    price: 25000000,
    location: "DHA Phase 5, Lahore",
    type: "Villa",
    bedrooms: 5,
    bathrooms: 4,
    parking: 2,
    area: 4500,
    areaUnit: "sqft",
    yearBuilt: 2020,
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    description: "This stunning luxury villa offers modern living with premium amenities. Located in the prestigious DHA Phase 5, this property features spacious rooms, a beautiful garden, and a private swimming pool. Perfect for families looking for comfort and luxury.",
    features: [
      "Swimming Pool",
      "Garden",
      "Security System",
      "Modern Kitchen",
      "Built-in Wardrobes",
      "Parking Space",
      "Power Backup",
      "Air Conditioning"
    ],
    agent: {
      name: "Ahmed Hassan",
      phone: "+92 300 123 4567",
      email: "ahmed@propertyconsultants.pk",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    nearbyPlaces: [
      { name: "DHA Phase 5 Park", distance: "0.5 km", type: "Park" },
      { name: "Gulberg Mall", distance: "2.1 km", type: "Shopping" },
      { name: "Lahore Grammar School", distance: "1.2 km", type: "School" },
      { name: "Shaukat Khanum Hospital", distance: "3.5 km", type: "Hospital" }
    ],
    verified: true,
    featured: true
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    // Handle inquiry submission
    alert('Thank you for your inquiry! We will contact you soon.');
    setIsInquiryOpen(false);
    setInquiryData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <Link href="/properties" className="flex items-center text-gray-600 hover:text-primary-400 transition-colors">
              <FaChevronLeft className="mr-2" />
              Back to Properties
            </Link>
            <div className="flex items-center space-x-4">
              <button className="flex items-center text-gray-600 hover:text-red-500 transition-colors">
                <FaHeart className="mr-2" />
                Save
              </button>
              <button className="flex items-center text-gray-600 hover:text-primary-400 transition-colors">
                <FaShare className="mr-2" />
                Share
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="relative">
                <img
                  src={property.images[currentImageIndex]}
                  alt={property.title}
                  className="w-full h-96 object-cover"
                />
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                >
                  <FaChevronLeft className="text-gray-600" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                >
                  <FaChevronRight className="text-gray-600" />
                </button>

                {/* Image Counter */}
                <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                  {currentImageIndex + 1} / {property.images.length}
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col space-y-2">
                  {property.featured && (
                    <span className="bg-primary-400 text-dark-900 px-3 py-1 rounded-full text-sm font-bold">
                      Featured
                    </span>
                  )}
                  {property.verified && (
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      Verified
                    </span>
                  )}
                </div>
              </div>

              {/* Thumbnail Images */}
              <div className="p-4">
                <div className="flex space-x-2 overflow-x-auto">
                  {property.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                        index === currentImageIndex ? 'border-primary-400' : 'border-gray-200'
                      }`}
                    >
                      <img src={image} alt={`${property.title} ${index + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Property Details */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-dark-900 mb-2 font-playfair">
                    {property.title}
                  </h1>
                  <div className="flex items-center text-gray-600 mb-4">
                    <FaMapMarkerAlt className="mr-2" />
                    <span>{property.location}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary-400">
                    {formatPrice(property.price)}
                  </div>
                  <div className="text-gray-600">PKR {property.area.toLocaleString()} per {property.areaUnit}</div>
                </div>
              </div>

              {/* Property Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <FaBed className="text-primary-400 text-2xl mx-auto mb-2" />
                  <div className="font-bold text-dark-900">{property.bedrooms}</div>
                  <div className="text-gray-600 text-sm">Bedrooms</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <FaBath className="text-primary-400 text-2xl mx-auto mb-2" />
                  <div className="font-bold text-dark-900">{property.bathrooms}</div>
                  <div className="text-gray-600 text-sm">Bathrooms</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <FaCar className="text-primary-400 text-2xl mx-auto mb-2" />
                  <div className="font-bold text-dark-900">{property.parking}</div>
                  <div className="text-gray-600 text-sm">Parking</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <FaRuler className="text-primary-400 text-2xl mx-auto mb-2" />
                  <div className="font-bold text-dark-900">{property.area}</div>
                  <div className="text-gray-600 text-sm">{property.areaUnit}</div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-dark-900 mb-4 font-playfair">Description</h3>
                <p className="text-gray-700 leading-relaxed">{property.description}</p>
              </div>

              {/* Features */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-dark-900 mb-4 font-playfair">Features & Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nearby Places */}
              <div>
                <h3 className="text-xl font-bold text-dark-900 mb-4 font-playfair">Nearby Places</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {property.nearbyPlaces.map((place, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-dark-900">{place.name}</div>
                        <div className="text-sm text-gray-600">{place.type}</div>
                      </div>
                      <div className="text-primary-400 font-medium">{place.distance}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Agent */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-dark-900 mb-4 font-playfair">Contact Agent</h3>
              
              <div className="flex items-center space-x-4 mb-6">
                <img
                  src={property.agent.image}
                  alt={property.agent.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-dark-900">{property.agent.name}</h4>
                  <p className="text-gray-600">Property Consultant</p>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href={`tel:${property.agent.phone}`}
                  className="flex items-center justify-center w-full p-3 bg-primary-400 text-dark-900 rounded-lg hover:bg-primary-500 transition-colors"
                >
                  <FaPhone className="mr-2" />
                  Call Now
                </a>
                
                <a
                  href={`https://wa.me/${property.agent.phone.replace(/[^0-9]/g, '')}`}
                  className="flex items-center justify-center w-full p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  <FaWhatsapp className="mr-2" />
                  WhatsApp
                </a>
                
                <button
                  onClick={() => setIsInquiryOpen(true)}
                  className="flex items-center justify-center w-full p-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <FaEnvelope className="mr-2" />
                  Send Inquiry
                </button>
              </div>
            </div>

            {/* Property Info */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-dark-900 mb-4 font-playfair">Property Information</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Property Type</span>
                  <span className="font-medium">{property.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Year Built</span>
                  <span className="font-medium">{property.yearBuilt}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Area</span>
                  <span className="font-medium">{property.area} {property.areaUnit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Price per {property.areaUnit}</span>
                  <span className="font-medium">PKR {(property.price / property.area).toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Download Brochure */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-dark-900 mb-4 font-playfair">Property Brochure</h3>
              <p className="text-gray-600 mb-4">Download detailed information about this property.</p>
              <button className="flex items-center justify-center w-full p-3 bg-primary-400 text-dark-900 rounded-lg hover:bg-primary-500 transition-colors">
                <FaDownload className="mr-2" />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Inquiry Modal */}
      {isInquiryOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            className="bg-white rounded-2xl p-6 w-full max-w-md"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <h3 className="text-xl font-bold text-dark-900 mb-4 font-playfair">Send Inquiry</h3>
            
            <form onSubmit={handleInquirySubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  value={inquiryData.name}
                  onChange={(e) => setInquiryData({...inquiryData, name: e.target.value})}
                  className="form-input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={inquiryData.email}
                  onChange={(e) => setInquiryData({...inquiryData, email: e.target.value})}
                  className="form-input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  value={inquiryData.phone}
                  onChange={(e) => setInquiryData({...inquiryData, phone: e.target.value})}
                  className="form-input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  rows={4}
                  value={inquiryData.message}
                  onChange={(e) => setInquiryData({...inquiryData, message: e.target.value})}
                  className="form-textarea"
                  placeholder="Tell us about your requirements..."
                />
              </div>
              
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setIsInquiryOpen(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-primary-400 text-dark-900 rounded-lg hover:bg-primary-500 transition-colors"
                >
                  Send Inquiry
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default PropertyDetailsPage;