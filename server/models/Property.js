const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  location: {
    address: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true,
      default: 'Lahore'
    },
    province: {
      type: String,
      required: true,
      default: 'Punjab'
    },
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  type: {
    type: String,
    required: true,
    enum: ['house', 'apartment', 'villa', 'plot', 'commercial', 'office', 'shop']
  },
  status: {
    type: String,
    required: true,
    enum: ['for-sale', 'for-rent', 'sold', 'rented'],
    default: 'for-sale'
  },
  specifications: {
    bedrooms: {
      type: Number,
      min: 0
    },
    bathrooms: {
      type: Number,
      min: 0
    },
    parking: {
      type: Number,
      min: 0
    },
    area: {
      type: Number,
      required: true,
      min: 0
    },
    areaUnit: {
      type: String,
      required: true,
      enum: ['sqft', 'sqm', 'marla', 'kanal'],
      default: 'sqft'
    },
    yearBuilt: Number,
    floors: Number
  },
  features: [{
    type: String
  }],
  images: [{
    url: {
      type: String,
      required: true
    },
    alt: String,
    isPrimary: {
      type: Boolean,
      default: false
    }
  }],
  virtualTour: {
    url: String,
    type: {
      type: String,
      enum: ['video', '360', 'virtual']
    }
  },
  documents: [{
    name: String,
    url: String,
    type: {
      type: String,
      enum: ['pdf', 'doc', 'image']
    }
  }],
  agent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  verified: {
    type: Boolean,
    default: false
  },
  featured: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0
  },
  inquiries: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Inquiry'
  }],
  tags: [String],
  meta: {
    seoTitle: String,
    seoDescription: String,
    keywords: [String]
  }
}, {
  timestamps: true
});

// Indexes for better performance
propertySchema.index({ title: 'text', description: 'text' });
propertySchema.index({ 'location.city': 1 });
propertySchema.index({ type: 1 });
propertySchema.index({ status: 1 });
propertySchema.index({ price: 1 });
propertySchema.index({ featured: 1 });
propertySchema.index({ verified: 1 });
propertySchema.index({ createdAt: -1 });

// Virtual for price per area
propertySchema.virtual('pricePerArea').get(function() {
  return this.price / this.specifications.area;
});

// Virtual for formatted price
propertySchema.virtual('formattedPrice').get(function() {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(this.price);
});

// Method to increment views
propertySchema.methods.incrementViews = function() {
  this.views += 1;
  return this.save();
};

// Method to get primary image
propertySchema.methods.getPrimaryImage = function() {
  const primaryImage = this.images.find(img => img.isPrimary);
  return primaryImage ? primaryImage.url : (this.images[0] ? this.images[0].url : null);
};

// Pre-save middleware
propertySchema.pre('save', function(next) {
  // Ensure only one primary image
  if (this.images && this.images.length > 0) {
    const primaryImages = this.images.filter(img => img.isPrimary);
    if (primaryImages.length > 1) {
      // Keep only the first primary image
      this.images.forEach((img, index) => {
        if (index > 0) img.isPrimary = false;
      });
    } else if (primaryImages.length === 0) {
      // Set first image as primary if none is set
      this.images[0].isPrimary = true;
    }
  }
  next();
});

module.exports = mongoose.model('Property', propertySchema);
