'use client'

import { motion } from 'framer-motion'
import { 
  FaBuilding, 
  FaUsers, 
  FaEye, 
  FaPhone,
  FaEnvelope,
  FaChartLine,
  FaArrowUp,
  FaArrowDown
} from 'react-icons/fa'

export default function AdminDashboard() {
  const stats = [
    {
      title: 'Total Properties',
      value: '156',
      change: '+12%',
      changeType: 'increase',
      icon: FaBuilding,
      color: 'bg-blue-500'
    },
    {
      title: 'Active Leads',
      value: '89',
      change: '+8%',
      changeType: 'increase',
      icon: FaUsers,
      color: 'bg-green-500'
    },
    {
      title: 'Property Views',
      value: '2,847',
      change: '+23%',
      changeType: 'increase',
      icon: FaEye,
      color: 'bg-purple-500'
    },
    {
      title: 'Inquiries',
      value: '45',
      change: '-5%',
      changeType: 'decrease',
      icon: FaEnvelope,
      color: 'bg-orange-500'
    }
  ]

  const recentLeads = [
    {
      id: 1,
      name: 'Ahmed Hassan',
      email: 'ahmed@example.com',
      phone: '+92 300 123 4567',
      property: 'Luxury Villa in DHA Phase 5',
      date: '2024-01-15',
      status: 'new'
    },
    {
      id: 2,
      name: 'Sarah Khan',
      email: 'sarah@example.com',
      phone: '+92 300 123 4568',
      property: 'Modern Apartment in Gulberg',
      date: '2024-01-14',
      status: 'contacted'
    },
    {
      id: 3,
      name: 'Muhammad Ali',
      email: 'muhammad@example.com',
      phone: '+92 300 123 4569',
      property: 'Commercial Office Space',
      date: '2024-01-13',
      status: 'qualified'
    },
    {
      id: 4,
      name: 'Fatima Sheikh',
      email: 'fatima@example.com',
      phone: '+92 300 123 4570',
      property: 'Penthouse in Bahria Town',
      date: '2024-01-12',
      status: 'new'
    }
  ]

  const topProperties = [
    {
      id: 1,
      title: 'Luxury Villa in DHA Phase 5',
      views: 245,
      inquiries: 12,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 2,
      title: 'Modern Apartment in Gulberg',
      views: 189,
      inquiries: 8,
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 3,
      title: 'Commercial Office Space',
      views: 156,
      inquiries: 6,
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800'
      case 'contacted': return 'bg-yellow-100 text-yellow-800'
      case 'qualified': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-dark-900 font-playfair">
          Dashboard Overview
        </h1>
        <p className="text-gray-600 mt-2">
          Welcome to your property management dashboard
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-3xl font-bold text-dark-900 mt-2">{stat.value}</p>
                <div className="flex items-center mt-2">
                  {stat.changeType === 'increase' ? (
                    <FaArrowUp className="text-green-500 text-sm mr-1" />
                  ) : (
                    <FaArrowDown className="text-red-500 text-sm mr-1" />
                  )}
                  <span className={`text-sm font-medium ${
                    stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change}
                  </span>
                  <span className="text-sm text-gray-500 ml-1">from last month</span>
                </div>
              </div>
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="text-white text-xl" />
              </div>
            </div>
          </div>
        ))}
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Leads */}
        <motion.div
          className="bg-white rounded-lg shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-dark-900 font-playfair">
              Recent Leads
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentLeads.map((lead) => (
                <div key={lead.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-medium text-dark-900">{lead.name}</h3>
                    <p className="text-sm text-gray-600">{lead.property}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center text-sm text-gray-500">
                        <FaEnvelope className="mr-1" />
                        {lead.email}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <FaPhone className="mr-1" />
                        {lead.phone}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(lead.status)}`}>
                      {lead.status}
                    </span>
                    <span className="text-xs text-gray-500">{lead.date}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-primary-400 hover:text-primary-500 font-medium">
              View All Leads
            </button>
          </div>
        </motion.div>

        {/* Top Properties */}
        <motion.div
          className="bg-white rounded-lg shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-dark-900 font-playfair">
              Top Performing Properties
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {topProperties.map((property) => (
                <div key={property.id} className="flex items-center space-x-4">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-dark-900">{property.title}</h3>
                    <div className="flex items-center space-x-4 mt-1">
                      <div className="flex items-center text-sm text-gray-500">
                        <FaEye className="mr-1" />
                        {property.views} views
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <FaEnvelope className="mr-1" />
                        {property.inquiries} inquiries
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-primary-400 hover:text-primary-500 font-medium">
              View All Properties
            </button>
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        className="bg-white rounded-lg shadow-sm p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h2 className="text-xl font-bold text-dark-900 mb-4 font-playfair">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border border-gray-200 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors text-left">
            <FaBuilding className="text-primary-400 text-2xl mb-2" />
            <h3 className="font-medium text-dark-900">Add New Property</h3>
            <p className="text-sm text-gray-600">List a new property for sale or rent</p>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors text-left">
            <FaUsers className="text-primary-400 text-2xl mb-2" />
            <h3 className="font-medium text-dark-900">View All Leads</h3>
            <p className="text-sm text-gray-600">Manage and follow up with leads</p>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors text-left">
            <FaChartLine className="text-primary-400 text-2xl mb-2" />
            <h3 className="font-medium text-dark-900">View Analytics</h3>
            <p className="text-sm text-gray-600">Check detailed performance metrics</p>
          </button>
        </div>
      </motion.div>
    </div>
  )
}
