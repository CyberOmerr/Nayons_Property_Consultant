'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaEye, 
  FaSearch,
  FaFilter,
  FaMapMarkerAlt,
  FaBed,
  FaBath,
  FaRulerCombined
} from 'react-icons/fa'

export default function AdminProperties() {
  const [properties, setProperties] = useState([
    {
      id: 1,
      title: 'Luxury Villa in DHA Phase 5',
      location: 'DHA Phase 5, Lahore',
      price: 25000000,
      type: 'villa',
      bedrooms: 5,
      bathrooms: 4,
      area: 4500,
      status: 'active',
      views: 245,
      inquiries: 12,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      dateAdded: '2024-01-15'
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
      status: 'active',
      views: 189,
      inquiries: 8,
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      dateAdded: '2024-01-14'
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
      status: 'pending',
      views: 156,
      inquiries: 6,
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      dateAdded: '2024-01-13'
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
      status: 'sold',
      views: 312,
      inquiries: 15,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      dateAdded: '2024-01-12'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'sold': return 'bg-blue-100 text-blue-800'
      case 'inactive': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || property.status === statusFilter
    const matchesType = typeFilter === 'all' || property.type === typeFilter
    
    return matchesSearch && matchesStatus && matchesType
  })

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this property?')) {
      setProperties(properties.filter(property => property.id !== id))
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h1 className="text-3xl font-bold text-dark-900 font-playfair">
            Properties Management
          </h1>
          <p className="text-gray-600 mt-2">
            Manage your property listings and track performance
          </p>
        </div>
        <button className="btn btn-primary mt-4 sm:mt-0 flex items-center">
          <FaPlus className="mr-2" />
          Add New Property
        </button>
      </motion.div>

      {/* Filters */}
      <motion.div
        className="bg-white rounded-lg shadow-sm p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search properties..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-transparent"
            />
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="form-select"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="sold">Sold</option>
            <option value="inactive">Inactive</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="form-select"
          >
            <option value="all">All Types</option>
            <option value="villa">Villa</option>
            <option value="apartment">Apartment</option>
            <option value="commercial">Commercial</option>
            <option value="penthouse">Penthouse</option>
            <option value="townhouse">Townhouse</option>
          </select>

          <button className="btn btn-outline flex items-center justify-center">
            <FaFilter className="mr-2" />
            More Filters
          </button>
        </div>
      </motion.div>

      {/* Properties Table */}
      <motion.div
        className="bg-white rounded-lg shadow-sm overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">Property</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">Location</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">Price</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">Type</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">Status</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">Performance</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredProperties.map((property) => (
                <tr key={property.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-4">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div>
                        <h3 className="font-medium text-dark-900">{property.title}</h3>
                        <div className="flex items-center text-sm text-gray-600 mt-1">
                          <FaBed className="mr-1" />
                          <span className="mr-3">{property.bedrooms}</span>
                          <FaBath className="mr-1" />
                          <span className="mr-3">{property.bathrooms}</span>
                          <FaRulerCombined className="mr-1" />
                          <span>{property.area} sqft</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-gray-600">
                      <FaMapMarkerAlt className="mr-2 text-sm" />
                      <span className="text-sm">{property.location}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-dark-900">
                      {formatPrice(property.price)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="capitalize text-gray-600">{property.type}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(property.status)}`}>
                      {property.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="text-gray-600">{property.views} views</div>
                      <div className="text-gray-600">{property.inquiries} inquiries</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-400 hover:text-primary-400 transition-colors">
                        <FaEye />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-primary-400 transition-colors">
                        <FaEdit />
                      </button>
                      <button 
                        onClick={() => handleDelete(property.id)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredProperties.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl text-gray-300 mb-4">🏠</div>
            <h3 className="text-xl font-bold text-gray-600 mb-2">No Properties Found</h3>
            <p className="text-gray-500">Try adjusting your search criteria or add a new property.</p>
          </div>
        )}
      </motion.div>

      {/* Summary Stats */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Properties</p>
              <p className="text-2xl font-bold text-dark-900">{properties.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <FaPlus className="text-white text-xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Listings</p>
              <p className="text-2xl font-bold text-dark-900">
                {properties.filter(p => p.status === 'active').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <FaEye className="text-white text-xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Views</p>
              <p className="text-2xl font-bold text-dark-900">
                {properties.reduce((sum, p) => sum + p.views, 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
              <FaEye className="text-white text-xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Inquiries</p>
              <p className="text-2xl font-bold text-dark-900">
                {properties.reduce((sum, p) => sum + p.inquiries, 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
              <FaEdit className="text-white text-xl" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
